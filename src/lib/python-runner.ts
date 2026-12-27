import { startPython, type Ask } from "./python-boot"
import type { PythonRequest } from "./python-engine"
import type { Fault } from "./fault"

// Python in the browser: real CPython, compiled to WebAssembly by the Pyodide project.
// It's about 5 MB to download, so it starts when a lesson with Python opens and stays
// until the page closes.

export type PythonState =
  | { is: "off" }
  // How much of the download is here, from 0 to 1.
  | { is: "loading"; part: number }
  | { is: "ready" }

let state: PythonState = { is: "off" }
const listeners = new Set<() => void>()
const set = (next: PythonState) => {
  state = next
  listeners.forEach((f) => f())
}
export const pythonState = () => state
export function watchPython(onChange: () => void) {
  listeners.add(onChange)
  return () => void listeners.delete(onChange)
}

let python: Promise<Ask> | undefined

function get() {
  if (python) return python
  set({ is: "loading", part: 0 })
  const mine = startPython((part) => set({ is: "loading", part }))
  python = mine
  mine.then(
    () => set({ is: "ready" }),
    () => {
      if (python === mine) python = undefined
      set({ is: "off" })
    }
  )
  return mine
}

// Starts the download when a lesson opens, so Run doesn't wait for it.
export const warmPython = () => void get().catch(() => {})

async function ask(request: PythonRequest, limit: number) {
  const mine = get()
  const run = await mine
  const reply = await run(request, limit)
  if (reply) return reply
  // It had to be killed. A new one is ready by the next Run.
  if (python === mine) python = undefined
  warmPython()
  return { logs: [], stopped: true }
}

// Rejects when Python can't be downloaded. A mistake in the learner's code is in the
// result.
export async function runPython(src: string, limit = 2000) {
  const { logs, error, stopped } = await ask({ mode: "run", src }, limit)
  const fault: Fault | undefined = stopped
    ? { key: "stopped", args: [String(limit / 1000)] }
    : error && { python: error }
  return { logs, error: fault }
}

export async function drawPython(
  src: string,
  { line, walk }: { line: string; walk?: string },
  spots: number[]
) {
  const { drawing } = await ask({ mode: "draw", src, line, walk, spots }, 2000)
  return drawing
}
