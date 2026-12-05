import { hashing } from "./paths/hashing"
import { go } from "./paths/go"
import { uiSdk } from "./paths/ui-sdk"
import { typescript } from "./paths/typescript"
import type { Path, ShortLesson } from "./types"

export const shorts: ShortLesson[] = []
export const paths: Path[] = [hashing, typescript, go, uiSdk]

export const soon = [
  { title: "Learn Rust" },
  { title: "How hash tables work" },
  { title: "How JWTs work" },
]

export const getShort = (slug: string) => shorts.find((l) => l.slug === slug)
export const getPath = (slug: string) => paths.find((p) => p.slug === slug)

export const getPathLesson = (pathSlug: string, lessonSlug: string) => {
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
}

export const progressKey = (pathSlug: string, lessonSlug: string) =>
  `${pathSlug}/${lessonSlug}`
