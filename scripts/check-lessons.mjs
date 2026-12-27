// Checks the lessons in every language: the translation covers every lesson and
// step, no English is left in it, and every write step accepts its own solution.
// Run it with `pnpm check:lessons` after changing a lesson or a translation.
import { resolveObjectURL } from "node:buffer"
import { readdir } from "node:fs/promises"
import { Worker as Thread } from "node:worker_threads"
import { createServer } from "vite"
import { lessonFiles } from "./lessons/plugin.ts"

const problems = []
const bad = (where, what) => problems.push(`${where}: ${what}`)

// --- Load the app's own modules, with stand-ins for what only a browser has ---

// Runs the app's worker source in a Node thread.
globalThis.Worker = class extends EventTarget {
  constructor(url) {
    super()
    this.ready = resolveObjectURL(url)
      .text()
      .then((src) => {
        const thread = new Thread(
          `const { parentPort } = require("node:worker_threads")
           const self = globalThis
           self.postMessage = (m) => parentPort.postMessage(m)
           parentPort.on("message", (data) => self.onmessage({ data }))
           ;{${src}}`,
          { eval: true }
        )
        thread.on("message", (data) => {
          this.dispatchEvent(Object.assign(new Event("message"), { data }))
        })
        return thread
      })
  }
  postMessage(m) {
    void this.ready.then((t) => t.postMessage(m))
  }
  terminate() {
    void this.ready.then((t) => t.terminate())
  }
}

// The type checker is called directly instead of through its worker.
const typeCheck = {
  name: "check-types-here",
  enforce: "pre",
  resolveId: (id) => (id === "./type-check" ? "\0type-check" : undefined),
  load: (id) =>
    id === "\0type-check"
      ? `let n = 0
         globalThis.self = globalThis
         const waiting = new Map()
         globalThis.postMessage = (m) => waiting.get(m.id)?.(m)
         await import("/src/lib/type-check.worker.ts")
         export const checkTypes = (request) => new Promise((done) => {
           const id = ++n
           waiting.set(id, done)
           self.onmessage({ data: { id, ...request } })
         })`
      : undefined,
}

// Makes every lazy import in src/lib fail, like on a dropped connection or after a
// release took the file away.
let offline = false
globalThis.failedImport = async () => {
  throw new Error("Importing a module script failed.")
}
const failImports = {
  name: "fail-imports",
  enforce: "pre",
  transform: (code, id) =>
    offline && /\/src\/lib\/[\w-]+\.ts$/.test(id)
      ? code.replace(/\bimport\(/g, "failedImport(")
      : undefined,
}

const vite = await createServer({
  configFile: false,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
  resolve: { tsconfigPaths: true },
  plugins: [typeCheck, failImports, lessonFiles()],
})
const load = (path) => vite.ssrLoadModule(path)

const { buildLessons } = await load("/src/lessons/all.ts")
const english = buildLessons()
const { en } = await load("/src/i18n/en.ts")
const { gradeWrite, noteText } = await load("/src/lib/grade-write.ts")
const { faultText } = await load("/src/lib/fault.ts")
const { ui } = await load("/src/i18n/id/ui.ts")
const { lessons } = await load("/src/i18n/id/lessons/index.ts")
const indonesian = buildLessons(lessons)

// --- Words ---

// Common English words that Indonesian text never needs. Words that are also code
// (for, if, in, on, has) are left out.
const ENGLISH =
  /\b(?:the|is|are|was|were|you|your|and|with|when|what|which|this|that|these|it|its|of|from|have|not|can|will|would|should|where|how|why|by|an|be|or|but|they|their|there|then|than|nothing|every|each|more|less|into|after|before|text|letter|list|prints|write|page|browser's|anyone|someone)\b/i

// Names and output that stay in English inside a sentence, by what they are.
const KEPT = [
  /`[^`]*`/g, // code
  /"[^"]*"/g, // strings from the code
  /I <3 your cats/g,
  /for\.\.\.of/g,
  /\bhi dan you\b/g,
  /\bnot sold\b/gi,
]
const strip = (s) => KEPT.reduce((t, re) => t.replace(re, " "), s)

// Strings that are the same in both languages on purpose: code, names, numbers and
// terms Indonesian developers use in English.
const SAME_OK =
  /^[^a-zA-Z]*$|^[@\w./-]+(?: ?(?:=|:=) ?\d+)?$|^(?:Go|TypeScript|JavaScript|React|Web developer|Input|Roadmap|Hash|Access token|Refresh token|Go 1 true|"Go" 1 true|"42"|4 \+ 2|(?:var|const) x = 1|Hi, \w+|ages? .*|a 97, b 98, c 99, d 100|Hash (?:cat|hi|3)|Header, payload, signature|Push "hat"|Sidebar)$/

function words(where, english, other) {
  if (/[\u2013\u2014]|--(?!\w)/.test(other))
    bad(where, `has a long dash: ${other}`)
  if ((other.match(/`/g) ?? []).length % 2)
    bad(where, `odd backticks: ${other}`)
  if (/\.$/.test(english) !== /\.$/.test(other))
    bad(where, `full stop at the end differs: ${other}`)
  if (!other.trim()) bad(where, "is empty")
  const left = ENGLISH.exec(strip(other))
  if (left) bad(where, `English word "${left[0]}": ${other}`)
  if (english === other && !SAME_OK.test(other))
    bad(where, `not translated: ${other}`)
}

