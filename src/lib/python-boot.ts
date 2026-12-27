import { files, info } from "virtual:python-files"
import type { PythonReply, PythonRequest } from "./python-engine"
import type { FromWorker, ToWorker } from "./python.worker"

// Gives nothing back when Python had to be killed, or broke. Then it needs a new start.
export type Ask = (
  request: PythonRequest,
  limit: number
) => Promise<PythonReply | undefined>

// Python stops code that takes too long by itself. It can't while it's inside one long
// step, like 9 ** 9 ** 9, so after this much longer the worker is killed.
const GRACE = 1500
// Starting takes a second or two on a phone, after the download.
const SLOWEST = 60_000

let kept: Record<string, Blob> | undefined

// Rejects when a file can't be downloaded. The next call tries again.
// The lesson check in Node has its own version of this file, see scripts/app.mjs.
export function startPython(tell: (part: number) => void) {
  return new Promise<Ask>((resolve, reject) => {
    const worker = new Worker(new URL("./python.worker.ts", import.meta.url), {
      type: "module",
    })
    const send = (message: ToWorker) => worker.postMessage(message)
    const waiting = new Map<number, (reply?: PythonReply) => void>()
    let last = 0
    let timer: ReturnType<typeof setTimeout>

    const end = (why: string) => {
      clearTimeout(timer)
      worker.terminate()
      reject(new Error(why))
      for (const done of waiting.values()) done()
    }
    const patience = () => {
      clearTimeout(timer)
      timer = setTimeout(() => end("Python took too long to start"), SLOWEST)
    }

    worker.onerror = (e) => end(e.message || "The worker didn't load")
    worker.onmessage = ({ data }: MessageEvent<FromWorker>) => {
      if ("part" in data) {
        patience()
        tell(data.part)
      } else if ("failed" in data) end(data.failed)
      else if ("ready" in data) {
        clearTimeout(timer)
        kept = data.ready
        resolve(ask)
      } else waiting.get(data.id)?.(data.reply)
    }

    const ask: Ask = (request, limit) =>
      new Promise((done) => {
        const id = ++last
        const over = setTimeout(() => end("Python didn't stop"), limit + GRACE)
        waiting.set(id, (reply) => {
          clearTimeout(over)
          waiting.delete(id)
          done(reply)
        })
        send({ id, ask: request, limit })
      })

    patience()
    send({ start: files, info, kept })
  })
}
