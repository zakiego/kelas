// Checks the lessons in every language: the translation covers every lesson and
// step, no English is left in it, and every write step accepts its own solution.
// It also checks the rules marked with a check mark in docs/AUTHORING.md.
// Run it with `pnpm check:lessons` after changing a lesson or a translation, and with
// `--save` after adding a lesson. `--only=python,git` runs the code of some paths, so
// parts of it can run side by side. `--words` runs no code, for while you're writing.
import { readFile, readdir, writeFile } from "node:fs/promises"
import {
  dropConnection,
  load,
  loadGo,
  loadDocker,
  loadGit,
  loadPython,
  loadReact,
  loadSql,
  loseNumpy,
  vite,
} from "./app.mjs"
import { record } from "./traces/record.mjs"
import { runWith } from "./traces/run.mjs"

const only = process.argv
  .find((a) => a.startsWith("--only="))
  ?.slice(7)
  .split(",")
const wordsOnly = process.argv.includes("--words")
const problems = []
const bad = (where, what) => problems.push(`${where}: ${what}`)

const { buildLessons } = await load("/src/lessons/all.ts")
const english = buildLessons()
const { en } = await load("/src/i18n/en.ts")
const { gradeWrite, noteText } = await load("/src/lib/grade-write.ts")
const { faultText } = await load("/src/lib/fault.ts")
const { ui } = await load("/src/i18n/id/ui.ts")
const { CODES, canSwitch, inCode } = await load("/src/lessons/in-code.ts")
await loadPython()
await loadReact()
await loadSql()
await loadGo()
await loadDocker()
await loadGit()
const { lessons } = await load("/src/i18n/id/lessons/index.ts")
const indonesian = buildLessons(lessons)

// --- Words ---

