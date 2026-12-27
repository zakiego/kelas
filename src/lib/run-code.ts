import type { WriteLang } from "@/lessons/types"
import { headersToJs } from "./cookie-lite"
import { lex } from "./code-tokens"
import { fail, FAIL_RUNTIME, faultOf, type Fault } from "./fault"
import { goToJs } from "./go-lite"
import { SCRIPT_RUNNER } from "./script-runner"
import { UI_RUNTIME } from "./ui-lite"
import { runReact, warmReact } from "./react-runner"
import { messagesToJs, WEB_RUNTIME } from "./web-lite"

export type CallResult = { value?: unknown; error?: Fault }
export type RunResult =
  { ok: true; values: CallResult[] } | { ok: false; error: Fault }
type ScriptResult = {
  logs: string[]
  error?: Fault
  // A promise was made that nothing resolved. That's only a mistake when the output
  // is wrong too.
  pending?: boolean
  // Only when they were counted.
  steps?: Steps
  // What React said was wrong, though the code runs.
  warnings?: string[]
}
export type Steps = {
  count: number
  // It took more than MOST_STEPS and was stopped there.
  over: boolean
  // The built-in that more than half of them were in. "copy" is for three dots and
  // for making a new Set, Map or array out of a list.
  mostly?: { name: string; count: number }
}
// The files of a step by name. It starts with main.js.
export type Files = Record<string, string>

let worker: Worker | null = null
let seq = 0

function getWorker() {
  if (!worker) {
    const url = URL.createObjectURL(
      new Blob([SCRIPT_RUNNER], { type: "text/javascript" })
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
// it's 45 KB and only TypeScript steps and steps with more than one file need it.
const SLOWEST = 30_000
const loadSucrase = () =>
  Promise.race([
    import("sucrase"),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Sucrase took too long")), SLOWEST)
    ),
  ])
type Sucrase = Awaited<ReturnType<typeof loadSucrase>>

const usesSucrase = (lang: WriteLang) =>
  lang === "ts" || lang === "tsx" || lang === "jsx"

// Starts the download when a step opens, so Run doesn't wait for it.
export function warmRunner(lang: WriteLang, files = false) {
  if (files || usesSucrase(lang)) void loadSucrase().catch(() => {})
  if (lang === "jsx") warmReact()
}

// Python doesn't come through here, see python-runner.ts.
function toJs(src: string, lang: WriteLang, sucrase?: Sucrase, web?: string) {
  if (lang === "go") return goToJs(src)
  // Without `web` a step is only about where a cookie goes.
  if (lang === "http")
    return web === undefined
      ? headersToJs(src)
      : FAIL_RUNTIME + messagesToJs(src, web)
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
  timeoutMs = 2000,
  web?: string
) {
  // Outside the try, or a failed download would look like the learner's mistake.
  const sucrase = usesSucrase(lang) ? await loadSucrase() : undefined
  let js: string
  try {
    js = toJs(src, lang, sucrase, web)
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

// Steps are counted on a program where taking too many is the point, so it needs an
// end that's the same on every device. A phone gets here well within the two seconds.
export const MOST_STEPS = 1_000_000

const loadCounter = () =>
  Promise.race([
    Promise.all([import("acorn"), import("./count-steps")]),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("The counter took too long")), SLOWEST)
    ),
  ])
export const warmCounter = () => void loadCounter().catch(() => {})

// Runs a js program and counts its steps. What `data` does is free.
export async function runCounted(data: string, src: string, timeoutMs = 2000) {
  const [acorn, { markSteps }] = await loadCounter()
  const start = `"use strict"\n${data}\n`
  const whole = start + src
  return post<ScriptResult>(
    {
      mode: "script",
      src: markSteps(acorn, whole, start.length) ?? whole,
      most: MOST_STEPS,
    },
    timeoutMs,
    { logs: [], error: stopped(timeoutMs) }
  )
}

const IMPORT =
  /\bimport\s+(?:([\w$]+)\s*,?\s*)?(?:\{([^}]*)\}\s*)?from\s*["']([^"']+)["']/g

