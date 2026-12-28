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
const native = { Promise, Date, setTimeout: self.setTimeout.bind(self), clearTimeout: self.clearTimeout.bind(self), setInterval: self.setInterval.bind(self), clearInterval: self.clearInterval.bind(self), queueMicrotask: self.queueMicrotask.bind(self) }
const AsyncFunction = (async () => {}).constructor
// A React step brings a file of its own, see src/lib/react.
let kit
const fault = (key, ...args) => Object.assign(new Error(key), { fault: { key, args } })
// Two ways a loop or a function without an end shows itself. Every browser words them
// in its own way.
const ENDLESS = [[/call stack|too much recursion/i, "tooDeep"], [/invalid array length|array buffer allocation|out of memory/i, "tooLong"]]
const msg = (e) => {
  if (e && e.fault) return e.fault
  const text = String((e && e.message) || e)
  const [, key] = ENDLESS.find(([re]) => re.test(text)) || []
  return key ? { key, args: [] } : { text }
}
// What React and a frozen state say, in words for somebody who just started. The state
// is frozen in src/lib/react/stage.ts.
const REACT = [
  [/not extensible|[Cc]annot assign to read only property|(?:Cannot|Unable to) delete property/, "changedState"],
  [/^Objects are not valid as a React child \(found: (?:object with keys )?(.+?)\)/, "objectChild"],
  [/^Too many re-renders/, "drawsItself"],
]
const reactMsg = (e) => {
  const said = msg(e)
  for (const [match, key] of REACT) {
    const found = match.exec(said.text ?? "")
    if (found) return { key, args: found.slice(1) }
  }
  return said
}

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
const resetClock = () => { ownClock(); ownNow = undefined; start = native.Date.now(); passed = 0; timers = []; lastId = 0; depth = 0 }

// Work that's in line right after what's waiting now, like React's own.
const task = (fn) => { timers.push({ id: ++lastId, fn, args: [], at: passed, depth: 0, every: null, task: true }) }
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

