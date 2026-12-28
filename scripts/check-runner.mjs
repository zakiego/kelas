// Checks the worker that runs a learner's code: things happen in the same order as in
// real JavaScript, waiting takes no time, and code that can't end says why.
// Run it with `pnpm check:runner` after changing src/lib/script-runner.ts.
import { load, vite } from "./app.mjs"

const { runScript, runFiles, runCounted, MOST_STEPS } = await load(
  "/src/lib/run-code.ts"
)
const { faultText } = await load("/src/lib/fault.ts")
const { en } = await load("/src/i18n/en.ts")

let checked = 0
const problems = []
const same = (name, got, want) => {
  checked++
  if (got !== want) problems.push(`${name}\n  wanted ${want}\n  got    ${got}`)
}
const said = ({ logs, error }) =>
  [...logs, ...(error ? [`! ${faultText(en, error)}`] : [])].join(" ")

// --- The order of things, next to the same program in Node on the real clock ---

const wait =
  "const wait = (ms, v) => new Promise((done) => setTimeout(() => done(v), ms))\n"
const ORDER = {
  "microtasks before tasks": `
    setTimeout(() => console.log("timer"), 1)
    Promise.resolve().then(() => console.log("then"))
    queueMicrotask(() => console.log("micro"))
    console.log("now")`,
  "all microtasks between two timers": `
    setTimeout(() => {
      console.log("a")
      Promise.resolve().then(() => console.log("a1")).then(() => console.log("a2"))
    }, 5)
    setTimeout(() => console.log("b"), 5)`,
  "await gives way once": `
    const f = async () => { console.log(1); await null; console.log(3) }
    f(); console.log(2)`,
  "awaiting a promise and a value take one turn each": `
    const log = async (n, v) => { await v; console.log(n, 1); await v; console.log(n, 2) }
    log("a", 1); log("b", new Promise((done) => done(1))); log("c", Promise.resolve())`,
  "returning a promise from async takes three turns": `
    const slow = async () => new Promise((done) => done())
    const fast = async () => 1
    slow().then(() => console.log("slow"))
    fast().then(() => console.log(1)).then(() => console.log(2)).then(() => console.log(3)).then(() => console.log(4))`,
  "resolving with a promise takes three turns": `
    new Promise((done) => done(Promise.resolve())).then(() => console.log("inner"))
    Promise.resolve().then(() => console.log(1)).then(() => console.log(2)).then(() => console.log(3)).then(() => console.log(4))`,
  "all, race, any and allSettled": `
    ${wait}
    Promise.all([wait(20, "x"), wait(10, "y")]).then((v) => console.log("all", v.join()))
    Promise.race([wait(20, "x"), wait(10, "y")]).then((v) => console.log("race", v))
    Promise.any([Promise.reject(1), wait(15, "z")]).then((v) => console.log("any", v))
    Promise.allSettled([Promise.reject(1), 2]).then((v) => console.log("settled", v.map((x) => x.status).join()))`,
  "all with ready values, in turns": `
    Promise.all([1, Promise.resolve(2)]).then(() => console.log("all"))
    Promise.resolve().then(() => console.log(1)).then(() => console.log(2)).then(() => console.log(3)).then(() => console.log(4))`,
  "bodies are read before a timer": `
    ${wait}
    wait(50, "timer").then((v) => console.log(v))
    const all = async () => { for (const n of [1, 2, 3, 4, 5, 6]) {
      const body = JSON.stringify({ n })
      const { n: got } = await new Request("https://a.example", { method: "POST", body }).json()
      console.log(got, await new Response(body).text())
    } }
    all()`,
  "a body that needs a timer": `
    ${wait}
    const body = new ReadableStream({
      async start(c) { await wait(20); c.enqueue(new TextEncoder().encode("late")); c.close() },
    })
    new Response(body).text().then((v) => console.log(v))`,
  "a failure in all": `
    ${wait}
    const no = async () => { await wait(5); throw new Error("no") }
    Promise.all([wait(20), no()]).catch((e) => console.log(e.message)).finally(() => console.log("end"))`,
  "one after the other or together": `
    ${wait}
    const load = async (n, ms) => { console.log("start", n); await wait(ms); console.log("end", n) }
    ;(async () => {
      await load(1, 20); await load(2, 10)
      await Promise.all([load(3, 20), load(4, 10)])
    })()`,
  "interval until it's cleared": `
    let n = 0
    const id = setInterval(() => { console.log(++n); if (n === 3) clearInterval(id) }, 10)
    setTimeout(() => console.log("between"), 25)`,
  "a cleared timer never runs": `
    const id = setTimeout(() => console.log("no"), 5)
    setTimeout(() => clearTimeout(id), 2)
    setTimeout((a, b) => console.log(a, b), 10, "with", "values")`,
  "code that keeps busy makes timers late": `
    const t = Date.now()
    setTimeout(() => console.log("timer", Date.now() - t >= 30), 5)
    while (Date.now() - t < 30);
    Promise.resolve().then(() => console.log("then"))
    console.log("busy")`,
  "async generators": `
    ${wait}
    async function* pages() { for (let i = 0; i < 3; i++) { await wait(3); yield i } }
    ;(async () => { for await (const p of pages()) console.log(p) })()
    setTimeout(() => console.log("done?"), 40)`,
  thenables: `
    ;(async () => { console.log(await { then: (done) => { console.log("asked"); done("thenable") } }) })()
    Promise.resolve().then(() => console.log(1)).then(() => console.log(2))`,
  "a mix of everything": `
    console.log("1")
    setTimeout(() => { console.log("7"); Promise.resolve().then(() => console.log("8")) }, 3)
    const f = async () => { console.log("2"); await g(); console.log("5") }
    const g = async () => { console.log("3"); await 0; console.log("4b") }
    f().then(() => console.log("6"))
    new Promise((done) => { console.log("4a"); done() }).then(() => console.log("5a"))
    setTimeout(() => console.log("9"), 12)`,
}

