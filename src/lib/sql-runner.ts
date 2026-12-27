import type { Fault } from "./fault"
import { startSql, type Ask } from "./sql-boot"
import type { SqlReply, SqlRequest } from "./sql-engine"

// SQL in the browser: real SQLite, compiled to WebAssembly by the people who make it.
// It's about 0.4 MB to download, so it starts when a lesson with SQL opens and stays
// until the page closes. Every run gets a new database.

export type SqlState = "off" | "loading" | "ready"

let state: SqlState = "off"
const listeners = new Set<() => void>()
const set = (next: SqlState) => {
  state = next
  listeners.forEach((f) => f())
}
export const sqlState = () => state
export function watchSql(onChange: () => void) {
  listeners.add(onChange)
  return () => void listeners.delete(onChange)
}

let sqlite: Promise<Ask> | undefined

function get() {
  if (sqlite) return sqlite
  set("loading")
  const mine = startSql()
  sqlite = mine
  mine.then(
    () => set("ready"),
    () => {
      if (sqlite === mine) sqlite = undefined
      set("off")
    }
  )
  return mine
}

// Starts the download when a lesson opens, so Run doesn't wait for it.
export const warmSql = () => void get().catch(() => {})

// Rejects when SQLite can't be downloaded. A mistake in the learner's SQL is in the
// result.
export async function runSql(
  request: SqlRequest,
  limit = 2000
): Promise<Omit<SqlReply, "error" | "stopped"> & { error?: Fault }> {
  const mine = get()
  const run = await mine
  const reply = await run(request, limit)
  if (!reply) {
    // It had to be killed. A new one is ready by the next Run.
    if (sqlite === mine) sqlite = undefined
    warmSql()
  }
  if (!reply || reply.stopped)
    return { error: { key: "sqlStopped", args: [String(limit / 1000)] } }
  const { error, stopped: _, ...rest } = reply
  return { ...rest, error: error && { sql: error } }
}
