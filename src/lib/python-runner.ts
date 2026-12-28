import { SIZES, startPython, type Part } from "./python-boot"
import type { PythonFileText, PythonRequest } from "./python-engine"
import type { Fault } from "./fault"

// Python in the browser: real CPython, compiled to WebAssembly by the Pyodide project.
// It's about 5 MB to download, so it starts when a lesson with Python opens and stays
// until the page closes. NumPy is 2 MB more, and only loads for a lesson that uses it.

export type PythonState =
  | { is: "off" }
  // What's on its way, and how much of it is here, from 0 to 1.
  | { is: "loading"; what: Part | "both"; part: number }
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

// What isn't usable yet, with the bytes that are here.
const coming = new Map<Part, number>()
// What this wait is about. It stays the same until nothing is on its way, so the
// percentage never goes back.
let asked: Part[] = []

function show() {
  if (!coming.size) {
    asked = []
    return set({ is: current ? "ready" : "off" })
  }
  const all = asked.reduce((n, of) => n + SIZES[of], 0)
  const here = asked.reduce((n, of) => n + (coming.get(of) ?? SIZES[of]), 0)
  set({
    is: "loading",
    what: asked.length > 1 ? "both" : asked[0],
    part: Math.min(1, here / all),
  })
}

function expect(of: Part, done: Promise<unknown>) {
  coming.set(of, 0)
  if (!asked.includes(of)) asked.push(of)
  show()
  const end = () => {
    coming.delete(of)
    show()
  }
  done.then(end, end)
}

type Started = ReturnType<typeof startPython> & { numpy?: Promise<void> }
let current: Started | undefined

function get(numpy: boolean) {
  if (!current) {
    const mine: Started = startPython((of, here) => {
      if (!coming.has(of)) return
      coming.set(of, here)
      show()
    })
    current = mine
    mine.python.catch(() => {
      if (current === mine) current = undefined
    })
    expect("python", mine.python)
  }
  const mine = current
  if (numpy && !mine.numpy) {
    const added = mine.addNumpy()
    mine.numpy = added
    added.catch(() => {
      if (mine.numpy === added) mine.numpy = undefined
    })
    expect("numpy", added)
  }
  return mine
}

// Starts the download when a lesson opens, so Run doesn't wait for it.
export function warmPython(numpy = false) {
  const mine = get(numpy)
  mine.python.catch(() => {})
}

async function ask(request: PythonRequest, limit: number, numpy: boolean) {
  const mine = get(numpy)
  // Held on to, because a download that fails is dropped so the next Run tries again.
  const { numpy: added } = mine
  const { ask: run } = await mine.python
  // Before the clock of the run starts, so a slow download is never the code's fault.
  if (numpy) await added
  const reply = await run(request, limit)
  if (reply) return reply
  // It had to be killed. A new one is ready by the next Run.
  if (current === mine) current = undefined
  warmPython(numpy)
  return { logs: [], stopped: true }
}

export type RunOptions = {
  limit?: number
  // Files the code can open or import.
  files?: PythonFileText[]
  // The step uses NumPy.
  numpy?: boolean
}

// Rejects when Python or NumPy can't be downloaded. A mistake in the learner's code is
// in the result.
export async function runPython(
  src: string,
  { limit = 2000, files, numpy = false }: RunOptions = {}
) {
  const { logs, error, stopped } = await ask(
    { mode: "run", src, files },
    limit,
    numpy
  )
  const fault: Fault | undefined = stopped
    ? { key: "stopped", args: [String(limit / 1000)] }
    : error && { python: error }
  return { logs, error: fault }
}

// What a chart asks of the code: a value for every spot, and the places it has been.
export type PythonDrawing = {
  line?: string
  walk?: string
  side?: string
  sides?: string
  says?: string
  cells?: string
  curves?: string
}

export async function drawPython(
  src: string,
  { line, walk, side, sides, says, cells, curves }: PythonDrawing,
  spots: number[] | number[][],
  { files, numpy = false }: RunOptions = {}
) {
  const { drawing } = await ask(
    {
      mode: "draw",
      src,
      files,
      line,
      walk,
      side,
      sides,
      says,
      cells,
      curves,
      spots,
    },
    2000,
    numpy
  )
  return drawing
}
