import type { Database, Sqlite3Static } from "@sqlite.org/sqlite-wasm"
import { lintSql, type LintError, type Schema } from "./sql-lint"
import type { Cell, Table } from "./sql-table"
import { bareName, lexSql, splitSql, type Statement } from "./sql-tokens"

// Runs SQL on real SQLite. The worker in the browser uses it, and so do the checks in
// Node, so both say the same.

export type SqlRequest = {
  // Hidden SQL that makes the tables.
  setup: string
  src: string
  // What each `?` in it stands for, in order. They're bound, so they can never become
  // part of the query.
  values?: readonly (string | number)[]
  // Hidden SQL that runs last. When it's there, its rows are the answer.
  sim?: string
  // Count the steps that finding and changing rows takes.
  count?: boolean
}
export type SqlError = {
  // What SQLite said, or a rule of ours.
  text?: string
  lint?: LintError
  // The word the mistake is at, when that's known.
  near?: string
  // The statement it's in, and every table there is, so the message can help.
  src: string
  schema: Schema
  // It went wrong in what's tried afterwards, so the learner didn't write it.
  hidden?: true
}
export type SqlReply = {
  table?: Table
  error?: SqlError
  // It took too long.
  stopped?: true
  // BEGIN without a COMMIT, so nothing was kept.
  unfinished?: true
  // In how many separate goes the learner's SQL changed rows. A transaction is one.
  goes?: number
  // How many rows the learner's SQL changed.
  changed?: number
  steps?: number
}

// More than anyone reads, and never the right answer.
const MOST_ROWS = 500
// SQLite asks if it should go on after this many of its own steps.
const ASK_EVERY = 5000

const QUOTE = (name: string) => `"${name.replaceAll('"', '""')}"`

// Like the sqlite3 program prints it: 15 digits, and a number with a point keeps it.
function show(value: unknown, real: boolean): Cell {
  if (value === null || value === undefined) return null
  if (typeof value !== "number") return String(value)
  if (!real || !Number.isFinite(value)) return String(value)
  const text = String(Number(value.toPrecision(15)))
  return /[.e]/.test(text) ? text : `${text}.0`
}

