import type { SqlReply, SqlRequest } from "./sql-engine"
import type { FromWorker, ToWorker } from "./sql.worker"

// Gives nothing back when SQLite had to be killed. Then it needs a new start.
export type Ask = (
  request: SqlRequest,
  limit: number
) => Promise<SqlReply | undefined>

// SQLite stops a query that takes too long by itself, so this is for the rest.
const GRACE = 2000
const SLOWEST = 45_000

// Rejects when a file can't be downloaded. The next call tries again.
// The lesson check in Node has its own version of this file, see scripts/app.mjs.
export function startSql() {
  return new Promise<Ask>((resolve, reject) => {
    const worker = new Worker(new URL("./sql.worker.ts", import.meta.url), {
      type: "module",
    })
    const send = (message: ToWorker) => worker.postMessage(message)
    const waiting = new Map<number, (reply?: SqlReply) => void>()
    let last = 0

    const end = (why: string) => {
      clearTimeout(timer)
      worker.terminate()
      reject(new Error(why))
      for (const done of waiting.values()) done()
    }
    const timer = setTimeout(() => end("SQLite took too long"), SLOWEST)

    worker.onerror = (e) => end(e.message || "The worker didn't load")
    worker.onmessage = ({ data }: MessageEvent<FromWorker>) => {
      if ("failed" in data) end(data.failed)
      else if ("ready" in data) {
        clearTimeout(timer)
        resolve(ask)
      } else waiting.get(data.id)?.(data.reply)
    }

    const ask: Ask = (request, limit) =>
      new Promise((done) => {
        const id = ++last
        const over = setTimeout(() => end("SQLite didn't stop"), limit + GRACE)
        waiting.set(id, (reply) => {
          clearTimeout(over)
          waiting.delete(id)
          done(reply)
        })
        send({ id, ask: request, limit })
      })
  })
}
