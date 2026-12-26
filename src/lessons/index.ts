import {
  translatePath,
  type AnyPathText,
  type PathText,
  type RoadmapText,
} from "@/i18n/lesson-text"
import { auth } from "./paths/auth"
import { go } from "./paths/go"
import { hashTables } from "./paths/hash-tables"
import { hashing } from "./paths/hashing"
import { javascript } from "./paths/javascript"
import { jwt } from "./paths/jwt"
import { typescript } from "./paths/typescript"
import { uiSdk } from "./paths/ui-sdk"
import { defineRoadmap, type Path, type ShortLesson } from "./types"

const roadmap = defineRoadmap({
  slug: "web",
  title: "Web developer",
  summary: "From your first line of JavaScript to how logins stay safe",
  stages: [
    { title: "Write code", paths: [javascript] },
    { title: "Add types", paths: [typescript] },
    { title: "Build UI", paths: [uiSdk] },
    {
      title: "How the web keeps data",
      paths: [hashing, hashTables, jwt, auth],
    },
  ],
})

// Paths outside the roadmap. They're listed after it.
const others = [go] as const

type AnyPath =
  (typeof roadmap)["stages"][number]["paths"][number] | (typeof others)[number]

// Everything a translation has to cover, checked by the compiler.
export type LessonTexts = {
  roadmap: RoadmapText<typeof roadmap>
  paths: { [P in AnyPath as P["slug"]]: PathText<P> }
}

// Every lesson in one language. Without `texts` it's the English the paths are
// written in.
export function buildCatalog(texts?: LessonTexts) {
  const words = texts?.paths as Record<string, AnyPathText> | undefined
  const inLang = (path: Path) =>
    words ? translatePath(path, words[path.slug]) : path

  const stages = roadmap.stages.map((s, i) => ({
    title: texts?.roadmap.stages[i] ?? s.title,
    paths: s.paths.map(inLang),
  }))
  const inRoadmap = stages.flatMap((s) => s.paths)
  // Roadmap paths first, in roadmap order, then the ones outside it.
  const paths = [...inRoadmap, ...others.map(inLang)]
  const shorts: ShortLesson[] = []

  const getPath = (slug: string) => paths.find((p) => p.slug === slug)

  return {
    paths,
    roadmap: {
      slug: roadmap.slug,
      title: texts?.roadmap.title ?? roadmap.title,
      summary: texts?.roadmap.summary ?? roadmap.summary,
      stages,
    },
    getPath,
    getShort: (slug: string) => shorts.find((l) => l.slug === slug),
    // The path that comes after this one in the roadmap, if any.
    nextInRoadmap: (slug: string) => {
      const i = inRoadmap.findIndex((p) => p.slug === slug)
      return i < 0 ? undefined : inRoadmap[i + 1]
    },
    getPathLesson: (pathSlug: string, lessonSlug: string) => {
      const path = getPath(pathSlug)
      const index = path?.lessons.findIndex((l) => l.slug === lessonSlug) ?? -1
      if (!path || index < 0) return null
      return {
        path,
        lesson: path.lessons[index],
        index,
        prev: path.lessons[index - 1],
        next: path.lessons[index + 1],
      }
    },
  }
}

export type Catalog = ReturnType<typeof buildCatalog>

export const english = buildCatalog()

export const progressKey = (pathSlug: string, lessonSlug: string) =>
  `${pathSlug}/${lessonSlug}`