// `idle` is longer than any program here takes.
const inNode = async (src, idle = 120) => {
  const logs = []
  const log = (...args) => logs.push(args.join(" "))
  new Function("console", src)({ log })
  await new Promise((done) => setTimeout(done, idle))
  return logs.join(" ")
}
// The native ones take turns, or a busy one makes the others late.
for (const [name, src] of Object.entries(ORDER))
  same(name, said(await runScript(src, "js")), await inNode(src))

// --- The clock ---

const run = async (src) => said(await runScript(src, "js"))
const began = performance.now()
same(
  "an hour passes at once",
  await run(
    `const t = Date.now(); setTimeout(() => console.log(Date.now() - t, new Date() - t, new Date().getTime() - t), 3600000)`
  ),
  "3600000 3600000 3600000"
)
same("without waiting", performance.now() - began < 1000, true)
same(
  "performance.now follows it",
  await run(
    `const t = performance.now(); setTimeout(() => console.log(performance.now() - t), 250)`
  ),
  "250"
)
same(
  "other dates are real",
  await run(
    `console.log(new Date(0).toISOString(), Date.UTC(2020, 0), new Date() instanceof Date)`
  ),
  "1970-01-01T00:00:00.000Z 1577836800000 true"
)
same(
  "a timer calls with the window as this, not with our timer",
  await run(
    `"use strict"
    const box = { id: 1, show() { console.log(this === globalThis, this.at, this.fn) } }
    setTimeout(box.show, 5)`
  ),
  "true undefined undefined"
)
same(
  "a run doesn't leave timers for the next one",
  (await run(
    `setTimeout(() => console.log("late"), 9); throw new Error("x")`
  )) + (await run(`console.log("|")`)),
  "late ! x|"
)

// --- What it prints ---

same(
  "values JSON doesn't have",
  await run(
    `console.log([undefined, NaN, 1], { a: undefined }, undefined, NaN, new Error("no"), [new TypeError('a "b"')], Promise.resolve(), [(async () => {})()], null, [null])`
  ),
  `[undefined,NaN,1] {"a":undefined} undefined NaN Error: no [TypeError: a "b"] Promise [Promise] null [null]`
)
same(
  "sets and maps",
  await run(`console.log(new Set(["a", "b"]), [new Map([["a", 1]])])`),
  `Set(2) ["a","b"] [Map(1) [["a",1]]]`
)
same(
  "our own names stay ours",
  await run(`console.log(typeof turn, typeof fail, typeof start, typeof open)`),
  await run(`console.log("undefined", "undefined", "undefined", typeof open)`)
)

// --- Await at the top and in the wrong place ---

same(
  "await at the top",
  await run(`${wait}console.log(await wait(5, "hi"))`),
  "hi"
)
same(
  "await in a plain function",
  await run(`${wait}function f() { await wait(5) }\nf()`),
  `! ${en.faults.awaitOutside()}`
)
same(
  "await in a plain callback",
  await run(`${wait}[1].map((n) => await wait(n))`),
  `! ${en.faults.awaitOutside()}`
)

// --- Code that can't end, and failures nobody catches ---

