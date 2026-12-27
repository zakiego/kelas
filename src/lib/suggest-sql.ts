import type { GivenTable } from "@/lessons/types"
import { bareName, lexSql } from "./sql-tokens"

// Names for SQL: the tables and columns on screen, and SQL's own words. It never sees
// a step's solution.

const words = (s: string) => s.split(" ")
// In the order people use them, the same in every step, so it's never a clue.
const START = words(
  "SELECT INSERT UPDATE DELETE CREATE WITH ALTER DROP BEGIN COMMIT ROLLBACK EXPLAIN"
)
const REST = words(
  "SELECT FROM WHERE AND OR NOT NULL IS IN AS ORDER BY DESC ASC LIMIT GROUP HAVING JOIN ON LEFT DISTINCT BETWEEN LIKE COUNT SUM AVG MIN MAX INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE INDEX UNIQUE PRIMARY KEY REFERENCES DEFAULT CHECK INTEGER TEXT REAL STRICT CASE WHEN THEN ELSE END EXISTS COALESCE UNION WITH OVER PARTITION RANK LAG ROW_NUMBER BEGIN COMMIT ROLLBACK EXPLAIN QUERY PLAN ALTER ADD COLUMN RENAME DROP CASCADE INNER USING OFFSET ROUND SUBSTR LENGTH LOWER UPPER CONFLICT NOTHING DO"
)
const RESERVED = new Set(REST.map((w) => w.toLowerCase()))
const SHORT = 6
const TABLE_AFTER = /^(?:from|join|update|into|references|table)$/i

type Part = {
  src: string
  caret: number
  before?: string
  after?: string
  tables?: readonly GivenTable[]
}

const columnsOf = (t: GivenTable) =>
  t.rows
    .split("\n")[0]
    .split("|")
    .map((c) => c.trim())

export function suggestSql({ src, caret, before, after, tables = [] }: Part) {
  const head = before ? `${before}\n` : ""
  const all = lexSql(head + src + (after ? `\n${after}` : ""))
  const at = head.length + caret
  // Text and comments hold no names.
  if (
    all.some(
      (t) =>
        (t.t === "str" || t.t === "com" || t.t === "num") &&
        t.s < at &&
        (at < t.e || (at === t.e && (t.open || t.t === "num")))
    )
  )
    return null
  const toks = all.filter((t) => t.t !== "com")
  const i = toks.findIndex((t) => t.t === "word" && t.s < at && at <= t.e)
  const word = i < 0 ? undefined : toks[i]
  if (word && word.e > at) return null
  const done = word ? i : toks.filter((t) => t.e <= at).length
  const prev = done > 0 ? toks.at(done - 1) : undefined
  const dot = prev?.v === "." && (word ? true : prev.e === at)
  if (!word && !dot) return null
  // A name being made up.
  if (/^as$/i.test(prev?.v ?? "")) return null

  // The statement it's in.
  let from = done
  while (from > 0 && toks[from - 1].v !== ";") from--
  let to = done
  while (to < toks.length && toks[to].v !== ";") to++
  const mine = toks.slice(from, to)

  const known = new Map(tables.map((t) => [t.name.toLowerCase(), columnsOf(t)]))
  // Tables the statement reads, by the name they have in it.
  const read = new Map<string, string[]>()
  mine.forEach((t, n) => {
    const columns = known.get(bareName(t).toLowerCase())
    const left = n > 0 ? mine[n - 1].v : ""
    if (!columns || !(TABLE_AFTER.test(left) || left === ",")) return
    const next = /^as$/i.test(mine.at(n + 1)?.v ?? "")
      ? mine.at(n + 2)
      : mine.at(n + 1)
    read.set(bareName(t), columns)
    if (
      next?.t === "word" &&
      next !== word &&
      !RESERVED.has(next.v.toLowerCase())
    )
      read.set(next.v, columns)
  })
  const own = [...(read.size ? read : known).values()].flat()

  const typed = word?.v ?? ""
  const pick = (names: string[]) => {
    const low = typed.toLowerCase()
    return [...new Set(names)].filter(
      (n) => n.toLowerCase() !== low && n.toLowerCase().startsWith(low)
    )
  }
  let names: string[]
  if (dot) {
    const name = bareName(toks[Math.max(done - 2, 0)]).toLowerCase()
    const found = [...read].find(([n]) => n.toLowerCase() === name)
    names = pick(found?.[1] ?? known.get(name) ?? [])
  } else {
    // Someone who types small letters gets small letters.
    const small = typed === typed.toLowerCase()
    const say = (list: string[]) =>
      small ? list.map((w) => w.toLowerCase()) : list
    names = (
      done === from
        ? pick(say(START))
        : TABLE_AFTER.test(prev?.v ?? "")
          ? pick([...known.keys()])
          : pick([...own, ...read.keys(), ...known.keys(), ...say(REST)])
    ).slice(0, SHORT)
  }
  return names.length ? { from: caret - typed.length, to: caret, names } : null
}