// Common English words that Indonesian text never needs. Words that are also code
// (for, if, in, on, has) are left out.
const ENGLISH =
  /\b(?:the|is|are|was|were|you|your|and|with|when|what|which|this|that|these|it|its|of|from|have|not|can|will|would|should|where|how|why|by|an|be|or|but|they|their|there|then|than|nothing|every|each|more|less|into|after|before|text|letter|list|prints|write|page|browser's|anyone|someone)\b/i

// Names and output that stay in English inside a sentence, by what they are.
const KEPT = [
  // Whole lines. They come before the rest, which would take them apart.
  /\bHTTP\/1\.1 \d+ .*/g,
  /\bblocked by CORS policy\b/g,
  /`[^`]*`/g, // code
  /\b[A-Z][A-Z]+\b/g, // SQL's own words
  /"[^"]*"/g, // strings from the code
  /I <3 your cats/g,
  /for\.\.\.of/g,
  // Code in a hint, which has no backticks: this, a call, a field, `a = b` and the
  // names an arrow function takes.
  /\bthis\b/g,
  /\([\w, ]*\)(?= =>)/g,
  /[\w.]*\w\([\w., +]*\)/g,
  /\b\w+(?:\.\w+)+/g,
  /\b\w+ ={1,3} \w+/g,
  /\.then\b/g,
  /\bhi dan you\b/g,
  /\bnot sold\b/gi,
  /\bsingle point of failure\b/gi,
  /\bwrite skew\b/gi,
  // What the tiny model of How LLMs work Advanced reads.
  /“(?:(?:the|is|it|what|color|red|blue|green|black|hat|cup|kite|ball|\.) ?)+”/g,
  /\bEnjoy the show\b/g,
  /\bNot enough cash\b/g,
  /\bYou have mail\b/g,
  /\bSent to (?:Ana|Budi)\b/g,
  /\b\w+=\{[^}]*\}/g, // a prop
  /\{ is: [^}]*\}/g, // the shape of a state
  /\bAna (?:Dewi|Putri)\b/g,
  /\blist(?:\[[^\]]*\]| \[\]\w+)/g, // list[0], and list []int in Go
  /\bphotos\.\w+/g, // scopes
  /\bPage\b/g, // a component in most lessons
  /\bfor \w+(?:, \w+)* in \w+/g,
  /https?:\/\/\S+/g, // addresses, what's after their ?, and types of content
  /\b[\w-]+=[\w&=-]+/g,
  /\btext\/\w+/g,
  /--force-with-lease\b/g, // an option of git push
]
const strip = (s) => KEPT.reduce((t, re) => t.replace(re, " "), s)
// In Python these are the names of things, like array and && are in JavaScript.
const PYTHON = /\b(?:list|and|or|not|with)\b/gi
let inPython = false

// Strings that are the same in both languages on purpose: code, names, numbers and
// terms Indonesian developers use in English.
const SAME_OK =
  /^[^a-zA-Z]*$|^[@\w./-]+(?: ?(?:=|:=) ?\d+)?$|^(?:Go|TypeScript|JavaScript|React|Web developer|Input|Roadmap|Hash|Big O|Stack|Queue|Heap|Sliding window|Dynamic programming|Trees?|Graphs?|[()[\]a]+|O\([^)]*\)|Machine learning|Loss \d+|Access token|Refresh token|Go 1 true|"Go" 1 true|"42"|4 \+ 2|(?:var|const) x = 1|Hi, \w+|ages? .*|a 97, b 98, c 99, d 100|Hash (?:act|cat|hi|3)|Header, payload, signature|Push "hat"|P@ssw0rd!2026|Ana&Budi12081994|undefined: \w+|Sidebar|number \| boolean|Promise<string>|\{"id".*\}|(?:const c|if \(first).*|Age: \w+|\[.*\]|\{.*\}|[\w.]+\(.*\)|(?:Training|Validation|Test) set|Precision [\d.]+, recall [\d.]+|[a-d](?: [a-d])+)$/

// The same for what a program prints, as the options of a quiz.
const PRINTS =
  /^I'm \w+$|^`expect\(.*\)`$|^(?:[a-e]|\d|timer|end)(?: (?:[a-e]|\d|timer|end))+$/

function words(where, english, other) {
  // In SQL -- starts a comment, so it can be code or what an attacker types.
  if (/[\u2013\u2014]|--(?!\w)/.test(other.replace(/`[^`]*`|= 1 --/g, "")))
    bad(where, `has a long dash: ${other}`)
  if ((other.match(/`/g) ?? []).length % 2)
    bad(where, `odd backticks: ${other}`)
  if (/\.$/.test(english) !== /\.$/.test(other))
    bad(where, `full stop at the end differs: ${other}`)
  if (!other.trim()) bad(where, "is empty")
  const left = ENGLISH.exec(
    strip(inPython ? other.replace(PYTHON, " ") : other)
  )
  if (left) bad(where, `English word "${left[0]}": ${other}`)
  // A card can be nothing but code.
  if (
    english === other &&
    strip(other).trim() &&
    // A cell of a table can be a name, like Status code.
    !/\.table\./.test(where) &&
    !SAME_OK.test(other) &&
    !PRINTS.test(other)
  )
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
  inPython = ["python.ts", "snakes.ts"].includes(file)
  const { words: said } = await load(
    `/src/components/lesson/figures/words/${file}`
  )
  walk(`figures.${file}`, said.en, said.id)
}

const page = await load("/src/components/lesson/page-words.ts")
walk("page-words", page.words.en, page.words.id)
const gitWords = await load("/src/components/lesson/git-words.ts")
walk("git-words", gitWords.words.en, gitWords.words.id)

const loadWords = await load("/src/components/lesson/load-words.ts")
walk("load-words", loadWords.words.en, loadWords.words.id)

// --- Lessons ---

const count = (text) => text.split(/\s+/).filter(Boolean).length

// What a learner reads in a block, without its code.
function text(b) {
  return {
    title: b.title,
    body: b.body,
    prompt: b.prompt,
    question: b.question,
    options: b.options,
    groups: b.groups,
    items: b.items?.map((i) => [i.text, i.why]),
    hint: b.hint,
    why: b.why,
    asks: b.asks?.map((a) => a.why),
    actors: b.actors,
    // Code stays the same in every language.
    pieces:
      b.kind === "order"
        ? b.pieces.map((p) => [b.run ? undefined : p.text, p.early])
        : undefined,
    extra: b.extra?.map((p) => [b.run ? undefined : p.text, p.why]),
    sample: b.sample,
    table: b.table,
    hints: b.hints,
    cases: b.cases?.map((c) => c.when),
    probes: b.types?.probes?.map((p) => p.say),
    again: b.types?.again?.map((a) => a.say),
    needs: b.needs?.say,
    work: b.work?.when,
    copies: b.copies?.map((c) => c.say),
    axes: b.visual?.axes,
    kinds: b.visual?.kinds,
    // The names of a shares table are what the model reads, and that's English. So only
    // the ones with a word of ours are checked.
    rows: b.visual?.rows?.filter((name) => /^(?:word|kata) /.test(name)),
    checks: b.look?.checks.map((c) => c.say),
    goal: Array.isArray(b.goal) ? b.goal.map((c) => c.say) : undefined,
  }
}
// What decides an answer. It has to be the same in every language.
// Given code may have its comments in another language, and nothing else.
const GIVEN = ["before", "after", "fold", "src"]
const withoutComments = (v, key) =>
  Array.isArray(v)
    ? v.map((x) => withoutComments(x))
    : v instanceof RegExp
      ? String(v)
      : v && typeof v === "object"
        ? Object.fromEntries(
            Object.entries(v).map(([k, x]) => [k, withoutComments(x, k)])
          )
        : typeof v === "string" && GIVEN.includes(key)
          ? bareCode(v)
          : v
const logic = (b) =>
  JSON.stringify(
    withoutComments({
      ...b,
      ...Object.fromEntries(Object.keys(text(b)).map((k) => [k, undefined])),
      // Compared with the comments in `sim` further down.
      outcomes: undefined,
      code: b.code && b.code.lang,
      cases: b.cases?.map((c) => ({ ...c, when: 0 })),
      probes: b.types?.probes?.map((p) => ({ ...p, say: 0 })),
      again: b.types?.again?.map((a) => ({ ...a, say: 0 })),
      types: b.types?.typed,
      needs: String(b.needs?.match),
      work: b.work && { ...b.work, when: 0 },
      copies: b.copies?.map((c) => ({ ...c, say: 0 })),
      visual: b.visual && {
        ...b.visual,
        axes: 0,
        kinds: 0,
        rows: b.visual.rows?.length,
        cols: b.visual.cols?.length,
      },
      options: b.options?.length,
      groups: b.groups?.length,
      items: b.items?.map((i) => i.group),
      asks: b.asks?.map((a) => ({ ...a, why: 0 })),
      actors: b.actors?.length,
      // On a token step it's a number.
      pieces:
        b.kind === "order"
          ? b.pieces.map((p) => [b.run && p.text, p.who, p.needs])
          : b.pieces,
      extra: b.extra?.map((p) => [b.run && p.text, p.who]),
      hints: b.hints?.length,
      goal: Array.isArray(b.goal) ? b.goal.map((c) => String(c.ok)) : b.goal,
      look: b.look && {
        ...b.look,
        checks: b.look.checks.map((c) => ({ ...c, say: 0, ok: String(c.ok) })),
      },
    })
  )
const keyOf = (path, lesson) => lesson.was?.[0] ?? `${path.slug}/${lesson.slug}`
// Code without what's inside quotes and comments.
const bareText = (src, lang) =>
  src
    .replace(lang === "sql" ? /'[^']*'/g : /"(?:\\.|[^"\\])*"/g, '""')
    .replace({ py: /#.*/g, sql: /--.*/g }[lang] ?? /\/\/.*/g, "")
const defined = (o) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined))
const bareCode = (src) =>
  src
    .replace(/\/\*.*?\*\/|<!--[\s\S]*?-->/g, "")
    .split("\n")
    .map((l) => l.replace(/(^|\s)(?:\/\/|#|--) .*/, "").trimEnd())
    .join("\n")
const comments = (src) => [
  // HTML's own can go on for a few lines.
  ...[...src.matchAll(/<!--([\s\S]*?)-->/g)].map(([, text]) => text),
  ...src
    .split("\n")
    .flatMap(
      (l) =>
        /(?:^|\s)(?:\/\/|#) (.*)/.exec(l)?.[1] ??
        /\/\* (.*?) \*\//.exec(l)?.[1].replace(/<.*>/, "") ??
        []
    ),
]

// Every row of a table is as long as its headings, and a translation has the same numbers.
function checkTable(where, { head, rows }, other) {
  for (const [i, row] of rows.entries())
    if (row.length !== head.length)
      bad(where, `row ${i + 1} of the table has ${row.length} cells`)
  const numbers = (t) =>
    [t.head, ...t.rows]
      .map((row) => row.map((c) => c.replace(/\D/g, "")).join("|"))
      .join()
  if (numbers({ head, rows }) !== numbers(other))
    bad(where, "the table has other numbers in Indonesian")
}

// A sorting step has to fit a phone and can't give itself away.
function checkSort(where, { groups, items, hint }) {
  if (groups.length < 2 || groups.length > 3)
    bad(where, `has ${groups.length} groups, not 2 or 3`)
  if (items.length < 4 || items.length > 7)
    bad(where, `has ${items.length} cards, not 4 to 7`)
  if (new Set(groups).size < groups.length)
    bad(where, "has two groups with the same name")
  const names = (s) =>
    groups.some((g) => s.toLowerCase().includes(g.toLowerCase()))
  for (const [g, name] of groups.entries()) {
    if (name.length > 20) bad(where, `the group "${name}" is over 20 letters`)
    // Three heads next to each other at 320px have room for 11 letters a line.
    if (groups.length === 3 && name.split(" ").some((w) => w.length > 11))
      bad(where, `the group "${name}" has a word over 11 letters`)
    if (!items.some((i) => i.group === g))
      bad(where, `nothing belongs in "${name}"`)
  }
  for (const [i, { text, group, why }] of items.entries()) {
    const card = `${where} card ${i + 1}`
    if (!(group in groups)) bad(card, `has no group ${group}`)
    if (!text?.trim() || !why?.trim()) bad(card, "needs its words and a reason")
    if (count(text) > 18) bad(card, `has ${count(text)} words, not 18`)
    if (count(why) > 25) bad(card, `its reason has ${count(why)} words, not 25`)
    if (names(text)) bad(card, "has a group's name in it")
    // A wrong card shows its reason too, and can still be tried again.
    if (names(why)) bad(card, "its reason names a group")
  }
  if (names(hint)) bad(where, "the hint names a group")
}

// A design has to be a real choice: the one it starts with fails, there's a way that
// works on any evening, and turning everything up isn't it.
const { meets, openDoors } = await load("/src/lib/load-sim.ts")
function checkLoad(where, { world, start, knobs, goals, solution }) {
  const holds = (design, seed) => {
    const result = openDoors(world, { ...start, ...design }, seed)
    return goals.every((goal) => meets(goal, result))
  }
  const names = Object.keys(knobs)
  for (const [knob, values] of Object.entries(knobs)) {
    if (values.some((n, i) => i > 0 && n <= values[i - 1]))
      bad(where, `the values of ${knob} aren't from low to high`)
    if (!values.includes(solution[knob]))
      bad(where, `its solution has no ${knob} from the list`)
    if (start[knob] !== undefined && !values.includes(start[knob]))
      bad(where, `starts with a ${knob} that isn't in the list`)
  }
  if (holds({})) bad(where, "holds before anybody changed something")
  // Other people, on another evening.
  for (const seed of [7, 1, 2, 3, 4, 5])
    if (!holds(solution, seed))
      bad(where, `its solution fails with seed ${seed}`)
  if (
    names.length > 1 &&
    holds(Object.fromEntries(names.map((k) => [k, knobs[k].at(-1)])))
  )
    bad(where, "holds with everything turned up, so nobody has to choose")
  const all = names.reduce(
    (list, k) => list.flatMap((d) => knobs[k].map((n) => ({ ...d, [k]: n }))),
    [{}]
  )
  const right = all.filter((d) => holds(d)).length
  if (right / all.length > 0.4)
    bad(where, `${right} of ${all.length} designs hold, so trying is enough`)
}

// What a trace step asks comes from a real run, so the code runs again here. And every
// question has to catch somebody.
const { askedAt, judge, wantAt } = await load("/src/lib/trace.ts")
const { traceKey } = await load("/scripts/traces/key.ts")
const traces = JSON.parse(await readFile("src/lessons/traces.json", "utf8"))
const traced = new Set()
const runTrace = await runWith({ load, loadGo, loadPython })
async function checkTrace(where, block, twin, tries) {
  const key = traceKey(block)
  traced.add(key)
  let moments
  try {
    moments = await record(block, runTrace)
  } catch (err) {
    return bad(where, err.message)
  }
  if (JSON.stringify(moments) !== JSON.stringify(traces[key]))
    return bad(where, "ran another way than saved. Run `pnpm record:traces`")
  const { asks, watch, code } = block
  const lines = code.src.split("\n")
  if (asks.length < 3 || asks.length > 6)
    bad(where, `has ${asks.length} questions, not 3 to 6`)
  if (lines.length > 14) bad(where, `has ${lines.length} lines, not 14`)
  if (moments.length > 40) bad(where, `runs ${moments.length} lines, not 40`)
  if (watch.length > 4 || watch.some((w) => w.length > 14))
    bad(where, "watches at most 4 values, with names up to 14 letters")
  for (const line of lines)
    if (line.replace(/\t/g, "  ").length > 40)
      bad(where, `this line is too long for a phone: ${line.trim()}`)
  const at = askedAt(block, moments)
  if (at.some((n, i) => n <= (at[i - 1] ?? -1)))
    bad(where, "asks about lines that never run, or in another order")
  const wants = asks.map((a, i) =>
    at[i] < 0 ? null : wantAt(block, moments[at[i]], a.value)
  )
  for (const [i, want] of wants.entries()) {
    const ask = `${where} question ${i + 1}`
    if (want === null) {
      bad(ask, `there's no ${asks[i].value} after line ${asks[i].line}`)
      continue
    }
    if (want.length > 16) bad(ask, `${want} is too long to type`)
    const onScreen = moments[at[i]].before.join(" ").split(/[\s,[\]]+/)
    if (
      asks[i].value === "prints" &&
      want.split(/[\s,[\]]+/).every((part) => onScreen.includes(part))
    )
      bad(ask, `prints ${want}, and that's on screen already`)
    // `row[0] = 7` says nothing about `first[0]`, and that can be the question.
    const [made] = lines[asks[i].line - 1].split(/ :?= /)
    if (
      made.trim().split(" ").at(-1) === asks[i].value &&
      lines[asks[i].line - 1].trim().endsWith(`= ${want}`)
    )
      bad(ask, "the value is right there on the line")
    const alone = new RegExp(
      `(?<![\\w.])${want.replace(/[^\w\s]/g, "\\$&")}(?![\\w])`
    )
    for (const { why } of [asks[i], twin.asks[i]])
      if (alone.test(why)) bad(ask, `the reason says the value ${want}`)
  }
  if (!tries?.right?.length || !(tries.wrong?.length > 1))
    return bad(where, "needs a right row and two wrong ones in scripts/tries")
  const caught = new Set()
  for (const row of [...tries.right, ...tries.wrong]) {
    if (row.length !== asks.length)
      bad(where, `a row in scripts/tries needs ${asks.length} values: ${row}`)
    for (const [i, typed] of row.entries()) {
      if (typed === null || wants[i] === null) continue
      const printed = asks[i].value === "prints"
      const is = judge(typed, wants[i], { strict: block.strict, printed })
      const right = tries.right.includes(row)
      if (right !== (is === "right"))
        bad(where, `question ${i + 1} calls ${typed} ${is}`)
      if (!right) caught.add(i)
    }
  }
  for (const i of asks.keys())
    if (!caught.has(i))
      bad(where, `question ${i + 1} has no wrong value in scripts/tries`)
}

// An order has to be something to work out: it starts wrong, every wrong turn says what
// goes wrong, and every order that really works is taken.
const { LINE, play, programOf, startOf, partsOf } =
  await load("/src/lib/order.ts")
const { runScript } = await load("/src/lib/run-code.ts")
const gitGrade = await load("/src/lib/grade-git.ts")
const { viewOf } = await load("/src/lib/git/view.ts")
const orders = (list) =>
  list.length < 2
    ? [list]
    : list.flatMap((x, i) =>
        orders(list.toSpliced(i, 1)).map((rest) => [x, ...rest])
      )
async function checkOrder(where, block, twin, tries = {}) {
  const { pieces, extra = [], start, run, actors = [] } = block
  const parts = partsOf(block)
  if (pieces.length < 4 || pieces.length > 7 || extra.length > 2)
    bad(where, "needs 4 to 7 pieces, and at most 2 that don't belong")
  if ([...start].sort().join() !== [...parts.keys()].join())
    return bad(where, "`start` needs every piece once")
  if (play(block, startOf(block)).works > 1)
    bad(where, "starts with its first two pieces in the right place")
  for (const b of [block, twin])
    for (const [i, part] of partsOf(b).entries()) {
      const piece = `${where} piece ${i + 1}`
      if (run ? part.text.length > 40 : count(part.text) > 16)
        bad(piece, "is too long for a card: 16 words, or 40 letters of code")
      const reason = i < pieces.length ? part.early : part.why
      const first = b.pieces[i]?.needs?.length === 0 || i === 0
      if (!reason && !first && run?.lang !== "js")
        bad(piece, "doesn't say what goes wrong")
      if (count(reason ?? "") > 40) bad(piece, "says more than 40 words")
      if (part.who !== undefined && !(part.who in actors))
        bad(piece, `there's no actor ${part.who}`)
    }
  // The pieces that aren't used are under the line.
  const whole = (used) => [
    ...used,
    LINE,
    ...[...parts.keys()].filter((i) => !used.includes(i)),
  ]
  const all = orders([...pieces.keys()])
  const right = all.filter((o) => play(block, whole(o)).right)
  if (!right.some((o) => o.join() === [...pieces.keys()].join()))
    bad(where, "refuses its own order")
  if (right.length > all.length / 10)
    bad(where, `${right.length} of ${all.length} orders are right`)
  const { right: more = [], wrong = [] } = tries
  if (right.length > 1 && !more.length)
    bad(where, "has more than one right order, so scripts/tries needs one")
  if (wrong.length < 2) bad(where, "needs two wrong orders in scripts/tries")
  for (const order of more)
    if (!play(block, whole(order)).right) bad(where, `refuses ${order}`)
  for (const { order, stops } of wrong) {
    const played = play(block, whole(order))
    if (played.right) bad(where, `accepts ${order}`)
    else if (played.stops !== stops)
      bad(where, `${order} stops at ${played.stops}, not ${stops}`)
  }

  if (run?.lang === "js") {
    const prints = async (order) => {
      const src = programOf(block, whole(order))
      const { logs, error } = await runScript(src, "js", "", 300)
      return error ? "error" : logs.join("\n")
    }
    const want = await prints([...pieces.keys()])
    if (!want || want === "error") bad(where, `prints ${want || "nothing"}`)
    // What `needs` says is what really happens.
    for (const order of all) {
      const works = (await prints(order)) === want
      if (works !== play(block, whole(order)).right)
        bad(where, `${order} ${works ? "works" : "doesn't work"} when it runs`)
    }
    for (const i of pieces.keys()) {
      const without = [...pieces.keys()].filter((n) => n !== i)
      if ((await prints(without)) === want)
        bad(where, `prints the same without piece ${i + 1}`)
      for (const e of extra.keys())
        if ((await prints(without.toSpliced(i, 0, pieces.length + e))) === want)
          bad(where, `${parts[pieces.length + e].text} works as well`)
    }
  }
  if (run?.lang === "git") {
    const end = (order) => {
      const typed = order.map((i) => parts[i].text).join("\n")
      gitGrade.transcript(run.setup, typed)
      return JSON.stringify(
        viewOf(gitGrade.startOf({ setup: `${run.setup}\n${typed}` }))
      )
    }
    const want = end([...pieces.keys()])
    for (const order of right)
      if (end(order) !== want) bad(where, `${order} leaves another project`)
    for (const { order } of wrong)
      if (end(order) === want) bad(where, `${order} works in Git`)
  }
}

// The SQL a step shows has to run, and its tables have to exist.
const { runSql } = await load("/src/lib/sql-runner.ts")
const { compareTables, readTable } = await load("/src/lib/sql-table.ts")
async function checkRows(where, block) {
  const { db, add, show = [], folded = [], code } = block
  const setup = [db, add].filter(Boolean).join(";\n")
  const queries = [...show, ...folded].map((name) => `SELECT * FROM ${name}`)
  if (code?.run && code.lang === "sql") queries.push(code.src)
  if (queries.length && !db) bad(where, "shows tables without a `db`")
  for (const src of queries) {
    const { error, table } = await runSql({ setup, src })
    if (error || !table?.rows.length)
      bad(where, `${src} gives ${error ? faultText(en, error) : "no rows"}`)
  }
  if (block.kind !== "write" || block.lang !== "sql") return
  // A case with the same rows doesn't catch an answer that's typed in by hand.
  for (const c of block.cases ?? [])
    if (!compareTables(readTable(block.expected), readTable(c.expected), true))
      bad(where, `the case "${c.when}" gives the same rows as the step`)
}

const lessonsOf = (path) => path.levels.flatMap((l) => l.lessons)
// A lesson that can be done in Python and in JavaScript is checked in both, as two
// lists of steps. `code` is empty for every other lesson.
const codesOf = (path, lesson) => {
  const level = path.levels.find((l) => l.lessons.includes(lesson))
  const all = level.lessons.map((l) => l.blocks)
  return canSwitch(all, lesson.blocks) ? CODES : [""]
}
const isPython = (b) => b.kind === "write" && b.lang === "py"
const stepIn = (block, code) => (code ? inCode(block, code) : block)
const place = (path, lesson, i, code) =>
  `${path.slug}/${lesson.slug} step ${i + 1}${code ? `, ${code}` : ""}`

for (const [i, track] of english.tracks.entries()) {
  const mine = indonesian.tracks[i]
  const at = `track ${track.slug}`
  walk(
    at,
    [track.title, track.summary, track.stages.map((x) => x.title)],
    [mine.title, mine.summary, mine.stages.map((x) => x.title)]
  )
  for (const { path, levels = [] } of track.stages.flatMap((x) => x.parts)) {
    const real = english.paths.find((p) => p.slug === path)
    if (!real) bad(at, `there is no path ${path}`)
    for (const id of levels)
      if (!real?.levels.some((l) => l.id === id))
        bad(at, `${path} has no ${id} level`)
  }
}
for (const { slug } of english.paths)
  if (
    !english.tracks.some((t) =>
      t.stages.some((x) => x.parts.some((p) => p.path === slug))
    )
  )
    bad(slug, "isn't in any track, so nobody finds it on the roadmap")

// Other right answers, and wrong ones that beginners write. Python steps need both, and
// so do steps that count their work.
const TRIES = Object.assign(
  {},
  ...(await Promise.all(
    (await readdir("scripts/tries").catch(() => [])).map(
      async (file) => (await import(`./tries/${file}`)).default
    )
  ))
)
const tried = new Set()
// Comments in exercises that nobody translated yet.
const stillEnglish = new Set()
const translated = new Set(Object.values(lessons.comments))

let steps = 0
let graded = 0
for (const [p, path] of english.paths.entries()) {
  const other = indonesian.paths[p]
  if (path.slug !== other.slug) bad(path.slug, "paths are in another order")
  if (only && !only.includes(path.slug)) continue
  inPython = path.slug === "python"
  walk(
    path.slug,
    [
      path.title,
      path.summary,
      path.levels.map((l) => [l.goal, l.needs ?? "1"]),
    ],
    [
      other.title,
      other.summary,
      other.levels.map((l) => [l.goal, l.needs ?? "1"]),
    ]
  )
  if (
    lessonsOf(path).length !==
    Object.keys(lessons.paths[path.slug].lessons).length
  )
    bad(path.slug, "has another number of lessons")
  for (const [l, lesson] of lessonsOf(path).entries()) {
    const twin = lessonsOf(other)[l]
    const at = `${path.slug}/${lesson.slug}`
    walk(at, [lesson.title, lesson.summary], [twin.title, twin.summary])
    const said = lessons.paths[path.slug].lessons[lesson.slug].blocks
    if (said.length !== lesson.blocks.length)
      bad(at, `has ${said.length} steps, not ${lesson.blocks.length}`)
    steps += lesson.blocks.length
    const versions = codesOf(path, lesson).flatMap((code) =>
      lesson.blocks.map((block, i) => ({ block, i, code }))
    )
    for (const { block: raw, i, code } of versions) {
      const block = stepIn(raw, code)
      const mine = stepIn(twin.blocks[i], code)
      const where = place(path, lesson, i, code)
      inPython =
        path.slug === "python" || code === "py" || lesson.blocks.some(isPython)
      if (!code && raw.python) bad(where, "has Python, and other steps don't")
      // JSX has {{ too, so a lesson in one language only looks for a whole one.
      const twoWays = code ? /\{\{|\}\}/ : /\{\{\w[^}]*\|[^}]*\}\}/
      if (twoWays.test(JSON.stringify([text(block), text(mine)])))
        bad(where, "has a {{Python|JavaScript}} that isn't closed")
      walk(where, defined(text(block)), defined(text(mine)))
      if (logic(block) !== logic(mine)) bad(where, "the logic differs")
      if (block.code) {
        const prose = ["text", "http"].includes(block.code.lang)
        if (!prose && bareCode(block.code.src) !== bareCode(mine.code.src))
          bad(where, "the code differs, not only its comments")
        const read = prose ? [mine.code.src] : comments(mine.code.src)
        for (const line of read) {
          const left = ENGLISH.exec(
            strip(
              block.code.lang === "python" ? line.replace(PYTHON, " ") : line
            )
          )
          if (left) bad(where, `English word "${left[0]}" in code: ${line}`)
        }
      }
      await checkRows(where, block)
      // Learners read what was tried afterwards.
      const attempts = [
        ...((block.lang === "sql" && block.sim) || "").matchAll(/^-- (.+)$/gm),
      ].map((m) => m[1])
      if (attempts.length !== (mine.outcomes?.length ?? 0))
        bad(where, `needs ${attempts.length} \`outcomes\` in the translation`)
      else walk(`${where} outcomes`, attempts, mine.outcomes ?? [])
      if (block.table) checkTable(where, block.table, mine.table)
      if (block.kind === "sort")
        for (const b of [block, mine]) checkSort(where, b)
      if (block.kind === "load") checkLoad(where, block)
      if (block.kind === "order") {
        await checkOrder(where, block, mine, TRIES[where])
        tried.add(where)
      }
      if (block.kind === "trace") {
        await checkTrace(where, block, mine, TRIES[where])
        tried.add(where)
      }
      if (block.kind !== "write") continue
      for (const src of [
        mine.before,
        mine.after,
        ...(mine.files ?? []).map((f) => f.src),
      ])
        for (const line of comments(src ?? "")) {
          const words = strip(
            ["py"].includes(block.lang) ? line.replace(PYTHON, " ") : line
          )
          if (!translated.has(line) && ENGLISH.test(words))
            stillEnglish.add(`${where}: ${line}`)
        }
      // Folded code is only hidden, so it has to be the start of what's on screen.
      if (block.fold && !block.before?.startsWith(block.fold))
        bad(where, "folds code that isn't at the start")
      if (
        block.web !== undefined &&
        (block.files || !["http", "js"].includes(block.lang))
      )
        bad(
          where,
          "has a web, and that's only for http and js steps without files"
        )
      // Names in backticks have to be real: from the code or the output.
      const known = [block.before, block.after, block.solution, block.expected]
        .concat(
          block.sim,
          block.setup,
          block.web,
          block.app,
          block.files?.flatMap((f) => [f.name, f.src]).join("\n"),
          // What a page says, without its tags.
          block.lang === "html" && block.solution.replace(/<[^>]*>/g, ""),
          block.types?.probes?.map((p) => p.code).join("\n"),
          '3 OR 1 = 1 escapeHtml(text) <a href="..">website</a> WHERE writer = \'',
          "members.map((m) => ({ cat: m.cat }))",
          'Response.json(value) ["", "teas", "7"] writeLog(id, text) /orders?user=budi GET Number(null) Number("abc") NaN save({ owner, text, done }) DELETE /chores/5',
          'String(5) Number("5") for...in any { handle(event: T): void }',
          'main div undefined null key={Math.random()} useMemo(() => work(a), [a]) slice(start, end) startTransition(() => { … }) disabled={true} { is: "done", books } { is: "failed" }',
          "toPay(80, 0) vi.advanceTimersByTime(ms)",
          "(a > 1) & (b == 0) np.where(check, a, b) np.argsort(a)",
          'a[a > 4] DRINKS.index("latte")',
          "np.concatenate([a, b], axis=1) np.concatenate([K, [new]]) seen[0][1]",
          "np.maximum(0, scores) model.step(picked) back * hidden (2, 1) range(0, 10, 4) rng.normal(0, 0.1, shape) np.zeros((64, 16)) np.zeros((16, 10))",
          "slices.Sort(list) append(a, b...) slices.Sorted(maps.Keys(m)) slices.SortFunc(list, compare)",
          '#000 #fff !important normal 3.5rem 14rem break split atob Date.now() exp $ true false name=value tokens.delete(id) Map Cache-Control: no-cache rows.slice(2, 4) loadPage(1) { items, more } find(text, signal) includes shift Math.floor(2.5) "ana" < "budi" done.has(id) done.add(id) UPDATE Math.min(a, b) promise.finally(go) 2 ** 3'
        )
        .join("\n")
      for (const [, name] of mine.prompt.matchAll(/`([^`]+)`/g))
        if (!known.includes(name)) bad(where, `\`${name}\` isn't in the step`)
      // A page needs a browser to say where things are, so `pnpm check:html` grades these.
      if (block.lang === "html") {
        const { right = [], wrong = [] } = TRIES[where] ?? {}
        if (right.length < 2 || wrong.length < 2)
          bad(
            where,
            "needs two other right answers and two wrong ones in scripts/tries/html.mjs"
          )
        tried.add(where)
        continue
      }
      if (wordsOnly) continue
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
        if (!b.work) continue
        const { count } = grade.steps ?? {}
        if (count !== b.work.enough)
          bad(
            where,
            `says ${b.work.enough} steps, and the solution takes ${count}`
          )
        if (b.work.most < b.work.enough) bad(where, "leaves no room")
      }
      const tries = TRIES[where]
      if (
        !tries &&
        (block.work ||
          block.tests ||
          ["py", "sql", "git", "go", "docker"].includes(block.lang) ||
          code)
      )
        bad(where, "has no other answers in scripts/tries")
      if (!tries) continue
      tried.add(where)
      const { right, wrong, slow = [] } = tries
      if (right.length < 2 || wrong.length < 2)
        bad(where, "needs two other right answers and two wrong ones at least")
      if (block.work && !slow.length)
        bad(
          where,
          "counts its work, so it needs a slow answer in scripts/tries"
        )
      for (const src of right) {
        const { status, error, notes } = await gradeWrite(block, src)
        if (status !== "right")
          bad(
            where,
            `refuses a right answer:\n${src}\n  ${error ? faultText(en, error) : notes.map((n) => noteText(en, block, n))}`
          )
      }
      for (const one of wrong) {
        // For a project in Git, `say` is the number of the check that should fail.
        const { src, say } = typeof one === "string" ? { src: one } : one
        const { status, notes } = await gradeWrite(block, src)
        if (status !== "wrong") bad(where, `accepts a wrong answer:\n${src}`)
        else if (say !== undefined && notes[0]?.at !== say)
          bad(where, `says check ${notes[0]?.at} and not ${say} about:\n${src}`)
      }
      for (const src of slow) {
        const { status, notes } = await gradeWrite(block, src)
        if (status !== "wrong" || notes[0]?.kind !== "slow")
          bad(where, `doesn't call this slow:\n${src}`)
      }
    }
  }
}

