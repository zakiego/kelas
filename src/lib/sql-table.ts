// Rows as a table: how they're written in a lesson, and when two are the same.

// NULL is null. Everything else is what SQLite would print.
export type Cell = string | null
export type Table = {
  columns: string[]
  rows: Cell[][]
  // There were more rows than anyone reads.
  more?: boolean
}

// Lessons write a table as text, one row a line:
// title | price
// Dune | 12
export function readTable(text: string): Table {
  const [head = "", ...rows] = text.split("\n")
  const cut = (line: string) => line.split("|").map((c) => c.trim())
  return {
    columns: cut(head),
    rows: rows.map((r) => cut(r).map((c) => (c === "NULL" ? null : c))),
  }
}

export const writeTable = ({ columns, rows }: Table) =>
  [columns, ...rows]
    .map((row) =>
      row
        .map((c) => c ?? "NULL")
        .join(" | ")
        .trimEnd()
    )
    .join("\n")

const NUMBER = /^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i
export const isNumber = (c: Cell) => c !== null && NUMBER.test(c)

// 20 and 20.0 are the same number, and a sum of prices can be off in the last digit.
function key(c: Cell) {
  if (c === null) return "NULL"
  return isNumber(c) ? `n${Number(Number(c).toPrecision(10))}` : `t${c}`
}

// Which of the learner's columns goes with each expected one. Columns with the same
// name go together, and the others by their order, so `SELECT price, title` is as good
// as `SELECT title, price` and a name the learner made up is fine.
function matchColumns(want: string[], got: string[]) {
  const norm = (s: string) => s.toLowerCase().replace(/[\s"]/g, "")
  const free = got.map((_, i) => i)
  const take = (at: number) => free.splice(at, 1)[0]
  const found = want.map((name) => {
    const at = free.findIndex((i) => norm(got[i]) === norm(name))
    return at < 0 ? undefined : take(at)
  })
  return found.map((i) => i ?? take(0))
}

export type Difference = "columns" | "order" | "rows"

// What's wrong with the rows, or nothing when they're right.
export function compareTables(
  want: Table,
  got: Table,
  ordered = false
): Difference | undefined {
  if (want.columns.length !== got.columns.length) return "columns"
  const places = matchColumns(want.columns, got.columns)
  const mine = got.rows.map((r) => places.map((i) => key(r[i])).join("\u0000"))
  const theirs = want.rows.map((r) => r.map(key).join("\u0000"))
  if (got.more || mine.length !== theirs.length) return "rows"
  if (mine.join("\n") === theirs.join("\n")) return
  if (mine.sort().join("\n") !== theirs.sort().join("\n")) return "rows"
  return ordered ? "order" : undefined
}