const clock = {
  setTimeout: (fn, ms, ...args) => add(++lastId, fn, ms, args, false),
  setInterval: (fn, ms, ...args) => add(++lastId, fn, ms, args, true),
  clearTimeout: clear,
  clearInterval: clear,
}
// Again before every run, because a test can swap the clock and break before it puts
// it back.
const ownClock = () => { Object.assign(self, clock) }
ownClock()
performance.now = () => now() - start
// Everything else about a date is the real thing. A test may put its own Date.now there,
// like vi.spyOn does, and that never reaches the real one.
let ownNow
clock.Date = self.Date = new Proxy(native.Date, {
  construct: (T, args, self_) => Reflect.construct(T, args.length ? args : [now()], self_ === clock.Date ? T : self_),
  apply: (T) => new T(now()).toString(),
  get: (T, key) => (key === "now" ? (ownNow ?? now) : T[key]),
  set: (T, key, v) => { if (key === "now") ownNow = v; else T[key] = v; return true },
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

// --- Bodies being read ---

// The browser reads a body on its own time, not on our clock. Without this the code
// would look done while it's still waiting for one.
let reading = { now: 0 }
for (const { prototype: at } of [self.Request, self.Response].filter(Boolean))
  for (const name of ["text", "json", "arrayBuffer", "blob", "formData", "bytes"]) {
    const read = at[name]
    if (!read) continue
    at[name] = function (...args) {
      const mine = reading
      mine.now++
      return read.apply(this, args).then(
        (v) => { mine.now--; return v },
        (e) => { mine.now--; throw e }
      )
    }
  }
// A body that waits for a timer of ours would never come otherwise.
const MOST_LOOKS = 100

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
// Outside are the ones that aren't a file of the step, like "react".
const linker = (files, console, outside, extra = {}) => {
  const made = new Map(), ready = new Set()
  const get = (from) => {
    const theirs = outside && !from.startsWith("./") && outside(from)
    if (theirs) return [theirs, true, from]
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
    return compile(src, ["require", "exports", "console", ...Object.keys(extra)], top)((from) => get(from)[0], exports, console, ...Object.values(extra))
  }
  return { run: (name) => run(name, {}, true), tests: () => made.get("vitest")?.$run() }
}

// Many more times than any lesson draws for one press.
const MAX_DRAWS = 300
// React fills in what's wrong with %s, and ends with where it was.
const warningsOf = (list) => {
  const log = () => {}
  const add = (text, ...args) => {
    const said = String(text).replace(/%[sdo]/g, () => String(args.shift() ?? ""))
    const short = said.split(/\n\s*at |\s*See https?:/)[0].replace(/\s+/g, " ").trim()
    if (short && !list.includes(short)) list.push(short)
  }
  return { log, info: log, debug: log, warn: add, error: add }
}
// Runs React's file from the start, so nothing of the run before is left.
const startKit = (host) => {
  self.$host = host
  return kit()
}

// With a "most", the steps are counted, and the code stops when it takes more of them.
const runScript = ({ id, src, files, most, main = "main.js", react, server, ui }) => {
  Object.assign(self, { $server: server, $ui: ui })
  resetClock()
  lost = new Map()
  open = new Set()
  reading = { now: 0 }
  const logs = []
  let error, tests, waiting = false, turns = 0, settled = [], draws = 0, over = false, looks = 0
  const tally = most ? makeTally(most) : null
  // Too many steps isn't an error of its own. The count says it.
  const say = react ? reactMsg : msg
  fail = (e) => { if (!tally?.stopped(e)) error ??= say(e) }
  const log = (...args) => { logs.push(args.map(fmt).join(" ")) }
  const console = { log, info: log, warn: log, error: log }

  const warnings = []
  const host = {
    careful: true,
    task,
    fail: (...args) => { throw fault(...args) },
    flawed: (e) => fail(e),
    check: () => { if (error) throw fault("stop") },
    settle: () => new native.Promise((done) => { draws = 0; settled.push(done) }),
    wait: (ms) => new native.Promise((done) => add(++lastId, done, ms, [], false)),
    drawn: () => { if (++draws > MAX_DRAWS) fail(fault("drawsForever")) },
    tell: { warnings, console: warningsOf(warnings) },
    Promise: native.Promise,
  }

  const finish = () => {
    if (!error && lost.size) {
      const [reason] = lost.values()
      // An expect that failed after its test was over.
      error = reason?.fault ? { key: "testLate", args: [] } : { key: "unhandled", args: [String(reason?.message ?? reason)] }
    }
    if (!error && waiting) error = { key: "neverSettles", args: [] }
    self.postMessage({ id, logs, error, pending: open.size > 0, tests, ...(tally && { steps: tally.report() }), ...(react && { warnings }) })
  }
  const next = () => {
    // Nothing more can come of a page that never stops drawing. And when the step is
    // done with it, a clock on it would tick forever.
    if (draws > MAX_DRAWS || over) return finish()
    if (settled.length && !timers.some((t) => t.task)) {
      const all = settled
      settled = []
      all.forEach((done) => done())
      return soon(next)
    }
    // It comes before any timer, like it nearly always does in a browser.
    if (!reading.now) looks = 0
    else if (looks++ < MOST_LOOKS) return native.setTimeout(() => soon(next), 0)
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
    const own = react && startKit(host)
    const linked = files && linker(files, console, own?.modules, own && { $mount: own.mount, $react: { ...own, now: () => Math.round(passed) } })
    let out = linked ? linked.run(main) : compile(src, ["console", ...(tally ? ["$steps"] : [])])(console, tally)
    // The file with the tests only says what they are. They run once it's done.
    if (linked && Object.hasOwn(files, "vitest"))
      out = (async (loaded) => { await loaded; tests = (await linked.tests()) ?? [] })(out)
    // Only a script that waits at the top gives back a promise of ours.
    if (out instanceof native.Promise) {
      waiting = true
      native.Promise.prototype.then.call(out, () => { waiting = false; over = !!react }, (e) => { waiting = false; fail(e) })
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

// --- A component someone uses for real ---

// On the clock on the wall, because a person is looking.
const runLive = ({ files, main, server, ui }) => {
  Object.assign(self, { $server: server, $ui: ui })
  const { setTimeout, setInterval, clearTimeout, clearInterval, Promise, Date, queueMicrotask } = native
  Object.assign(self, { setTimeout, setInterval, clearTimeout, clearInterval, Promise, Date, queueMicrotask })
  delete performance.now
  const send = (m) => self.postMessage(m)
  const flawed = (e) => send({ flaw: reactMsg(e) })
  let draws = 0, since = 0
  const host = {
    careful: false,
    flawed,
    settle: () => new Promise((done) => setTimeout(done, 0)),
    wait: (ms) => new Promise((done) => setTimeout(done, ms)),
    fail: (...args) => { throw fault(...args) },
    check: () => {},
    drawn: () => {
      const at = performance.now()
      if (at - since > 1000) { since = at; draws = 0 }
      // The app stops the worker when it hears this.
      if (++draws > MAX_DRAWS) flawed(fault("drawsForever"))
    },
    tell: { warnings: [], console: warningsOf([]) },
    Promise: native.Promise,
  }
  self.addEventListener("unhandledrejection", (e) => flawed(e.reason))
  try {
    const own = startKit(host)
    const tell = own.live((changes) => send({ changes }))
    self.onmessage = (e) => (e.data.ping ? send({ pong: e.data.ping }) : tell(e.data.event))
    const done = linker(files, warningsOf([]), own.modules, { $mount: own.mount, $react: own }).run(main)
    if (done instanceof Promise) done.catch(flawed)
  } catch (e) { flawed(e) }
}

const MODES = {
  script: runScript,
  fn: runFunction,
  live: runLive,
  // React's file, as text. Compiled once and run for every program.
  kit: ({ id, src }) => { kit = new Function(src); self.postMessage({ id, ready: true }) },
}
self.onmessage = (e) => MODES[e.data.mode](e.data)
})()`
