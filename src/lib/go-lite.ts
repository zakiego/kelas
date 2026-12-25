// Turns the small part of Go the lessons teach into JavaScript, so Go steps can
// run in the browser and be checked by what they print. It covers main, var, :=,
// for, if and fmt printing. Anything else throws a message the learner can read.

type Token = { t: "str" | "num" | "rune" | "id" | "op" | "end"; v: string }
type Kind = "text" | "number" | "bool"

const OPS =
  /^(?:<<=|>>=|\.\.\.|:=|\+\+|--|&&|\|\||[=!<>+\-*/%]=|[-+*/%=<>!(){}[\],.;:&|])/
const NOT_GO = new Set(
  "let while of new function undefined null this typeof console".split(" ")
)
const TYPES: Partial<Record<string, Kind>> = {
  string: "text",
  int: "number",
  int64: "number",
  float64: "number",
  bool: "bool",
}
const ZERO: Record<Kind, string> = { text: '""', number: "0", bool: "false" }

export const GO_RUNTIME = `
let __out = ""
const __show = (v) => Array.isArray(v) ? "[" + v.map(__show).join(" ") + "]" : String(v)
const fmt = {
  Println: (...a) => { __out += a.map(__show).join(" ") + "\\n" },
  Print: (...a) => { __out += a.map((v, i) => (i && typeof v !== "string" && typeof a[i - 1] !== "string" ? " " : "") + __show(v)).join("") },
  Printf: (f, ...a) => { let i = 0; __out += f.replace(/%(%|[-+ 0]*\\d*(?:\\.(\\d+))?([dsvqtf]))/g, (_, all, dp, verb) => all === "%" ? "%" : verb === "q" ? JSON.stringify(a[i++]) : verb === "f" ? Number(a[i++]).toFixed(dp ?? 6) : __show(a[i++])) },
}
const println = fmt.Println, print = fmt.Print
const len = (v) => v.length
const append = (list, ...more) => [...(list ?? []), ...more]
const __range = (v) => typeof v === "number" ? Array.from({ length: v }, (_, i) => [i, i]) : [...v].map((x, i) => [i, typeof v === "string" ? x.codePointAt(0) : x])
let _
`

function tokenize(src: string): Token[] {
  const out: Token[] = []
  const endLine = () => {
    const last = out.at(-1)
    if (!last || last.t === "end") return
    // Go ends a statement at a line break after these.
    if (last.t !== "op" || /^(?:\+\+|--|[)\]}])$/.test(last.v))
      out.push({ t: "end", v: "\n" })
  }
  let s = src
  while (s) {
    let m: RegExpMatchArray | null
    if ((m = s.match(/^(?:\n|\/\/[^\n]*|\/\*[\s\S]*?\*\/)/))) {
      if (m[0] === "\n") endLine()
    } else if ((m = s.match(/^[ \t\r]+/))) {
      // Spaces mean nothing in Go.
    } else if ((m = s.match(/^"(?:\\.|[^"\\\n])*"/))) {
      out.push({ t: "str", v: m[0] })
    } else if ((m = s.match(/^`([^`]*)`/))) {
      out.push({ t: "str", v: JSON.stringify(m[1]) })
    } else if ((m = s.match(/^'(?:\\.|[^'\\\n])'/u))) {
      out.push({ t: "rune", v: String(m[0].codePointAt(1)) })
    } else if (s[0] === "'") {
      throw new Error("Go text goes in double quotes")
    } else if (s[0] === '"' || s[0] === "`") {
      throw new Error("A piece of text is missing its closing quote")
    } else if ((m = s.match(/^\d+(?:\.\d+)?/))) {
      out.push({ t: "num", v: m[0] })
    } else if ((m = s.match(/^[\p{L}_][\p{L}\p{N}_]*/u))) {
      if (NOT_GO.has(m[0])) throw new Error(`Go has no ${m[0]}`)
      out.push({ t: "id", v: m[0] })
    } else if ((m = s.match(/^(?:===|!==|=>)/))) {
      throw new Error(`Go has no ${m[0]}`)
    } else if ((m = s.match(OPS))) {
      out.push(m[0] === ";" ? { t: "end", v: ";" } : { t: "op", v: m[0] })
    } else throw new Error(`Go doesn't understand ${s[0]}`)
    s = s.slice(m[0].length)
  }
  endLine()
  return out
}

