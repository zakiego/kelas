import { bareName, type SqlToken } from "./sql-tokens"

// SQLite runs a few things that Postgres and others refuse, and what comes back is
// often wrong without a word. A learner would take that along, so Kelas refuses them
// too. Everything here is checked only when it's plain to see: a query that isn't
// understood is left to SQLite.

export type Schema = Record<string, { columns: string[]; key: string[] }>
export type LintError = { rule: Rule; args: string[] }
export type Rule =
  | "doubleEquals"
  | "joinWithoutOn"
  | "aliasTooEarly"
  | "notGrouped"
  | "starGrouped"

const AGGREGATE =
  /^(?:count|sum|avg|min|max|total|group_concat|string_agg|json_group_array)$/i
const CLAUSE = /^(?:from|where|group|having|window|order|limit)$/i
const SET = /^(?:union|intersect|except)$/i
const WORDS = new Set(
  "select distinct all as and or not in is null between like glob exists case when then else end asc desc nulls first last collate escape cast true false over partition by order rows range preceding following current row unbounded filter where from join left right full inner outer cross natural on using group having limit offset union intersect except values with recursive integer int real text blob numeric date timestamp interval current_date current_time current_timestamp".split(
    " "
  )
)

type Source = { name: string; table?: string }
type Clauses = Partial<Record<string, SqlToken[]>>

const is = (t: SqlToken | undefined, word: string) =>
  t?.t === "word" && t.v.toLowerCase() === word
const lower = (t: SqlToken) => bareName(t).toLowerCase()
const isName = (t?: SqlToken) =>
  !!t && (t.t === "name" || (t.t === "word" && !WORDS.has(t.v.toLowerCase())))

// Where the bracket that opens at `i` closes.
function closing(toks: SqlToken[], i: number) {
  let depth = 0
  for (let j = i; j < toks.length; j++) {
    if (toks[j].v === "(") depth++
    else if (toks[j].v === ")" && --depth === 0) return j
  }
  return toks.length
}

// Splits at signs or words that aren't inside brackets.
function split(toks: SqlToken[], at: (t: SqlToken) => boolean) {
  const parts: SqlToken[][] = [[]]
  for (let i = 0; i < toks.length; i++) {
    if (toks[i].v === "(") {
      const end = closing(toks, i)
      parts.at(-1)!.push(...toks.slice(i, end + 1))
      i = end
    } else if (at(toks[i])) parts.push([])
    else parts.at(-1)!.push(toks[i])
  }
  return parts
}

function clausesOf(toks: SqlToken[]): Clauses {
  const out: Clauses = {}
  let now: SqlToken[] = (out.select = [])
  for (let i = 1; i < toks.length; i++) {
    if (toks[i].v === "(") {
      const end = closing(toks, i)
      now.push(...toks.slice(i, end + 1))
      i = end
    } else if (toks[i].t === "word" && CLAUSE.test(toks[i].v)) {
      now = out[toks[i].v.toLowerCase()] = []
      if (is(toks[i + 1], "by")) i++
    } else now.push(toks[i])
  }
  return out
}

const JOIN = /^(?:join|left|right|full|inner|outer|cross|natural)$/i

// The tables a query reads from. Without a `table` it's a query of its own, or a name
// from WITH, and its columns aren't known.
function sourcesOf(from: SqlToken[], schema: Schema) {
  const out: Source[] = []
  let loose = false
  for (const part of split(
    from,
    (t) => t.v === "," || (t.t === "word" && JOIN.test(t.v))
  )) {
    if (!part.length) continue
    const until = part.findIndex((t) => is(t, "on") || is(t, "using"))
    const head = (until < 0 ? part : part.slice(0, until)).filter(
      (t) => !is(t, "as")
    )
    if (!isName(head[0])) {
      const alias = head.at(-1)
      if (isName(alias)) out.push({ name: lower(alias!) })
      else loose = true
      continue
    }
    const table = lower(head[0])
    out.push({
      name: isName(head[1]) ? lower(head[1]) : table,
      ...(table in schema && { table }),
    })
  }
  return { sources: out, known: !loose && out.every((s) => s.table) }
}

