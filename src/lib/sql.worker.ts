/// <reference lib="webworker" />
import start from "@sqlite.org/sqlite-wasm"
import { makeEngine, type SqlReply, type SqlRequest } from "./sql-engine"

export type ToWorker = { id: number; ask: SqlRequest; limit: number }
export type FromWorker =
  { ready: true } | { failed: string } | { id: number; reply: SqlReply }

const tell = (message: FromWorker) => postMessage(message)

let engine: ReturnType<typeof makeEngine> | undefined

self.onmessage = ({ data }: MessageEvent<ToWorker>) => {
  try {
    tell({ id: data.id, reply: engine!(data.ask, data.limit) })
  } catch (err) {
    // SQLite itself broke, or a step's own hidden SQL is wrong.
    tell({ failed: String(err) })
  }
}

// It looks for a place to save files, and says so in the console when a page can't have
// one. Every database here lives in memory only.
Object.assign(globalThis, { sqlite3ApiConfig: { warn: () => {} } })
start().then(
  (sqlite3) => {
    engine = makeEngine(sqlite3)
    tell({ ready: true })
  },
  (err: unknown) => tell({ failed: String(err) })
)
