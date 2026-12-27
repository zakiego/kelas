import { files } from "virtual:lesson-files"
import type { ComponentType } from "react"
import type { FigureName } from "@/components/lesson/figures/names"
import type { Lang } from "@/i18n/lang"
import { setPython } from "@/lib/python"
import type { pythonKit } from "@/lib/python-kit"
import { english } from "./index"
import type { Block } from "./types"

// The steps of one level in one language, with the figures it uses.
export type LevelSteps = {
  steps: Record<string, Block[]>
  figures: Partial<Record<FigureName, ComponentType>>
  // Only in a level with Python in it.
  pythonKit?: typeof pythonKit
}

const loaded = new Map<string, LevelSteps["steps"]>()
const figures: LevelSteps["figures"] = {}

// Which file has a lesson's steps, like "javascript/basic".
const fileOf = (path: string, lesson: string) => {
  const hit = english.getLesson(path, lesson)
  return hit && `${path}/${hit.level.id}`
}

// Gives nothing back when the level is already here, so a page that has it opens in
// the same frame. A failed download throws, and then the page says it didn't load.
export function loadSteps(
  lang: Lang,
  path: string,
  lesson: string
): Promise<void> | undefined {
  const name = fileOf(path, lesson)
  const file = name && files[lang][name]
  if (!file || loaded.has(`${lang}/${name}`)) return
  return file().then((got) => {
    loaded.set(`${lang}/${name}`, got.steps)
    Object.assign(figures, got.figures)
    if (got.pythonKit) setPython(got.pythonKit)
  })
}

// The same for the lesson an address opens, or nothing when it isn't a lesson.
export function loadStepsAt(lang: Lang, pathname: string) {
  const [, path, lesson] = /^\/paths\/([^/]+)\/([^/]+)/.exec(pathname) ?? []
  return lesson ? loadSteps(lang, path, lesson) : undefined
}

// Undefined until `loadSteps` is done.
export const stepsOf = (lang: Lang, path: string, lesson: string) =>
  loaded.get(`${lang}/${fileOf(path, lesson)}`)?.[lesson]

export const figureOf = (name: FigureName) => figures[name]
