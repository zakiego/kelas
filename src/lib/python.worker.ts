/// <reference lib="webworker" />
import type { loadPyodide, Lockfile } from "pyodide"
import {
  makeEngine,
  type PythonReply,
  type PythonRequest,
} from "./python-engine"
import type { PythonFile, PythonFiles } from "virtual:python-files"

export type ToWorker =
  | { start: PythonFiles; info: Lockfile["info"]; kept?: Record<string, Blob> }
  // Comes right after `start` or later, when a lesson needs it.
  | { numpy: PythonFile; kept?: Blob }
  | { id: number; ask: PythonRequest; limit: number }
type Start = Extract<ToWorker, { start: PythonFiles }>
type Add = Extract<ToWorker, { numpy: PythonFile }>
export type FromWorker =
  // How many bytes of it are here.
  | { here: number; of: "python" | "numpy" }
  // The files travel back, so a worker that had to be killed starts again without the
  // network.
  | { ready: Record<string, Blob> }
  | { added: Blob }
  | { failed: string }
  // Python itself still works.
  | { missing: string }
  | { id: number; reply: PythonReply }

const tell = (message: FromWorker) => postMessage(message)

// A connection that gives nothing for this long is gone.
const SILENCE = 20_000

async function download(
  { url, type }: PythonFile,
  got: (bytes: number) => void
) {
  const stop = new AbortController()
  let timer = setTimeout(() => stop.abort(), SILENCE)
  const res = await fetch(url, { signal: stop.signal })
  if (!res.ok || !res.body) throw new Error(`${res.status} for ${url}`)
  const parts: BlobPart[] = []
  const reader = res.body.getReader()
  for (;;) {
    const { done, value } = await reader.read()
    clearTimeout(timer)
    if (done) break
    timer = setTimeout(() => stop.abort(), SILENCE)
    parts.push(value)
    got(value.length)
  }
  return new Blob(parts, { type })
}

async function downloadAll(files: PythonFiles, kept?: Record<string, Blob>) {
  if (kept) {
    const all = Object.values(kept).reduce((n, blob) => n + blob.size, 0)
    tell({ here: all, of: "python" })
    return kept
  }
  let here = 0
  const got = await Promise.all(
    Object.entries(files).map(async ([name, file]) => {
      const blob = await download(file, (n) => {
        here += n
        tell({ here, of: "python" })
      })
      return [name, blob] as const
    })
  )
  return Object.fromEntries(got)
}

async function start({ start: files, info, kept }: Start) {
  const blobs = await downloadAll(files, kept)
  // From a blob, because Safari never tries a failed import() of an address again.
  const code = async (name: string) => {
    const url = URL.createObjectURL(blobs[name])
    try {
      return await import(/* @vite-ignore */ url)
    } finally {
      URL.revokeObjectURL(url)
    }
  }
  const [loader, glue] = await Promise.all([code("loader"), code("glue")])
  // Pyodide asks for its two other files by address. They're here already. NumPy can be
  // on its way at the same time, so any other address goes to the network.
  const network = self.fetch
  self.fetch = async (input, init) => {
    const address = String(input)
    if (!address.includes("/python/")) return network(input, init)
    const name = address.endsWith(".wasm") ? "wasm" : "lib"
    return new Response(blobs[name], {
      headers: { "content-type": files[name].type },
    })
  }
  try {
    const py = await (loader.loadPyodide as typeof loadPyodide)({
      indexURL: "/python/",
      createPyodideModule: glue.default,
      // No packages. A lesson that needs one brings its own.
      lockFileContents: { info, packages: {} },
      packageBaseUrl: "/python/",
      stdout: () => {},
      stderr: () => {},
    })
    return { engine: makeEngine(py), blobs }
  } finally {
    self.fetch = network
  }
}

let started: ReturnType<typeof start> | undefined

async function add({ numpy, kept }: Add) {
  let here = 0
  const blob =
    kept ??
    (await download(numpy, (n) => {
      here += n
      tell({ here, of: "numpy" })
    }))
  const data = await blob.arrayBuffer()
  const { engine } = await started!
  engine.addNumpy(data)
  return blob
}

self.onmessage = async ({ data }: MessageEvent<ToWorker>) => {
  if ("start" in data) {
    try {
      started = start(data)
      tell({ ready: (await started).blobs })
    } catch (err) {
      tell({ failed: String(err) })
    }
    return
  }
  if ("numpy" in data) {
    try {
      tell({ added: await add(data) })
    } catch (err) {
      tell({ missing: String(err) })
    }
    return
  }
  try {
    const { engine } = await started!
    tell({ id: data.id, reply: engine.run(data.ask, data.limit) })
  } catch (err) {
    // Python itself broke, for example because it ran out of memory.
    tell({ failed: String(err) })
  }
}