for (const where of Object.keys(TRIES))
  if (
    !wordsOnly &&
    !tried.has(where) &&
    (!only || only.includes(where.split("/")[0]))
  )
    bad(where, "is in scripts/tries, but isn't a step")

// --- Teaching rules, see docs/AUTHORING.md ---

const { minutesOf } = await load("/src/lessons/minutes.ts")
// Nobody reads these anymore.
const byHand = []

const LEVELS = ["basic", "intermediate", "advanced"]
const own = (b) => b.kind === "write" || b.kind === "essay" || b.kind === "code"

// Passed by choosing, so it never carries a level.
const picked = (b) => ["quiz", "sort", "trace", "order"].includes(b.kind)

for (const path of english.paths) {
  const ids = path.levels.map((l) => LEVELS.indexOf(l.id))
  if (ids.some((n, i) => i > 0 && n <= ids[i - 1]))
    bad(path.slug, "levels are in the wrong order")

  for (const level of path.levels) {
    const at = `${path.slug} ${level.id}`
    if (/[.!]$/.test(level.goal) || /^[A-Z]/.test(level.goal))
      bad(at, 'the goal finishes "After this you can", without a full stop')
    if (/^(?:understand|know|learn)\b/.test(level.goal))
      bad(at, "the goal has to be something you can see someone do")
    if (level.lessons.length < 3 || level.lessons.length > 12)
      bad(
        at,
        `has ${level.lessons.length} lessons, not 2 to 11 and a checkpoint`
      )

    const last = level.lessons.at(-1)
    if (
      level.lessons.filter((l) => l.checkpoint).length !== 1 ||
      !last.checkpoint
    )
      bad(at, "has to end with its one checkpoint")
    if (last.slug !== `checkpoint-${level.id}` && !last.was)
      bad(at, `the checkpoint's slug has to be checkpoint-${level.id}`)
    if (last.blocks[0].kind !== "read" || last.blocks[0].code)
      bad(at, "the checkpoint opens with a scene, in words only")
    if (last.blocks.filter(own).length < 2)
      bad(
        at,
        "the checkpoint needs two steps in the learner's own code or words"
      )
    if (last.blocks.filter(picked).length > 2)
      bad(
        at,
        "the checkpoint has more than two steps that aren't their own code or words"
      )

    const places = level.lessons.flatMap((l) =>
      l.blocks.flatMap((b) => (b.kind === "quiz" ? [b.answer] : []))
    )
    for (const place of new Set(places)) {
      const same = places.filter((n) => n === place).length
      if (places.length > 3 && same / places.length > 0.6)
        bad(
          at,
          `the right answer is option ${place + 1} in ${same} of ${places.length} quizzes`
        )
    }

    for (const lesson of level.lessons) {
      const where = `${path.slug}/${lesson.slug}`
      const { blocks } = lesson
      const minutes = minutesOf(lesson, level.id)
      if (blocks.length < 3 || blocks.length > 7)
        bad(where, `has ${blocks.length} steps, not 3 to 7`)
      if (minutes > (lesson.checkpoint ? 45 : 30))
        bad(
          where,
          `takes about ${minutes} minutes, so split it or make it smaller`
        )
      if ("minutes" in lesson) byHand.push(where)
      if (blocks.filter((b) => b.kind === "read").length > 2)
        bad(where, "has more than two reading steps")
      for (const [i, b] of blocks.entries()) {
        for (const code of b.kind === "read" ? codesOf(path, lesson) : []) {
          const at = place(path, lesson, i, code)
          const translated = lessonsOf(
            indonesian.paths.find((p) => p.slug === path.slug)
          ).find((l) => l.slug === lesson.slug).blocks[i]
          for (const [lang, step] of [
            ["English", b],
            ["Indonesian", translated],
          ]) {
            const { body } = stepIn(step, code)
            if (count(body) > 130)
              bad(at, `has ${count(body)} ${lang} words to read, not 130`)
            for (const p of body.split("\n\n"))
              if (count(p) > 65)
                bad(at, `a ${lang} paragraph has ${count(p)} words, not 65`)
          }
        }
        if (b.kind === "essay" && b.points.length > 3)
          bad(`${where} step ${i + 1}`, "asks for more than three ideas")
      }
    }
  }
}

