import type { Grade, Note } from "./grade-write"
import { compareTables, readTable, writeTable, type Table } from "./sql-table"
import { runSql } from "./sql-runner"
import type { WriteBlock } from "@/lessons/types"

const join = (...parts: (string | undefined)[]) =>
  parts.filter(Boolean).join("\n")
// Given SQL below the editor that's a statement of its own, so what the learner writes
// can end with or without a semicolon.
const between = (src: string, after?: string) =>
  after && /^\s*(?:select|insert|update|delete|explain|with)\b/i.test(after)
    ? `${src}\n;`
    : src
// Hidden SQL pieces can end without a semicolon.
const pieces = (...parts: (string | undefined)[]) =>
  parts.filter(Boolean).join(";\n")

// The name someone gave an index is theirs, so a plan is right with any name.
const unnamed = (table: Table): Table =>
  table.columns.join() === "plan"
    ? {
        ...table,
        rows: table.rows.map(([line]) => [
          line!.replace(/((?:COVERING )?INDEX) (?!sqlite_autoindex)\w+/, "$1"),
        ]),
      }
    : table

// SQL is graded by the rows that come back, or by what's in the database afterwards.
// Then the same query runs on other rows, so an answer typed in by hand doesn't pass.
export async function gradeSql(block: WriteBlock, src: string): Promise<Grade> {
  const { before, after, db, add, sim, ordered, cases = [], work } = block

  const run = async (
    want: string,
    given: Pick<WriteBlock, "before" | "after" | "values"> = {},
    ...more: (string | undefined)[]
  ) => {
    const res = await runSql({
      setup: pieces(db, add, ...more),
      src: join(
        given.before ?? before,
        between(src, given.after ?? after),
        given.after ?? after
      ),
      values: given.values ?? block.values,
      sim,
      count: !!work,
    })
    const table = res.table ?? { columns: [], rows: [] }
    const off = res.error
      ? "rows"
      : compareTables(unnamed(readTable(want)), unnamed(table), ordered)
    return { ...res, off }
  }

  const main = await run(block.expected)
  const grade = (status: Grade["status"], notes: Note[] = []): Grade => ({
    status,
    notes,
    logs: main.table ? [writeTable(main.table)] : [],
    table: main.table,
    error: main.error,
  })
  const why = (
    { off, table, unfinished }: Awaited<ReturnType<typeof run>>,
    want: string
  ): Note[] => {
    if (unfinished) return [{ kind: "unfinished" }]
    if (off === "columns" && table)
      return [
        {
          kind: "columns",
          got: table.columns.length,
          want: readTable(want).columns.length,
        },
      ]
    return off === "order" ? [{ kind: "rowOrder" }] : []
  }

  if (main.error) return grade("wrong")
  if (main.off) return grade("wrong", why(main, block.expected))
  if (block.together && (main.goes ?? 0) > 1)
    return grade("wrong", [{ kind: "apart" }])
  if (block.changes !== undefined && main.changed !== block.changes)
    return grade("wrong", [
      { kind: "changes", got: main.changed ?? 0, want: block.changes },
    ])

  for (const [at, c] of cases.entries()) {
    const { error, table, off, changed = 0 } = await run(c.expected, c, c.add)
    if (error || off)
      return grade("wrong", [
        { kind: "case", at, got: table ? writeTable(table) : "", error, table },
      ])
    if (c.changes !== undefined && changed !== c.changes)
      return grade("wrong", [
        { kind: "changes", at, got: changed, want: c.changes },
      ])
  }

  if (!work) return grade("right")
  const {
    error,
    table,
    off,
    steps = 0,
  } = await run(work.expected, work, work.data)
  if (error || off)
    return grade("wrong", [
      { kind: "work", got: table ? writeTable(table) : "", error },
    ])
  const took = { count: steps, over: false }
  if (steps > work.most) return grade("wrong", [{ kind: "slow", steps: took }])
  return { ...grade("right"), steps: took }
}
