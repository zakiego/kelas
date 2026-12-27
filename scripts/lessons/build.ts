import { createHighlighterCoreSync } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"
import bash from "shiki/dist/langs/bash.mjs"
import css from "shiki/dist/langs/css.mjs"
import go from "shiki/dist/langs/go.mjs"
import html from "shiki/dist/langs/html.mjs"
import javascript from "shiki/dist/langs/javascript.mjs"
import python from "shiki/dist/langs/python.mjs"
import rust from "shiki/dist/langs/rust.mjs"
import tsx from "shiki/dist/langs/tsx.mjs"
import vitesseLight from "shiki/dist/themes/vitesse-light.mjs"
import { FIGURES } from "@/components/lesson/figures/names"
import { lessons as indonesian } from "@/i18n/id/lessons"
import { buildLessons, outlineOf } from "@/lessons/all"
import type { Block, ColorRun, Level, Snippet } from "@/lessons/types"

const highlighter = createHighlighterCoreSync({
  themes: [vitesseLight],
  langs: [bash, css, go, html, javascript, python, rust, tsx],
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
  "tsx",
])

// The whole sample as [length, color] pairs, spaces and line breaks included.
function withColors(code: Snippet): Snippet {
  const { src, lang } = code
  if (!LANGS.has(lang)) return code
  const { tokens } = highlighter.codeToTokens(src, {
    lang: lang === "js" ? "javascript" : lang,
    theme: "vitesse-light",
  })
  const colors: ColorRun[] = []
  const add = (text: string, color: string) => {
    const last = colors.at(-1)
    // Spaces have no color of their own, so they join the word before them.
    if (last && (last[1] === color || !text.trim())) last[0] += text.length
    else colors.push([text.length, color])
  }
  tokens.forEach((line, i) => {
    if (i > 0) add("\n", "")
    for (const t of line) add(t.content, t.color ?? "")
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
  return "code" in block && block.code
    ? { ...block, code: withColors(block.code) }
    : block
}

// JSON, plus what JSON doesn't have: the patterns in `needs`, and the questions an html
// step asks its page. Those are written down as text, so they can't use anything from
// around them.
function toCode(value: unknown): string {
  if (typeof value === "function") return `(${value})`
  if (value instanceof RegExp) return String(value)
  if (Array.isArray(value)) return `[${value.map(toCode).join()}]`
  if (value && typeof value === "object")
    return `{${Object.entries(value)
      .filter(([, v]) => v !== undefined)
      .map(([k, v]) => `${JSON.stringify(k)}:${toCode(v)}`)
      .join()}}`
  return JSON.stringify(value)
}

const hasPython = (b: Block) =>
  b.kind === "write" &&
  (b.lang === "py" || (b.lang !== "html" && !!b.python))
const hasPage = (b: Block) => b.kind === "write" && b.lang === "html"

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
    lessons.map((l) => [l.slug, l.blocks.map(colored)])
  )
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
    `export const figures = { ${groups.map((_, i) => `...f${i}`).join(", ")} }`,
    `export const steps = ${toCode(steps)}`,
  ].join("\n")
}

export function buildFiles() {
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
