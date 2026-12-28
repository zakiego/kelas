import en from "virtual:outline/en"
import type { LessonOutline, LevelOutline, Outline } from "./types"

export type CatalogLesson = LessonOutline & {
  // What its progress is saved under, like "hashing/what".
  key: string
}
export type CatalogLevel = Omit<LevelOutline, "lessons"> & {
  lessons: CatalogLesson[]
}
export type CatalogPath = {
  slug: string
  title: string
  summary: string
  levels: CatalogLevel[]
  minutes: number
  python?: true
}

// A lesson that moved keeps the address it had first, so nobody's progress is lost.
const keyOf = (path: string, lesson: LessonOutline) =>
  lesson.was?.[0] ?? `${path}/${lesson.slug}`

// Every path and lesson in one language, without the steps. Those come one level at
// a time, see `./text.ts`.
export function buildCatalog({ paths: all, tracks: goals }: Outline) {
  const paths = all.map((path): CatalogPath => {
    const levels = path.levels.map((level) => ({
      ...level,
      lessons: level.lessons.map((l) => ({ ...l, key: keyOf(path.slug, l) })),
    }))
    const lessons = levels.flatMap((l) => l.lessons)
    return {
      ...path,
      levels,
      minutes: lessons.reduce((n, l) => n + l.minutes, 0),
    }
  })
  const getPath = (slug: string) => paths.find((p) => p.slug === slug)

  return {
    paths,
    // A stage's part is a path with the levels it needs.
    tracks: goals.map((track) => ({
      ...track,
      stages: track.stages.map((stage) => ({
        title: stage.title,
        parts: stage.parts.map((part) => {
          const path = getPath(part.path)!
          return {
            path,
            levels: part.levels
              ? path.levels.filter((l) => part.levels!.includes(l.id))
              : path.levels,
          }
        }),
      })),
    })),
    getPath,
    getLesson: (pathSlug: string, lessonSlug: string) => {
      const path = getPath(pathSlug)
      for (const level of path?.levels ?? []) {
        const lesson = level.lessons.find((l) => l.slug === lessonSlug)
        if (path && lesson) return { path, level, lesson }
      }
    },
    // By any address it has or had, the one its progress is saved under included.
    findLesson: (address: string) => {
      for (const path of paths)
        for (const level of path.levels)
          for (const lesson of level.lessons)
            if (
              lesson.key === address ||
              `${path.slug}/${lesson.slug}` === address ||
              lesson.was?.includes(address)
            )
              return { path, level, lesson }
    },
  }
}

export type Catalog = ReturnType<typeof buildCatalog>
export type CatalogTrack = Catalog["tracks"][number]

export const english = buildCatalog(en)
