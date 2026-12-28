import startSqlite from "@sqlite.org/sqlite-wasm"
import { createHighlighterCoreSync } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"
import bash from "shiki/dist/langs/bash.mjs"
import css from "shiki/dist/langs/css.mjs"
import docker from "shiki/dist/langs/docker.mjs"
import go from "shiki/dist/langs/go.mjs"
import html from "shiki/dist/langs/html.mjs"
import javascript from "shiki/dist/langs/javascript.mjs"
import python from "shiki/dist/langs/python.mjs"
import rust from "shiki/dist/langs/rust.mjs"
import sql from "shiki/dist/langs/sql.mjs"
import tsx from "shiki/dist/langs/tsx.mjs"
import vitesseLight from "shiki/dist/themes/vitesse-light.mjs"
import { FIGURES } from "@/components/lesson/figures/names"
import { lessons as indonesian } from "@/i18n/id/lessons"
import { buildLessons, outlineOf } from "@/lessons/all"
import type {
  Block,
  ColorRun,
  GivenTable,
  Level,
  OnDatabase,
  OnRepo,
  Snippet,
  TraceBlock,
  TraceMoment,
} from "@/lessons/types"
import traces from "@/lessons/traces.json"
import { nameOfColor, type CodeColor } from "@/lib/code-colors"
import { viewOf } from "@/lib/git/view"
import { startOf, transcript } from "@/lib/grade-git"
import { makeEngine } from "@/lib/sql-engine"
import { writeTable } from "@/lib/sql-table"
import { traceKey } from "../traces/key"

// What happened when the code of a trace step ran, by `traceKey`.
const recorded = traces as unknown as Record<string, TraceMoment[]>
function momentsOf(block: TraceBlock) {
  const moments = recorded[traceKey(block)] as TraceMoment[] | undefined
  if (!moments)
    throw new Error(
      `"${block.title}" has no recorded run. Run \`pnpm record:traces\``
    )
  return moments
}

const highlighter = createHighlighterCoreSync({
  themes: [vitesseLight],
  langs: [bash, css, docker, go, html, javascript, python, rust, sql, tsx],
  engine: createJavaScriptRegexEngine(),
})

const LANGS = new Set([
  "bash",
  "css",
  "go",
  "html",
  "javascript",
  "js",
  "python",
  "rust",
  "jsx",
  "sql",
  "tsx",
  "docker",
])

// The whole sample as [length, color] pairs, spaces and line breaks included.
function withColors(code: Snippet): Snippet {
  const { src, lang } = code
  if (!LANGS.has(lang)) return code
  const { tokens } = highlighter.codeToTokens(src, {
    lang: lang === "js" ? "javascript" : lang === "jsx" ? "tsx" : lang,
    theme: "vitesse-light",
  })
  const colors: ColorRun[] = []
  const add = (text: string, color: ColorRun[1]) => {
    const last = colors.at(-1)
    // Spaces have no color of their own, so they join the word before them.
    if (last && (last[1] === color || !text.trim())) last[0] += text.length
    else colors.push([text.length, color])
  }
  tokens.forEach((line, i) => {
    if (i > 0) add("\n", "")
    for (const t of line) add(t.content, t.color ? nameOfColor(t.color) : "")
  })
  return { ...code, colors }
}

function colored(block: Block): Block {
  // A write step has its code and its Python in the editor, which colors them itself.
  if (block.kind === "read" || block.kind === "quiz")
    return {
      ...block,
      code: block.code && withColors(block.code),
      python: block.python && withColors(block.python),
    }
  if (block.kind === "trace")
    return { ...block, moments: momentsOf(block), code: withColors(block.code) }
  return "code" in block && block.code
    ? { ...block, code: withColors(block.code) }
    : block
}

const sqlite = makeEngine(await startSqlite())
const pieces = ({ db, add }: OnDatabase) =>
  [db, add].filter(Boolean).join(";\n")

function rowsOf(on: OnDatabase, src: string) {
  const { table, error } = sqlite({ setup: pieces(on), src }, 10_000)
  if (error || !table)
    throw new Error(
      `This SQL in a lesson gives no rows: ${error?.text ?? error?.lint?.rule}\n${src}`
    )
  return table
}

// More rows than this don't fit a phone next to a question.
const MOST = 10
const SOME = 6

