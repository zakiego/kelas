// Stands in for Vitest in a step with tests: `import { expect, test } from "vitest"`.
// It has the part of it that the lessons use, with the same names and answers, so a
// test from a lesson also runs in a real project. It's a file of the step for the
// worker, see `runFiles`. What went wrong travels as a key, like every other mistake.
export const TEST_RUNTIME = String.raw`
const told = (key, ...args) => Object.assign(new Error(key), { fault: { key, args: args.map(String) } })
const show = (v) => {
  if (v?.$fits) return v.$name
  if (typeof v === "function") return v.name || "function"
  if (v instanceof Error) return v.name + ": " + v.message
  if (v instanceof Promise) return "Promise"
  if (v instanceof Map || v instanceof Set) return v.constructor.name + " " + show([...v])
  if (Array.isArray(v)) return "[" + v.map(show).join(", ") + "]"
  if (v && typeof v === "object" && !(v instanceof Date))
    return "{ " + Object.entries(v).map(([k, x]) => k + ": " + show(x)).join(", ") + " }"
  if (Object.is(v, -0)) return "-0"
  return v === undefined || typeof v === "number" || typeof v === "bigint" ? String(v) : JSON.stringify(v)
}

// Alike on the inside. A field that's undefined is as good as one that isn't there,
// unless it has to be strict.
const same = (a, b, strict = false) => {
  if (b?.$fits) return b.$fits(a)
  if (a?.$fits) return a.$fits(b)
  if (Object.is(a, b)) return true
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false
  if (Array.isArray(a) !== Array.isArray(b)) return false
  if (strict && a.constructor !== b.constructor) return false
  if (a instanceof Date || b instanceof Date) return a instanceof Date && b instanceof Date && +a === +b
  if (a instanceof RegExp || b instanceof RegExp) return String(a) === String(b)
  if (a instanceof Error || b instanceof Error) return a.name === b.name && a.message === b.message
  if (a instanceof Map || a instanceof Set) {
    const other = b.constructor === a.constructor ? [...b] : []
    return other.length === a.size && [...a].every((x) => other.some((y) => same(x, y, strict)))
  }
  const keys = (o) => Object.keys(o).filter((k) => strict || o[k] !== undefined)
  const mine = keys(a)
  if (Array.isArray(a) && a.length !== b.length) return false
  return mine.length === keys(b).length && mine.every((k) => k in b && same(a[k], b[k], strict))
}
const partly = (got, want) => !!want && !want.$fits && typeof want === "object" && !Array.isArray(want)
  ? !!got && Object.keys(want).every((k) => partly(got[k], want[k]))
  : same(got, want)
const at = (got, path) => (Array.isArray(path) ? path : String(path).split(".")).reduce((v, k) => v?.[k], got)

// Each one says whether it fits, and what to call what it wanted.
const CHECKS = {
  toBe: [(got, want) => Object.is(got, want)],
  toEqual: [same],
  toStrictEqual: [(got, want) => same(got, want, true)],
  toMatchObject: [partly],
  toBeInstanceOf: [(got, T) => got instanceof T],
  toHaveProperty: [(got, path, ...want) => (want.length ? same(at(got, path), want[0]) : at(got, path) !== undefined), null, "testIn"],
  toContain: [(got, want) => (typeof got === "string" ? got.includes(want) : [...got].includes(want)), null, "testIn"],
  toContainEqual: [(got, want) => [...got].some((x) => same(x, want)), null, "testIn"],
  toHaveLength: [(got, n) => got?.length === n, (n) => "length " + n],
  toMatch: [(got, want) => (want instanceof RegExp ? want.test(got) : got.includes(want)), null, "testIn"],
  toBeUndefined: [(got) => got === undefined, () => "undefined"],
  toBeDefined: [(got) => got !== undefined, () => "defined"],
  toBeNull: [(got) => got === null, () => "null"],
  toBeNaN: [(got) => Number.isNaN(got), () => "NaN"],
  toBeTruthy: [(got) => !!got, () => "truthy"],
  toBeFalsy: [(got) => !got, () => "falsy"],
  toBeGreaterThan: [(got, n) => got > n, (n) => "> " + n],
  toBeGreaterThanOrEqual: [(got, n) => got >= n, (n) => ">= " + n],
  toBeLessThan: [(got, n) => got < n, (n) => "< " + n],
  toBeLessThanOrEqual: [(got, n) => got <= n, (n) => "<= " + n],
  toBeCloseTo: [(got, want, digits = 2) => Math.abs(got - want) < 10 ** -digits / 2],
}

// What a function from vi.fn() was called with.
const list = (args) => args.map(show).join(", ")
const CALLS = {
  toHaveBeenCalled: (calls) => [calls.length > 0, "testCalled"],
  toHaveBeenCalledOnce: (calls) => [calls.length === 1, "testCalls", 1, calls.length],
  toHaveBeenCalledTimes: (calls, n) => [calls.length === n, "testCalls", n, calls.length],
  toHaveBeenCalledWith: (calls, ...want) => [calls.some((c) => same(c, want)), "testCalledWith", list(want), calls.map((c) => "(" + list(c) + ")").join(" ")],
  toHaveBeenCalledExactlyOnceWith: (calls, ...want) => [calls.length === 1 && same(calls[0], want), "testCalledWith", list(want), calls.map((c) => "(" + list(c) + ")").join(" ")],
  toHaveBeenLastCalledWith: (calls, ...want) => [calls.length > 0 && same(calls.at(-1), want), "testCalledWith", list(want), calls.length ? "(" + list(calls.at(-1)) + ")" : ""],
  toHaveBeenNthCalledWith: (calls, n, ...want) => [calls.length >= n && same(calls[n - 1], want), "testCalledWith", list(want), calls.length >= n ? "(" + list(calls[n - 1]) + ")" : ""],
}

// These only take numbers, also behind .not.
const NUMBERS = /^toBe(?:Greater|Less|Close)/

const fits = (error, want) => {
  const message = String(error?.message ?? error)
  if (want === undefined) return true
  if (want instanceof RegExp) return want.test(message)
  if (typeof want === "function") return error instanceof want
  return want instanceof Error ? same(error, want) : message.includes(want)
}
const threw = (not, thrown, want) => {
  if (!thrown) { if (!not) throw told("testNoError"); return }
  const [error] = thrown
  if (fits(error, want) === not)
    throw not ? told("testError", String(error?.message ?? error))
      : told("testWants", show(want), show(want instanceof Error ? error : String(error?.message ?? error)))
}

// How many times something was compared, for expect.assertions().
let count = 0, wanted = null

const checks = (got, not) => new Proxy({}, {
  get: (_, name) => {
    if (typeof name !== "string" || name === "then") return undefined
    if (name === "not") return checks(got, !not)
    if (name === "resolves" || name === "rejects")
      return new Proxy({}, { get: (_, next) => next === "not" ? later(got, name, !not) : later(got, name, not)[next] })
    if (name === "toThrow" || name === "toThrowError") return (want) => {
      count++
      if (typeof got !== "function") throw told("testNeedsFunction")
      let thrown
      try { got() } catch (e) { thrown = [e] }
      threw(not, thrown, want)
    }
    if (Object.hasOwn(CALLS, name)) return (...args) => {
      count++
      if (!got?.mock?.calls) throw told("testNotMock", show(got))
      const [ok, key, ...said] = CALLS[name](got.mock.calls, ...args)
      if (ok !== not) return
      if (!not) throw told(key, ...said)
      throw key === "testCalledWith" ? told("testNotCalledWith", said[0]) : told("testNotCalls", got.mock.calls.length)
    }
    if (!Object.hasOwn(CHECKS, name)) throw told("testNoCheck", name)
    const [ok, word, key] = CHECKS[name]
    return (...args) => {
      count++
      if (NUMBERS.test(name) && !["number", "bigint"].includes(typeof got)) throw told("testWants", "a number", show(got))
      if (name === "toHaveLength" && typeof got?.length !== "number") throw told("testWants", "length " + args[0], show(got))
      if (!!ok(got, ...args) !== not) return
      const want = word ? word(...args) : show(args[0])
      if (not) throw told("testWantsNot", want)
      if (name === "toBe" && same(got, args[0])) throw told("testTwins", want)
      throw told(key ?? "testWants", want, show(got))
    }
  },
})
// What a promise ends in, for .resolves and .rejects. A test that doesn't wait for it is
// red, even when it would have been right. So this isn't a promise but something that
// can tell whether anyone waited.
let unwaited = new Set()
const later = (got, kind, not) => new Proxy({}, {
  get: (_, name) => (...args) => {
    const check = async () => {
      let end
      const promise = kind === "rejects" && typeof got === "function" ? got() : got
      if (typeof promise?.then !== "function") throw told("testNotPromise", show(promise))
      try { end = [await promise] } catch (e) { end = [undefined, e] }
      if (kind === "resolves") {
        if (end.length > 1) throw told("testError", String(end[1]?.message ?? end[1]))
        return checks(end[0], not)[name](...args)
      }
      if (end.length < 2) throw told("testNoError")
      if (name === "toThrow" || name === "toThrowError") { count++; return threw(not, [end[1]], args[0]) }
      return checks(end[1], not)[name](...args)
    }
    const done = check()
    done.catch(() => {})
    const mine = {}
    unwaited.add(mine)
    const wait = (how) => (...fns) => { unwaited.delete(mine); return done[how](...fns) }
    return { then: wait("then"), catch: wait("catch"), finally: wait("finally") }
  },
})

// Wants that take more than one thing, like expect.any(Number).
const loose = (name, fits) => (...args) => ({ $name: name + "(" + list(args) + ")", $fits: (got) => fits(got, ...args) })
const isA = (v, T) => T === String ? typeof v === "string" : T === Number ? typeof v === "number" : T === Boolean ? typeof v === "boolean"
  : T === Function ? typeof v === "function" : T === Object ? typeof v === "object" : v instanceof T
const expect = Object.assign((got) => checks(got, false), {
  assertions: (n) => { wanted = n },
  hasAssertions: () => { wanted = "1+" },
  any: loose("any", isA),
  anything: loose("anything", (v) => v !== null && v !== undefined),
  objectContaining: loose("objectContaining", (v, want) => !!v && Object.keys(want).every((k) => same(v[k], want[k]))),
  arrayContaining: loose("arrayContaining", (v, want) => Array.isArray(v) && want.every((x) => v.some((y) => same(y, x)))),
  stringContaining: loose("stringContaining", (v, want) => typeof v === "string" && v.includes(want)),
  stringMatching: loose("stringMatching", (v, want) => typeof v === "string" && (want instanceof RegExp ? want.test(v) : v.includes(want))),
})

// --- Stand-ins ---

const mocks = new Set(), spies = new Set()
// A function that writes down its calls and answers what it was told to. "first" is
// what it does before anyone tells it anything.
const makeMock = (first, restore) => {
  let base = first, once = []
  const mock = { calls: [], results: [], contexts: [], get lastCall() { return mock.calls.at(-1) } }
  const fn = function (...args) {
    mock.calls.push(args)
    mock.contexts.push(this)
    const result = { type: "incomplete", value: undefined }
    mock.results.push(result)
    try {
      const does = once.length ? once.shift() : base
      result.value = does ? does.apply(this, args) : undefined
      result.type = "return"
      return result.value
    } catch (e) { Object.assign(result, { type: "throw", value: e }); throw e }
  }
  const tell = (does) => { base = does; return fn }
  const tellOnce = (does) => { once.push(does); return fn }
  const ways = { ReturnValue: (v) => () => v, ResolvedValue: (v) => async () => v, RejectedValue: (e) => async () => { throw e }, Implementation: (f) => f }
  for (const [name, way] of Object.entries(ways)) {
    fn["mock" + name] = (v) => tell(way(v))
    fn["mock" + name + "Once"] = (v) => tellOnce(way(v))
  }
  Object.assign(fn, {
    mock,
    mockClear: () => { Object.assign(mock, { calls: [], results: [], contexts: [] }); return fn },
    mockReset: () => { fn.mockClear(); once = []; return tell(first) },
    mockRestore: () => { fn.mockReset(); restore?.() },
    getMockImplementation: () => base,
  })
  Object.defineProperty(fn, "name", { value: "vi.fn()" })
  mocks.add(fn)
  if (restore) spies.add(fn)
  return fn
}

// --- A clock the test turns ---

const NAMES = ["setTimeout", "setInterval", "clearTimeout", "clearInterval", "Date"]
const real = Object.fromEntries(NAMES.map((n) => [n, self[n]]))
const pause = () => new Promise((done) => real.setTimeout(done, 0))
// "tick" is how far the clock was turned. "shift" is what the date says on top of that.
let fake = null, fixed = null
const dates = (at, told) => new Proxy(real.Date, {
  construct: (T, args, self_) => Reflect.construct(T, args.length ? args : [at()], self_ === self.Date ? T : self_),
  apply: (T) => new T(at()).toString(),
  get: (T, key) => (key === "now" ? (told ?? at) : T[key]),
  set: (T, key, v) => { if (key === "now") told = v; else T[key] = v; return true },
})
const putBack = () => { Object.assign(self, real); fake = fixed = null }
const turnedClock = () => { if (!fake) throw told("testNotFaked"); return fake }
const nextTimer = (until = Infinity) => fake.timers.filter((t) => t.at <= until).sort((a, b) => a.at - b.at || a.id - b.id)[0]
const fire = (t) => {
  fake.tick = Math.max(fake.tick, t.at)
  if (t.every === null) fake.timers = fake.timers.filter((x) => x !== t)
  else t.at += t.every
  if (typeof t.fn === "function") t.fn.apply(self, t.args)
}
const MOST_TIMERS = 10000
const turnTo = (until, most = MOST_TIMERS) => {
  for (let n = 0, t; (t = nextTimer(until)); n++) { if (n >= most) throw told("timersForever"); fire(t) }
}
const turnToAsync = async (until) => {
  await pause()
  for (let n = 0, t; (t = nextTimer(until)); n++) { if (n >= 1000) throw told("timersForever"); fire(t); await pause() }
}
const VI = {
  fn: (does) => makeMock(does),
  spyOn: (thing, name) => {
    const was = thing[name]
    if (was?.mock) return was
    if (typeof was !== "function") throw told("testNotFunction", name)
    const own = Object.hasOwn(thing, name)
    return (thing[name] = makeMock(was, () => { if (own) thing[name] = was; else delete thing[name] }))
  },
  isMockFunction: (f) => !!f?.mock,
  mocked: (f) => f,
  clearAllMocks: () => { mocks.forEach((m) => m.mockClear()); return vi },
  resetAllMocks: () => { mocks.forEach((m) => m.mockReset()); return vi },
  restoreAllMocks: () => { spies.forEach((m) => m.mockRestore()); return vi },
  useFakeTimers: ({ now } = {}) => {
    const from = now === undefined ? (fixed ?? real.Date.now()) : +new real.Date(now)
    fake = { tick: 0, shift: from, timers: [], id: 0 }
    const set = (every) => (fn, ms = 0, ...args) => {
      const wait = Math.max(every ? 1 : 0, Math.trunc(Number(ms)) || 0)
      fake.timers.push({ id: ++fake.id, fn, args, at: fake.tick + wait, every: every ? wait : null })
      return fake.id
    }
    const clear = (id) => { fake.timers = fake.timers.filter((t) => t.id !== id) }
    Object.assign(self, { setTimeout: set(false), setInterval: set(true), clearTimeout: clear, clearInterval: clear, Date: dates(() => fake.shift + fake.tick) })
    return vi
  },
  useRealTimers: () => { putBack(); return vi },
  isFakeTimers: () => !!fake,
  // The date jumps, and timers don't notice.
  setSystemTime: (when) => {
    const at = +new real.Date(when)
    if (fake) fake.shift = at - fake.tick
    else { fixed = at; self.Date = dates(() => fixed) }
    return vi
  },
  getMockedSystemTime: () => (fake || fixed !== null ? new self.Date() : null),
  getRealSystemTime: () => real.Date.now(),
  getTimerCount: () => turnedClock().timers.length,
  clearAllTimers: () => { turnedClock().timers = []; return vi },
  advanceTimersByTime: (ms) => { const until = turnedClock().tick + ms; turnTo(until); fake.tick = until; return vi },
  advanceTimersByTimeAsync: async (ms) => { const until = turnedClock().tick + ms; await turnToAsync(until); fake.tick = until; return vi },
  advanceTimersToNextTimer: () => { turnedClock(); const t = nextTimer(); if (t) fire(t); return vi },
  runAllTimers: () => { turnedClock(); turnTo(Infinity); return vi },
  runAllTimersAsync: async () => { turnedClock(); await turnToAsync(Infinity); return vi },
  runOnlyPendingTimers: () => { const waiting = [...turnedClock().timers].sort((a, b) => a.at - b.at || a.id - b.id); for (const t of waiting) if (fake.timers.includes(t)) fire(t); return vi },
}
const vi = new Proxy(VI, { get: (all, name) => {
  if (typeof name === "string" && name !== "then" && !Object.hasOwn(all, name)) throw told("testNoVi", name)
  return all[name]
} })

// --- The tests ---


const tests = [], begin = [], end = [], groups = []
let running = false
// Also with options or a time limit between or behind the two.
const test = (name, a, b) => {
  if (running) throw told("testInTest")
  tests.push({ name: [...groups, String(name)].join(" > "), group: [...groups], fn: typeof a === "function" ? a : b })
}
test.skip = test.todo = () => {}
test.only = (...args) => { test(...args); tests.at(-1).only = true }
test.each = (rows) => (name, fn) => {
  for (const row of rows) {
    const args = Array.isArray(row) ? row : [row]
    let next = 0
    const own = String(name)
      .replace(/%%|%#|%[sdijfo]/g, (sign) => {
        if (sign === "%%") return "%"
        if (sign === "%#") return String(rows.indexOf(row))
        const v = args[next++]
        return sign === "%i" ? String(Math.trunc(v)) : typeof v === "string" ? v : show(v)
      })
      .replace(/\$(\w+(?:\.\w+)*)/g, (all, path) => (at(row, path) === undefined ? all : show(at(row, path))))
    test(own, () => fn(...args))
  }
}
const hook = (all) => (f) => {
  if (typeof f !== "function") throw told("testHook")
  all.push({ f, group: [...groups] })
}
const describe = (name, fn) => { groups.push(String(name)); try { fn() } finally { groups.pop() } }

// As long as Vitest waits for one test. The clock is the worker's own, so a test that
// waits an hour is known at once.
const LIMIT = 5000
const run = async () => {
  const out = []
  const chosen = tests.some((t) => t.only) ? tests.filter((t) => t.only) : tests
  // A beforeEach inside a describe is only for the tests in there.
  const hooks = (all, group) => all.filter((h) => h.group.every((g, i) => g === group[i]))
  running = true
  for (const { name, fn, group } of chosen) {
    let fault, bell
    const cleanups = []
    unwaited = new Set()
    count = 0
    wanted = null
    try {
      if (typeof fn !== "function") throw told("testEmpty")
      // Also for a test that waits for something that never comes.
      const late = new Promise((_, no) => { bell = real.setTimeout(() => no(told("testSlow", LIMIT / 1000)), LIMIT + 1) })
      const work = (async () => {
        for (const h of hooks(begin, group)) {
          // What a beforeEach gives back runs after the test.
          const cleanup = await h.f()
          if (typeof cleanup === "function") cleanups.push(cleanup)
        }
        await fn()
        if (unwaited.size) throw told("testNotAwaited")
        if (wanted !== null && (wanted === "1+" ? !count : wanted !== count)) throw told("testAssertions", wanted, count)
      })()
      await Promise.race([work, late])
    } catch (e) { fault = e?.fault ?? { key: "testThrew", args: [String(e?.message ?? e)] } }
    real.clearTimeout(bell)
    for (const f of [...hooks(end, group).map((h) => h.f), ...cleanups].reverse()) try { await f() } catch (e) { fault ??= { key: "testThrew", args: [String(e?.message ?? e)] } }
    out.push({ name, fault })
  }
  putBack()
  return out
}
Object.assign(exports, { vi, test, it: test, describe, expect, beforeEach: hook(begin), afterEach: hook(end), $run: run })
`
