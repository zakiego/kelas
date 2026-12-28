import { go, goPacks } from "./go"
import { fixImports } from "./go-imports"
import { FAIL_RUNTIME, faultText, type Fault } from "./fault"
import { git } from "./git-steps"
import { jsSlip, jsSlipText, type JsSlip } from "./js-slips"
import { PAGE_RUNTIME } from "./page-lite"
import { pages } from "./page"
import type { PageFault } from "./page-lint"
import { python, usesNumpy } from "./python"
import { react } from "./react"
import {
  MOST_STEPS,
  runCounted,
  runFiles,
  runScript,
  type Steps,
  type TestResult,
  isReact,
} from "./run-code"
import { sql } from "./sql"
import type { Table } from "./sql-table"
import { checkTypes } from "./type-check"
import { WEB_RUNTIME } from "./web-lite"
import type { Ui } from "@/i18n/en"
import type {
  GitBlock,
  GivenFile,
  PageBlock,
  WriteBlock,
} from "@/lessons/types"

export type Grade = {
  // "offline" is when the app couldn't check the code. It says nothing about the code.
  status: "right" | "wrong" | "offline"
  // Only a reload can fix it, because Safari doesn't try a failed import again.
  stuck?: boolean
  logs: string[]
  // The rows an sql step gave.
  table?: Table
  error?: Fault
  // Why it's wrong, when the output alone doesn't show it.
  notes: Note[]
  // What became of each test, in a step with tests.
  tests?: TestResult[]
  // What the learner's tests made of every copy of the code, in order: right is a pass
  // on one that works and a failure on a bad one. None when they don't pass on the
  // step's own code yet.
  // `late` is a mistake that only came out after the test was green.
  copies?: { right: boolean; late?: Fault }[]
  // What React says in the console, in its own words. The code still runs.
  warnings?: string[]
  // How much work it was, for a step that counts it and an answer that's right.
  steps?: Steps
}

// Points at the message instead of holding it, so a note already on screen follows
// the language too.
export type Note =
  | { kind: "types"; fault: Fault }
  | { kind: "untyped"; name: string }
  | { kind: "probe"; at: number }
  | { kind: "again"; at: number }
  | { kind: "case"; at: number; got: string; error?: Fault; table?: Table }
  | { kind: "needs" }
  | { kind: "hidden"; at: number; fault?: Fault }
  // What the mistake probably is, from js-slips.ts.
  | { kind: "mistake"; slip: JsSlip }
  // Python takes ^ for something else and says nothing.
  | { kind: "power" }
  | { kind: "slow"; steps: Steps }
  // Wrong or broken with a lot of data, though it worked with a little.
  | { kind: "work"; got: string; error?: Fault }
  // Of an html step: a slip in the markup, and what isn't true about the page.
  | { kind: "slip"; fault: PageFault }
  | { kind: "look"; at: number; width: number }
  // Only sql: what's wrong with the rows, when they alone don't show it.
  | { kind: "columns"; got: number; want: number }
  | { kind: "rowOrder" }
  // BEGIN without COMMIT.
  | { kind: "unfinished" }
  // Of a git step: what isn't true about the project yet.
  | { kind: "repo"; at: number }
  // Changes that belong together, but can still stop halfway.
  | { kind: "apart" }
  // Another number of changed rows than an app would have to see. `at` is the case.
  | { kind: "changes"; got: number; want: number; at?: number }

const norm = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n")
    .trim()

// Python prints 750.0 where someone wrote 450 / 3 * 5, and that's the same amount. A
// step can't ask for one of the two without giving the answer away.
const amounts = (s: string) =>
  s
    .replace(/(?<![\w.])(-?\d+)\.0(?![\w.])/g, "$1")
    .replace(/(?<![\w.])-0(?![\w.])/g, "0")
    // NumPy prints [10. 20.] where whole numbers give [10 20].
    .replace(/(?<=[[\s]-?\d+)\.(?=[\s\]])(?=[^[\n]*\])/g, "")
const matches = (got: string, want: string, lang: WriteBlock["lang"]) =>
  norm(got) === norm(want) ||
  (lang === "py" && loose(got, want) === loose(want, want))

// An f-string with :.2f gives 0.60 where round gives 0.6. That only matters in a step
// that prints such zeros itself.
const loose = (s: string, want: string) =>
  /\.\d+0(?!\d)/.test(want)
    ? amounts(norm(s))
    : amounts(
        norm(s)
          .replace(/(\.\d*?)0+(?![\d.])/g, "$1")
          .replace(/(\d)\.(?![\d\s\]])/g, "$1.0")
      )