// A sign or method a solution needs has to be shown before it: in an earlier step of
// the path, in JavaScript Basic, in a JavaScript level the level says it needs, or in
// the step's own words and code.
const NEEDS =
  /(?<=[\w)\]"`])\.[a-zA-Z]+\(?|=>|===|!==|&&|\|\||\?\?|%|\*|!(?=\w)|\b(?:while|switch|class|async|await|break|continue|typeof|try|throw|new)\b/g
const PYTHON_NEEDS =
  /(?<=[\w)\]"])\.[a-z_]+\(|==|!=|<=|>=|\/\/|\*\*|[-+*/%]=?|\b(?:and|or|not|in|elif|while|def|return|break|continue|import|None|True|False|try|raise|class|lambda|range|len|str|int|float|round|sum|min|max|sorted|enumerate|zip|abs)\b/g
// The words of SQL, and its signs.
const SQL_NEEDS =
  /\b(?:select|from|where|and|or|not|in|between|like|is|null|as|order|desc|limit|offset|group|having|count|sum|avg|min|max|distinct|join|left|on|insert|values|update|set|delete|create|table|index|unique|primary|references|check|default|begin|commit|rollback|case|when|with|over|partition|rank|row_number|lag|exists|coalesce|substr|union|alter|add|column|rename|drop|explain|integer|text|real|strict|conflict|recursive)\b|<>|<=|>=|[<>*/%+-]/gi