const stopped = `! ${en.faults.stopped("0.4")}`
const quick = async (src) => said(await runScript(src, "js", "", 400))
same("an endless loop", await quick(`while (true) {}`), stopped)
same(
  "an endless loop with await",
  await quick(`(async () => { while (true) await 0 })()`),
  stopped
)
same(
  "an endless loop in a timer",
  await quick(`setTimeout(() => { for (;;); }, 5)`),
  stopped
)
same("it runs again after that", await run(`console.log("ok")`), "ok")
same(
  "a function that never stops calling itself",
  await run(`const f = (n) => 1 + f(n + 1)\nf(0)`),
  `! ${en.faults.tooDeep()}`
)
same(
  "an array that can't be that long",
  await run(`new Array(-1)`),
  `! ${en.faults.tooLong()}`
)
same(
  "an interval nobody stops",
  await run(`setInterval(() => {}, 1000)`),
  `! ${en.faults.timersForever()}`
)
same(
  "waiting at the top for a promise that never settles",
  await run(`console.log("a"); await new Promise(() => {}); console.log("b")`),
  `a ! ${en.faults.neverSettles()}`
)
const quiet = await runScript(
  `(async () => { await new Promise(() => {}); console.log("b") })()`,
  "js"
)
same("the same inside a function", `${said(quiet)}${quiet.pending}`, "true")
same(
  "a rejection nobody catches",
  await run(
    `const f = async () => { throw new Error("no order 7") }\nf(); console.log("on")`
  ),
  `on ! ${en.faults.unhandled("no order 7")}`
)
same(
  "a rejection caught later",
  await run(
    `const p = Promise.reject(new Error("x")); setTimeout(() => p.catch((e) => console.log("got", e.message)), 5)`
  ),
  "got x"
)
same(
  "an error at the top after await",
  await run(`await 0; throw new Error("oops")`),
  "! oops"
)
same(
  "an error in a timer",
  await run(
    `setTimeout(() => { throw new Error("oops") }, 1); setTimeout(() => console.log("on"), 2)`
  ),
  "on ! oops"
)

// --- More than one file ---

const files = async (all) => said(await runFiles(all))
const main = `import { total, tax as vat } from "./prices.js"\nconsole.log(total([1, 2]), vat)`
const prices = `console.log("once")\nexport const tax = 0.1\nexport function total(list) { let sum = 0; for (const n of list) sum += n; return sum }`
same(
  "import by name",
  await files({ "main.js": main, "prices.js": prices }),
  "once 3 0.1"
)
same(
  "default, star, and a file that two others share",
  await files({
    "main.js": `import add, { n } from "./add.js"\nimport * as p from "./prices.js"\nconsole.log(add(n, p.tax))`,
    "add.js": `import { tax } from "./prices.js"\nexport const n = tax\nexport default (a, b) => a + b`,
    "prices.js": prices,
  }),
  "once 0.2"
)
same(
  "a name that changes in its file changes for everyone",
  await files({
    "main.js": `import { n, up } from "./n.js"\nup(); console.log(n)`,
    "n.js": `export let n = 0\nexport const up = () => { n++ }`,
  }),
  "1"
)
same(
  "a forgotten export stops it before it starts",
  await files({
    "main.js": `console.log("start")\n${main}`,
    "prices.js": prices.replace("export function", "function"),
  }),
  `once ! ${en.faults.noExport("total", "prices.js")}`
)
same(
  "a file that isn't there",
  await files({
    "main.js": `import { a } from "./prices"`,
    "prices.js": prices,
  }),
  `! ${en.faults.noFile("./prices")}`
)
same(
  "await at the top of main.js",
  await files({
    "main.js": `import { load } from "./shop.js"\nconsole.log(await load())`,
    "shop.js": `export const load = () => new Promise((done) => setTimeout(() => done("tea"), 900))`,
  }),
  "tea"
)

// --- Counting steps ---