// Walks two values of the same shape and compares every string in them.
function walk(where, a, b) {
  if (typeof a === "string") return words(where, a, b)
  if (typeof a === "function") {
    const args = Array.from({ length: a.length }, (_, i) => String(i + 3))
    return walk(where, a(...args), b(...args))
  }
  if (a && typeof a === "object") {
    const [x, y] = [Object.keys(a), Object.keys(b)]
    if (x.join() !== y.join()) bad(where, `keys differ: ${x} / ${y}`)
    for (const k of x) walk(`${where}.${k}`, a[k], b[k])
  }
}

walk(
  "ui",
  { ...en, faults: undefined, engine: undefined },
  {
    ...ui,
    faults: undefined,
    engine: undefined,
  }
)
for (const [key, say] of Object.entries(en.faults)) {
  const args = Array.from({ length: say.length }, (_, i) => String(i + 3))
  words(`ui.faults.${key}`, say(...args), ui.faults[key](...args))
}

for (const file of await readdir("src/components/lesson/figures/words")) {
  const { words: said } = await load(
    `/src/components/lesson/figures/words/${file}`
  )
  walk(`figures.${file}`, said.en, said.id)
}

// --- Lessons ---

// What a learner reads in a block, without its code.
function text(b) {
  return {
    title: b.title,
    body: b.body,
    prompt: b.prompt,
    question: b.question,
    options: b.options,
    why: b.why,
    sample: b.sample,
    hints: b.hints,
    cases: b.cases?.map((c) => c.when),
    probes: b.types?.probes?.map((p) => p.say),
    needs: b.needs?.say,
  }
}
// What decides an answer. It has to be the same in every language.
const logic = (b) =>
  JSON.stringify({
    ...b,
    ...Object.fromEntries(Object.keys(text(b)).map((k) => [k, undefined])),
    code: b.code && b.code.lang,
    cases: b.cases?.map((c) => ({ ...c, when: 0 })),
    probes: b.types?.probes?.map((p) => ({ ...p, say: 0 })),
    types: b.types?.typed,
    needs: String(b.needs?.match),
    options: b.options?.length,
    hints: b.hints?.length,
  })
const defined = (o) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined))
const bareCode = (src) =>
  src
    .split("\n")
    .map((l) => l.replace(/(^|\s)\/\/ .*/, "").trimEnd())
    .join("\n")
const comments = (src) =>
  src.split("\n").flatMap((l) => /(?:^|\s)\/\/ (.*)/.exec(l)?.[1] ?? [])

