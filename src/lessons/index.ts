import en from "virtual:outline/en"
import type { Outline } from "./types"

// Every path and lesson in one language, without the steps. Those come one path at
// a time, see `./text.ts`.
export function buildCatalog({ paths, roadmap }: Outline) {
  const getPath = (slug: string) => paths.find((p) => p.slug === slug)
  const stages = roadmap.stages.map((s) => ({
    title: s.title,
    paths: s.paths.map((slug) => getPath(slug)!),
  }))
  const inRoadmap = stages.flatMap((s) => s.paths)

  return {
    paths,
    roadmap: { ...roadmap, stages },
    getPath,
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

export const english = buildCatalog(en)

export const progressKey = (pathSlug: string, lessonSlug: string) =>
  `${pathSlug}/${lessonSlug}`
