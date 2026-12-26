import { createServerFn } from "@tanstack/react-start"
import { lessonsIn, loadLang } from "@/i18n"
import { isLang, type Lang } from "@/i18n/lang"
import type { Lesson } from "@/lessons/types"

// One line of code as [text, color?] pairs, so it renders without innerHTML.
export type CodeLines = ([string] | [string, string])[][]
export type LessonTokens = Record<string, CodeLines>

type Where = ({ short: string } | { path: string; lesson: string }) & {
  lang: Lang
}

// Runs on the server only, so Shiki and its grammars stay out of the browser bundle.
export const highlightLesson = createServerFn({ method: "GET" })
  .validator((where: Where) => where)
  .handler(async ({ data }) => {
    // Comments in the code are translated, so the colors depend on the language.
    const lang = isLang(data.lang) ? data.lang : "en"
    await loadLang(lang)
    const { getShort, getPathLesson } = lessonsIn(lang)
    const lesson: Lesson | undefined =
      "short" in data
        ? getShort(data.short)
        : getPathLesson(data.path, data.lesson)?.lesson
    if (!lesson) return {} as LessonTokens
    const { tokenize } = await import("./highlight.server")
    const out: LessonTokens = {}
    lesson.blocks.forEach((b, i) => {
      if ((b.kind === "read" || b.kind === "quiz") && b.code) {
        out[`${i}:code`] = tokenize(b.code.src, b.code.lang)
      }
      if (b.kind === "fill") {
        out[`${i}:before`] = tokenize(b.before, b.lang)
        out[`${i}:after`] = tokenize(b.after, b.lang)
      }
    })
    return out
  })
