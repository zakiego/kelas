/// <reference lib="webworker" />
import { makeEngine, type GoReply, type GoRequest } from "./go-engine.ts"
import type { GoFile } from "virtual:go-files"

// "std" is what every program needs, the others are for lessons that use them.
export type GoPack = "std" | "test" | "http"
export type GoPart = "tool" | GoPack

export type ToWorker =
  // What a worker before this one had already. Then nothing is downloaded.
  | { get: "tool"; file: GoFile; kept?: WebAssembly.Module }
  | { get: GoPack; file: GoFile; kept?: Uint8Array<ArrayBuffer> }
  | { id: number; ask: GoRequest }
export type FromWorker =
  // How many bytes of it are here.
  | { of: GoPart; here: number }
  // It's ready. What was downloaded travels back, for a worker that comes after this one.
  | { of: "tool"; got?: WebAssembly.Module }
  | { of: GoPack; got?: Uint8Array<ArrayBuffer> }
  | { of: GoPart; failed: string }
  // The learner's program starts now.
  | { id: number; begins: true }
  // `used` is all the memory since the worker started, in bytes.
  | { id: number; reply: GoReply; used: number }
  | { id: number; broke: string }

const tell = (message: FromWorker) => postMessage(message)

// A connection that gives nothing for this long is gone.
const SILENCE = 20_000

async function download({ url, size }: GoFile, got: (bytes: number) => void) {
  const stop = new AbortController()
  let timer = setTimeout(() => stop.abort(), SILENCE)
  const res = await fetch(url, { signal: stop.signal })
  if (!res.ok || !res.body) throw new Error(`${res.status} for ${url}`)
  // They're unpacked on the way, so their size is known and the header's isn't it.
  const all = new Uint8Array(size)
  let here = 0
  const reader = res.body.getReader()
  for (;;) {
    const { done, value } = await reader.read()
    clearTimeout(timer)
    if (done) break
    timer = setTimeout(() => stop.abort(), SILENCE)
    if (here + value.length > size) throw new Error(`${url} is too big`)
    all.set(value, here)
    here += value.length
    got(here)
  }
  if (here !== size) throw new Error(`${url} stopped halfway`)
  return all
}

let engine: Promise<ReturnType<typeof makeEngine>> | undefined

async function get(message: Extract<ToWorker, { get: GoPart }>) {
  const { file, get: of } = message
  const got = (here: number) => tell({ of, here })
  if (of === "tool") {
    const { kept } = message as Extract<ToWorker, { get: "tool" }>
    const module =
      kept ?? (await WebAssembly.compile(await download(file, got)))
    tell({ of, got: kept ? undefined : module })
    return makeEngine(module)
  }
  const { kept } = message as Extract<ToWorker, { get: GoPack }>
  const data = kept ?? (await download(file, got))
  const { add } = await engine!
  add(data)
  tell({ of, got: kept ? undefined : data })
}

// One program at a time, in the order they came.
let last: Promise<unknown> = Promise.resolve()

self.onmessage = ({ data }: MessageEvent<ToWorker>) => {
  if ("get" in data) {
    const done = get(data)
    if (data.get === "tool")
      engine = done as Promise<ReturnType<typeof makeEngine>>
    done.catch((err) => tell({ of: data.get, failed: String(err) }))
    return
  }
  const { id, ask } = data
  last = last.then(async () => {
    try {
      const { run, used } = await engine!
      const reply = await run(ask, () => tell({ id, begins: true }))
      tell({ id, reply, used: used() })
    } catch (err) {
      // Go itself broke, for example because the device has no memory left.
      tell({ id, broke: String(err) })
    }
  })
}
