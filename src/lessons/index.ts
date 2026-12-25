import { auth } from "./paths/auth"
import { go } from "./paths/go"
import { hashTables } from "./paths/hash-tables"
import { hashing } from "./paths/hashing"
import { javascript } from "./paths/javascript"
import { jwt } from "./paths/jwt"
import { typescript } from "./paths/typescript"
import { uiSdk } from "./paths/ui-sdk"
import type { Path, Roadmap, ShortLesson } from "./types"

export const shorts: ShortLesson[] = []

export const roadmap: Roadmap = {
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
}

const inRoadmap = roadmap.stages.flatMap((s) => s.paths)

// Roadmap paths first, in roadmap order, then the ones outside it.
export const paths: Path[] = [...inRoadmap, go]

// The path that comes after this one in the roadmap, if any.
export const nextInRoadmap = (slug: string) => {
  const i = inRoadmap.findIndex((p) => p.slug === slug)
  return i < 0 ? undefined : inRoadmap[i + 1]
}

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
