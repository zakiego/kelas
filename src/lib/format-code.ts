import { createIsomorphicFn } from "@tanstack/react-start"
import { go } from "./go"
import { guard, joinCode } from "./grade-write"
import { sql } from "./sql"

const SCRIPTS = ["js", "ts", "tsx", "jsx"] as const
type ScriptLang = (typeof SCRIPTS)[number]
type PrettierLang = ScriptLang | "html" | "css"
const LANGS = [...SCRIPTS, "html", "css", "sql", "go"] as const
type FormatLang = (typeof LANGS)[number]

// Nothing reads cookie headers.
export const canFormat = (ext?: string): ext is FormatLang =>
  LANGS.some((l) => l === ext)

// The style the lessons are written in. Phones fit about 34 characters a line,
// so long lines break here instead of wrapping back to the left edge.
const STYLE = { semi: false, trailingComma: "es5", printWidth: 40 } as const

// Lines that mark the learner's part while it's formatted together with the given
// code. The second end is for a part that stops between JSX tags.
const START = "// kelas:start"
const ENDS = ["// kelas:end", "{/* kelas:end */}"]
const MINE =
  /^[ \t]*\/\/ kelas:start\n([\s\S]*?)\n[ \t]*(?:\/\/ kelas:end|\{\/\* kelas:end \*\/\})$/m

// Client only, or the build would copy Prettier into the server too. Acorn is half
// the size of Babel and as strict as the browser, but it can't read types.
const loadPrettier = createIsomorphicFn()
  .server((_: PrettierLang): ReturnType<typeof fetchPrettier> => {
    throw new Error("Code is formatted in the browser")
  })
  .client((lang: PrettierLang) => fetchPrettier(lang))

async function fetchPrettier(lang: PrettierLang) {
  if (lang === "html" || lang === "css") {
    const [{ formatWithCursor }, css, html] = await Promise.all([
      import("prettier/standalone"),
      import("prettier/plugins/postcss"),
      lang === "html" ? import("prettier/plugins/html") : undefined,
    ])
    return (code: string) =>
      formatWithCursor(code, {
        ...STYLE,
        // Breaking a line inside a sentence takes odd turns to keep its spaces, so
        // only long ones break.
        printWidth: lang === "html" ? 80 : STYLE.printWidth,
        bracketSameLine: true,
        parser: lang,
        plugins: html ? [css, html] : [css],
        cursorOffset: 0,
      })
  }
  const [{ formatWithCursor }, estree, parser] = await Promise.all([
    import("prettier/standalone"),
    import("prettier/plugins/estree"),
    lang === "js"
      ? import("prettier/plugins/acorn")
      : import("prettier/plugins/babel"),
  ])
  return (code: string, cursorOffset = 0) =>
    formatWithCursor(code, {
      ...STYLE,
      parser: lang === "js" ? "acorn" : "babel-ts",
      plugins: [estree, parser],
      cursorOffset,
    })
}

type Part = { src: string; caret: number; before?: string; after?: string }

// SQL has a small one of our own, and it's here already.
function tidySql({ src, caret, before = "" }: Part) {
  const code = sql()?.format(src, /\(\s*$/.test(before))
  if (code === undefined) return null
  return { code, caret: sameLetter(src, caret, code) }
}

// The caret stays behind the same letter, when only the space around them changed.
function sameLetter(src: string, caret: number, code: string) {
  let left = src.slice(0, caret).replace(/\s/g, "").length
  let at = 0
  while (left > 0 && at < code.length) if (/\S/.test(code[at++])) left--
  return at
}

// Go comes with its own formatter, and there's only one style. It reads the whole
// program, so the learner's part gets a comment above and below it.
async function tidyGo({ src, caret, before, after }: Part) {
  const done = await go()?.format(
    joinCode(before, [START, src.trimEnd(), ENDS[0]].join("\n"), after)
  )
  const code =
    done &&
    /^[ \t]*\/\/ kelas:start\n([\s\S]*?)\n*^[ \t]*\/\/ kelas:end$/m.exec(
      done
    )?.[1]
  if (!code) return null
  return { code, caret: sameLetter(src, caret, code) }
}

// Rejects when Prettier can't load. The function it returns gives null when the code
// can't be read, or can't be split from the given code again.
export async function loadFormatter(lang: FormatLang) {
  if (lang === "sql") return async (part: Part) => tidySql(part)
  if (lang === "go") return tidyGo
  const print = await loadPrettier(lang)
  if (lang === "html" || lang === "css") return formatPart(print)

  return async ({ src, caret, before, after }: Part) => {
    const lead = /^(?:[ \t]*\n)*/.exec(src)![0].length
    const part = src.slice(lead).trimEnd()
    const mine = guard(part)
    const added = mine.length - part.length
    const top = `${joinCode(before, START)}\n`
    const at = Math.min(Math.max(caret - lead, 0), part.length) + added
    try {
      const want = (await print(joinCode(before, mine, after))).formatted
      for (const end of ENDS) {
        const { formatted, cursorOffset } = await print(
          top + joinCode(mine, end, after),
          top.length + at
        )
        const found = MINE.exec(formatted)
        if (!found) continue
        // `guard` puts its semicolon back before the code runs.
        const code = added ? found[1].replace(/^(\s*);/, "$1") : found[1]
        // Same whole program as before, or the text stays as typed.
        const got = await print(joinCode(before, guard(code), after))
        if (got.formatted !== want) continue
        const from = found.index + found[0].indexOf("\n") + 1
        const cut = found[1].length - code.length
        const spot = cursorOffset - from - cut
        return { code, caret: Math.min(Math.max(spot, 0), code.length) }
      }
    } catch {
      // Prettier can't read it: a typo, or code that isn't finished.
    }
    return null
  }
}

// A piece of a page or a style sheet can be read without what's around it. The caret
// stays behind the same letter, because only the space between them changes.
function formatPart(print: Awaited<ReturnType<typeof fetchPrettier>>) {
  return async ({ src, caret }: Part) => {
    try {
      const code = (await print(src)).formatted
        .trimEnd()
        // The slash in <img /> does nothing in HTML, and no lesson has it.
        .replace(
          /<[a-z](?:"[^"]*"|'[^']*'|[^'">])*?\s*\/>/g,
          (tag) => `${tag.slice(0, -2).trimEnd()}>`
        )
      const before = src.slice(0, caret).replace(/\s/g, "").length
      let at = 0
      for (let seen = 0; seen < before && at < code.length; at++)
        if (/\S/.test(code.charAt(at))) seen++
      return { code, caret: at }
    } catch {
      return null
    }
  }
}
