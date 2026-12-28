import { files } from "virtual:lesson-files"
import type { ComponentType } from "react"
import type { FigureName } from "@/components/lesson/figures/names"
import type { Lang } from "@/i18n/lang"
import { setGo } from "@/lib/go"
import type { goKit } from "@/lib/go-kit"
import { setDocker } from "@/lib/docker"
import type { dockerKit } from "@/lib/docker-kit"
import type { gitKit } from "@/lib/git-kit"
import { setGit } from "@/lib/git-steps"
import { setLoadKit } from "@/lib/load"
import type { loadKit } from "@/lib/load-kit"
import { setPageKit } from "@/lib/page"
import type { pageKit } from "@/lib/page-kit"
import { setPython } from "@/lib/python"
import type { pythonKit } from "@/lib/python-kit"
import { setReact } from "@/lib/react"
import type { reactKit } from "@/lib/react-kit"
import { setSql } from "@/lib/sql"
import type { sqlKit } from "@/lib/sql-kit"
import { english } from "./index"
import { canSwitch, inCode, type CodeLang } from "./in-code"
import type { Block } from "./types"

// The steps of one level in one language, with the figures it uses.
export type LevelSteps = {
  steps: Record<string, Block[]>
  figures: Partial<Record<FigureName, ComponentType>>
  // Only in a level with Python in it.
  pythonKit?: typeof pythonKit
  // The same for React.
  reactKit?: typeof reactKit
  // The same for SQL.
  sqlKit?: typeof sqlKit
  // The same for Go.
  goKit?: typeof goKit
  // Only in a level with a project in Git.
  gitKit?: typeof gitKit
  // Only in a level with docker steps.
  dockerKit?: typeof dockerKit
  // Only in a level with html steps.
  pageKit?: typeof pageKit
  // Only in a level with load steps.
  loadKit?: typeof loadKit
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
    if (got.reactKit) setReact(got.reactKit)
    if (got.sqlKit) setSql(got.sqlKit)
    if (got.goKit) setGo(got.goKit)
    if (got.gitKit) setGit(got.gitKit)
    if (got.dockerKit) setDocker(got.dockerKit)
    if (got.pageKit) setPageKit(got.pageKit)
    if (got.loadKit) setLoadKit(got.loadKit)
  })
}

// The same for the lesson an address opens, or nothing when it isn't a lesson.
export function loadStepsAt(lang: Lang, pathname: string) {
  const [, path, lesson] = /^\/paths\/([^/]+)\/([^/]+)/.exec(pathname) ?? []
  return lesson ? loadSteps(lang, path, lesson) : undefined
}

// Undefined until `loadSteps` is done. A level that can be done in two languages gives
// the steps in one of them, always the same objects.
const picked = new Map<string, Block[]>()
export function stepsOf(
  lang: Lang,
  path: string,
  lesson: string,
  code: CodeLang
) {
  const steps = loaded.get(`${lang}/${fileOf(path, lesson)}`)
  if (!steps?.[lesson] || !hasBoth(lang, path, lesson)) return steps?.[lesson]
  const key = [lang, path, lesson, code].join("/")
  const mine =
    picked.get(key) ?? steps[lesson].map((block) => inCode(block, code))
  picked.set(key, mine)
  return mine
}

// Whether the learner can choose what to write in.
export const hasBoth = (lang: Lang, path: string, lesson: string) => {
  const level = loaded.get(`${lang}/${fileOf(path, lesson)}`)
  return !!level?.[lesson] && canSwitch(Object.values(level), level[lesson])
}

export const figureOf = (name: FigureName) => figures[name]
