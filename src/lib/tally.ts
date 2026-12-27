// Counts steps while a learner's code runs. `count-steps.ts` puts the calls to it in the
// code. It's a string, because it's a part of the worker in `script-runner.ts`.
//
// What a built-in costs is how many items it goes through, worked out here instead of
// measured, so every browser gives the same number. A sort is n times the halvings of n.
export const TALLY = String.raw`
const makeTally = (most) => {
  const TOO_MANY = {}
  let steps = 0
  const inside = new Map()
  const add = (n, name) => {
    steps += n
    if (name) inside.set(name, (inside.get(name) || 0) + n)
    if (steps > most) throw TOO_MANY
  }
  const sizeOf = (v) =>
    v === null || v === undefined ? 0
    : typeof v === "string" || Array.isArray(v) ? v.length
    : v instanceof Map || v instanceof Set ? v.size
    : typeof v.length === "number" ? v.length
    : typeof v[Symbol.iterator] === "function" ? 0
    : typeof v === "object" ? Object.keys(v).length : 0
  // How far a search went: up to what it found, or all the way.
  const until = (n, at) => (at < 0 ? n : at + 1)
  const COST = {
    includes: (v, n, args) => until(n, v.indexOf(...args)),
    indexOf: (v, n, args) => until(n, v.indexOf(...args)),
    lastIndexOf: (v, n, args) => { const at = v.lastIndexOf(...args); return at < 0 ? n : n - at },
    sort: (v, n) => n * Math.ceil(Math.log2(Math.max(n, 1))),
    splice: (v, n, args) => n - Math.min(n, Math.max(0, args[0] < 0 ? n + args[0] : args[0] || 0)),
  }
  COST.toSorted = COST.sort
  // These stop when they know, so their own function says how far they got.
  const STOPS = new Set(["find", "findIndex", "findLast", "findLastIndex", "some", "every"])
  // These cost what they make, not what they're called on.
  const MAKES = new Set(["slice", "concat", "flat"])
    const tally = {
    round: () => add(1),
    call: () => add(1),
    all: (v) => { add(sizeOf(v), "copy"); return v },
    use: (on, name, ...args) => {
      const list = Array.isArray(on)
      if (!list && typeof on !== "string" && !(name === "forEach" && (on instanceof Map || on instanceof Set))) return on[name](...args)
      if (typeof on[name] !== "function") return on[name](...args)
      if (STOPS.has(name)) {
        const [test, ...rest] = args
        if (typeof test !== "function") return on[name](...args)
        return on[name](function (...all) { add(1, name); return test.apply(this, all) }, ...rest)
      }
      if (MAKES.has(name)) { const made = on[name](...args); add(made.length, name); return made }
      const n = sizeOf(on)
      add(COST[name] ? COST[name](on, n, args) : n, name)
      return on[name](...args)
    },
        maybe: (on, ...rest) => (on === null || on === undefined ? undefined : tally.use(on, ...rest)),
    // What the page gets: how many, and the built-in most of them were in.
    report: () => {
      const [name, count] = [...inside].reduce((a, b) => (b[1] > a[1] ? b : a), ["", 0])
      return { count: steps, over: steps > most, ...(count > steps / 2 && { mostly: { name, count } }) }
    },
    stopped: (e) => e === TOO_MANY,
  }
  return tally
}
`
