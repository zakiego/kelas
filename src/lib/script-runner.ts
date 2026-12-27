import { TALLY } from "./tally"

// The worker that runs a learner's code. Promises and `await` are the browser's own,
// so microtasks run in the real order. Only the clock is ours: a timer's turn comes
// when everything before it is done, and the wait in between takes no time.
//
// It's a string, because it becomes a worker without a file of its own. So a release
// can never take it away.
// In a function of its own, or code that forgets to make a variable could find ours.
export const SCRIPT_RUNNER = String.raw`(() => {
// Bound, because a browser refuses its own functions on another object.
const native = { Promise, Date, setTimeout: self.setTimeout.bind(self), queueMicrotask: self.queueMicrotask.bind(self) }
const AsyncFunction = (async () => {}).constructor
const fault = (key, ...args) => Object.assign(new Error(key), { fault: { key, args } })
const msg = (e) => (e && e.fault) || { text: String((e && e.message) || e) }

// --- What console.log shows ---

const MARK = "\u0001"
// JSON has no undefined, NaN, errors, promises, sets or maps, and turns them into null
// or {}.
const plain = (v) =>
  v instanceof Error ? String(v)
  : v instanceof native.Promise ? "Promise"
  : typeof v === "function" ? "function"
  : v instanceof Set || v instanceof Map ? v.constructor.name + "(" + v.size + ") " + fmt([...v])
  : v === undefined || typeof v === "bigint" || (typeof v === "number" && !Number.isFinite(v)) ? String(v)
  : null
const fmt = (v) => {
  if (typeof v === "string") return v
  if (typeof v === "function") return String(v)
  const word = plain(v)
  if (word !== null) return word
  try {
    const json = JSON.stringify(v, (_, x) => { const w = plain(x); return w === null ? x : MARK + w + MARK })
    if (json === undefined) return String(v)
    return json.replace(/"\\u0001((?:[^"\\]|\\.)*?)\\u0001"/g, (_, w) => JSON.parse('"' + w + '"'))
  } catch { return String(v) }
}

// --- The clock ---

// Enough for any lesson. Past it, something repeats forever.
const MAX_TURNS = 10000
// Reading the clock takes a hundredth of a millisecond, so code that only waits for
// the time to pass still gets there.
const READ = 0.01
let start = 0, passed = 0, timers = [], lastId = 0, depth = 0
const now = () => { passed += READ; return start + Math.floor(passed) }
const resetClock = () => { start = native.Date.now(); passed = 0; timers = []; lastId = 0; depth = 0 }

const add = (id, fn, ms, args, repeats) => {
  let wait = Math.max(0, Math.trunc(Number(ms)) || 0)
  // Browsers slow down timers that keep starting timers.
  if (depth > 5) wait = Math.max(wait, 4)
  timers.push({ id, fn, args, at: passed + wait, depth: depth + 1, every: repeats ? ms : null })
  return id
}
let stopped
const clear = (id) => { stopped = id; timers = timers.filter((t) => t.id !== id) }
// Takes out the timer whose turn it is. Two for the same moment go in the order they
// were set.
const due = () => {
  const next = timers.reduce((a, b) => (b.at < a.at ? b : a), timers[0])
  if (next) timers.splice(timers.indexOf(next), 1)
  return next
}

self.setTimeout = (fn, ms, ...args) => add(++lastId, fn, ms, args, false)
self.setInterval = (fn, ms, ...args) => add(++lastId, fn, ms, args, true)
self.clearTimeout = self.clearInterval = clear
performance.now = () => now() - start
// Everything else about a date is the real thing.
self.Date = new Proxy(native.Date, {
  construct: (T, args, self_) => Reflect.construct(T, args.length ? args : [now()], self_ === self.Date ? T : self_),
  apply: (T) => new T(now()).toString(),
  get: (T, key) => (key === "now" ? now : T[key]),
})

// --- Promises that never settle ---

// The promises made with new Promise that nobody resolved or rejected yet. They're
// the browser's own promises. A subclass would change the order things run in.
let open = new Set()
const statics = new Map()
self.Promise = new Proxy(native.Promise, {
  construct: (T, [work], self_) => {
    const Made = self_ === self.Promise ? T : self_
    if (typeof work !== "function") return Reflect.construct(T, [work], Made)
    const mine = {}, all = open
    all.add(mine)
    const settle = (f) => (v) => { all.delete(mine); f(v) }
    return Reflect.construct(T, [(yes, no) => {
      try { work(settle(yes), settle(no)) } catch (e) { all.delete(mine); throw e }
    }], Made)
  },
  get: (T, key) => {
    const v = T[key]
    if (typeof v !== "function") return v
    if (!statics.has(key)) statics.set(key, v.bind(T))
    return statics.get(key)
  },
})

// --- Counting steps ---
${TALLY}
// --- Running a script ---

let fail = () => {}
let lost = new Map()
self.addEventListener("unhandledrejection", (e) => { e.preventDefault(); lost.set(e.promise, e.reason) })
// Someone caught it after all, only later.
self.addEventListener("rejectionhandled", (e) => { lost.delete(e.promise) })
self.queueMicrotask = (fn) => typeof fn !== "function" ? native.queueMicrotask(fn)
  : native.queueMicrotask(() => { try { fn() } catch (e) { fail(e) } })

// A task of the browser's own. By the time it runs, all microtasks are done.
const channel = new MessageChannel()
let turn = () => {}
channel.port1.onmessage = () => turn()
const soon = (fn) => { turn = fn; channel.port2.postMessage(0) }

// Await works at the top, like in a module. In the wrong function it's a mistake
// every browser words differently, so it gets a message of ours.
const compile = (src, names, top = true) => {
  try { return new Function(...names, src) }
  catch (err) {
    if (!/\bawait\b/.test(src)) throw err
    let real = err
    if (top) try { return new AsyncFunction(...names, src) } catch (e) { real = e }
    try { new Function(...names, src.replace(/\bawait\b/g, "")) } catch { throw real }
    throw fault("awaitOutside")
  }
}

// The files of a step. Each one runs once, when the first file asks for it.
const linker = (files, console) => {
  const made = new Map(), ready = new Set()
  const get = (from) => {
    const name = from.replace(/^\.\//, "")
    if ((!from.startsWith("./") && from !== "vitest") || !Object.hasOwn(files, name)) throw fault("noFile", from)
    if (!made.has(name)) {
      const exports = {}
      made.set(name, exports)
      run(name, exports, false)
      ready.add(name)
    }
    return [made.get(name), ready.has(name), name]
  }
  const run = (name, exports, top) => {
    const { src, imports } = files[name]
    // What a browser does before a file runs: load the others, and check their names.
    for (const { from, names } of imports) {
      const [has, done, file] = get(from)
      const missing = done && names.find((n) => !(n in has))
      if (missing) throw fault("noExport", missing, file)
    }
    return compile(src, ["require", "exports", "console"], top)((from) => get(from)[0], exports, console)
  }
  return { run: (name) => run(name, {}, true), tests: () => made.get("vitest")?.$run() }
}

// With a "most", the steps are counted, and the code stops when it takes more of them.
const runScript = ({ id, src, files, most }) => {
  resetClock()
  lost = new Map()
  open = new Set()
  const logs = []
  let error, tests, waiting = false, turns = 0
  const tally = most ? makeTally(most) : null
  // Too many steps isn't an error of its own. The count says it.
  fail = (e) => { if (!tally?.stopped(e)) error ??= msg(e) }
  const log = (...args) => { logs.push(args.map(fmt).join(" ")) }
  const console = { log, info: log, warn: log, error: log }

  const finish = () => {
    if (!error && lost.size) {
      const [reason] = lost.values()
      // An expect that failed after its test was over.
      error = reason?.fault ? { key: "testLate", args: [] } : { key: "unhandled", args: [String(reason?.message ?? reason)] }
    }
    if (!error && waiting) error = { key: "neverSettles", args: [] }
    self.postMessage({ id, logs, error, pending: open.size > 0, tests, ...(tally && { steps: tally.report() }) })
  }
  const next = () => {
    const t = due()
    // The browser tells about promises nobody caught in a task of its own.
    if (!t) return native.setTimeout(() => soon(finish), 0)
    if (++turns > MAX_TURNS) {
      logs.length = Math.min(logs.length, 50)
      fail(fault("timersForever"))
      return finish()
    }
    passed = Math.max(passed, t.at)
    depth = t.depth
    stopped = undefined
    // A browser calls it with the window as "this", never with our timer.
    try { if (typeof t.fn === "function") t.fn.apply(self, t.args) } catch (e) { fail(e) }
    if (t.every !== null && stopped !== t.id) add(t.id, t.fn, t.every, t.args, true)
    depth = 0
    soon(next)
  }

  try {
    const linked = files && linker(files, console)
    let out = linked ? linked.run("main.js") : compile(src, ["console", ...(tally ? ["$steps"] : [])])(console, tally)
    // The file with the tests only says what they are. They run once it's done.
    if (linked && Object.hasOwn(files, "vitest"))
      out = (async (loaded) => { await loaded; tests = (await linked.tests()) ?? [] })(out)
    // Only a script that waits at the top gives back a promise of ours.
    if (out instanceof native.Promise) {
      waiting = true
      native.Promise.prototype.then.call(out, () => { waiting = false }, (e) => { waiting = false; fail(e) })
    }
  } catch (e) { fail(e) }
  soon(next)
}

// --- Calling one function with many values, for the drawings ---

const safe = (v) => { try { structuredClone(v); return v } catch { return String(v) } }
const runFunction = ({ id, src, name, calls }) => {
  resetClock()
  let fn
  try { fn = new Function(src + "\nreturn typeof " + name + " === 'function' ? " + name + " : undefined")() }
  catch (err) { self.postMessage({ id, ok: false, error: msg(err) }); return }
  if (typeof fn !== "function") { self.postMessage({ id, ok: false, error: { text: name + " is not defined" } }); return }
  const values = calls.map((args) => { try { return { value: safe(fn(...args)) } } catch (err) { return { error: msg(err) } } })
  self.postMessage({ id, ok: true, values })
}

self.onmessage = (e) => (e.data.mode === "script" ? runScript(e.data) : runFunction(e.data))
})()`