export const joinCode = (before = "", src = "", after = "") =>
  [before, src, after].filter(Boolean).join("\n")

// Given code has no semicolons, so a line of JavaScript starting with one of these
// would otherwise run into the line above it.
export const guard = (src: string, lang: WriteBlock["lang"] | "html" = "js") =>
  !["go", "http", "py", "sql", "html", "docker"].includes(lang) &&
  /^\s*[[(`]/.test(src)
    ? `;${src}`
    : src

// Drops comments and what's inside quotes, so `needs` only sees code.
const bare = (src: string, lang: WriteBlock["lang"]) => {
  if (lang === "sql")
    return src.replace(/'(?:''|[^'])*'|--.*|\/\*[\s\S]*?\*\//g, (s) =>
      s[0] === "'" ? "''" : ""
    )
  // In one pass, or a quote in a comment would open a string. The blanks of an
  // f-string are code.
  if (lang === "py")
    return src.replace(
      /([a-z]*)("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#.*/gi,
      (_, kind: string | undefined, text: string | undefined) =>
        kind && text && /f/i.test(kind)
          ? (text.match(/\{[^{}]*\}/g) ?? []).join(" ")
          : text
            ? '""'
            : ""
    )
  // Text over several lines, and a letter can be a quote.
  if (lang === "go")
    return src.replace(
      /"(?:\\.|[^"\\\n])*"|`[^`]*`|'(?:\\.|[^'\\\n])*'|\/\*[\s\S]*?\*\/|\/\/.*/g,
      (s) => (s[0] === "/" ? "" : '""')
    )
  if (lang === "docker") return src.replace(/^\s*#.*/gm, "")
  return src
    .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""')
    .replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, "")
}

// The step's files, with those of a case in place of the ones with the same name.
export const filesFor = (block: WriteBlock, others: GivenFile[] = []) =>
  (block.files ?? []).map(({ name, src }) => ({
    name,
    src: others.find((f) => f.name === name)?.src ?? src,
  }))

function start(
  src: string,
  block: WriteBlock,
  files: GivenFile[] = [],
  web = block.web
) {
  const { lang, page, sim } = block
  const given = [...(block.files ?? []), ...files].map((f) => [f.name, f.src])
  if (isReact(lang))
    return react()!.run({ src, block, files: Object.fromEntries(given), web })
  if (block.files) {
    if (block.tests) {
      const all: Record<string, string> = Object.fromEntries([
        ...given,
        [block.file, src],
      ])
      const entry = Object.keys(all).find((name) => name.endsWith(".test.js"))!
      return runFiles({ ...all, "main.js": all[entry] }, undefined, true)
    }
    return runFiles({
      ...Object.fromEntries(given),
      [block.file ?? "main.js"]: src,
    })
  }
  if (lang === "docker") return runScript(src, lang, sim, undefined, block.file)
  if (lang !== "js") return runScript(src, lang, sim, undefined, web)
  const setup =
    (page || web !== undefined ? FAIL_RUNTIME : "") +
    (web === undefined ? "" : `${WEB_RUNTIME}\n${web}\n`) +
    (page ? PAGE_RUNTIME : "")
  // Strict mode, so a variable that was never declared is an error.
  return runScript(`"use strict"\n${setup}${src}`, lang, sim)
}

// The whole of what it printed is one piece, because Go can print without a line break.
// The learner's own file is main.go, or the one named in `file`.
async function runGo(
  whole: string,
  mine: string,
  block: WriteBlock,
  files?: GivenFile[]
) {
  const src = fixImports(whole, mine)
  const name = block.file ?? "main.go"
  const { text, error, tests } = await go()!.run(
    [...filesFor(block, files).filter((f) => f.name !== name), { name, src }],
    { packs: goPacks(block), test: !!block.tests }
  )
  return {
    // The tests are shown on their own.
    logs: text && !block.tests ? [text.replace(/\n$/, "")] : [],
    // Some mistakes only make sense next to the rest of the code.
    error:
      error && "go" in error
        ? { go: { ...error.go, mine, above: whole.split(mine)[0] } }
        : error,
    tests: tests?.map(({ name: test, fails }) => ({
      name: test,
      fault: fails === undefined ? undefined : { text: fails || "FAIL" },
    })) as TestResult[] | undefined,
  }
}

