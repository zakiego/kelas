/// <reference lib="webworker" />
import type { loadPyodide } from "pyodide"
import {
  makeEngine,
  type PythonReply,
  type PythonRequest,
} from "./python-engine"
import type { PythonFiles } from "virtual:python-files"

export type ToWorker =
  | { start: PythonFiles; kept?: Record<string, Blob> }
  | { id: number; ask: PythonRequest; limit: number }
export type FromWorker =
  // How much is here, from 0 to 1.
  | { part: number }
  // The files travel back, so a worker that had to be killed starts again without the
  // network.
  | { ready: Record<string, Blob> }
  | { failed: string }
  | { id: number; reply: PythonReply }

const tell = (message: FromWorker) => postMessage(message)

// A connection that gives nothing for this long is gone.
const SILENCE = 20_000

async function download(files: PythonFiles, kept?: Record<string, Blob>) {
  if (kept) return kept
  const all = Object.values(files).reduce((n, f) => n + f.size, 0)
  let here = 0
  const got = await Promise.all(
    Object.entries(files).map(async ([name, { url, type }]) => {
      const stop = new AbortController()
      let timer = setTimeout(() => stop.abort(), SILENCE)
      const res = await fetch(url, { signal: stop.signal })
      if (!res.ok || !res.body) throw new Error(`${res.status} for ${name}`)
      const parts: BlobPart[] = []
      const reader = res.body.getReader()
      for (;;) {
        const { done, value } = await reader.read()
        clearTimeout(timer)
        if (done) break
        timer = setTimeout(() => stop.abort(), SILENCE)
        parts.push(value)
        here += value.length
        tell({ part: Math.min(1, here / all) })
      }
      return [name, new Blob(parts, { type })] as const
    })
  )
  return Object.fromEntries(got)
}

async function start(files: PythonFiles, kept?: Record<string, Blob>) {
  const blobs = await download(files, kept)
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
  // Pyodide asks for its two other files by address. They're here already.
  const network = self.fetch
  self.fetch = async (input) => {
    const name = String(input).endsWith(".wasm") ? "wasm" : "lib"
    return new Response(blobs[name], {
      headers: { "content-type": files[name].type },
    })
  }
  try {
    const py = await (loader.loadPyodide as typeof loadPyodide)({
      indexURL: "/python/",
      createPyodideModule: glue.default,
      // No packages. A lesson that needs one brings its own.
      lockFileContents: {
        info: {
          abi_version: "",
          arch: "wasm32",
          platform: "",
          python: "",
          version: "",
        },
        packages: {},
      },
      packageBaseUrl: "/python/",
      stdout: () => {},
      stderr: () => {},
    })
    return { engine: makeEngine(py), blobs }
  } finally {
    self.fetch = network
  }
}

let engine: ReturnType<typeof makeEngine> | undefined

self.onmessage = async ({ data }: MessageEvent<ToWorker>) => {
  if ("start" in data) {
    try {
      const made = await start(data.start, data.kept)
      engine = made.engine
      tell({ ready: made.blobs })
    } catch (err) {
      tell({ failed: String(err) })
    }
    return
  }
  try {
    tell({ id: data.id, reply: engine!(data.ask, data.limit) })
  } catch (err) {
    // Python itself broke, for example because it ran out of memory.
    tell({ failed: String(err) })
  }
}