export function goToJs(src: string) {
  const toks = tokenize(src)
  const kinds = new Map<string, Kind>()
  const declared: string[] = []
  let at = 0

  const is = (v: string, k = at) =>
    toks[k]?.v === v && toks[k].t !== "str" && toks[k].t !== "end"
  const skipEnds = () => {
    while (toks[at]?.t === "end") at++
  }
  const eat = (v: string) => {
    if (!is(v)) throw new Error(`Expected ${v}, found ${name(toks[at])}`)
    at++
  }
  const name = (t?: Token) =>
    !t || t.t === "end" ? "the end of the line" : t.v

  const kindOf = (e: Token[]): Kind | undefined => {
    if (e.length !== 1) return undefined
    const [t] = e
    if (t.t === "str") return "text"
    if (t.t === "num" || t.t === "rune") return "number"
    if (t.v === "true" || t.v === "false") return "bool"
    return kinds.get(t.v)
  }

  // `[]int{1, 2}` becomes `[1, 2]`. Everything else reads the same in JavaScript.
  const expr = (e: Token[]): string => {
    let js = ""
    for (let i = 0; i < e.length; i++) {
      const t = e[i]
      if (t.v === ":=" && t.t === "op") throw new Error("Unexpected :=")
      if (t.t === "op" && t.v === "+") {
        const a = kindOf([e[i - 1]].filter(Boolean))
        const b = kindOf([e[i + 1]].filter(Boolean))
        if (a && b && a !== b) throw new Error(`Go can't add ${a} and ${b}`)
      }
      const list =
        t.v === "[" && t.t === "op"
          ? e.findIndex((x, j) => j > i && x.v === "{" && x.t === "op")
          : -1
      const head = list > 0 ? e.slice(i, list).map((x) => x.v) : []
      if (/^\[(\d+|\.\.\.)?\]\w+$/.test(head.join(""))) {
        let depth = 0
        let end = list
        for (; end < e.length; end++) {
          if (e[end].v === "{" && e[end].t === "op") depth++
          if (e[end].v === "}" && e[end].t === "op" && !--depth) break
        }
        js += `[${expr(e.slice(list + 1, end))}]`
        i = end
      } else js += t.t === "id" ? ` ${t.v} ` : t.t === "end" ? "" : t.v
    }
    return js
  }

  // Tokens up to the end of a statement, or up to the `{` that opens a block.
  const take = (block: boolean) => {
    const out: Token[] = []
    let depth = 0
    while (at < toks.length) {
      const t = toks[at]
      if (t.t === "op") {
        if (t.v === "{") {
          const literal = is("]", at - 2) && toks[at - 1].t === "id"
          if (block && !depth && !literal) break
          depth++
        } else if (t.v === "(" || t.v === "[") depth++
        else if (/^[)\]}]$/.test(t.v)) {
          if (!depth) break
          depth--
        }
      } else if (t.t === "end" && !depth) {
        if (!block) break
        if (t.v === "\n") throw new Error("Keep the { on the same line")
      }
      out.push(t)
      at++
    }
    return out
  }

  const split = (e: Token[], v: string) => {
    const parts: Token[][] = [[]]
    let depth = 0
    for (const t of e) {
      if (t.t === "op" && /^[([{]$/.test(t.v)) depth++
      if (t.t === "op" && /^[)\]}]$/.test(t.v)) depth--
      if (!depth && t.v === v && t.t !== "str") parts.push([])
      else parts[parts.length - 1].push(t)
    }
    return parts
  }

  const cut = (e: Token[], v: string): [Token[], Token[] | undefined] => {
    const parts = split(e, v)
    return [parts[0], parts.at(1)]
  }

  const declare = (
    names: Token[][],
    values: Token[][],
    word: "let" | "const",
    type?: string
  ) => {
    if (type && !TYPES[type]) throw new Error(`undefined: ${type}`)
    if (values.length && values.length !== names.length)
      throw new Error("Each name needs one value")
    const pairs = names.map((n, i) => {
      if (n.length !== 1 || n[0].t !== "id")
        throw new Error("The left side has to be a name")
      const id = n[0].v
      const kind = kindOf(values[i] ?? [])
      if (type && kind && kind !== TYPES[type])
        throw new Error(`${type} can't hold ${kind}`)
      const k = type ? TYPES[type] : kind
      if (k) kinds.set(id, k)
      else kinds.delete(id)
      if (word === "let" && id !== "_") declared.push(id)
      return [id, values.length ? expr(values[i]) : ZERO[k as Kind]]
    })
    if (pairs.some(([, v]) => !v)) throw new Error("A value is missing")
    const real = pairs.map(([id, v], i) => [id === "_" ? `_${at}${i}` : id, v])
    return `${word} [${real.map((p) => p[0])}] = [${real.map((p) => p[1])}]`
  }

  const simple = (e: Token[]): string => {
    const [left, right] = cut(e, ":=")
    if (right) return declare(split(left, ","), split(right, ","), "let")
    const [to, from] = cut(e, "=")
    if (from && to.length > 1 && split(to, ",").length > 1)
      return `[${expr(to)}] = [${expr(from)}]`
    if (from) {
      const a = kindOf(to)
      const b = kindOf(from)
      if (a && b && a !== b) throw new Error(`${to[0].v} can't hold ${b}`)
    }
    return expr(e)
  }

  const varLine = (word: "let" | "const") => {
    const [left, right] = cut(take(false), "=")
    const names = split(left, ",")
    const last = names[names.length - 1]
    const type = last.length > 1 ? last.splice(1) : []
    if (!right && !type.length) throw new Error("var needs a type or a value")
    return declare(
      names,
      right ? split(right, ",") : [],
      word,
      type.length ? type.map((t) => t.v).join("") : undefined
    )
  }

  const block = (): string => {
    eat("{")
    let js = "{\n"
    for (skipEnds(); !is("}"); skipEnds()) {
      if (at >= toks.length) throw new Error("A } is missing")
      js += statement() + ";\n"
    }
    at++
    return js + "}"
  }

  const statement = (): string => {
    if (is("{")) return block()
    if (is("var") || is("const")) {
      const word = is("var") ? "let" : "const"
      at++
      if (!is("(")) return varLine(word)
      at++
      let js = ""
      for (skipEnds(); !is(")"); skipEnds()) {
        if (at >= toks.length) throw new Error("A ) is missing")
        js += varLine(word) + "\n"
      }
      at++
      return js
    }
    if (is("if")) {
      at++
      const parts = split(take(true), ";")
      const test = expr(parts[parts.length - 1])
      const init = parts.length > 1 ? simple(parts[0]) + "\n" : ""
      let js = `if (${test}) ${block()}`
      if (is("else")) {
        at++
        js += ` else ${is("if") ? statement() : block()}`
      }
      return `{ ${init}${js} }`
    }
    if (is("for")) {
      at++
      const head = take(true)
      const range = head.findIndex((t) => t.t === "id" && t.v === "range")
      if (range >= 0) {
        const list = expr(head.slice(range + 1))
        const op = head[range - 1]?.v
        if (!range) return `for (const __i of __range(${list})) ${block()}`
        if (op !== ":=" && op !== "=")
          throw new Error("range needs := before it")
        const names = split(head.slice(0, range - 1), ",").map((n) => n[0]?.v)
        if (names.some((n) => !n)) throw new Error("A name is missing")
        const fresh = op === ":="
        if (fresh) {
          declared.push(...names.filter((n) => n !== "_"))
          names.forEach((n) => kinds.delete(n))
        }
        const to = names.map((n, i) => (n === "_" && fresh ? `_${i}` : n))
        return `for (${fresh ? "let " : ""}[${to}] of __range(${list})) ${block()}`
      }
      const parts = split(head, ";").map((p) => (p.length ? simple(p) : ""))
      if (parts.length === 1) return `while (${parts[0] || "true"}) ${block()}`
      return `for (${parts[0]}; ${parts[1]}; ${parts[2] ?? ""}) ${block()}`
    }
    if (is("func")) throw new Error("Write your code inside main")
    return simple(take(false))
  }

  let js = ""
  let usesFmt = false
  for (skipEnds(); at < toks.length; skipEnds()) {
    if (is("package")) at += 2
    else if (is("import")) {
      at++
      usesFmt = true
      if (is("(")) while (at < toks.length && !is(")")) at++
      at++
    } else if (is("func") && is("main", at + 1)) {
      at += 2
      eat("(")
      eat(")")
      js += `function main() ${block()}\n`
    } else if (is("var") || is("const")) js += statement() + "\n"
    else throw new Error("Code outside a function has to start with a keyword")
  }

  const used = (id: string) =>
    toks.filter((t) => t.t === "id" && t.v === id).length
  const idle = declared.find((id) => used(id) < 2)
  if (idle) throw new Error(`declared and not used: ${idle}`)
  if (usesFmt && !used("fmt")) throw new Error('"fmt" imported and not used')
  return `"use strict"\n${GO_RUNTIME}${js}main()\nconsole.log(__out)`
}