// A plain JOIN with no ON pairs every row with every row. Postgres refuses it.
function joinWithoutOn(from: SqlToken[]) {
  const top = split(from, () => false)[0]
  let depth = 0
  const flat = top.filter((t) => {
    if (t.v === "(") depth++
    const keep = depth === 0
    if (t.v === ")") depth--
    return keep
  })
  for (let i = 0; i < flat.length; i++) {
    if (!is(flat[i], "join")) continue
    let before = i - 1
    while (/^(?:left|right|full|inner|outer)$/i.test(flat[before]?.v)) before--
    if (is(flat[before], "cross") || is(flat[before], "natural")) continue
    let j = i + 1
    while (j < flat.length && !is(flat[j], "join") && flat[j].v !== ",") {
      if (is(flat[j], "on") || is(flat[j], "using")) break
      j++
    }
    if (!is(flat[j], "on") && !is(flat[j], "using")) {
      const name = flat[i + 1]
      return isName(name) ? bareName(name) : ""
    }
  }
}

type Column = { table?: string; name: string; shown: string }

// The columns an expression reads itself: not the ones inside another query, and when
// `plain`, not the ones inside a count or a sum.
function columnsIn(toks: SqlToken[], plain: boolean): Column[] {
  const out: Column[] = []
  for (let i = 0; i < toks.length; i++) {
    const t = toks[i]
    if (t.v === "(" && is(toks[i + 1], "select")) {
      i = closing(toks, i)
      continue
    }
    if (toks[i + 1]?.v === "(" && t.t === "word") {
      const end = closing(toks, i + 1)
      let next = end + 1
      if (is(toks[next], "filter")) next = closing(toks, next + 1) + 1
      // What a window reads is a question of its own.
      if (is(toks[next], "over")) {
        i = toks[next + 1]?.v === "(" ? closing(toks, next + 1) : next + 1
        continue
      }
      if (AGGREGATE.test(t.v) && plain) i = next - 1
      continue
    }
    if (is(t, "as")) {
      i++
      continue
    }
    if (!isName(t)) continue
    if (toks[i + 1]?.v === "." && toks[i + 2]) {
      const name = toks[i + 2]
      out.push({
        table: lower(t),
        name: lower(name),
        shown: `${bareName(t)}.${bareName(name)}`,
      })
      i += 2
    } else out.push({ name: lower(t), shown: bareName(t) })
  }
  return out
}

const hasAggregate = (toks: SqlToken[]) =>
  toks.some((t, i) => {
    if (t.t !== "word" || !AGGREGATE.test(t.v) || toks[i + 1]?.v !== "(")
      return false
    // One inside another query belongs to that query.
    let depth = 0
    for (let j = i; j >= 0; j--) {
      if (toks[j].v === ")") depth++
      if (toks[j].v !== "(") continue
      if (depth > 0) depth--
      else if (is(toks[j + 1], "select")) return false
    }
    const end = closing(toks, i + 1)
    return !is(toks[end + 1], "over") && !is(toks[end + 1], "filter")
  })

const same = (toks: SqlToken[]) =>
  toks.map((t) => (t.t === "str" ? t.v : t.v.toLowerCase())).join(" ")

// `price * 2 AS double` is the expression and its new name.
function item(toks: SqlToken[]) {
  const at = toks.findLastIndex((t) => is(t, "as"))
  if (at > 0 && at === toks.length - 2)
    return { expr: toks.slice(0, at), alias: lower(toks[at + 1]) }
  const last = toks.at(-1)
  const before = toks.at(-2)
  if (
    toks.length > 1 &&
    isName(last) &&
    (before!.v === ")" || isName(before) || before!.t === "num")
  )
    return { expr: toks.slice(0, -1), alias: lower(last!) }
  return { expr: toks, alias: undefined }
}

