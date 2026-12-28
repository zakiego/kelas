import type { Block, Path, PythonVersion } from "./types"

// Some lessons can be done in two languages. What a step teaches and its words are the
// same, only the code differs. The step is written in JavaScript, with its Python next
// to it, and everything after this file only sees one of the two.

export const CODES = ["py", "js"] as const
export type CodeLang = (typeof CODES)[number]
export const CODE_NAMES: Record<CodeLang, string> = {
  py: "Python",
  js: "JavaScript",
}
export const isCode = (v: unknown): v is CodeLang =>
  CODES.includes(v as CodeLang)

const inBoth = (blocks: Block[]) =>
  blocks.some((b) => "python" in b && b.python)

// Whether a lesson can be done in either language. Its level has Python next to its
// JavaScript, and so has every step of this lesson that's code. A lesson with only
// quizzes gets the switch too, so it's always in the same place.
export const canSwitch = (level: Block[][], lesson: Block[]) =>
  level.some(inBoth) &&
  lesson.every((b) => b.kind !== "write" || ("python" in b && !!b.python))

// `{{len(train)|train.length}}` is what differs in a sentence, Python first. A name like
// perRoom needs nothing, because Python people write every name as per_room.
function say(text: string, code: CodeLang) {
  const picked = text.replace(
    /\{\{(.*?)\|(.*?)\}\}/g,
    code === "py" ? "$1" : "$2"
  )
  return code === "js"
    ? picked
    : picked.replace(/\b[a-z]+(?:[A-Z][a-z]*)+\b/g, (name) =>
        name.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`)
      )
}

const WORDS = ["title", "body", "prompt", "question", "why", "sample", "hint"]
const LISTS = ["hints", "options"]

function words(block: Block, code: CodeLang) {
  const out = { ...block } as Record<string, unknown>
  for (const key of WORDS)
    if (typeof out[key] === "string") out[key] = say(out[key], code)
  for (const key of LISTS)
    if (Array.isArray(out[key]))
      out[key] = (out[key] as string[]).map((s) => say(s, code))
  const table = "table" in block ? block.table : undefined
  if (table)
    out.table = {
      caption: say(table.caption, code),
      head: table.head.map((s) => say(s, code)),
      rows: table.rows.map((row) => row.map((s) => say(s, code))),
    }
  return out as Block
}

export function inCode(block: Block, code: CodeLang): Block {
  const out = words(block, code)
  if (out.kind === "write" && out.lang !== "html" && out.lang !== "git") {
    const { python, ...js } = out
    const cases = js.cases?.map((c) => ({ ...c, when: say(c.when, code) }))
    if (code === "js" || !python) return { ...js, cases }
    const { plot, cases: theirs = [], ...rest } = python
    return {
      kind: "write",
      title: js.title,
      prompt: js.prompt,
      hints: js.hints,
      lang: "py",
      ...rest,
      cases: cases?.map((c, i) => ({ when: c.when, ...theirs[i] })),
      visual:
        js.visual?.kind === "plot" ? { ...js.visual, ...plot } : undefined,
    }
  }
  if (out.kind === "read" || out.kind === "quiz") {
    const { python, ...js } = out
    return code === "py" && python ? { ...js, code: python } : js
  }
  return out
}

type Versions = Partial<
  Record<string, Partial<Record<number, PythonVersion | string>>>
>

// Puts the Python of a path on its steps, by lesson and step number. A reading step
// only has a sample.
export function withPython<const TPath extends Path>(
  path: TPath,
  versions: Versions
): TPath {
  const lessons = path.levels.flatMap((l) => l.lessons.map((x) => x.slug))
  for (const slug of Object.keys(versions))
    if (!lessons.includes(slug)) throw new Error(`No lesson called ${slug}`)
  return {
    ...path,
    levels: path.levels.map((level) => ({
      ...level,
      lessons: level.lessons.map((lesson) => ({
        ...lesson,
        blocks: lesson.blocks.map((block, i) => {
          const mine = versions[lesson.slug]?.[i + 1]
          if (mine === undefined) return block
          return {
            ...block,
            python:
              typeof mine === "string" ? { lang: "python", src: mine } : mine,
          }
        }),
      })),
    })),
  }
}