const lineCount = (src?: string) => (src ? src.split("\n").length : 0)

// A mistake in the step's own hidden code has no line the learner can look at.
async function runPython(src: string, block: WriteBlock, files?: GivenFile[]) {
  const res = await python()!.run([src, block.sim].filter(Boolean).join("\n"), {
    files: filesFor(block, files),
    numpy: usesNumpy(block),
  })
  const { error } = res
  if (!error || !("python" in error) || error.python.line <= lineCount(src))
    return res
  return { ...res, error: { python: { ...error.python, line: 0 } } }
}

// Given code that ends with an empty line puts the caret at the left edge, and the editor
// doesn't show that line. So below it, every line is one up from where Python counts it.
function asSeen(error: Fault | undefined, { before }: WriteBlock) {
  if (!error || !("python" in error) || !before?.endsWith("\n")) return error
  const { line } = error.python
  return line > lineCount(before)
    ? { python: { ...error.python, line: line - 1 } }
    : error
}

// A case can have other given code, so its lines aren't the ones on screen. The
// learner's own lines are found again, and other lines are left out.
function onScreen(
  error: Fault | undefined,
  block: WriteBlock,
  mine: string,
  before?: string
): Fault | undefined {
  if (error && "go" in error) {
    if (error.go.file !== (block.file ?? "main.go")) return error
    const at = error.go.line - lineCount(before)
    const seen = at > 0 && at <= lineCount(mine)
    return {
      go: { ...error.go, line: seen ? at + lineCount(block.before) : 0 },
    }
  }
  if (!error || !("python" in error)) return error
  const line = error.python.line - lineCount(before)
  const known = line > 0 && line <= lineCount(mine)
  return {
    python: {
      ...error.python,
      line: known ? line + lineCount(block.before) : 0,
    },
  }
}

async function run(
  src: string,
  block: WriteBlock,
  expected: string,
  mine: string,
  files?: GivenFile[],
  web?: string
) {
  if (block.lang === "py") return runPython(src, block, files)
  if (block.lang === "go") return runGo(src, mine, block, files)
  const { pending, ...res } = await start(src, block, files, web)
  // Code can leave a promise open on purpose, so that's only worth a word when the
  // output is wrong too.
  if (pending && !res.error && norm(res.logs.join("\n")) !== norm(expected))
    return { ...res, error: { key: "neverSettles", args: [] } as Fault }
  return res
}

const stepCount = (t: Ui, { count, over }: Steps) =>
  over ? t.write.stepsOver(MOST_STEPS) : t.write.steps(count)

// How much work a right answer was.
export const workText = (t: Ui, block: WriteBlock, steps: Steps) =>
  t.write.took(block.work!.when, stepCount(t, steps))

const oneLine = (s: string) => s.split("\n").join(", ")

function slipText(t: Ui, fault: PageFault) {
  const say: (...args: string[]) => string =
    pages()!.words[t.lang].slips[fault.key]
  return say(fault.what, "value" in fault ? fault.value : "")
}