function checkSelect(toks: SqlToken[], schema: Schema): LintError | undefined {
  const parts = clausesOf(toks)
  const select = parts.select!.filter(
    (t, i) => i > 0 || !(is(t, "distinct") || is(t, "all"))
  )
  if (!parts.from) return
  const lost = joinWithoutOn(parts.from)
  if (lost !== undefined) return { rule: "joinWithoutOn", args: [lost] }

  const { sources, known } = sourcesOf(parts.from, schema)
  const owner = (c: Column) =>
    c.table
      ? sources.find((s) => s.name === c.table)
      : sources.find((s) => s.table && schema[s.table].columns.includes(c.name))
  const real = (c: Column) => {
    const from = owner(c)
    return !!from?.table && schema[from.table].columns.includes(c.name)
  }
  const items = split(select, (t) => t.v === ",").map(item)

  // WHERE runs before the names in SELECT exist, and so does HAVING.
  if (known)
    for (const clause of ["where", "having"] as const)
      for (const c of columnsIn(parts[clause] ?? [], false))
        if (!c.table && !real(c) && items.some((i) => i.alias === c.name))
          return { rule: "aliasTooEarly", args: [c.shown, clause] }

  const grouped =
    !!parts.group || !!parts.having || items.some((i) => hasAggregate(i.expr))
  if (!grouped) return
  const keys = split(parts.group ?? [], (t) => t.v === ",")
    .filter((k) => k.length)
    .map((k) => {
      const n = k.length === 1 && k[0].t === "num" ? Number(k[0].v) : 0
      const named =
        k.length === 1 &&
        isName(k[0]) &&
        !real({ name: lower(k[0]), shown: "" })
          ? items.find((i) => i.alias === lower(k[0]))
          : undefined
      return items.at(n - 1) && n ? items[n - 1].expr : (named?.expr ?? k)
    })
  const id = (c: Column) => `${owner(c)?.name}.${c.name}`
  const grouping = new Set(
    keys.flatMap((k) => {
      const cols = columnsIn(k, false)
      return cols.length === 1 && k.length <= 3 ? cols.filter(real).map(id) : []
    })
  )
  // One value per group: a column of GROUP BY, or of a table whose key is in there.
  const single = (c: Column) => {
    const from = owner(c)!
    const { key } = schema[from.table!]
    return (
      grouping.has(id(c)) ||
      (key.length > 0 && key.every((k) => grouping.has(`${from.name}.${k}`)))
    )
  }
  const texts = new Set(keys.map(same))
  const outside = [
    ...items.map((i) => i.expr),
    ...(parts.having ? [parts.having] : []),
    ...split(parts.order ?? [], (t) => t.v === ",").map((o) =>
      o.filter((t) => !is(t, "asc") && !is(t, "desc"))
    ),
  ]
  for (const [n, expr] of outside.entries()) {
    if (texts.has(same(expr))) continue
    const star = expr.at(-1)
    if (
      n < items.length &&
      star?.v === "*" &&
      (expr.length === 1 || expr.at(-2)?.v === ".")
    )
      return known ? { rule: "starGrouped", args: [] } : undefined
    for (const c of columnsIn(expr, true)) {
      const renamed = n >= items.length && items.some((i) => i.alias === c.name)
      if (!real(c) || (renamed && !c.table) || single(c)) continue
      return {
        rule: "notGrouped",
        args: [c.shown, parts.group ? "group" : ""],
      }
    }
  }
}

// Every SELECT in the statement, the ones in brackets too.
function* selects(toks: SqlToken[]): Generator<SqlToken[]> {
  let from = -1
  for (let i = 0; i <= toks.length; i++) {
    const t = toks.at(i === toks.length ? toks.length : i)
    if (i < toks.length && t!.v === "(") {
      const end = closing(toks, i)
      yield* selects(toks.slice(i + 1, end))
      i = end
    } else if (i === toks.length || (t!.t === "word" && SET.test(t!.v))) {
      if (from >= 0) yield toks.slice(from, i)
      from = -1
    } else if (is(t, "select") && from < 0) from = i
  }
}

export function lintSql(
  tokens: SqlToken[],
  schema: Schema
): LintError | undefined {
  const toks = tokens.filter((t) => t.t !== "com")
  if (toks.some((t) => t.t === "op" && t.v === "=="))
    return { rule: "doubleEquals", args: [] }
  for (const select of selects(toks)) {
    const found = checkSelect(select, schema)
    if (found) return found
  }
}