function givenTable(on: OnDatabase, name: string): GivenTable {
  const all = rowsOf(on, `SELECT * FROM ${name}`)
  const [[count]] = rowsOf(on, `SELECT COUNT(*) FROM ${name}`).rows
  const long = Number(count) > MOST
  const rows = long ? all.rows.slice(0, SOME) : all.rows
  return {
    name,
    rows: writeTable({ ...all, rows }),
    ...(long && { more: Number(count) - SOME }),
  }
}

// The rows a lesson shows come from running its SQL, so they can't be wrong. Only a
// step the learner writes needs the database in the browser too.
function withRows(block: Block): Block {
  if (!("db" in block) || !block.db) return block
  const { show = [], folded = [], ...rest } = block
  const { db: _, add: _add, ...words } = rest
  const tables = [
    ...show.map((name) => givenTable(block, name)),
    ...folded.map((name) => ({
      ...givenTable(block, name),
      folded: true as const,
    })),
  ]
  const out = (rest.kind === "write" ? rest : words) as Block
  if ("code" in out && out.code?.run) {
    const { run: _run, ...code } = out.code
    out.code = { ...code, gives: writeTable(rowsOf(block, code.src)) }
  }
  return tables.length ? ({ ...out, tables } as Block) : out
}

// The color of what someone types, and of what Git says back.
const TYPED: CodeColor = "text"
const SAID: CodeColor = "said"

// What a sample in a terminal shows comes from running it, so it can't be wrong.
function withAnswers(setup: string, code: Snippet): Snippet {
  const { run: _run, ...rest } = code
  const parts = transcript(setup, code.src).flatMap(({ typed, lines }) => [
    { text: `$ ${typed}\n`, color: TYPED },
    ...(lines.length ? [{ text: `${lines.join("\n")}\n`, color: SAID }] : []),
  ])
  const last = parts.at(-1)!
  last.text = last.text.replace(/\n$/, "")
  return {
    ...rest,
    src: parts.map((p) => p.text).join(""),
    colors: parts.map((p) => [p.text.length, p.color]),
  }
}

// The drawing of a project, and the samples in its terminal. Only a step where the
// learner types needs the commands that make the project.
function withRepo(block: Block): Block {
  const on = block as Block & OnRepo & { code?: Snippet }
  if (block.kind === "write" && block.lang === "git") return block
  const { setup = "", see, ...rest } = on
  const out = { ...rest } as typeof on
  if (see) Object.assign(out, { see, view: viewOf(startOf({ setup })) })
  if (out.code?.lang === "git" && out.code.run)
    out.code = withAnswers(setup, out.code)
  return out
}

// JSON, plus what JSON doesn't have: the patterns in `needs`, and the questions an html
// step asks its page. Those are written down as text, so they can't use anything from
// around them. `names` has the texts that are written down once, above the steps.
function toCode(value: unknown, names: ReadonlyMap<unknown, string>): string {
  const code = (v: unknown) => toCode(v, names)
  if (typeof value === "function") return `(${value})`
  if (value instanceof RegExp) return String(value)
  if (Array.isArray(value)) return `[${value.map(code).join()}]`
  if (value && typeof value === "object")
    return `{${Object.entries(value)
      .filter(([, v]) => v !== undefined)
      .map(([k, v]) => `${JSON.stringify(k)}:${code(v)}`)
      .join()}}`
  return names.get(value) ?? JSON.stringify(value)
}

// A given file can be in many steps of a level, like the 500 digits of machine learning.
// Compression only looks back 32 KB, so a long text that comes up again gets a name, and
// is downloaded once.
const LONG = 1000
function repeated(value: unknown) {
  const seen = new Map<string, number>()
  const look = (v: unknown) => {
    if (typeof v === "string" && v.length > LONG)
      seen.set(v, (seen.get(v) ?? 0) + 1)
    else if (v && typeof v === "object") Object.values(v).forEach(look)
  }
  look(value)
  const texts = [...seen].filter(([, n]) => n > 1).map(([text]) => text)
  return new Map(texts.map((text, i) => [text, `text${i}`]))
}

const hasPython = (b: Block) =>
  b.kind === "write" && (b.lang === "py" || ("python" in b && !!b.python))
