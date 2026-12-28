// Stands in for Vitest in a step with tests: `import { expect, test } from "vitest"`.
// It has the part of it that the lessons use, with the same names and answers, so a
// test from a lesson also runs in a real project. It's a file of the step for the
// worker, see `runFiles`. What went wrong travels as a key, like every other mistake.
export const TEST_RUNTIME = String.raw`
const told = (key, ...args) => Object.assign(new Error(key), { fault: { key, args: args.map(String) } })
const show = (v) => {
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
const partly = (got, want) => !!want && typeof want === "object" && !Array.isArray(want)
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

const checks = (got, not) => new Proxy({}, {
  get: (_, name) => {
    if (typeof name !== "string" || name === "then") return undefined
    if (name === "not") return checks(got, !not)
    if (name === "resolves" || name === "rejects")
      return new Proxy({}, { get: (_, next) => next === "not" ? later(got, name, !not) : later(got, name, not)[next] })
    if (name === "toThrow" || name === "toThrowError") return (want) => {
      if (typeof got !== "function") throw told("testNeedsFunction")
      let thrown
      try { got() } catch (e) { thrown = [e] }
      threw(not, thrown, want)
    }
    if (!Object.hasOwn(CHECKS, name)) throw told("testNoCheck", name)
    const [ok, word, key] = CHECKS[name]
    return (...args) => {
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
// What a promise ends in, for .resolves and .rejects.
const later = (got, kind, not) => new Proxy({}, {
  get: (_, name) => async (...args) => {
    let end
    if (typeof got !== "function" && typeof got?.then !== "function") throw told("testNotPromise", show(got))
    try { end = [await (typeof got === "function" ? got() : got)] } catch (e) { end = [undefined, e] }
    if (kind === "resolves") {
      if (end.length > 1) throw told("testError", String(end[1]?.message ?? end[1]))
      return checks(end[0], not)[name](...args)
    }
    if (end.length < 2) throw told("testNoError")
    if (name === "toThrow" || name === "toThrowError") return threw(not, [end[1]], args[0])
    return checks(end[1], not)[name](...args)
  },
})
const expect = (got) => checks(got, false)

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
    const start = Date.now()
    let fault
    try {
      if (typeof fn !== "function") throw told("testEmpty")
      for (const h of hooks(begin, group)) await h.f()
      await fn()
    } catch (e) { fault = e?.fault ?? { key: "testThrew", args: [String(e?.message ?? e)] } }
    for (const h of hooks(end, group)) try { await h.f() } catch (e) { fault ??= { key: "testThrew", args: [String(e?.message ?? e)] } }
    const ms = Date.now() - start
    if (!fault && ms > LIMIT) fault = { key: "testSlow", args: [String(LIMIT / 1000)] }
    out.push({ name, fault })
  }
  return out
}
Object.assign(exports, { test, it: test, describe, expect, beforeEach: (f) => { begin.push({ f, group: [...groups] }) }, afterEach: (f) => { end.push({ f, group: [...groups] }) }, $run: run })
`