export function noteText(
  t: Ui,
  block: WriteBlock | PageBlock | GitBlock,
  note: Note
) {
  if (note.kind === "slip") return slipText(t, note.fault)
  if (block.lang === "git")
    return note.kind === "repo" ? block.goal[note.at].say : ""
  if (block.lang === "html") {
    if (note.kind !== "look") return ""
    const { say, at } = block.look.checks[note.at]
    // Which screen it was is only news when there's more than one.
    return block.look.widths && !at
      ? pages()!.words[t.lang].onScreen(note.width, say)
      : say
  }
  switch (note.kind) {
    // Only html and git steps have these.
    case "repo":
    case "look":
      return ""
    case "types":
      return faultText(t, note.fault)
    case "untyped":
      return t.write.untyped(note.name)
    case "probe":
      return block.types?.probes?.[note.at].say ?? ""
    case "again":
      return block.types?.again?.[note.at].say ?? ""
    case "needs":
      return block.needs?.say ?? ""
    case "hidden": {
      const { when } = block.cases![note.at]
      return t.write.tests.hidden(when, note.fault && faultText(t, note.fault))
    }
    case "mistake":
      return jsSlipText(t, note.slip)
    case "power":
      return t.write.power
    case "slow": {
      const { mostly } = note.steps
      const slow = t.write.slow(
        block.work!.when,
        stepCount(t, note.steps),
        t.write.steps(block.work!.enough)
      )
      if (!mostly) return slow
      const { name } = mostly
      const why =
        name === "copy"
          ? t.write.slowCopy()
          : /sort/i.test(name)
            ? t.write.slowSort()
            : t.write.slowIn(name)
      return `${slow}. ${why}`
    }
    case "columns":
      return t.write.columnsOff(note.got, note.want)
    case "rowOrder":
      return t.write.rowOrder
    case "unfinished":
      return t.write.unfinished
    case "apart":
      return t.write.apart
    case "changes":
      return t.write.changesOff(
        note.at === undefined ? undefined : block.cases![note.at].when,
        note.got,
        note.want
      )
    case "work": {
      const { when, expected } = block.work!
      if (block.lang === "sql")
        return note.error
          ? t.write.workError(when, faultText(t, note.error))
          : t.write.alsoRows(when)
      return note.error
        ? t.write.workError(when, faultText(t, note.error))
        : t.write.workWrong(when, oneLine(expected), oneLine(note.got))
    }
    case "case": {
      const { when, expected } = block.cases![note.at]
      if (block.lang === "sql")
        return note.error
          ? t.write.alsoRowsError(when, faultText(t, note.error))
          : t.write.alsoRows(when)
      return note.error
        ? t.write.alsoWhenError(
            when,
            oneLine(expected),
            // What's under an error of Python or Go doesn't fit in a sentence.
            faultText(t, note.error).split("\n")[0]
          )
        : t.write.alsoWhen(when, oneLine(expected), oneLine(note.got))
    }
  }
}

