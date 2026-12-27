import { files } from "virtual:lesson-files"
import type { ComponentType } from "react"
import type { FigureName } from "@/components/lesson/figures/names"
import type { Lang } from "@/i18n/lang"
import { setPageKit } from "@/lib/page"
import type { pageKit } from "@/lib/page-kit"
import { setPython } from "@/lib/python"
import type { pythonKit } from "@/lib/python-kit"
import type { Block } from "./types"

// The steps of one path in one language, with the figures it uses.
export type PathSteps = {
  steps: Record<string, Block[]>
  figures: Partial<Record<FigureName, ComponentType>>
  // Only in a path with Python in it.
  pythonKit?: typeof pythonKit
  // Only in a path with html steps.
  pageKit?: typeof pageKit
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
    if (got.pageKit) setPageKit(got.pageKit)
  })
}

// The same for the lesson an address opens, or nothing when it isn't a lesson.
export function loadStepsAt(lang: Lang, pathname: string) {
  const path = /^\/paths\/([^/]+)\/[^/]/.exec(pathname)?.[1]
  return path ? loadSteps(lang, path) : undefined
}

// Undefined until `loadSteps` is done.
export const stepsOf = (lang: Lang, path: string, lesson: string) =>
  loaded.get(`${lang}/${path}`)?.[lesson]

export const figureOf = (name: FigureName) => figures[name]
