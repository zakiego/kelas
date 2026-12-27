// Cuts SQL into words and signs. The checks, the suggestions and Format all read it.

export type SqlToken = {
  // "name" is a name in double quotes, "str" is text in single quotes.
  t: "word" | "name" | "str" | "num" | "op" | "com"
  v: string
  s: number
  e: number
  // Text or a name without its closing quote.
  open?: boolean
}

const OP = /^(?:->>|<=|>=|<>|!=|==|\|\||->|<<|>>|[\s\S])/

export function lexSql(src: string): SqlToken[] {
  const out: SqlToken[] = []
  let i = 0
  const push = (t: SqlToken["t"], e: number, open?: boolean) => {
    out.push({ t, v: src.slice(i, e), s: i, e, ...(open && { open }) })
    i = e
  }
  // Up to the closing sign. Two in a row stand for the sign itself.
  const quoted = (end: string) => {
    for (let j = i + 1; j < src.length; j++) {
      if (src[j] !== end) continue
      if (src[j + 1] !== end || end === "]") return { to: j + 1 }
      j++
    }
    return { to: src.length, open: true }
  }
  while (i < src.length) {
    const c = src[i]
    const rest = src.slice(i, i + 200)
    if (/\s/.test(c)) i++
    else if (rest.startsWith("--")) {
      const end = src.indexOf("\n", i)
      push("com", end < 0 ? src.length : end, true)
    } else if (rest.startsWith("/*")) {
      const end = src.indexOf("*/", i + 2)
      push("com", end < 0 ? src.length : end + 2, end < 0)
    } else if (c === "'") {
      const { to, open } = quoted("'")
      push("str", to, open)
    } else if (c === '"' || c === "`" || c === "[") {
      const { to, open } = quoted(c === "[" ? "]" : c)
      push("name", to, open)
    } else if (/^(?:\d|\.\d)/.test(rest))
      push("num", i + /^[\d.]+(?:e[+-]?\d+)?/i.exec(rest)![0].length)
    else {
      const word = /^[\p{L}_][\p{L}\p{N}_$]*/u.exec(rest)
      if (word) push("word", i + word[0].length)
      else push("op", i + OP.exec(rest)![0].length)
    }
  }
  return out
}

export type Statement = { src: string; at: number; toks: SqlToken[] }

// One entry per statement, without its semicolon. The places in `toks` are places in
// the whole text.
export function splitSql(src: string): Statement[] {
  const out: Statement[] = []
  let toks: SqlToken[] = []
  const end = () => {
    if (toks.some((t) => t.t !== "com")) {
      const at = toks[0].s
      out.push({ src: src.slice(at, toks.at(-1)!.e), at, toks })
      toks = []
    }
  }
  for (const t of lexSql(src)) {
    const code = toks.filter((x) => x.t !== "com")
    // A trigger holds whole statements between BEGIN and END.
    const trigger =
      /^create$/i.test(code[0]?.v) &&
      code.slice(1, 4).some((x) => /^trigger$/i.test(x.v)) &&
      !/^end$/i.test(code.at(-1)!.v)
    if (t.v === ";" && t.t === "op" && !trigger) end()
    else if (t.v !== ";" || code.length) toks.push(t)
  }
  end()
  return out
}

// What a name in quotes stands for.
export const bareName = (t: SqlToken) =>
  t.t === "name" ? t.v.slice(1, -1) : t.v