const five = "const list = [5, 3, 1, 4, 2]"
const thousand = "const list = Array.from({ length: 1000 }, (_, i) => i)"
// A program, and its steps counted by hand. `data` is free.
const STEPS = {
  "nothing repeats": [five, `console.log(list[0], list.length)`, 0],
  "making the data is free": [thousand, `console.log(list[999])`, 0],
  "a round of a loop": [five, `for (const n of list) console.log(n)`, 5],
  "a loop that stops early": [
    five,
    `for (const n of list) { if (n === 1) break }`,
    3,
  ],
  "every kind of loop": [
    five,
    `for (let i = 0; i < 5; i++);\nfor (const k in list) { k }\nlet n = 0\nwhile (n < 4) n++\ndo n--; while (n > 0)`,
    5 + 5 + 4 + 4,
  ],
  "a loop in a loop": [
    five,
    `for (const a of list) for (const b of list) a + b`,
    5 + 25,
  ],
  "a loop after a loop": [
    five,
    `for (const a of list) { a }\nfor (const b of list) { b }`,
    10,
  ],
  "a loop without braces in an arrow": [
    five,
    `const f = () => { for (const a of list) if (a) a; else a }\nf()`,
    5,
  ],
  "a search that finds it": [
    five,
    `console.log(list.includes(1), list.indexOf(3), list.find((n) => n === 4))`,
    3 + 2 + 4,
  ],
  "a search that doesn't": [
    five,
    `console.log(list.includes(9), list.some((n) => n > 9), list.lastIndexOf(9))`,
    15,
  ],
  "a search from the back": [five, `console.log(list.lastIndexOf(4))`, 2],
  "a search in a loop": [
    "const names = [1, 2, 3, 4]",
    `const seen = []\nfor (const n of names) { if (!seen.includes(n)) seen.push(n) }`,
    4 + (0 + 1 + 2 + 3),
  ],
  "map and filter in a row": [
    five,
    `console.log(list.filter((n) => n > 2).map((n) => n * 2))`,
    5 + 3,
  ],
  "spreading, slicing and joining": [
    five,
    `const a = [...list, 6]\nconst b = a.slice(1)\nconsole.log(a.concat(b).length, Math.max(...b))`,
    5 + 5 + 11 + 5,
  ],
  "the rest of a list": [
    five,
    `const [first, ...rest] = list\nconsole.log(first, rest)`,
    5,
  ],
  "from the front and from the back": [
    five,
    `list.shift(); list.pop(); list.push(1); list.unshift(0)`,
    5 + 4,
  ],
  "taking one out of the middle": [
    five,
    `list.splice(3, 1); list.splice(-1, 1)`,
    2 + 1,
  ],
  "a sort is n times its halvings": [
    thousand,
    `list.sort((a, b) => a - b)`,
    1000 * 10,
  ],
  "a set and a map": [
    five,
    `const s = new Set(list)\ns.has(3); s.add(9); s.delete(1)\nconst m = new Map(); m.set(1, 2); m.get(1)\nfor (const x of s) x`,
    5 + 5,
  ],
  "keys of an object": [
    "const o = { a: 1, b: 2 }",
    `Object.keys(o); Object.entries(o).length; ({ ...o })`,
    6,
  ],
  "a function that calls itself": [
    "",
    `const f = (n) => (n === 0 ? 0 : 1 + f(n - 1))\nconsole.log(f(10))`,
    11,
  ],
  "two that call each other": [
    "",
    `function even(n) { return n === 0 || odd(n - 1) }\nfunction odd(n) { return n !== 0 && even(n - 1) }\neven(6)`,
    7,
  ],
  "a function that doesn't is free": [
    five,
    `const twice = (n) => n * 2\nfor (const n of list) twice(n)`,
    5,
  ],
  "an arrow that gives back an object": [
    "",
    `const f = (n) => ({ n, next: n ? f(n - 1) : null })\nf(3)`,
    4,
  ],
  "a method that calls itself": [
    "",
    `class T { size(n) { return n ? 1 + this.size(n - 1) : 0 } }\nnew T().size(4)`,
    5,
  ],
  "your own shift isn't the list's": [
    "",
    `class Q { shift() { return 1 } }\nnew Q().shift()`,
    0,
  ],
  "with a question mark": [
    five,
    `const none = null\nconsole.log(list?.includes(1), none?.includes(1), none?.map((n) => n).length)`,
    3,
  ],
  "splitting text": ["", `"a,b".split(",")`, 3],
  "work after a wait": [five, `await 0\nfor (const n of list) await n`, 5],
}
for (const [name, [data, src, want]] of Object.entries(STEPS)) {
  const { steps, error } = await runCounted(data, src)
  same(`steps: ${name}`, error ? faultText(en, error) : steps.count, want)
}

const over = await runCounted("", `while (true) {}`)
same(
  "too many steps stop at the same place everywhere",
  `${over.steps.over} ${over.steps.count} ${over.error}`,
  `true ${MOST_STEPS + 1} undefined`
)
const swallowed = await runCounted(
  "",
  `while (true) { try { while (true); } catch {} }`
)
same("catching everything doesn't help", swallowed.steps.over, true)
const most = await runCounted(five, `for (const n of list) list.includes(9)`)
same(
  "says where most of them were",
  JSON.stringify(most.steps.mostly),
  `{"name":"includes","count":25}`
)
same(
  "an error keeps its words",
  said(await runCounted("const list = null", `list.includes(1)`)),
  said(await runScript("null.includes(1)", "js"))
)
same(
  "code that doesn't parse says so",
  said(await runCounted("", `for (`)),
  said(await runScript("for (", "js"))
)

// The marks never change what a program does: every js answer in the lessons prints the
// same with them.
const { buildLessons } = await load("/src/lessons/all.ts")
const { joinCode } = await load("/src/lib/grade-write.ts")
for (const path of buildLessons().paths)
  for (const lesson of path.levels.flatMap((l) => l.lessons))
    for (const [i, b] of lesson.blocks.entries()) {
      if (b.kind !== "write" || b.lang !== "js" || b.files || b.page) continue
      // These need the servers around them, and check:web is about those.
      if (b.web !== undefined) continue
      const src = joinCode(b.before, b.solution, b.after)
      same(
        `marked: ${path.slug}/${lesson.slug} step ${i + 1}`,
        said(await runCounted("", `${src}\n${b.sim ?? ""}`)),
        said(await runScript(`"use strict"\n${src}`, "js", b.sim))
      )
    }

