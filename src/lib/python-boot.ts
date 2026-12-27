import { files, info, numpy } from "virtual:python-files"
import type { PythonReply, PythonRequest } from "./python-engine"
import type { FromWorker, ToWorker } from "./python.worker"

export type Python = {
  // Gives nothing back when Python had to be killed, or broke. Then it needs a new
  // start.
  ask: (
    request: PythonRequest,
    limit: number
  ) => Promise<PythonReply | undefined>
}
export type Part = "python" | "numpy"

// How big each download is, in bytes.
export const SIZES: Record<Part, number> = {
  python: Object.values(files).reduce((n, f) => n + f.size, 0),
  numpy: numpy.size,
}

// Python stops code that takes too long by itself. It can't while it's inside one long
// step, like 9 ** 9 ** 9, so after this much longer the worker is killed.
const GRACE = 1500
// Starting takes a second or two on a phone, after the download.
const SLOWEST = 60_000

let kept: Record<string, Blob> | undefined
let keptNumpy: Blob | undefined

// `python` rejects when a file can't be downloaded, and the next call tries again.
// `addNumpy` can be called right away, so both downloads run at the same time. When it
// rejects, Python still works.
// The lesson check in Node has its own version of this file, see scripts/app.mjs.
export function startPython(tell: (of: Part, here: number) => void) {
  const worker = new Worker(new URL("./python.worker.ts", import.meta.url), {
    type: "module",
  })
  const send = (message: ToWorker) => worker.postMessage(message)
  const waiting = new Map<number, (reply?: PythonReply) => void>()
  let last = 0
  let timer: ReturnType<typeof setTimeout>
  let ended = ""
  let numpyDone:
    { resolve: () => void; reject: (err: Error) => void } | undefined

  let resolve: (python: Python) => void
  let reject: (err: Error) => void
  const python = new Promise<Python>((yes, no) => {
    resolve = yes
    reject = no
  })

  const end = (why: string) => {
    ended = why
    clearTimeout(timer)
    worker.terminate()
    reject(new Error(why))
    numpyDone?.reject(new Error(why))
    for (const done of waiting.values()) done()
  }
  const patience = () => {
    clearTimeout(timer)
    timer = setTimeout(() => end("Python took too long to start"), SLOWEST)
  }

  worker.onerror = (e) => end(e.message || "The worker didn't load")
  worker.onmessage = ({ data }: MessageEvent<FromWorker>) => {
    if ("here" in data) {
      if (data.of === "python") patience()
      tell(data.of, data.here)
    } else if ("failed" in data) end(data.failed)
    else if ("ready" in data) {
      clearTimeout(timer)
      kept = data.ready
      resolve({ ask })
    } else if ("added" in data) {
      keptNumpy = data.added
      numpyDone?.resolve()
    } else if ("missing" in data) numpyDone?.reject(new Error(data.missing))
    else waiting.get(data.id)?.(data.reply)
  }

  const ask: Python["ask"] = (request, limit) =>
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

  const addNumpy = () =>
    new Promise<void>((yes, no) => {
      numpyDone = { resolve: yes, reject: no }
      if (ended) no(new Error(ended))
      else send({ numpy, kept: keptNumpy })
    })

  patience()
  send({ start: files, info, kept })
  return { python, addNumpy }
}
