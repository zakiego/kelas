import { lexSql, type SqlToken } from "./sql-tokens"

// Puts SQL on lines the way the lessons write it: a clause a line, and a list on one
// line when it fits. It only moves spaces, so it can't change what a query does.

// A phone fits about this many letters.
const WIDTH = 40

const CLAUSE =
  /^(?:select|from|where|group|having|order|limit|offset|union|intersect|except|values|set|returning|window|on conflict)$/i
const JOIN = /^(?:join|left|right|full|inner|cross|natural)$/i
const AND = /^(?:and|or)$/i
// Between one of these and a bracket there's a space. Between a name and one there isn't.
const SPACED =
  /^(?:and|or|not|in|as|on|using|values|over|where|from|select|having|by|exists|then|when|else|check|key|unique|with|all|any|into|references|filter|join|set|limit|=|<|>)$/i

// What's between brackets is a node of its own.
type Group = { inside: Node[]; closed: boolean }
type Node = SqlToken | Group

function tree(toks: SqlToken[]) {
  const top: Node[] = []
  const stack = [top]
  for (const t of toks) {
    if (t.t === "op" && t.v === "(") {
      const group = { inside: [], closed: false } as Group
      stack.at(-1)!.push(group)
      stack.push(group.inside)
    } else if (t.t === "op" && t.v === ")") {
      if (stack.length < 2) return
      stack.pop()
      const group = stack.at(-1)!.at(-1)
      if (group && "inside" in group) group.closed = true
    } else stack.at(-1)!.push(t)
  }
  return stack.length === 1 ? top : undefined
}

const text = (n?: Node) => (n && "v" in n ? n.v : "")
const wordOf = (n?: Node) => (n && "v" in n && n.t === "word" ? n.v : "")
const isClause = (n: Node, before?: Node) =>
  CLAUSE.test(wordOf(n)) &&
  // DO UPDATE SET, ON DELETE SET NULL and FOR UPDATE stay on their line.
  !/^(?:update|delete|do|for)$/i.test(wordOf(before))

// The name of a table in front of its columns, like in INSERT INTO books (title).
const NAMES_TABLE = /^(?:table|into|references|on)$/i

function gap(a: Node | undefined, b: Node, x?: Node) {
  if (!a) return ""
  const [p, q] = [text(a), text(b)]
  if (q === "," || q === ";" || q === "." || p === ".") return ""
  // A minus in front of a number, and not between two.
  if (
    /^[-+]$/.test(p) &&
    "v" in b &&
    /^(?:[-+*/%=<>,]|<=|>=|<>|!=|\|\||)$/.test(text(x)) &&
    (!x || "v" in x)
  )
    return ""
  if ("inside" in b)
    return "v" in a &&
      a.t === "word" &&
      !SPACED.test(p) &&
      !NAMES_TABLE.test(text(x))
      ? ""
      : " "
  return " "
}

function inline(nodes: Node[]): string {
  let out = ""
  nodes.forEach((n, i) => {
    out += gap(nodes[i - 1], n, nodes[i - 2])
    out += "inside" in n ? `(${inline(n.inside)})` : n.v
  })
  return out
}

const pad = (n: number) => " ".repeat(n)

// Items between commas, each on its own line when they don't fit on one.
function list(nodes: Node[], at: number): string[] {
  const items: Node[][] = [[]]
  for (const n of nodes)
    if (text(n) === ",") items.push([])
    else items.at(-1)!.push(n)
  return items.flatMap((item, i) => {
    const lines = piece(item, at)
    if (i < items.length - 1) lines[lines.length - 1] += ","
    return lines
  })
}