// Python code that works and never prints, like 90 / 4 on its own.
const isSilent = (block: WriteBlock, src: string, { error, logs }: Grade) =>
  !error &&
  !logs.join("").trim() &&
  /\bprint\(/.test(block.solution) &&
  !/\bprint\s*\(/.test(bare(joinCode(block.before, src, block.after), "py"))

// A wrong answer in JavaScript also says what the mistake probably is. TypeScript and Python
// have their own messages, and in a step with tests those tell what's wrong.
function withSlip(block: WriteBlock, src: string, grade: Grade): Grade {
  if (block.tests || grade.status !== "wrong") return grade
  if (block.lang === "py" && isSilent(block, src, grade))
    return {
      ...grade,
      notes: [
        ...grade.notes,
        { kind: "mistake", slip: { key: "silent", args: ["print"] } },
      ],
    }
  if (block.lang !== "js") return grade
  const { error, logs, notes } = grade
  const slip = jsSlip({
    whole: joinCode(block.before, src, block.after),
    mine: src,
    error: error && "text" in error ? error.text : undefined,
    printed: !!logs.join("").trim(),
    prints: !error && block.solution.includes("console.log"),
  })
  return slip
    ? { ...grade, notes: [...notes, { kind: "mistake", slip }] }
    : grade
}

// The learner's mistakes come back as values, so anything thrown here is the app's own
// failure and never counts as a wrong answer.
export const gradeWrite = (
  block: WriteBlock | PageBlock | GitBlock,
  src: string
): Promise<Grade> =>
  (block.lang === "html"
    ? look(block, src)
    : block.lang === "git"
      ? git()!.grade(block, src)
      : check(block, src).then((grade) => withSlip(block, src, grade))
  ).catch(() => ({
    status: "offline",
    stuck: true,
    logs: [],
    notes: [],
  }))

// A step with tests. Nothing is compared with what it prints, only the tests count.
async function checkTests(block: WriteBlock, src: string): Promise<Grade> {
  const code = joinCode(block.before, guard(src, block.lang), block.after)
  const test = async (files?: GivenFile[]) => {
    const { logs, error, tests } =
      block.lang === "go"
        ? await runGo(code, src, block, files)
        : await start(code, block, files)
    const failed = tests?.find((t) => t.fault)
    return {
      logs,
      error,
      tests,
      failed,
      fine: !error && !!tests?.length && !failed,
    }
  }
  const { logs, error, tests, failed, fine } = await test()
  const main = { logs, error, tests: tests ?? [] }
  if (block.red ? !!error || !failed : !fine)
    return { ...main, status: "wrong", notes: [] }
  if (block.needs && !block.needs.match.test(bare(src, block.lang)))
    return { ...main, status: "wrong", notes: [{ kind: "needs" }] }

  for (const [at, c] of (block.cases ?? []).entries()) {
    const res = await test(c.files)
    if (!res.fine)
      return {
        ...main,
        status: "wrong",
        notes: [{ kind: "hidden", at, fault: res.error ?? res.failed?.fault }],
      }
  }
  const copies: Grade["copies"] = []
  for (const { bad, files } of block.copies ?? []) {
    const { error, failed, fine, tests } = await test(files)
    // An error after the tests are done belongs to none of them. They were all green, so
    // nothing got caught.
    const caught = !!failed || !tests
    copies.push({
      right: bad ? caught : fine,
      late: bad && !caught ? error : undefined,
    })
  }
  const right = copies.every((c) => c.right)
  return { ...main, copies, status: right ? "right" : "wrong", notes: [] }
}

async function look(block: PageBlock, src: string): Promise<Grade> {
  const found = await pages()!.check(block, src)
  if (found.ok) return { status: "right", logs: [], notes: [] }
  const { faults, at, width } = found
  return {
    status: "wrong",
    logs: [],
    notes: [
      ...faults.map((fault) => ({ kind: "slip" as const, fault })),
      ...(at === undefined ? [] : [{ kind: "look" as const, at, width }]),
    ],
  }
}

async function check(block: WriteBlock, src: string): Promise<Grade> {
  if (block.tests) return checkTests(block, src)
  const { lang, before, after, expected, cases = [], types } = block
  if (lang === "sql") {
    const grade = await sql()!.grade(block, src)
    return grade.status === "right" &&
      block.needs &&
      !block.needs.match.test(bare(src, lang))
      ? { ...grade, status: "wrong", notes: [{ kind: "needs" }] }
      : grade
  }
  const mine = guard(src, lang)
  const main = await run(joinCode(before, mine, after), block, expected, mine)
  const grade = (status: Grade["status"], notes: Note[] = []) => ({
    ...main,
    error: asSeen(main.error, block),
    status,
    notes,
  })

  if (lang === "ts") {
    const probes = types?.probes ?? []
    const found = await checkTypes({
      src: joinCode(before, mine, after),
      typed: types?.typed,
      probes: probes.map((p) => p.code),
    })
    if (!found) return grade("offline")
    if (found.errors.length)
      return grade(
        "wrong",
        found.errors.map((fault) => ({ kind: "types", fault }))
      )
    const notes: Note[] = [
      ...found.untyped.map((name) => ({ kind: "untyped" as const, name })),
      ...probes.flatMap((p, at) =>
        found.probes[at] === !!p.bad ? [{ kind: "probe" as const, at }] : []
      ),
    ]
    if (notes.length) return grade("wrong", notes.slice(0, 1))
    for (const [at, next] of (types?.again ?? []).entries()) {
      const same = await checkTypes({
        src: joinCode(next.before ?? before, mine, next.after ?? after),
      })
      if (!same) return grade("offline")
      if (!!same.errors.length !== !!next.bad)
        return grade("wrong", [{ kind: "again", at }])
    }
  }

  if (main.error || !matches(main.logs.join("\n"), expected, lang))
    return grade(
      "wrong",
      lang === "py" && !main.error && /[\w)]\s*\^\s*\d/.test(bare(src, lang))
        ? [{ kind: "power" }]
        : []
    )

  for (const [at, c] of cases.entries()) {
    const res = await run(
      joinCode(c.before ?? before, mine, c.after ?? after),
      { ...block, app: c.app ?? block.app, ssr: c.ssr ?? block.ssr },
      c.expected,
      mine,
      c.files,
      c.web
    )
    const got = norm(res.logs.join("\n"))
    if (res.error || !matches(got, c.expected, lang))
      return grade("wrong", [
        {
          kind: "case",
          at,
          got,
          error: asSeen(
            onScreen(res.error, block, mine, c.before ?? before),
            block
          ),
        },
      ])
  }

  if (block.needs && !block.needs.match.test(bare(src, lang)))
    return grade("wrong", [{ kind: "needs" }])

  if (!block.work) return grade("right")
  const { work } = block
  const { steps, logs, error } = await runCounted(
    work.data ?? "",
    joinCode(work.before ?? before, mine, work.after ?? after)
  )
  if (steps && (steps.over || steps.count > work.most))
    return grade("wrong", [{ kind: "slow", steps }])
  const got = norm(logs.join("\n"))
  if (error || got !== norm(work.expected))
    return grade("wrong", [{ kind: "work", got, error }])
  return { ...grade("right"), steps }
}