export function makeEngine(sqlite3: Sqlite3Static) {
  const { capi, oo1 } = sqlite3

  function schemaOf(db: Database): Schema {
    const names = db.selectValues(
      "SELECT name FROM sqlite_schema WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' ORDER BY rowid"
    ) as string[]
    return Object.fromEntries(
      names.map((name) => {
        const info = db.selectObjects(`PRAGMA table_info(${QUOTE(name)})`)
        return [
          name.toLowerCase(),
          {
            columns: info.map((c) => String(c.name).toLowerCase()),
            key: info
              .filter((c) => Number(c.pk) > 0)
              .map((c) => String(c.name).toLowerCase()),
          },
        ]
      })
    )
  }

  function open(setup: string) {
    const db = new oo1.DB(":memory:")
    // Text in double quotes is an error, like everywhere else.
    capi.sqlite3_db_config(db, capi.SQLITE_DBCONFIG_DQS_DML, 0, 0)
    capi.sqlite3_db_config(db, capi.SQLITE_DBCONFIG_DQS_DDL, 0, 0)
    db.exec("PRAGMA foreign_keys = ON")
    if (setup) db.exec(setup)
    return db
  }

  // One statement. Gives its rows back, or nothing when it doesn't have any.
  function step(
    db: Database,
    src: string,
    tally?: { steps: number },
    values: readonly (string | number)[] = []
  ) {
    const stmt = db.prepare(src)
    try {
      for (let i = 0; i < stmt.parameterCount; i++)
        stmt.bind(i + 1, values.at(i) ?? null)
      const width = stmt.columnCount
      const table: Table = {
        columns: width ? stmt.getColumnNames() : [],
        rows: [],
      }
      while (stmt.step()) {
        if (table.rows.length >= MOST_ROWS) {
          table.more = true
          // Finding the rest is work too.
          if (!tally) break
          continue
        }
        table.rows.push(
          table.columns.map((_, i) =>
            show(
              stmt.get(i),
              capi.sqlite3_column_type(stmt, i) === capi.SQLITE_FLOAT
            )
          )
        )
      }
      // What making a table or an index costs isn't the query's work.
      if (tally && !/^\s*(?:create|drop|alter|analyze|pragma)\b/i.test(src))
        tally.steps += capi.sqlite3_stmt_status(
          stmt,
          capi.SQLITE_STMTSTATUS_VM_STEP,
          0
        )
      return width ? table : undefined
    } finally {
      stmt.finalize()
    }
  }

  const isOpen = (db: Database) => capi.sqlite3_get_autocommit(db) === 0

  function errorOf(err: unknown, db: Database, src: string): SqlError {
    const at = capi.sqlite3_error_offset(db)
    return {
      text: String((err as Error).message).replace(
        /^SQLITE_\w+: sqlite3 result code \d+: /,
        ""
      ),
      src,
      schema: schemaOf(db),
      ...(at >= 0 && { near: wordAt(src, at) }),
    }
  }

  // A rule of a table said no. Everything else is a mistake in the table itself, like a
  // foreign key to a table that isn't there.
  const isRefusal = (err: unknown) => {
    const code = ((err as { resultCode?: number }).resultCode ?? 0) & 0xff
    return code === capi.SQLITE_CONSTRAINT || code === capi.SQLITE_MISMATCH
  }

  // SQLite lets a text point at a number, and Postgres refuses to make that table.
  function keyType(db: Database): LintError | undefined {
    const typeOf = (table: string, column: string) =>
      db.selectValue(
        "SELECT type FROM pragma_table_info(?) WHERE name = ? COLLATE NOCASE",
        [table, column]
      ) as string | undefined
    for (const table of Object.keys(schemaOf(db))) {
      const loose = db.selectValue(
        "SELECT name FROM pragma_table_info(?) WHERE type = 'ANY' COLLATE NOCASE",
        [table]
      )
      if (loose) return { rule: "anyType", args: [String(loose)] }
      for (const key of db.selectObjects(
        `PRAGMA foreign_key_list(${QUOTE(table)})`
      )) {
        const [from, to] = [String(key.from), String(key.table)]
        const target =
          key.to === null
            ? db.selectValue(
                "SELECT name FROM pragma_table_info(?) WHERE pk = 1",
                [to]
              )
            : key.to
        const [mine, theirs] = [typeOf(table, from), typeOf(to, String(target))]
        if (mine && theirs && /text/i.test(mine) !== /text/i.test(theirs))
          return {
            rule: "keyType",
            args: [from, mine, `${to}.${target}`, theirs],
          }
      }
    }
  }

  // The hidden part. A statement under a comment is something that's tried, and its
  // row says how it went. Without comments the last rows are the answer.
  function look(db: Database, sim: string, tally?: { steps: number }) {
    let table: Table | undefined
    const tried: Table = { columns: ["what", "result"], rows: [] }
    let refused = false
    for (const s of splitSql(sim)) {
      const label = s.toks[0].t === "com" ? s.toks[0].v.slice(2).trim() : ""
      if (label) {
        tried.rows.push([label, null])
        refused = false
      }
      const row = tried.rows.at(-1)
      if (!row) {
        table = plain(step(db, s.src, tally)) ?? table
        continue
      }
      // After a refusal the rest of what was tried doesn't happen.
      if (refused) continue
      try {
        const got = step(db, s.src, tally)
        row[1] = got
          ? got.rows.length
            ? got.rows
                .map((r) => r.map((c) => c ?? "NULL").join(", "))
                .join("; ")
            : "nothing"
          : db.changes() || !/^(?:update|delete|insert)/i.test(bareOf(s))
            ? "done"
            : "nothing changed"
      } catch (err) {
        if (isInterrupt(err)) throw err
        if (!isRefusal(err))
          throw new BadTable({ ...errorOf(err, db, s.src), hidden: true })
        refused = true
        row[1] = "refused"
        if (isOpen(db)) db.exec("ROLLBACK")
      }
    }
    return tried.rows.length ? tried : table
  }
  const bareOf = (s: Statement) => s.toks.find((t) => t.t !== "com")?.v ?? ""

  // A query plan has numbers in it that say nothing. The text is what counts.
  const plain = (table?: Table): Table | undefined =>
    table?.columns.join() === "id,parent,notused,detail"
      ? {
          columns: ["plan"],
          rows: table.rows
            .filter((r) => !/^BLOOM FILTER/.test(r[3] ?? ""))
            .map((r) => [r[3]]),
        }
      : table

  const isInterrupt = (err: unknown) =>
    (err as { resultCode?: number }).resultCode === capi.SQLITE_INTERRUPT

  return function run(
    { setup, src, values, sim, count }: SqlRequest,
    limit: number
  ): SqlReply {
    const db = open(setup)
    const until = performance.now() + limit
    capi.sqlite3_progress_handler(
      db,
      ASK_EVERY,
      () => (performance.now() > until ? 1 : 0),
      0
    )
    const tally = count ? { steps: 0 } : undefined
    const reply: SqlReply = {}
    const goes = new Set<number>()
    const before = db.changes(true)
    let go = 0
    try {
      for (const s of splitSql(src)) {
        // Other databases have more ways to say it.
        const said = s.toks
          .filter((t) => t.t !== "com")
          .map((t) => t.v.toUpperCase())
          .join(" ")
        const code =
          said === "START TRANSACTION"
            ? "BEGIN"
            : /^(?:BEGIN|COMMIT|ROLLBACK) WORK$/.test(said)
              ? said.replace(" WORK", "")
              : s.src
        const schema = schemaOf(db)
        const [wasOpen, had] = [isOpen(db), db.changes(true)]
        if (!wasOpen) go++
        // ?1 is the first value, however often it's there.
        const marks = s.toks.filter(
          (t, i) => t.t === "op" && t.v === "?" && s.toks.at(i + 1)?.s !== t.e
        ).length
        const lint =
          lintSql(s.toks, schema) ??
          (values && marks > values.length
            ? ({
                rule: "manyMarks",
                args: [String(marks), String(values.length)],
              } as const)
            : undefined)
        try {
          // A mistake SQLite sees too gets SQLite's own message first.
          const got = plain(step(db, code, tally, values))
          const wrong =
            lint ??
            (values && s.toks.some((t) => t.v === "'?'")
              ? ({ rule: "quotedMark", args: [] } as const)
              : /^(?:create|alter)$/i.test(s.toks[0].v)
                ? keyType(db)
                : undefined)
          if (wrong) return { error: { lint: wrong, src: s.src, schema } }
          if (db.changes(true) !== had) goes.add(go)
          // Nothing of it happened after all.
          if (wasOpen && !isOpen(db) && /^ROLLBACK\b/.test(said))
            goes.delete(go)
          if (got) reply.table = got
        } catch (err) {
          if (isInterrupt(err)) return { stopped: true }
          return { error: { ...errorOf(err, db, s.src), schema } }
        }
      }
      // The next person to connect doesn't see what was never committed.
      if (isOpen(db)) {
        db.exec("ROLLBACK")
        reply.unfinished = true
      }
      reply.goes = goes.size
      reply.changed = Number(db.changes(true)) - Number(before)
      if (sim) reply.table = look(db, sim, tally)
      if (tally) reply.steps = tally.steps
      return reply
    } catch (err) {
      if (isInterrupt(err)) return { stopped: true }
      if (err instanceof BadTable) return { error: err.error }
      throw err
    } finally {
      db.close()
    }
  }
}

class BadTable extends Error {
  error: SqlError
  constructor(error: SqlError) {
    super(error.text)
    this.error = error
  }
}

// SQLite counts bytes, and é is two of them.
function wordAt(src: string, byte: number) {
  const at = new TextDecoder().decode(
    new TextEncoder().encode(src).slice(0, byte)
  ).length
  const word = lexSql(src).find((t) => t.s <= at && at < t.e)
  return word && (word.t === "name" ? bareName(word) : word.v)
}
