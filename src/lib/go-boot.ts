import { files } from "virtual:go-files"
import type { GoReply, GoRequest } from "./go-engine"
import type { FromWorker, GoPack, GoPart, ToWorker } from "./go.worker"

export type Go = {
  // Resolves when it can be used. Rejects when it can't be downloaded.
  ready: (part: GoPart) => Promise<void>
  // Gives nothing back when the program had to be stopped. Then this is over, and it
  // needs a new start. Rejects when Go itself broke.
  ask: (request: GoRequest, limit: number) => Promise<GoReply | undefined>
  // It took so much memory that it's better to go on with a new one.
  tired: () => boolean
  end: () => void
}

// How big each download is once it's here, in bytes.
export const sizeOf = (part: GoPart) => files[part].size
// And on the way.
export const downloadOf = (part: GoPart) => files[part].download

// A few seconds on a slow phone, for a compiler and a linker.
const BUILDING = 60_000
// How long nothing may happen between two pieces of a download, and while it starts.
const SLOWEST = 60_000

// Building a program takes about 100 MB, and 250 MB when it has net/http. Safari only
// gives that back when the worker is gone, and at about 1 GB the page dies.
const MUCH = 250e6

// A worker that's gone leaves these for the next one, so that one starts in 0.2 seconds.
let tool: WebAssembly.Module | undefined
const packs = new Map<GoPack, Uint8Array<ArrayBuffer>>()

export const hasPart = (part: GoPart) =>
  part === "tool" ? !!tool : packs.has(part)

// The lesson check in Node has its own version of this file, see scripts/app.mjs.
export function startGo(tell: (of: GoPart, here: number) => void): Go {
  const worker = new Worker(new URL("./go.worker.ts", import.meta.url), {
    type: "module",
  })
  const send = (message: ToWorker) => worker.postMessage(message)
  type Part = {
    done: Promise<void>
    resolve: () => void
    reject: (err: Error) => void
    timer?: ReturnType<typeof setTimeout>
  }
  const parts = new Map<GoPart, Part>()
  const waiting = new Map<number, (message: FromWorker | "over") => void>()
  let last = 0
  let used = 0
  let ended = ""

  const end = (why: string) => {
    ended = why
    worker.terminate()
    for (const { reject, timer } of parts.values()) {
      clearTimeout(timer)
      reject(new Error(why))
    }
    for (const done of [...waiting.values()]) done("over")
  }
  const patience = (part: Part) => {
    clearTimeout(part.timer)
    part.timer = setTimeout(() => end("Go took too long to start"), SLOWEST)
  }

  worker.onerror = (e) => end(e.message || "The worker didn't load")
  worker.onmessage = ({ data }: MessageEvent<FromWorker>) => {
    if ("id" in data) return waiting.get(data.id)?.(data)
    const part = parts.get(data.of)!
    if ("here" in data) {
      patience(part)
      tell(data.of, data.here)
      return
    }
    clearTimeout(part.timer)
    if ("failed" in data) {
      // The next one who needs it tries again.
      parts.delete(data.of)
      part.reject(new Error(data.failed))
      if (data.of === "tool") end(data.failed)
      return
    }
    if (data.of === "tool") tool ??= data.got
    else if (data.got) packs.set(data.of, data.got)
    part.resolve()
  }

  const ready = (of: GoPart) => {
    const known = parts.get(of)
    if (known) return known.done
    const part = {} as Part
    part.done = new Promise<void>((resolve, reject) => {
      part.resolve = resolve
      part.reject = reject
    })
    parts.set(of, part)
    if (ended) part.reject(new Error(ended))
    else {
      patience(part)
      const file = files[of]
      send(
        of === "tool"
          ? { get: of, file, kept: tool }
          : { get: of, file, kept: packs.get(of) }
      )
    }
    return part.done
  }

  const ask: Go["ask"] = (request, limit) =>
    new Promise((resolve, reject) => {
      if (ended) return reject(new Error(ended))
      const id = ++last
      let began = false
      const stop = () => end("Stopped")
      let timer = setTimeout(stop, BUILDING)
      waiting.set(id, (message) => {
        clearTimeout(timer)
        if (message !== "over" && "begins" in message) {
          began = true
          timer = setTimeout(stop, limit)
          return
        }
        waiting.delete(id)
        if (message !== "over" && "reply" in message) {
          used = message.used
          resolve(message.reply)
        } else if (message === "over" && began) resolve(undefined)
        else
          reject(
            new Error(
              message !== "over" && "broke" in message ? message.broke : ended
            )
          )
      })
      send({ id, ask: request })
    })

  return {
    ready,
    ask,
    tired: () => used > MUCH && !waiting.size,
    end: () => end("Replaced"),
  }
}