// --- Tests, with the stand-in for Vitest ---

const inTests = async (src) => {
  const { tests = [], error } = await runFiles(
    {
      "main.js": `import { beforeEach, describe, expect, test, vi } from "vitest"\n${src}`,
    },
    2000,
    true
  )
  return [
    ...tests.map(
      (t) => `${t.name}: ${t.fault ? faultText(en, t.fault) : "ok"}`
    ),
    ...(error ? [`! ${faultText(en, error)}`] : []),
  ].join(" | ")
}
const VITEST = [
  // The same answers as the real one.
  ["expect(1 + 1).toBe(2)", "ok"],
  ["expect(1 + 1).toBe(3)", en.faults.testWants("3", "2")],
  ['expect("2").toBe(2)', en.faults.testWants("2", '"2"')],
  ["expect(0).toBe(-0)", en.faults.testWants("-0", "0")],
  ["expect(NaN).toBe(NaN)", "ok"],
  ["expect([1]).toBe([1])", en.faults.testTwins("[1]")],
  ["expect([1, { a: 1, b: undefined }]).toEqual([1, { a: 1 }])", "ok"],
  ["expect([1, 2]).toEqual([2, 1])", en.faults.testWants("[2, 1]", "[1, 2]")],
  ["expect({ a: 1 }).toEqual([1])", en.faults.testWants("[1]", "{ a: 1 }")],
  ["expect(new Map([[1, 2]])).toEqual(new Map([[1, 2]]))", "ok"],
  ["expect(1).not.toBe(1)", en.faults.testWantsNot("1")],
  ['expect("iced tea").toContain("tea")', "ok"],
  ["expect([1, 2]).toContain(3)", en.faults.testIn("3", "[1, 2]")],
  ["expect(0.1 + 0.2).toBeCloseTo(0.3)", "ok"],
  ["expect([]).toHaveLength(1)", en.faults.testWants("length 1", "[]")],
  ['expect(() => { throw new Error("Too far") }).toThrow("far")', "ok"],
  ["expect(() => {}).toThrow()", en.faults.testNoError()],
  ["expect(() => {}).not.toThrow()", "ok"],
  ["expect(3).toThrow()", en.faults.testNeedsFunction()],
  ['expect("3").toBeGreaterThan(2)', en.faults.testWants("a number", '"3"')],
  [
    "expect(undefined).not.toHaveLength(3)",
    en.faults.testWants("length 3", "undefined"),
  ],
  [
    "expect({ a: undefined }).toStrictEqual({})",
    en.faults.testWants("{  }", "{ a: undefined }"),
  ],
  ["expect(new Set([1, 2])).toEqual(new Set([2, 1]))", "ok"],
  ["expect({ a: 1, b: 2 }).toMatchObject({ a: 1 })", "ok"],
  ['expect({ a: { b: 2 } }).toHaveProperty("a.b", 2)', "ok"],
  [
    'expect(() => { throw new TypeError("a") }).toThrow(new Error("a"))',
    en.faults.testWants("Error: a", "TypeError: a"),
  ],
  ["await expect(3).resolves.toBe(3)", en.faults.testNotPromise("3")],
  ['test("b", () => {})', en.faults.testInTest()],
  ["expect(3).toBeThree()", en.faults.testNoCheck("toBeThree")],
  ['throw new Error("Oops")', en.faults.testThrew("Oops")],
  ["await expect(Promise.resolve(3)).resolves.toBe(3)", "ok"],
  ['await expect(Promise.reject(new Error("no"))).rejects.toThrow("no")', "ok"],
  [
    "await expect(Promise.resolve(3)).rejects.toThrow()",
    en.faults.testNoError(),
  ],
  ["await new Promise((r) => setTimeout(r, 4000))", "ok"],
  ["await new Promise((r) => setTimeout(r, 6000))", en.faults.testSlow("5")],
]
const CALLED = 'const f = vi.fn(); f("a", 1); f("b"); '
VITEST.push(
  [CALLED + "expect(f).toHaveBeenCalledTimes(2)", "ok"],
  [
    CALLED + "expect(f).toHaveBeenCalledTimes(1)",
    en.faults.testCalls("1", "2"),
  ],
  [CALLED + 'expect(f).toHaveBeenCalledWith("a", 1)', "ok"],
  [
    CALLED + 'expect(f).toHaveBeenCalledWith("a")',
    en.faults.testCalledWith('"a"', '("a", 1) ("b")'),
  ],
  [CALLED + 'expect(f).toHaveBeenLastCalledWith("b")', "ok"],
  [CALLED + "expect(f).not.toHaveBeenCalled()", en.faults.testNotCalls("2")],
  [CALLED + 'expect(f).toHaveBeenCalledWith("a", expect.any(Number))', "ok"],
  [CALLED + 'expect(f.mock.calls).toEqual([["a", 1], ["b"]])', "ok"],
  ["expect(vi.fn()).toHaveBeenCalled()", en.faults.testCalled()],
  ["expect(() => {}).toHaveBeenCalled()", en.faults.testNotMock("function")],
  ["expect(vi.fn(() => 3)()).toBe(3)", "ok"],
  [
    "const f = vi.fn().mockReturnValueOnce(1).mockReturnValue(2); expect([f(), f(), f()]).toEqual([1, 2, 2])",
    "ok",
  ],
  [
    'await expect(vi.fn().mockRejectedValue(new Error("no"))()).rejects.toThrow("no")',
    "ok",
  ],
  [
    'const s = vi.spyOn(Date, "now").mockReturnValue(5); expect(Date.now()).toBe(5); s.mockReturnValue(9); expect(Date.now()).toBe(9); s.mockRestore(); expect(Date.now()).toBeGreaterThan(9)',
    "ok",
  ],
  [
    'vi.useFakeTimers(); const s = vi.spyOn(Date, "now").mockReturnValue(5); expect(Date.now()).toBe(5); s.mockRestore(); vi.setSystemTime(7000); expect(Date.now()).toBe(7000)',
    "ok",
  ],
  [
    'const o = { f: () => 1 }; const s = vi.spyOn(o, "f"); o.f(); expect(s).toHaveBeenCalledOnce(); s.mockReturnValue(5); expect(o.f()).toBe(5); s.mockRestore(); expect(o.f()).toBe(1)',
    "ok",
  ],
  ["expect({ a: 1, b: 2 }).toEqual(expect.objectContaining({ a: 1 }))", "ok"],
  ["vi.advanceTimersByTime(5)", en.faults.testNotFaked()],
  ['vi.mock("./a.js")', en.faults.testNoVi("mock")],
  [
    CALLED + 'expect(f).toHaveBeenCalledExactlyOnceWith("a", 1)',
    en.faults.testCalledWith('"a", 1', '("a", 1) ("b")'),
  ],
  // Vitest is red here too, though the promise does what it should.
  [
    'expect(Promise.reject(new Error("no"))).rejects.toThrow("no")',
    en.faults.testNotAwaited(),
  ],
  [
    'return expect(Promise.reject(new Error("no"))).rejects.toThrow("no")',
    "ok",
  ],
  [
    "await expect(() => Promise.resolve(1)).resolves.toBe(1)",
    en.faults.testNotPromise("function"),
  ],
  [
    "expect.assertions(2); expect(1).toBe(1)",
    en.faults.testAssertions("2", "1"),
  ],
  [
    "expect.assertions(1); await expect(Promise.resolve(1)).resolves.toBe(1)",
    "ok",
  ],
  [
    "const f = vi.fn().mockReturnValue(3); vi.restoreAllMocks(); expect(f()).toBe(3)",
    "ok",
  ],
  // The clock.
  [
    "vi.useFakeTimers(); const t = Date.now(); vi.advanceTimersByTime(900000); expect(Date.now() - t).toBe(900000)",
    "ok",
  ],
  [
    "vi.useFakeTimers(); vi.setSystemTime(new Date(5000)); expect(Date.now()).toBe(5000); expect(new Date().getTime()).toBe(5000)",
    "ok",
  ],
  [
    "vi.useFakeTimers(); const f = vi.fn(); setTimeout(f, 3000); vi.advanceTimersByTime(2999); expect(f).not.toHaveBeenCalled(); vi.advanceTimersByTime(1); expect(f).toHaveBeenCalledTimes(1)",
    "ok",
  ],
  [
    "vi.useFakeTimers(); const f = vi.fn(); setTimeout(f, 3000); vi.setSystemTime(Date.now() + 9000); expect(f).not.toHaveBeenCalled()",
    "ok",
  ],
  [
    "vi.useFakeTimers(); const f = vi.fn(); const id = setInterval(f, 10); vi.advanceTimersByTime(35); clearInterval(id); vi.advanceTimersByTime(35); expect(f).toHaveBeenCalledTimes(3)",
    "ok",
  ],
  [
    "vi.useFakeTimers(); const p = new Promise((r) => setTimeout(() => r(1), 9000)); await vi.advanceTimersByTimeAsync(9000); expect(await p).toBe(1)",
    "ok",
  ],
  [
    "vi.useFakeTimers(); await new Promise((r) => setTimeout(r, 10))",
    en.faults.testSlow("5"),
  ],
  ["await new Promise(() => {})", en.faults.testSlow("5")]
)
for (const [body, want] of VITEST)
  same(body, await inTests(`test("a", async () => { ${body} })`), `a: ${want}`)
