import type { Fault } from "./fault"
import { downloadOf, hasPart, sizeOf, startGo, type Go } from "./go-boot"
import type { GoFileText, GoReply } from "./go-engine"
import type { GoPack, GoPart } from "./go.worker"

// Go in the browser: the real compiler and linker of the Go project, compiled to
// WebAssembly by us (scripts/go/build.mjs). They're a big download, so it starts when a
// lesson with Go opens and stays until the page closes.

export type GoState =
  | { is: "off" }
  // How much of it is here, from 0 to 1, and how big the download is.
  | { is: "loading"; part: number; mb: number }
  | { is: "ready" }

let state: GoState = { is: "off" }
const listeners = new Set<() => void>()
const set = (next: GoState) => {
  state = next
  listeners.forEach((f) => f())
}
export const goState = () => state
export function watchGo(onChange: () => void) {
  listeners.add(onChange)
  return () => void listeners.delete(onChange)
}

// What isn't usable yet, with the bytes that are here, and what this wait is about.
// The second one stays until nothing is on its way, so the percentage never goes back.
const coming = new Map<GoPart, number>()
let asked: GoPart[] = []

function show() {
  if (!coming.size) {
    asked = []
    return set({ is: current ? "ready" : "off" })
  }
  const all = asked.reduce((n, of) => n + sizeOf(of), 0)
  const here = asked.reduce((n, of) => n + (coming.get(of) ?? sizeOf(of)), 0)
  set({
    is: "loading",
    part: Math.min(1, here / all),
    mb: Math.ceil(asked.reduce((n, of) => n + downloadOf(of), 0) / 1e6),
  })
}

let current: Go | undefined
const known = new WeakMap<Go, Set<GoPart>>()

// net/http needs what's in the pack for tests too.
const partsFor = (packs: readonly GoPack[]): GoPart[] => [
  "tool",
  "std",
  ...(packs.length ? (["test"] as const) : []),
  ...(packs.includes("http") ? (["http"] as const) : []),
]

async function get(packs: readonly GoPack[]) {
  current ??= startGo((of, here) => {
    if (!coming.has(of)) return
    coming.set(of, here)
    show()
  })
  const mine = current
  const seen = known.get(mine) ?? new Set()
  known.set(mine, seen)
  await Promise.all(
    partsFor(packs).map((of) => {
      const done = mine.ready(of)
      if (seen.has(of)) return done
      seen.add(of)
      // It's here already, and only has to get into a new worker.
      if (hasPart(of)) {
        done.catch(() => {
          if (current === mine) current = undefined
        })
        return done
      }
      coming.set(of, 0)
      if (!asked.includes(of)) asked.push(of)
      show()
      const end = () => {
        coming.delete(of)
        show()
      }
      done.then(end, () => {
        seen.delete(of)
        // Without these nothing works, so the next Run starts over.
        if ((of === "tool" || of === "std") && current === mine)
          current = undefined
        end()
      })
      return done
    })
  )
  return mine
}

// Starts the download when a lesson opens, so Run doesn't wait for it.
export const warmGo = (packs: readonly GoPack[] = []) =>
  void get(packs).catch(() => {})

export type GoRun = {
  packs?: readonly GoPack[]
  test?: boolean
  limit?: number
}

// The next Run gets a new worker, which is ready before anyone presses the button.
function rest(mine: Go, packs: readonly GoPack[]) {
  if (current !== mine || !mine.tired()) return
  current = undefined
  mine.end()
  warmGo(packs)
}

// Rejects when Go can't be downloaded. A mistake in the learner's code is in the
// result.
export async function runGo(
  files: GoFileText[],
  { packs = [], test, limit = 2000 }: GoRun = {}
): Promise<Omit<GoReply, "error"> & { error?: Fault }> {
  // Before the clock of the run starts, so a slow download is never the code's fault.
  const mine = await get(packs)
  const reply = await mine
    .ask({ do: "run", files, test }, limit)
    .catch((err) => {
      if (current === mine) current = undefined
      throw err
    })
  const stopped: Fault = { key: "stopped", args: [String(limit / 1000)] }
  if (!reply) {
    // It had to be killed. A new one is ready by the next Run.
    if (current === mine) current = undefined
    warmGo(packs)
    return { text: "", error: stopped }
  }
  rest(mine, packs)
  const { error, flood, ...more } = reply
  return { ...more, error: flood ? stopped : error && { go: error } }
}

// gofmt. Gives nothing when the code can't be read.
export async function formatGo(src: string) {
  const mine = await get([])
  const reply = await mine.ask({ do: "format", src }, 2000)
  rest(mine, [])
  return reply?.formatted
}
