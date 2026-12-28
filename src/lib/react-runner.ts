import { faultOf, type Fault } from "./fault"
import { fetchReact, type Half } from "./react-file"
import { SCRIPT_RUNNER } from "./script-runner"
import type { LiveChange, LiveEvent } from "./react/live"
import type { ReadyFile } from "./run-code"

// Runs React steps: real React in a worker, see src/lib/react. It's about 115 KB, so
// it's downloaded when a lesson with React opens.

const files = new Map<Half, Promise<string>>()
const getFile = (half: Half) => {
  const known =
    files.get(half) ??
    fetchReact(half).catch((err: unknown) => {
      files.delete(half)
      throw err
    })
  files.set(half, known)
  return known
}
// What a step needs next to React: the half that draws on a server, or ui-sdk.
export type Needs = { server: boolean; ui: boolean }
export const warmReact = (needs?: Needs) => {
  void getFile("browser").catch(() => {})
  if (needs?.server) void getFile("server").catch(() => {})
  if (needs?.ui) void getFile("ui").catch(() => {})
}
async function getMore({ server, ui }: Needs) {
  const [theirs, parts] = await Promise.all([
    server ? getFile("server") : undefined,
    ui ? getFile("ui") : undefined,
  ])
  return { server: theirs, ui: parts }
}

// A worker made from a data address has an origin of its own, not the app's. So the
// learner's code can't ask our server for anything as them, or read what the app keeps.
const newWorker = () =>
  new Worker(`data:text/javascript,${encodeURIComponent(SCRIPT_RUNNER)}`)

type Result = {
  logs: string[]
  error?: Fault
  pending?: boolean
  warnings?: string[]
}

let ready: Promise<Worker> | undefined
let last = 0

// Waits for the answer to one message. Nothing comes back when it takes too long.
function ask<T>(worker: Worker, message: object, limit: number) {
  return new Promise<T | undefined>((resolve, reject) => {
    const id = ++last
    const end = () => {
      clearTimeout(timer)
      worker.removeEventListener("message", onMessage)
      worker.removeEventListener("error", onError)
    }
    const onMessage = ({ data }: MessageEvent<{ id: number }>) => {
      if (data.id !== id) return
      end()
      resolve(data as T)
    }
    const onError = (e: ErrorEvent) => {
      end()
      reject(new Error(e.message || "The worker broke"))
    }
    const timer = setTimeout(() => {
      end()
      resolve(undefined)
    }, limit)
    worker.addEventListener("message", onMessage)
    worker.addEventListener("error", onError)
    worker.postMessage({ id, ...message })
  })
}

// Reading React takes a moment on a slow phone.
const START = 20_000

async function start() {
  const src = await getFile("browser")
  const worker = newWorker()
  const is = await ask(worker, { mode: "kit", src }, START).catch(() => null)
  if (is) return worker
  worker.terminate()
  throw new Error("React didn't start")
}

function getWorker() {
  ready ??= start().catch((err: unknown) => {
    ready = undefined
    throw err
  })
  return ready
}

// Rejects when React can't be downloaded. A mistake in the learner's code is in the
// result.
export async function runReact(
  files: Record<string, ReadyFile>,
  main: string,
  limit: number,
  needs: Needs
): Promise<Result> {
  const more = await getMore(needs)
  const worker = await getWorker()
  const message = { mode: "script", files, main, react: true, ...more }
  const result = await ask<Result>(worker, message, limit)
  if (result) return result
  worker.terminate()
  ready = undefined
  // Another one is ready by the next Run.
  void getWorker().catch(() => {})
  return { logs: [], error: { key: "stopped", args: [String(limit / 1000)] } }
}

export type LivePage = {
  send: (event: LiveEvent) => void
  close: () => void
}
type LiveMessage = { changes?: LiveChange[]; flaw?: Fault; pong?: number }

// How often a page in use is asked if it still answers, and how long it may take.
const BEAT = 1000
const PATIENCE = 3000

// Starts a component for someone to use, in a worker of its own.
export async function openLive(
  files: Record<string, ReadyFile>,
  main: string,
  needs: Needs,
  on: { changes: (all: LiveChange[]) => void; flaw: (fault: Fault) => void }
): Promise<LivePage> {
  const more = await getMore(needs)
  const worker = await start()
  let heard = performance.now()
  let beat = 0
  const close = () => {
    clearInterval(timer)
    worker.terminate()
  }
  const stop = (fault: Fault) => {
    close()
    on.flaw(fault)
  }
  const timer = setInterval(() => {
    // A page in the background gets few turns, and so does its worker.
    if (document.hidden) heard = performance.now()
    if (performance.now() - heard > PATIENCE)
      stop({ key: "stopped", args: [String(PATIENCE / 1000)] })
    else worker.postMessage({ ping: ++beat })
  }, BEAT)
  worker.addEventListener("message", ({ data }: MessageEvent<LiveMessage>) => {
    heard = performance.now()
    if (data.changes) on.changes(data.changes)
    if (!data.flaw) return
    if ("key" in data.flaw && data.flaw.key === "drawsForever") stop(data.flaw)
    else on.flaw(data.flaw)
  })
  worker.addEventListener("error", (e) => stop(faultOf(e)))
  worker.postMessage({ mode: "live", files, main, ...more })
  return { send: (event) => worker.postMessage({ event }), close }
}