const usesGit = (b: Block) =>
  (b.kind === "write" && b.lang === "git") ||
  (b.kind === "order" && b.run?.lang === "git") ||
  ("view" in b && !!b.view)
const hasPage = (b: Block) => b.kind === "write" && b.lang === "html"
const hasReact = (b: Block) =>
  b.kind === "write" && (b.lang === "jsx" || b.lang === "tsx")
const hasSql = (b: Block) => b.kind === "write" && b.lang === "sql"
const hasGo = (b: Block) => b.kind === "write" && b.lang === "go"

// One file per level and language: its steps, and an import for each figure file they
// need, so the browser gets both at once.
function levelFile({ lessons }: Level) {
  const used = new Set<string>(
    lessons.flatMap((l) =>
      l.blocks.flatMap((b) => (b.kind === "read" && b.figure) || [])
    )
  )
  const groups = Object.entries(FIGURES)
    .filter(([, names]) => names.some((n) => used.has(n)))
    .map(([group]) => group)
  const steps = Object.fromEntries(
    lessons.map((l) => [
      l.slug,
      l.blocks.map(withRows).map(withRepo).map(colored),
    ])
  )
  const names = repeated(steps)
  return [
    ...groups.map(
      (g, i) =>
        `import { figures as f${i} } from "/src/components/lesson/figures/${g}.tsx"`
    ),
    ...(lessons.some((l) => l.blocks.some(hasPython))
      ? [`export { pythonKit } from "/src/lib/python-kit.ts"`]
      : []),
    ...(lessons.some((l) => l.blocks.some(hasPage))
      ? [`export { pageKit } from "/src/lib/page-kit.ts"`]
      : []),
    ...(lessons.some((l) => l.blocks.some(hasReact))
      ? [`export { reactKit } from "/src/lib/react-kit.ts"`]
      : []),
    ...(lessons.some((l) => l.blocks.some(hasSql))
      ? [`export { sqlKit } from "/src/lib/sql-kit.ts"`]
      : []),
    ...(lessons.some((l) => l.blocks.some(hasGo))
      ? [`export { goKit } from "/src/lib/go-kit.ts"`]
      : []),
    ...(lessons.some((l) => l.blocks.some((b) => b.kind === "load"))
      ? [`export { loadKit } from "/src/lib/load-kit.ts"`]
      : []),
    ...(Object.values(steps).some((blocks) => blocks.some(usesGit))
      ? [`export { gitKit } from "/src/lib/git-kit.ts"`]
      : []),
    ...(lessons.some((l) =>
      l.blocks.some((b) => b.kind === "write" && b.lang === "docker")
    )
      ? [`export { dockerKit } from "/src/lib/docker-kit.ts"`]
      : []),
    `export const figures = { ${groups.map((_, i) => `...f${i}`).join(", ")} }`,
    ...[...names].map(
      ([text, name]) => `const ${name} = ${JSON.stringify(text)}`
    ),
    `export const steps = ${toCode(steps, names)}`,
  ].join("\n")
}

// A lesson says which drawing it means by its name alone. With the same name in two files,
// one of the two lessons would show the drawing of the other one.
function checkFigureNames() {
  const drawnIn = new Map<string, string>()
  for (const [file, names] of Object.entries(FIGURES))
    for (const name of names) {
      const other = drawnIn.get(name)
      if (other)
        throw new Error(`The figure "${name}" is in ${other} and in ${file}`)
      drawnIn.set(name, file)
    }
}

export function buildFiles() {
  checkFigureNames()
  const langs = { en: buildLessons(), id: buildLessons(indonesian) }
  const modules: Record<string, string> = {}
  const files: string[] = []
  for (const [lang, all] of Object.entries(langs)) {
    modules[`outline/${lang}`] =
      `export default ${JSON.stringify(outlineOf(all))}`
    const loaders = all.paths.flatMap((path) =>
      path.levels.map((level) => {
        const key = `${path.slug}/${level.id}`
        const name = `lesson-steps/${lang}/${key}`
        modules[name] = levelFile(level)
        return `${JSON.stringify(key)}: () => import("virtual:${name}")`
      })
    )
    files.push(`${lang}: { ${loaders.join(", ")} }`)
  }
  modules["lesson-files"] = `export const files = { ${files.join(", ")} }`
  return modules
}
