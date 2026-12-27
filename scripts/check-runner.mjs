// Checks the worker that runs a learner's code: things happen in the same order as in
// real JavaScript, waiting takes no time, and code that can't end says why.
// Run it with `pnpm check:runner` after changing src/lib/script-runner.ts.
import { load, vite } from "./app.mjs"

const { runScript, runFiles } = await load("/src/lib/run-code.ts")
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

await vite.close()
if (problems.length) {
  console.error(problems.join("\n"))
  console.error(`\n${problems.length} of ${checked} checks failed`)
  process.exit(1)
}
console.log(`${checked} checks of the runner pass`)
process.exit(0)
