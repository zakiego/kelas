import type { Ui } from "@/i18n/en"
import { meant, nearest } from "./did-you-mean"

type Slips = Ui["slips"]

// What a beginner's mistake in JavaScript probably is. The browser only says "Unexpected
// token ')'", without a line, and that often blames a bracket that's fine.
export type JsSlip = {
  [K in keyof Slips]: { key: K; args: Parameters<Slips[K]> }
}[keyof Slips]

export function jsSlipText(t: Ui, { key, args }: JsSlip) {
  const say: (...args: string[]) => string = t.slips[key]
  return say(...args)
}

const slip = <TKey extends keyof Slips>(
  key: TKey,
  ...args: Parameters<Slips[TKey]>
) => ({ key, args }) as JsSlip

type Text = { quote: string; from: number; to: number; closed: boolean }

const PAIRS: Record<string, string> = { ")": "(", "]": "[", "}": "{" }
const CLOSES: Record<string, string> = { "(": ")", "[": "]", "{": "}" }

// The code with everything that isn't code turned into spaces: comments, regexes and what's
// inside quotes. Every character keeps its place, and the quotes stay.
export function readJs(src: string) {
  const code = src.split("")
  const texts: Text[] = []
  // Where a `${` is open: how deep the braces were there, and its template.
  const blanks: { depth: number; text: Text }[] = []
  let depth = 0
  let i = 0
  const blank = (from: number, to: number) => {
    for (let at = from; at < to && at < src.length; at++)
      if (src[at] !== "\n") code[at] = " "
  }
  // Goes on inside a text, up to its quote or a `${`.
  const inside = (text: Text) => {
    const from = i
    while (i < src.length) {
      if (src[i] === "\\") i += 2
      else if (src[i] === text.quote) {
        blank(from, i)
        text.closed = true
        text.to = ++i
        return
      } else if (text.quote === "`" && src.startsWith("${", i)) {
        blank(from, i + 2)
        i += 2
        blanks.push({ depth, text })
        return
      } else if (text.quote !== "`" && src[i] === "\n") break
      else i++
    }
    blank(from, i)
    text.to = i
  }
  while (i < src.length) {
    const c = src[i]
    if (src.startsWith("//", i) || src.startsWith("/*", i)) {
      const line = src[i + 1] === "/"
      const end = src.indexOf(line ? "\n" : "*/", i)
      const to = end < 0 ? src.length : line ? end : end + 2
      blank(i, to)
      i = to
    } else if (c === '"' || c === "'" || c === "`") {
      const text = { quote: c, from: i, to: src.length, closed: false }
      texts.push(text)
      i++
      inside(text)
    } else if (
      c === "/" &&
      /(?:^|[(,=:[!&|?{};+\n]|\breturn)\s*$/.test(code.slice(0, i).join(""))
    ) {
      const regex = /^\/(?:\\.|\[(?:\\.|[^\]\n])*\]|[^/\\\n[])+\//.exec(
        src.slice(i)
      )
      const to = i + (regex?.[0].length ?? 1)
      blank(i, to)
      i = to
    } else if (c === "}" && blanks.at(-1)?.depth === depth) {
      code[i++] = " "
      inside(blanks.pop()!.text)
    } else {
      if (c === "{") depth++
      if (c === "}") depth--
      i++
    }
  }
  return { code: code.join(""), texts }
}

// The line around a place, short enough for a sentence. It's shown between backticks, so
// it stops at the first one.
function lineAt(src: string, at: number) {
  const from = src.lastIndexOf("\n", at - 1) + 1
  const end = src.indexOf("\n", at)
  const line = src.slice(from, end < 0 ? undefined : end).trim()
  const short = line.split("`")[0].slice(0, 40)
  return short.length < line.length ? `${short.trimEnd()}…` : short
}

function brackets(src: string, code: string) {
  const open: { c: string; at: number }[] = []
  const never = ({ c, at }: { c: string; at: number }) =>
    slip("neverClosed", c, lineAt(src, at), CLOSES[c])
  for (let at = 0; at < code.length; at++) {
    const c = code[at]
    if (c in CLOSES) open.push({ c, at })
    if (!(c in PAIRS)) continue
    if (open.at(-1)?.c === PAIRS[c]) open.pop()
    // What it closes was opened further up, so the one in between is still open.
    else if (open.some((o) => o.c === PAIRS[c])) return never(open.at(-1)!)
    else return slip("closesNothing", c, lineAt(src, at))
  }
  return open.length ? never(open.at(-1)!) : undefined
}

// Words that can stand right before a text.
const BEFORE_TEXT =
  /^(?:return|case|typeof|else|of|in|from|import|export|default|throw|await|yield|new|void|delete|instanceof|do)$/

// Code the browser can't read.
function unreadable(src: string) {
  const { code, texts } = readJs(src)

  for (const { quote, from, to } of texts)
    if (quote === "'" && /[a-z]/i.test(src[to]) && /[a-z]/i.test(src[to - 2]))
      return slip("apostrophe", lineAt(src, from))
  const open = texts.find((t) => !t.closed)
  if (open)
    return open.quote === "`"
      ? slip("openTick")
      : slip("openQuote", lineAt(src, open.from))

  if (/\belif\b/.test(code)) return slip("elseIf", "elif")
  if (/\belseif\b/.test(code)) return slip("elseIf", "elseif")
  const [, bare] =
    /(?<![.\w$])(if|while|for)\b\s*(?![\s(]|await\b)/.exec(code) ?? []
  if (bare) return slip("parens", bare)
  // `else (...)` is only wrong when a block or nothing useful comes after it.
  if (/\belse\s*\([^\n]*\)\s*\{/.test(code)) return slip("elseCheck")
  if (/\b(?:if|while|for)\s*\([^\n]*\)\s*:/.test(code)) return slip("colon")

  const uneven = brackets(src, code)
  if (uneven) return uneven

  const [, word, name] = /\b(const)\s+([\w$]+)\s*(?=\n|;|$)/.exec(code) ?? []
  if (word) return slip("noValue", name)

  // Two values with nothing between them, like "Total" price.
  for (const { from, to } of texts) {
    const [, after] = /^[ \t]*([\w$]+|["'`])/.exec(code.slice(to)) ?? []
    if (after && !/^(?:of|in|instanceof|as|from)$/.test(after))
      return slip("gap", lineAt(src, from))
    const [, before] = /([\w$]+)[ \t]+$/.exec(code.slice(0, from)) ?? []
    if (before && !BEFORE_TEXT.test(before))
      return slip("gap", lineAt(src, from))
  }
  return undefined
}

const PYTHON: Partial<Record<string, string>> = {
  print: "console.log",
  True: "true",
  False: "false",
  None: "null",
}

const DECLARED = /\b(const|let|var|function|class)\s+([\w$]+)/g

// The names someone could mean by `name`. One item of a list is often called `price` next to
// `prices`, so for those a last s is no typo.
function names(code: string, name: string) {
  const made = [...code.matchAll(DECLARED)]
    .filter((m) => !/^\s+(?:of|in)\b/.test(code.slice(m.index + m[0].length)))
    .map((m) => m[2])
  const items = [
    ...code.matchAll(
      /\bfunction\b[^(]*\(([^()]*)\)|\(([^()]*)\)\s*=>|([\w$]+)\s*=>|\bconst\s+([\w$]+)\s+of\b/g
    ),
  ]
    .flatMap(([, ...found]) => found.join(" ").match(/[\w$]+/g) ?? [])
    .filter((item) => `${item}s` !== name && item !== `${name}s`)
  return [...made, ...items]
}

const word = (name: string) =>
  `(?<![.\\w$])${name.replace(/\$/g, "\\$&")}(?![\\w$])`

function unknownName(name: string, code: string, own: string) {
  // Only the given code uses it, so making it is probably the exercise.
  if (!new RegExp(word(name)).test(own)) return slip("notMade", name)
  const python = PYTHON[name]
  if (python) return slip("python", name, python)
  const near = nearest(name, names(code, name))
  if (near) return slip("near", near)
  // With a dot or parentheses after it, it can't be a text without its quotes.
  return new RegExp(`${word(name)}\\s*[.([]`).test(own)
    ? undefined
    : slip("isText", name)
}

const SYNTAX =
  /unexpected|missing|expected|invalid|unterminated|end of (?:input|script)|unescaped line/i
const UNKNOWN = /^(?:Can't find variable: )?([\w$]+)(?: is not defined)?$/
const TAKEN =
  /^(?:Identifier|Can't create duplicate variable:|Cannot declare a \w+ variable twice:|redeclaration of \w+) '?([\w$]+)'?/
const FIXED =
  /^(?:Assignment to constant variable|Attempted to assign to readonly|invalid assignment to const)/

// A number with a comma, like 0,02. In code that's two values, and often nothing breaks:
// `score >= 0,3` runs, and lets everything through. Only where a second value makes no
// sense, so not in a list or between the parentheses of a call.
const COMMA = [
  /(?<![=!<>])=\s*-?(\d+,\d+)[ \t]*;?[ \t]*$/m,
  /(?:[*/]|[<>]=?)\s*(0,\d+)(?![\w.])/,
]

// `=` where someone wants to compare. A loop may do that on purpose, unless it's a fixed value.
const GIVES =
  /\bif\s*\(\s*[\w$.]+\s*=(?![=>])|\bwhile\s*\(\s*[\w$.]+\s*=(?![=>])\s*(?:\d|["'`]|true\b|false\b)/

// The first thing that's certainly true about the code and probably the reason. `whole` has
// the given code around `mine`.
export function jsSlip({
  whole,
  mine,
  error,
  printed,
  prints,
}: {
  whole: string
  mine: string
  // What the browser says, if it says anything.
  error?: string
  printed: boolean
  // Whether the step's own answer prints something.
  prints: boolean
}): JsSlip | undefined {
  const { code } = readJs(whole)
  const own = readJs(mine)
  if (GIVES.test(own.code)) return slip("compare")
  const number = COMMA.map((c) => c.exec(own.code)?.[1]).find(Boolean)
  if (number) return slip("comma", number, number.replace(",", "."))

  if (error) {
    const unknown = /not defined|Can't find variable/.test(error)
      ? UNKNOWN.exec(error)?.[1]
      : undefined
    // That message already ends with a name of the browser's.
    if (unknown)
      return meant(error) ? undefined : unknownName(unknown, code, own.code)

    const taken = TAKEN.exec(error)?.[1]
    if (taken) {
      const first = [...code.matchAll(DECLARED)].find((m) => m[2] === taken)
      return first?.[1] === "let" || first?.[1] === "var"
        ? slip("taken", taken)
        : slip("takenConst", taken)
    }
    if (FIXED.test(error)) {
      const fixed = [...code.matchAll(DECLARED)]
        .filter((m) => m[1] === "const")
        .map((m) => m[2])
        .find((name) =>
          new RegExp(
            `(?<!(?:const|let|var)\\s+)(?<![.\\w$])${name.replace(/\$/g, "\\$&")}\\s*(?:[-+*/%]?=(?![=>])|\\+\\+|--)`
          ).test(own.code)
        )
      return fixed ? slip("fixed", fixed) : undefined
    }
    return SYNTAX.test(error) ? unreadable(whole) : undefined
  }

  if (
    own.texts.some(
      (t) => t.quote !== "`" && /\$\{[^}]*\}/.test(mine.slice(t.from, t.to))
    )
  )
    return slip("quotes")
  if (prints && !printed && !/\bconsole\s*\.\s*\w+\s*\(/.test(code))
    return slip("silent", "console.log")
  return undefined
}
