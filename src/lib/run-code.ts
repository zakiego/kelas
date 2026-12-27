import type { WriteLang } from "@/lessons/types"
import { headersToJs } from "./cookie-lite"
import { FAIL_RUNTIME, faultOf, type Fault } from "./fault"
import { goToJs } from "./go-lite"
import { UI_RUNTIME } from "./ui-lite"

export type CallResult = { value?: unknown; error?: Fault }
export type RunResult =
  { ok: true; values: CallResult[] } | { ok: false; error: Fault }
type ScriptResult = { logs: string[]; error?: Fault }

const WORKER_SRC = `
const safe = (v) => { try { structuredClone(v); return v } catch { return String(v) } }
const msg = (e) => (e && e.fault) || { text: String((e && e.message) || e) }
const fmt = (v) => typeof v === "string" ? v : (() => { try { return JSON.stringify(v) ?? String(v) } catch { return String(v) } })()
self.onmessage = (e) => {
  const { id, mode, src, name, calls } = e.data
  if (mode === "script") {
    const logs = []
    const log = (...args) => logs.push(args.map(fmt).join(" "))
    const console = { log, info: log, warn: log, error: log }
    try { new Function("console", src)(console); self.postMessage({ id, logs }) }
    catch (err) { self.postMessage({ id, logs, error: msg(err) }) }
    return
  }
  let fn
  try { fn = new Function(src + "\\nreturn typeof " + name + " === 'function' ? " + name + " : undefined")() }
  catch (err) { self.postMessage({ id, ok: false, error: msg(err) }); return }
  if (typeof fn !== "function") { self.postMessage({ id, ok: false, error: { text: name + " is not defined" } }); return }
  const values = calls.map((args) => { try { return { value: safe(fn(...args)) } } catch (err) { return { error: msg(err) } } })
  self.postMessage({ id, ok: true, values })
}`

let worker: Worker | null = null
let seq = 0

function getWorker() {
  if (!worker) {
    const url = URL.createObjectURL(
      new Blob([WORKER_SRC], { type: "text/javascript" })
    )
    worker = new Worker(url)
  }
  return worker
}

// Runs user code off the main thread, so an infinite loop can't freeze the page.
function post<T>(message: object, timeoutMs: number, onTimeout: T): Promise<T> {
  return new Promise((resolve) => {
    const w = getWorker()
    const id = ++seq
    const onMessage = (e: MessageEvent) => {
      if (e.data.id !== id) return
      clearTimeout(timer)
      w.removeEventListener("message", onMessage)
      resolve(e.data)
    }
    const timer = setTimeout(() => {
      w.removeEventListener("message", onMessage)
      w.terminate()
      worker = null
      resolve(onTimeout)
    }, timeoutMs)
    w.addEventListener("message", onMessage)
    w.postMessage({ id, ...message })
  })
}

const stopped = (ms: number): Fault => ({
  key: "stopped",
  args: [String(ms / 1000)],
})

export function runFunction(
  src: string,
  name: string,
  calls: unknown[][],
  timeoutMs = 1000
) {
  return post<RunResult>({ mode: "fn", src, name, calls }, timeoutMs, {
    ok: false,
    error: stopped(timeoutMs),
  })
}

// Sucrase is the only part of the runner that isn't in the lesson's own file, because
// it's 45 KB and only TypeScript steps need it.
const SLOWEST = 30_000
const loadSucrase = () =>
  Promise.race([
    import("sucrase"),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Sucrase took too long")), SLOWEST)
    ),
  ])
type Sucrase = Awaited<ReturnType<typeof loadSucrase>>

const usesSucrase = (lang: WriteLang) => lang === "ts" || lang === "tsx"

// Starts the download when a step opens, so Run doesn't wait for it.
export function warmRunner(lang: WriteLang) {
  if (usesSucrase(lang)) void loadSucrase().catch(() => {})
}

function toJs(src: string, lang: WriteLang, sucrase?: Sucrase) {
  if (lang === "go") return goToJs(src)
  if (lang === "http") return headersToJs(src)
  if (!sucrase) return src
  const { transform } = sucrase
  if (lang === "ts") return transform(src, { transforms: ["typescript"] }).code
  const { code } = transform(src, {
    transforms: ["typescript", "jsx", "imports"],
    production: true,
  })
  return FAIL_RUNTIME + UI_RUNTIME + code
}

// `sim` is a step's own JavaScript, run after the learner's code. An error in the
// learner's code is in the result. This only rejects when the app itself failed.
export async function runScript(
  src: string,
  lang: WriteLang,
  sim = "",
  timeoutMs = 2000
) {
  // Outside the try, or a failed download would look like the learner's mistake.
  const sucrase = usesSucrase(lang) ? await loadSucrase() : undefined
  let js: string
  try {
    js = toJs(src, lang, sucrase)
  } catch (err) {
    return { logs: [], error: faultOf(err) } satisfies ScriptResult
  }
  return post<ScriptResult>(
    { mode: "script", src: `${js}\n${sim}` },
    timeoutMs,
    {
      logs: [],
      error: stopped(timeoutMs),
    }
  )
}