same(
  "tests run one after the other, each after its beforeEach",
  await inTests(`let n = 0
    beforeEach(() => { n = n + 10 })
    describe("group", () => { test("a", () => { expect(n).toBe(10) }) })
    test.each([[20, "x"], [21, "y"]])("%i is %s", (want) => { expect(n).toBe(want); n = 11 })`),
  "group > a: ok | 20 is x: ok | 21 is y: ok"
)
same(
  "a beforeEach in a group is only for that group",
  await inTests(`let n = 0
    describe("one", () => { beforeEach(() => { n = n + 1 }); test("a", () => { expect(n).toBe(1) }) })
    test("b", { timeout: 9 }, () => { expect(n).toBe(1) })
    test.each([[4.5, 4.5]])("%i or %s", () => {})`),
  "one > a: ok | b: ok | 4 or 4.5: ok"
)
same(
  "what a beforeEach gives back cleans up, and the last afterEach goes first",
  await inTests(`const seen = []
    beforeEach(() => { seen.push("in"); return () => { seen.push("out") } })
    test("a", () => {})
    test("b", () => { expect(seen).toEqual(["in", "out", "in"]) })`),
  "a: ok | b: ok"
)
same(
  "a turned clock stays for the next test, and never for the next run",
  (await inTests(`test("a", () => { vi.useFakeTimers({ now: 0 }) })
    test("b", () => { expect(Date.now()).toBe(0) })`)) +
    (await run(
      `console.log(Date.now() > 1e12); setTimeout(() => console.log("|"), 9)`
    )),
  "a: ok | b: oktrue |"
)
same(
  "nor after a run that broke",
  (await inTests("vi.useFakeTimers({ now: 0 }); oops()")).startsWith("!") &&
    (await run(`setTimeout(() => console.log(Date.now() > 1e12), 9)`)),
  "true"
)
same(
  "an expect after its test is over",
  await inTests(
    `test("a", () => { Promise.resolve(1).then((v) => expect(v).toBe(2)) })`
  ),
  `a: ok | ! ${en.faults.testLate()}`
)

