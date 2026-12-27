export type Token = {
  // `text` is the words between JSX tags. `tag` and `attr` are names inside one.
  t:
    "id" | "num" | "str" | "tpl" | "com" | "re" | "op" | "text" | "tag" | "attr"
  v: string
  s: number
  e: number
  // First on its line.
  nl: boolean
  // Typing at its end still adds to it, like a string without its closing quote.
  open: boolean
}

const OP =
  /^(?:===|!==|\.\.\.|\*\*|=>|\?\.|\?\?|&&|\|\||\+\+|--|:=|[-+*/%=!<>]=|<\/|\/>|[^\s])/
const ID = /^[\p{L}_$][\p{L}\p{N}_$]*/u
// After one of these a slash starts a regex and `<` starts a tag.
const STARTS =
  /^(?:return|typeof|case|of|in|else|await|new|=>|&&|\|\||\?\?|[-+*%=!<>]=|[=!]==|[(,=:[!&|?{};+\-*%<>])$/

// Splits unfinished code into tokens. Never throws, because it runs on every key.
export function lex(src: string, lang: string): Token[] {
  const out: Token[] = []
  // What the code is inside of. `{` in a template or a tag goes back to plain code.
  const modes: ("code" | "tpl" | "tag" | "end-tag" | "kids")[] = ["code"]
  let i = 0
  let nl = true

  const push = (t: Token["t"], e: number, open = false) => {
    out.push({ t, v: src.slice(i, e), s: i, e, nl, open })
    if (t !== "com") nl = false
    i = e
  }
  // Up to `end`, or to the end of the line for quotes.
  const text = (from: number, end: string, lines: boolean) => {
    for (let j = from; j < src.length; j++) {
      if (src[j] === "\\") j++
      else if (src.startsWith(end, j)) return { e: j + end.length, open: false }
      else if (src[j] === "\n" && !lines) return { e: j, open: true }
    }
    return { e: src.length, open: true }
  }
  // A template string is cut at each `${`.
  const template = () => {
    for (let j = i + 1; j < src.length; j++) {
      if (src[j] === "\\") j++
      else if (src[j] === "`") return push("tpl", j + 1)
      else if (src.startsWith("${", j)) {
        modes.push("tpl", "code")
        return push("tpl", j + 2)
      }
    }
    push("tpl", src.length, true)
  }
  const starts = () => {
    const last = out[lastIndex(out, (t) => t.t !== "com")] as Token | undefined
    return (
      !last || ((last.t === "op" || last.t === "id") && STARTS.test(last.v))
    )
  }

  while (i < src.length) {
    const mode = modes[modes.length - 1]
    const c = src[i]
    if (mode === "kids" && c !== "<" && c !== "{") {
      const end = src.slice(i).search(/[<{]/)
      push("text", end < 0 ? src.length : i + end)
      continue
    }
    if (/\s/.test(c)) {
      if (c === "\n") nl = true
      i++
      continue
    }
    const rest = src.slice(i)
    if (mode === "tag" || mode === "end-tag") {
      const name = /^[\p{L}_$][\w$.-]*/u.exec(rest)?.[0]
      const last = out[out.length - 1]
      if (name) push(/^<\/?$/.test(last.v) ? "tag" : "attr", i + name.length)
      else if (c === '"' || c === "'") {
        const { e, open } = text(i + 1, c, false)
        push("str", e, open)
      } else if (c === "{") {
        modes.push("code")
        push("op", i + 1)
      } else if (rest.startsWith("/>")) {
        modes.pop()
        push("op", i + 2)
      } else if (c === ">" || c === "<") {
        // A `<` here means the tag before it isn't finished yet.
        modes.pop()
        if (mode === "tag") modes.push("kids")
        else if (modes[modes.length - 1] === "kids") modes.pop()
        if (c === ">") push("op", i + 1)
      } else push("op", i + 1)
      continue
    }
    if (rest.startsWith("//")) {
      const end = src.indexOf("\n", i)
      push("com", end < 0 ? src.length : end, true)
    } else if (rest.startsWith("/*")) {
      const { e, open } = text(i + 2, "*/", true)
      push("com", e, open)
    } else if (c === '"' || c === "'" || (c === "`" && lang === "go")) {
      const { e, open } = text(i + 1, c, c === "`")
      push("str", e, open)
    } else if (c === "`") template()
    else if (/\d/.test(c)) push("num", i + /^[\w.]+/.exec(rest)![0].length)
    else if (ID.test(rest)) push("id", i + ID.exec(rest)![0].length)
    else if (c === "{") {
      modes.push("code")
      push("op", i + 1)
    } else if (c === "}") {
      if (modes.length > 1) modes.pop()
      if (modes[modes.length - 1] === "tpl") {
        modes.pop()
        template()
      } else push("op", i + 1)
    } else if (c === "<" && (lang === "tsx" || lang === "jsx")) {
      const close = rest.startsWith("</")
      const tag = mode === "kids" || (/^<[\p{L}>]/u.test(rest) && starts())
      if (tag) modes.push(close ? "end-tag" : "tag")
      push("op", i + (tag && close ? 2 : 1))
    } else if (c === "/" && lang !== "go" && starts()) {
      const re = /^\/(?:\\.|\[(?:\\.|[^\]\n])*\]|[^/\\\n])+\/\w*/.exec(rest)
      push(re ? "re" : "op", i + (re?.[0].length ?? 1))
    } else {
      // Outside JSX these are two signs, not a tag's.
      const op = OP.exec(rest)![0].replace(/^<\/$/, "<").replace(/^\/>$/, "/")
      push("op", i + op.length)
    }
  }
  return out
}

export function lastIndex<T>(list: T[], test: (item: T, i: number) => boolean) {
  let i = list.length - 1
  while (i >= 0 && !test(list[i], i)) i--
  return i
}