const shown = (b) =>
  [
    ...(b.kind === "order" && b.run ? partsOf(b).map((p) => p.text) : []),
    b.code?.src,
    b.body,
    // In SQL a word like OR can be explained in a quiz or with a card.
    b.why,
    b.prompt,
    b.before,
    b.after,
    b.solution,
    b.expected,
    ...(b.files ?? []).map((f) => f.src),
  ]
    .filter(Boolean)
    .join("\n")
const taughtIn = (slug, id = "basic") =>
  english.paths
    .find((p) => p.slug === slug)
    .levels.find((l) => l.id === id)
    .lessons.flatMap((l) => l.blocks)
    .map(shown)
    .join("\n")
const basics = taughtIn("javascript")
const more = taughtIn("javascript", "intermediate")
const pythonBasics = taughtIn("python")
const morePython = taughtIn("python", "intermediate")
const machineLearning = ["basic", "intermediate", "advanced"]
  .map((id) => taughtIn("machine-learning", id))
  .join("\n")
for (const [path, code] of english.paths.flatMap((p) =>
  CODES.map((c) => [p, c])
)) {
  // TypeScript, React and Go
  // have too many names of their own for this to say anything.
  let seen = ["javascript", "python", "sql"].includes(path.slug)
    ? ""
    : code === "py"
      ? pythonBasics
      : basics
  // What the first level says it needs from another path.
  if (/SQL Basic/.test(path.levels[0].needs)) seen += taughtIn("sql")
  for (const lesson of lessonsOf(path)) {
    const level = path.levels.find((l) => l.lessons.includes(lesson))
    if (
      lesson === level.lessons[0] &&
      /JavaScript Intermediate/.test(level.needs)
    )
      seen += more
    if (lesson === level.lessons[0] && /Python Intermediate/.test(level.needs))
      seen += morePython
    // Which needs Python Intermediate too.
    if (
      lesson === level.lessons[0] &&
      /Machine learning Advanced/.test(level.needs)
    )
      seen += morePython + machineLearning
    // A lesson in one language is read once, with everything shown before it.
    const both = !!codesOf(path, lesson)[0]
    const mine = lesson.blocks.some(isPython) ? "py" : "js"
    if (!both && code !== mine) continue
    for (const [i, raw] of lesson.blocks.entries()) {
      const b = stepIn(raw, both && code)
      if (b.kind === "write" && ["js", "py", "sql"].includes(b.lang)) {
        const { solution, ...given } = b
        const known = seen + shown(given)
        for (const [sign] of bareText(solution, b.lang).matchAll(
          { py: PYTHON_NEEDS, sql: SQL_NEEDS }[b.lang] ?? NEEDS
        )) {
          // Text says "and" and "in" all the time, so SQL's own words count only
          // in capitals.
          if (b.lang === "sql" && known.includes(sign.toUpperCase())) continue
          const name = sign.replace(/[.(]/g, "")
          // A field like `.exp` only has to be somewhere in the data.
          // And a name the solution makes itself needs no showing.
          const field =
            /^\.\w+$/.test(sign) &&
            (known.includes(name) || solution.includes(`${name} = `))
          // Something the given code makes, like `isOver: () =>` in an object.
          const given =
            known.includes(`def ${name}(`) || known.includes(`${name}: (`)
          if (
            known.includes(sign) ||
            field ||
            given ||
            known.includes(`\`${name}`) ||
            known.includes(`np.${name}(`) ||
            known.includes(`.${name}\``)
          )
            continue
          bad(
            place(path, lesson, i, both && code),
            `needs ${sign}, which nothing before it shows`
          )
        }
      }
      seen += "\n" + shown(b)
    }
  }
}

if (!only)
  for (const key of Object.keys(traces))
    if (!traced.has(key))
      bad("traces.json", `${key} isn't in a lesson. Run \`pnpm record:traces\``)

// --- Progress ---

// Progress is saved by address and step number. So a lesson that's live never loses
// its address and never gains a step, or people lose what they finished.
const RELEASED = "src/lessons/released.json"
const released = JSON.parse(await readFile(RELEASED, "utf8").catch(() => "{}"))
const now = Object.fromEntries(
  english.paths
    .flatMap((p) => lessonsOf(p).map((l) => [keyOf(p, l), l.blocks.length]))
    .sort(([a], [b]) => (a < b ? -1 : 1))
)
for (const [key, had] of Object.entries(released)) {
  if (!(key in now))
    bad(key, `is gone. Give the lesson \`was: ["${key}"]\` when it moved`)
  else if (now[key] > had)
    bad(
      key,
      `went from ${had} to ${now[key]} steps, so it isn't finished anymore for people who did it. Add a lesson instead`
    )
}
const saving = !only && !wordsOnly && process.argv.includes("--save")
if (!saving)
  for (const key of Object.keys(now))
    if (!(key in released))
      bad(
        key,
        "is new. Run `pnpm check:lessons --save` and commit released.json"
      )

// --- A failed download ---

// The app's own failure must never count against the learner, see README.md.
const { usesNumpy } = await load("/src/lib/python.ts")
const numpySteps = english.paths.flatMap((p) =>
  lessonsOf(p).flatMap((l) =>
    l.blocks.flatMap((b, i) =>
      usesNumpy(b) ? [{ where: place(p, l, i), block: b }] : []
    )
  )
)
if (numpySteps.length) {
  // Python is here, and only NumPy didn't come.
  loseNumpy(true)
  vite.environments.ssr.moduleGraph.invalidateAll()
  const { gradeWrite: without } = await load("/src/lib/grade-write.ts")
  await loadPython()
  for (const { where, block } of wordsOnly ? [] : numpySteps) {
    const { status, logs } = await without(block, block.solution)
    if (status !== "offline" || logs.length)
      bad(where, "a failed download of NumPy says something about the code")
  }
  loseNumpy(false)
}

// Without running any code there's nothing left to check.
const offline = wordsOnly ? [] : english.paths
dropConnection()
const broken = await load("/src/lib/grade-write.ts")
await loadPython()
await loadReact()
await loadSql()
await loadGo()
await loadDocker()
await loadGit()
for (const path of offline) {
  if (only && !only.includes(path.slug)) continue
  for (const [lesson, code] of lessonsOf(path).flatMap((l) =>
    codesOf(path, l).map((c) => [l, c])
  )) {
    for (const [i, raw] of lesson.blocks.entries()) {
      const block = stepIn(raw, code)
      // What an html step needs comes with the lesson.
      if (block.kind !== "write" || block.lang === "html") continue
      const where = `${place(path, lesson, i, code)}, offline`
      const lazy =
        ["ts", "tsx", "jsx", "py", "sql", "go"].includes(block.lang) ||
        !!block.files ||
        !!block.work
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
// Only when all is well, or it would hide a lesson that lost its progress.
if (saving)
  await writeFile(
    RELEASED,
    `${JSON.stringify({ ...released, ...now }, null, 2)}\n`
  )
if (byHand.length)
  console.log(
    `Minutes are worked out from the steps now, so delete \`minutes\` here: ${byHand.join(", ")}`
  )
if (stillEnglish.size)
  console.log(
    `These comments in exercises are still English. Add them to src/i18n/id/comments.ts:\n${[...stillEnglish].join("\n")}`
  )
if (Object.keys(TRIES).some((k) => /^html\//.test(k)))
  console.log(
    "Run `pnpm check:html` too. It grades the html steps in a browser"
  )
console.log(
  `${steps} steps are complete in both languages, ${graded} solutions graded right`
)
process.exit(0)