// A run of words on one line, with a long bracket opened up.
function piece(nodes: Node[], at: number): string[] {
  const one = pad(at) + inline(nodes)
  const query = nodes.some(
    (n) => "inside" in n && /^(?:select|with)$/i.test(wordOf(n.inside[0]))
  )
  if (one.length <= WIDTH && !query) return [one]
  const big = nodes.findIndex(
    (n) =>
      "inside" in n &&
      (!query || /^(?:select|with)$/i.test(wordOf(n.inside[0])))
  )
  if (big < 0) return [one]
  const group = nodes[big] as Group
  // Nothing to win by opening a short one.
  if (!query && inline(group.inside).length < 16) return [one]
  const head = `${inline(nodes.slice(0, big))}${gap(nodes[big - 1], group, nodes[big - 2])}(`
  const rest = nodes.slice(big + 1)
  const tail = rest.length ? gap(group, rest[0]) + inline(rest) : ""
  return [pad(at) + head, ...block(group.inside, at + 2), `${pad(at)})${tail}`]
}

// The inside of a statement or of a bracket.
function block(nodes: Node[], at: number): string[] {
  if (!nodes.some((n, i) => isClause(n, nodes[i - 1]))) return list(nodes, at)
  const parts: Node[][] = []
  nodes.forEach((n, i) => {
    const before = nodes[i - 1]
    const join = JOIN.test(wordOf(n)) && !JOIN.test(wordOf(before))
    const first = i === 0
    if (first || isClause(n, before) || (join && i > 0)) parts.push([])
    parts.at(-1)!.push(n)
  })
  return parts.flatMap((part) => clause(part, at))
}

function clause(part: Node[], at: number): string[] {
  const one = pad(at) + inline(part)
  const nested = part.some(
    (n) => "inside" in n && /^(?:select|with)$/i.test(wordOf(n.inside[0]))
  )
  const ands = part.some(
    (n, i) =>
      AND.test(wordOf(n)) &&
      // BETWEEN 1 AND 5 isn't two conditions.
      !/^between$/i.test(wordOf(part[i - 2]))
  )
  const word = wordOf(part[0])
  if (
    one.length <= WIDTH &&
    !nested &&
    !(ands && /^(?:where|having)$/i.test(word))
  )
    return [one]
  if (/^(?:where|having)$/i.test(word) || JOIN.test(word)) {
    const rows: Node[][] = [[]]
    part.forEach((n, i) => {
      if (AND.test(wordOf(n)) && !/^between$/i.test(wordOf(part[i - 2])))
        rows.push([])
      rows.at(-1)!.push(n)
    })
    return rows.flatMap((r, i) => piece(r, at + (i ? 2 : 0)))
  }
  const by = /^by$/i.test(wordOf(part[1])) ? 2 : 1
  const rest = part.slice(by)
  if (
    !/^(?:select|set|values|group|order|returning)$/i.test(word) ||
    !rest.length
  )
    return piece(part, at)
  // One long item stays next to its word.
  if (!rest.some((n) => text(n) === ",")) return piece(part, at)
  return [pad(at) + inline(part.slice(0, by)), ...list(rest, at + 2)]
}

// Gives nothing back when the brackets or quotes don't match up yet. `inside` is for
// a part that goes in brackets of the given code.
export function formatSql(src: string, inside = false): string | undefined {
  const toks = lexSql(src)
  if (toks.some((t) => t.open && t.t !== "com")) return
  const out: string[] = []
  let now: SqlToken[] = []
  const flush = (end: string) => {
    if (!now.length) return true
    const nodes = tree(now)
    if (!nodes) return false
    out.push(block(nodes, inside ? 2 : 0).join("\n") + end)
    now = []
    return true
  }
  for (const t of toks) {
    // A comment inside a statement can't be moved without a guess.
    if (t.t === "com") {
      if (now.length || t.v.startsWith("/*")) return
      out.push(t.v.trimEnd())
    } else if (t.t === "op" && t.v === ";") {
      if (!flush(";")) return
    } else now.push(t)
  }
  if (!flush("")) return
  const done = out.join("\n")
  const bare = (s: string) =>
    JSON.stringify(lexSql(s).map((t) => t.v.trimEnd()))
  return bare(done) === bare(src) ? done : undefined
}
