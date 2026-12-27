// Every lesson with its steps. Only the build, the lesson check and the types read
// this. The app gets the outline (`./index.ts`) and the steps of one path at a time
// (`./text.ts`), so a page never downloads every lesson.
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
import { defineRoadmap, type Outline, type Path } from "./types"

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

// Every path in one language. Without `texts` it's the English the paths are
// written in.
export function buildLessons(texts?: LessonTexts) {
  const words = texts?.paths as Record<string, AnyPathText> | undefined
  const inLang = (path: Path) =>
    words ? translatePath(path, words[path.slug]) : path

  const stages = roadmap.stages.map((s, i) => ({
    title: texts?.roadmap.stages[i] ?? s.title,
    paths: s.paths.map((p) => p.slug as string),
  }))
  return {
    // Roadmap paths first, in roadmap order, then the ones outside it.
    paths: [...roadmap.stages.flatMap((s) => [...s.paths]), ...others].map(
      inLang
    ),
    roadmap: {
      slug: roadmap.slug,
      title: texts?.roadmap.title ?? roadmap.title,
      summary: texts?.roadmap.summary ?? roadmap.summary,
      stages,
    },
  }
}

export const outlineOf = ({
  paths,
  roadmap: road,
}: ReturnType<typeof buildLessons>): Outline => ({
  paths: paths.map((p) => ({
    ...p,
    lessons: p.lessons.map(({ blocks, ...l }) => ({
      ...l,
      steps: blocks.length,
    })),
  })),
  roadmap: road,
})
