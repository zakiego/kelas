import { files } from "virtual:lesson-files"
import type { ComponentType } from "react"
import type { FigureName } from "@/components/lesson/figures/names"
import type { Lang } from "@/i18n/lang"
import { setPython } from "@/lib/python"
import type { pythonKit } from "@/lib/python-kit"
import { setReact } from "@/lib/react"
import type { reactKit } from "@/lib/react-kit"
import { inBoth, inCode, type CodeLang } from "./in-code"
import type { Block } from "./types"

// The steps of one path in one language, with the figures it uses.
export type PathSteps = {
  steps: Record<string, Block[]>
  figures: Partial<Record<FigureName, ComponentType>>
  // Only in a path with Python in it.
  pythonKit?: typeof pythonKit
  // The same for React.
  reactKit?: typeof reactKit
}

const loaded = new Map<string, PathSteps["steps"]>()
const figures: PathSteps["figures"] = {}

// Gives nothing back when the path is already here, so a page that has it opens in
// the same frame. A failed download throws, and then the page says it didn't load.
export function loadSteps(lang: Lang, path: string): Promise<void> | undefined {
  const key = `${lang}/${path}`
  const file = files[lang][path]
  if (loaded.has(key) || !file) return
  return file().then((got) => {
    loaded.set(key, got.steps)
    Object.assign(figures, got.figures)
    if (got.pythonKit) setPython(got.pythonKit)
    if (got.reactKit) setReact(got.reactKit)
  })
}

// The same for the lesson an address opens, or nothing when it isn't a lesson.
export function loadStepsAt(lang: Lang, pathname: string) {
  const path = /^\/paths\/([^/]+)\/[^/]/.exec(pathname)?.[1]
  return path ? loadSteps(lang, path) : undefined
}

// Undefined until `loadSteps` is done. A path that can be done in two languages gives
// the steps in one of them, always the same objects.
const picked = new Map<string, Block[]>()
export function stepsOf(
  lang: Lang,
  path: string,
  lesson: string,
  code: CodeLang
) {
  const steps = loaded.get(`${lang}/${path}`)
  if (!steps?.[lesson] || !hasBoth(lang, path)) return steps?.[lesson]
  const key = [lang, path, lesson, code].join("/")
  const mine =
    picked.get(key) ?? steps[lesson].map((block) => inCode(block, code))
  picked.set(key, mine)
  return mine
}

// Whether the learner can choose what to write in.
export const hasBoth = (lang: Lang, path: string) =>
  Object.values(loaded.get(`${lang}/${path}`) ?? {}).some(inBoth)

export const figureOf = (name: FigureName) => figures[name]
