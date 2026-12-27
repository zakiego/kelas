import { readCode, type CodeType } from "./code-names"
import { lastIndex, lex, type Token } from "./code-tokens"
import type { GivenTable } from "@/lessons/types"
import { pages } from "./page"
import { python } from "./python"
import { sql } from "./sql"
import {
  GO_FMT,
  GO_WORDS,
  JS_WORDS,
  MEMBERS,
  TS_TYPES,
  TS_WORDS,
  propsOf,
} from "./suggest-words"

type Part = {
  src: string
  caret: number
  before?: string
  after?: string
  lang?: string
  // The step's other file, when what's in it is worth suggesting.
  other?: string
  // The tables on screen, for sql.
  tables?: readonly GivenTable[]
}
// `from` to `to` is the piece of `src` a pick replaces.
export type Found = { from: number; to: number; names: string[] }

const LANGS = ["js", "ts", "tsx", "jsx", "go"]
const SHORT = 6
// The name after one of these is the learner's own to make up.
const NAMING = /^(?:const|let|var|function|class|type|interface)$/

// Names for the word being typed, one name at a time. It only reads code the learner
// can see, so never pass it a step's solution, hints or cases.
export function suggest({
  src,
  caret,
  before,
  after,
  lang,
  other,
  tables,
}: Part) {
  if (lang === "py")
    return python()?.suggest({ src, caret, before, after }) ?? null
  if (lang === "html" || lang === "css")
    return pages()?.suggest[lang]({ src, caret, before, after, other }) ?? null
  if (lang === "sql")
    return sql()?.suggest({ src, caret, before, after, tables }) ?? null
  if (!lang || !LANGS.includes(lang)) return null
  const head = before ? `${before}\n` : ""
  const code = head + src + (after ? `\n${after}` : "")
  const at = head.length + caret
  const all = lex(code, lang)
  if (all.some((t) => quiet(t, at))) return null

  const toks = all.filter((t) => t.t !== "com")
  const word = toks.find((t) => t.s < at && at <= t.e && isWord(t))
  // In the middle of a word there's nothing to finish.
  if (word && word.e > at) return null
  const i = word ? toks.indexOf(word) : lastIndex(toks, (t) => t.e <= at) + 1
  const prev = i > 0 ? toks[i - 1] : undefined
  const dot = prev?.t === "op" && (prev.v === "." || prev.v === "?.")
  if (!word && !(dot && prev.e === at)) return null

  const given = (t: Token) =>
    t.e <= head.length || t.s > head.length + src.length
  const pool = lang === "go" ? goNames : scriptNames
  const names = pick(pool({ toks, i, dot, lang, given }), word?.v ?? "")
  if (!names.length) return null
  return {
    from: caret - (word?.v.length ?? 0),
    to: caret,
    // All of what a value has, but only the first few of everything else.
    names: dot ? names : names.slice(0, SHORT),
  } satisfies Found
}

const isWord = (t: Token) => t.t === "id" || t.t === "tag" || t.t === "attr"

// Text, comments and numbers hold no names.
const quiet = (t: Token, at: number) =>
  !isWord(t) &&
  t.t !== "op" &&
  t.s < at &&
  (at < t.e || (at === t.e && (t.open || t.t === "num" || t.t === "text")))

function pick(names: string[], typed: string) {
  const low = typed.toLowerCase()
  const hits = [...new Set(names)].filter(
    (n) => n !== typed && n.toLowerCase().startsWith(low)
  )
  const same = hits.filter((n) => n.startsWith(typed))
  return [...same, ...hits.filter((n) => !same.includes(n))]
}

type Spot = {
  toks: Token[]
  // Where the word being typed is, or would be.
  i: number
  dot: boolean
  lang: string
  // Whether a token is in the code that came with the step.
  given: (t: Token) => boolean
}

function goNames({ toks, i, dot, given }: Spot) {
  if (dot) return toks.at(i - 2)?.v === "fmt" ? GO_FMT : []
  if (/^(?:var|const|func|package)$/.test(toks[i - 1]?.v)) return []
  const names: string[] = []
  toks.forEach((t, n) => {
    if (n === i || t.t !== "id" || t.v === "_" || toks[n - 1]?.v === ".") return
    if (/^(?:func|package)$/.test(toks[n - 1]?.v)) return
    let end = n + 1
    while (toks.at(end)?.v === ",") end += 2
    const made = toks.at(end)?.v === ":=" || toks[n - 1]?.v === "var"
    if (given(t) || (made && n < i)) names.push(t.v)
  })
  const own = names.filter((n) => !GO_KEYWORDS.has(n))
  return [...own, ...GO_WORDS]
}
const GO_KEYWORDS = new Set([...GO_WORDS, "import", "package", "func"])

function scriptNames({ toks, i, dot, lang, given }: Spot): string[] {
  const code = readCode(toks)
  if (dot) return has(code.before(i - 1))

  const word = toks[i]
  const prev = toks.at(i ? i - 1 : toks.length)
  const inside = code.up(i)
  if (word.t === "tag")
    return prev?.v === "</"
      ? code.openTag(i)
      : code.names(i).filter((n) => /^[A-Z]/.test(n))
  if (word.t === "attr") {
    const tag = lastIndex(toks, (t, n) => n < i && t.t === "tag")
    const used = toks.slice(tag, i).map((t) => t.v)
    return propsOf(toks[tag]?.v).filter((p) => !used.includes(p))
  }

  const typed = lang !== "js" && lang !== "jsx"
  if (typed && code.isTypeSpot(i)) return [...code.typeNames(), ...TS_TYPES]
  if (prev?.t === "id" && NAMING.test(prev.v)) return []
  // A new name in `const [a` or `function f(a`.
  const opener = toks.at(inside - 1)
  if (inside > 0 && opener?.t === "id") {
    if (/^(?:const|let|var)$/.test(opener.v)) return []
    if (toks[inside].v === "(" && toks.at(inside - 2)?.v === "function")
      return []
  }
  const brace = code.braceKind(inside)
  if (brace === "type" || brace === "object") {
    const first = /^[{,;]$/.test(prev?.v ?? "") || (brace === "type" && word.nl)
    if (first)
      return [...code.keys(i), ...(brace === "object" ? code.names(i) : [])]
  }

  // Names the given code uses but doesn't make, like localStorage.
  const loose = toks
    .filter((t, n) => given(t) && code.isLoose(n))
    .map((t) => t.v)
  return [...code.names(i), ...loose, ...JS_WORDS, ...(typed ? TS_WORDS : [])]
}

function has(type: CodeType | undefined): string[] {
  if (type?.fields) return [...type.fields.keys()]
  return [...(MEMBERS[type?.k ?? ""]?.keys() ?? [])]
}