walk(
  "roadmap",
  { t: english.roadmap.title, s: english.roadmap.summary },
  { t: indonesian.roadmap.title, s: indonesian.roadmap.summary }
)
let steps = 0
let graded = 0
for (const [p, path] of english.paths.entries()) {
  const other = indonesian.paths[p]
  if (path.slug !== other.slug) bad(path.slug, "paths are in another order")
  walk(
    path.slug,
    [path.title, path.summary, path.lang],
    [other.title, other.summary, other.lang]
  )
  if (
    path.lessons.length !== Object.keys(lessons.paths[path.slug].lessons).length
  )
    bad(path.slug, "has another number of lessons")
  for (const [l, lesson] of path.lessons.entries()) {
    const twin = other.lessons[l]
    const at = `${path.slug}/${lesson.slug}`
    walk(at, [lesson.title, lesson.summary], [twin.title, twin.summary])
    const said = lessons.paths[path.slug].lessons[lesson.slug].blocks
    if (said.length !== lesson.blocks.length)
      bad(at, `has ${said.length} steps, not ${lesson.blocks.length}`)
    for (const [i, block] of lesson.blocks.entries()) {
      steps++
      const mine = twin.blocks[i]
      const where = `${at} step ${i + 1}`
      walk(where, defined(text(block)), defined(text(mine)))
      if (logic(block) !== logic(mine)) bad(where, "the logic differs")
      if (block.code) {
        const prose = block.code.lang === "text"
        if (!prose && bareCode(block.code.src) !== bareCode(mine.code.src))
          bad(where, "the code differs, not only its comments")
        const read = prose ? [mine.code.src] : comments(mine.code.src)
        for (const line of read) {
          const left = ENGLISH.exec(strip(line))
          if (left) bad(where, `English word "${left[0]}" in code: ${line}`)
        }
      }
      if (block.kind !== "write") continue
      // Names in backticks have to be real: from the code or the output.
      const known = [block.before, block.after, block.solution, block.expected]
        .concat(
          block.sim,
          "break split atob Date.now() exp $ true false name=value tokens.delete(id)"
        )
        .join("\n")
      for (const [, name] of mine.prompt.matchAll(/`([^`]+)`/g))
        if (!known.includes(name)) bad(where, `\`${name}\` isn't in the step`)
      // Every step in every language takes its own solution.
      for (const [t, b] of [
        [en, block],
        [ui, mine],
      ]) {
        const grade = await gradeWrite(b, b.solution)
        if (grade.status !== "right")
          bad(
            where,
            `refuses its own solution: ${grade.error ? faultText(t, grade.error) : grade.notes.map((n) => noteText(t, b, n))}`
          )
        // A grader that says yes to everything would pass the check above.
        const empty = await gradeWrite(b, "")
        if (empty.status === "right") bad(where, "accepts an empty answer")
        graded++
      }
    }
  }
}

// --- Progress ---

const cookie = await load("/src/lib/progress-cookie.ts")
const ids = new Map()
for (const path of english.paths)
  for (const lesson of path.lessons) {
    const key = `${path.slug}/${lesson.slug}`
    const id = cookie.lessonId(key)
    if (ids.has(id))
      bad(
        key,
        `shares its cookie id with ${ids.get(id)}, so rename the new one`
      )
    ids.set(id, key)
  }

// --- A failed download ---

// The app's own failure must never count against the learner, see README.md.
offline = true
vite.environments.ssr.moduleGraph.invalidateAll()
const broken = await load("/src/lib/grade-write.ts")
for (const path of english.paths) {
  for (const lesson of path.lessons) {
    for (const [i, block] of lesson.blocks.entries()) {
      if (block.kind !== "write") continue
      const where = `${path.slug}/${lesson.slug} step ${i + 1}, offline`
      const lazy = block.lang === "ts" || block.lang === "tsx"
      const { status, logs, error } = await broken
        .gradeWrite(block, block.solution)
        .catch(() => ({ status: "an error nobody catches", logs: [] }))
      if (status === "wrong") bad(where, "a failed download is graded as wrong")
      else if (status !== (lazy ? "offline" : "right"))
        bad(where, `Run needs a download it shouldn't: ${status}`)
      if (lazy && (error || logs.length))
        bad(where, "a failed download shows up as the learner's output")
    }
  }
}

await vite.close()
if (problems.length) {
  console.error(problems.join("\n"))
  console.error(`\n${problems.length} problems`)
  process.exit(1)
}
console.log(
  `${steps} steps are complete in both languages, ${graded} solutions graded right`
)
process.exit(0)