// Which names a file asks for from which other file. The worker checks them before
// the file runs, like a browser does.
const importsOf = (src: string) =>
  [...src.matchAll(IMPORT)].map(([, whole, list = "", from]) => ({
    from,
    names: [
      ...(whole ? ["default"] : []),
      ...list
        .split(",")
        .map((n) => n.trim().split(/\s+as\s+/)[0])
        .filter(Boolean),
    ],
  }))

// A file the worker can link: its imports are calls, and it knows their names.
export type ReadyFile = { src: string; imports: ReturnType<typeof importsOf> }

const APP = "App.jsx"

// Sucrase doesn't mind a <p> that ends with </div>. React's own tools do.
function checkTags(src: string) {
  const open: string[] = []
  const toks = lex(src, "jsx").filter((t) => t.t !== "com")
  for (const [i, t] of toks.entries()) {
    const next = toks.at(i + 1)
    const name = next?.t === "tag" ? next.v : ""
    if (t.v === "/>" && t.t === "op") open.pop()
    if (t.t !== "op" || (name === "" && next?.v !== ">")) continue
    // `<>` and `</>` have no name.
    if (t.v === "<" && isTag(toks, i)) open.push(name)
    if (t.v !== "</") continue
    const was = open.pop()
    if (was === undefined) fail("tagExtra", name)
    if (was !== name) fail("tagMismatch", was, name)
  }
  const left = open.pop()
  if (left !== undefined) fail("tagOpen", left)
}
// `a < b` has a value in front of it.
const isTag = (toks: ReturnType<typeof lex>, i: number) => {
  const next = toks[i + 1]
  return next.t === "tag" || (next.v === ">" && next.s === toks[i].e)
}

// The files of a React step. `end` is the step's own JavaScript, which runs after the
// learner's code and shows the component. A mistake in the code is thrown.
export async function readyReact(src: string, given: Files, end: string) {
  const { transform } = await loadSucrase()
  const ready: Record<string, ReadyFile> = {}
  try {
    checkTags(src)
    for (const [name, text] of Object.entries({ ...given, [APP]: src })) {
      const { code } = transform(text, {
        transforms: ["jsx", "imports"],
        jsxRuntime: "automatic",
        production: true,
        disableESTransforms: true,
      })
      ready[name] = { src: code, imports: importsOf(text) }
    }
  } catch (err) {
    return { error: faultOf(err) }
  }
  ready[APP].src = `${FAIL_RUNTIME}${ready[APP].src}\n${end}`
  return { files: ready, main: APP }
}

export async function runComponent(
  src: string,
  given: Files,
  sim: string,
  web?: string,
  timeoutMs = 2000
): Promise<ScriptResult> {
  // The same small web that http steps have, so `fetch` gets an answer.
  const start = web === undefined ? "" : `${WEB_RUNTIME}\n${web}\n`
  const made = await readyReact(src, given, sim)
  if (made.error) return { logs: [], error: made.error }
  made.files[APP].src = start + made.files[APP].src
  const res = await runReact(made.files, made.main, timeoutMs)
  if (res.error && "text" in res.error)
    res.error.text = ownNames(res.error.text)
  return res
}

// Runs main.js, which can import from the other files.
export async function runFiles(files: Files, timeoutMs = 2000) {
  const { transform } = await loadSucrase()
  const ready: Record<string, ReadyFile> = {}
  for (const [name, src] of Object.entries(files)) {
    try {
      const { code } = transform(src, {
        transforms: ["imports"],
        disableESTransforms: true,
      })
      ready[name] = { src: code, imports: importsOf(src) }
    } catch (err) {
      return { logs: [], error: faultOf(err) } satisfies ScriptResult
    }
  }
  const res = await post<ScriptResult>(
    { mode: "script", files: ready },
    timeoutMs,
    { logs: [], error: stopped(timeoutMs) }
  )
  if (res.error && "text" in res.error)
    res.error.text = ownNames(res.error.text)
  return res
}

// Sucrase calls an imported `total` `_pricesjs.total`, and errors say that name.
const ownNames = (text: string) =>
  text
    .replace(/\(0 , (_\w+\.\w+)\)/g, "$1")
    .replace(/\b_(?:\w+js|react)\d*\.(\w+)(?:\.call\b)?/g, "$1")