// --- A name with a typo ---

const typo = async (src) => said(await runScript(src, "js"))
for (const [src, name] of [
  ["consol.log(1)", "console"],
  ["Console.log(1)", "console"],
  ["cosnole.log(1)", "console"],
  ["console.lgo(1)", "console.log"],
  ["Math.flor(2.5)", "Math.floor"],
  ["Json.stringify(1)", "JSON"],
])
  same(
    `${src} asks if they meant ${name}`,
    (await typo(src)).endsWith(en.write.didYouMean(name)),
    true
  )
// Names people pick themselves say nothing about another one.
for (const src of [
  "cost + 1",
  "lte",
  "form",
  "text",
  "date",
  "price.toFixd(2)",
])
  same(`${src} asks nothing`, (await typo(src)).includes("Did you mean"), false)

// --- What a beginner's mistake probably is ---

const { gradeWrite, noteText } = await load("/src/lib/grade-write.ts")
const { jsSlip } = await load("/src/lib/js-slips.ts")
const { ui: id } = await load("/src/i18n/id/ui.ts")
const SLIPS = [
  // The mistake, what it says, and the given code before and after it.
  [
    'if (n === 0) {\n  console.log("none")',
    "The `{` in `if (n === 0) {` is never closed",
    "const n = 0\n",
  ],
  ["console.log(1", "The `(` in `console.log(1` is never closed"],
  [
    "if (n > 1) {\n  console.log(n\n}",
    "The `(` in `console.log(n` is never closed",
    "let n = 2\n",
  ],
  ["console.log(1))", "The `)` in `console.log(1))` closes nothing"],
  [
    "return 1 }",
    "The `}` in `}` closes nothing",
    "function f() {",
    "}\nconsole.log(f())",
  ],
  ['console.log("Hi)', 'A quote in `console.log("Hi)` is never closed'],
  ["console.log(`Hi)", "A backtick is never closed"],
  ["console.log('It's mine')", "The apostrophe in `console.log('It's mine')`"],
  [
    "if n === 0 {\n  console.log(1)\n}",
    "goes in parentheses: `if (...)`",
    "const n = 0\n",
  ],
  [
    "while n < 3 {\n  n++\n}",
    "goes in parentheses: `while (...)`",
    "let n = 0\n",
  ],
  [
    "if (n > 5) {\n  console.log(1)\n} else (n < 5) {\n  console.log(2)\n}",
    "write `else if (...)`",
    "const n = 0\n",
  ],
  [
    "if (n > 5) {\n  console.log(1)\n} elif (n < 5) {\n  console.log(2)\n}",
    "`elif` as `else if`",
    "const n = 0\n",
  ],
  ["if (n > 5):\n  console.log(1)", "comes a `{`, not a `:`", "const n = 0\n"],
  [
    "if (n = 5) {\n  console.log(1)\n}",
    "To compare, use `===`",
    "const n = 0\n",
  ],
  ["if (n = 5) {\n  console.log(1)\n}", "To compare, use `===`", "let n = 0\n"],
  [
    "n = 5\nconsole.log(n)",
    "`n` is made with `const`",
    "const m = 1\nconst n = 0\n",
  ],
  ["let n = 5\nconsole.log(n)", "leave out the `let`", "let n = 0\n"],
  ["const n = 5\nconsole.log(n)", "Pick another name", "const n = 0\n"],
  ["const n\nconsole.log(n)", "like `const n = 1`"],
  ["console.log(Total)", "Did you mean `total`?", "const total = 3\n"],
  [
    "console.log(prise)",
    "Did you mean `price`?",
    "function f(price) {\n",
    "\n}\nf(1)",
  ],
  ["console.log(Coffee)", "called `Coffee`. If it's text, put it in quotes"],
  ["", "uses `lives`, and nothing makes it yet", "", "console.log(lives)"],
  ["console.log(visitor)", "Did you mean `visitors`?", "const visitors = 3\n"],
  ["print(1)", "In JavaScript it's `console.log`"],
  ["console.log(True)", "In JavaScript it's `true`"],
  ['console.log("Total" 5)', "missing between two values"],
  ['const n = 1\nconsole.log(n "cups")', "missing between two values"],
  [
    'console.log("Hi ${name}")',
    "only works between backticks",
    'const name = "Ana"\n',
  ],
  ["4 + 7", "prints nothing yet"],
  ["const rate = 0,04\nconsole.log(rate)", "has a point: `0.04`"],
  ["n = n * 0,5\nconsole.log(n)", "has a point: `0.5`", "let n = 4\n"],
  ["console.log([1, 2].filter((n) => n >= 0,3).length)", "has a point: `0.3`"],
]
for (const [src, want, before, after] of SLIPS) {
  const block = {
    kind: "write",
    lang: "js",
    before,
    after,
    expected: "?",
    solution: "console.log(1)",
  }
  const { status, notes } = await gradeWrite(block, src)
  const says = notes.map((n) => noteText(en, block, n)).join(" / ")
  same(`${src} says ${want}`, status === "wrong" && says.includes(want), true)
  if (!says.includes(want)) problems.push(`  it says: ${says || "nothing"}`)
  // The same mistake is explained in Indonesian, in other words.
  const local = notes.map((n) => noteText(id, block, n)).join(" / ")
  same(`${src} in Indonesian`, !!local && local !== says, true)
  if (process.argv.includes("--print")) console.log(`${says}\n${local}\n`)
}
// Nothing to say when only the output is wrong.
for (const [src, before, after] of [
  ["console.log(12)"],
  ["const f = (a) => a\nconsole.log(f(1))"],
  ["while (n) {\n  n = n - 1\n}\nconsole.log(n)", "let n = 3\n"],
  ["foo.bar()"],
  ["console.log([0,1].length, Math.max(0,5))"],
  ["foo(1)"],
  ["return prices.map((price) => price + 1)", "function f() {\n", "\n}\nf()"],
  ["null.x"],
]) {
  const block = {
    kind: "write",
    lang: "js",
    before,
    after,
    expected: "?",
    solution: "console.log(1)",
  }
  const { notes } = await gradeWrite(block, src)
  same(
    `${src} gets no guess`,
    notes.map((n) => noteText(en, block, n)).join(),
    ""
  )
}
// Code that works has none of these mistakes, whatever the browser would say about it.
for (const path of buildLessons().paths)
  for (const lesson of path.levels.flatMap((l) => l.lessons))
    for (const [i, b] of lesson.blocks.entries()) {
      if (b.kind !== "write" || b.lang !== "js" || !b.solution) continue
      const whole = joinCode(b.before, b.solution, b.after)
      const all = [undefined, "Unexpected token"].map((error) =>
        jsSlip({ whole, mine: b.solution, error, printed: true, prints: true })
      )
      same(
        `${path.slug}/${lesson.slug} step ${i + 1} has no mistake`,
        JSON.stringify(all.filter(Boolean)),
        "[]"
      )
    }

await vite.close()
if (problems.length) {
  console.error(problems.join("\n"))
  console.error(`\n${problems.length} of ${checked} checks failed`)
  process.exit(1)
}
console.log(`${checked} checks of the runner pass`)
process.exit(0)
