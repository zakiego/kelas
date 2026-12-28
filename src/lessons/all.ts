// Every lesson with its steps. Only the build, the lesson check and the types read
// this. The app gets the outline (`./index.ts`) and the steps of one path at a time
// (`./text.ts`), so a page never downloads every lesson.
import {
  translatePath,
  type AnyPathText,
  type Comments,
  type PathText,
  type TrackTexts,
} from "@/i18n/lesson-text"
import { algorithms } from "./paths/algorithms"
import { auth } from "./paths/auth"
import { dockerAndDeploys } from "./paths/docker-and-deploys"
import { git } from "./paths/git"
import { go } from "./paths/go"
import { hashTables } from "./paths/hash-tables"
import { hashing } from "./paths/hashing"
import { html } from "./paths/html"
import { howLlmsWork } from "./paths/how-llms-work"
import { howTheWebWorks } from "./paths/how-the-web-works"
import { javascript } from "./paths/javascript"
import { jwt } from "./paths/jwt"
import { logInWithAnotherSite } from "./paths/log-in-with-another-site"
import { machineLearning } from "./paths/machine-learning"
import { passkeys } from "./paths/passkeys"
import { buildAnApi } from "./paths/build-an-api"
import { passwords } from "./paths/passwords"
import { python } from "./paths/python"
import { react } from "./paths/react"
import { sql } from "./paths/sql"
import { systemDesign } from "./paths/system-design"
import { testing } from "./paths/testing"
import { typescript } from "./paths/typescript"
import { uiSdk } from "./paths/ui-sdk"
import { webAttacks } from "./paths/web-attacks"
import { minutesOf } from "./minutes"
import { tracks } from "./tracks"
import type { LevelOutline, Outline, Path } from "./types"

// The order they're listed in on the Paths page.
const paths = [
  javascript,
  python,
  html,
  howTheWebWorks,
  git,
  buildAnApi,
  sql,
  typescript,
  react,
  uiSdk,
  testing,
  dockerAndDeploys,
  hashing,
  hashTables,
  algorithms,
  passwords,
  jwt,
  auth,
  webAttacks,
  logInWithAnotherSite,
  passkeys,
  systemDesign,
  go,
  howLlmsWork,
  machineLearning,
] as const

type AnyPath = (typeof paths)[number]
export type PathSlug = AnyPath["slug"]

// Everything a translation has to cover, checked by the compiler.
export type LessonTexts = {
  tracks: TrackTexts<typeof tracks>
  paths: { [P in AnyPath as P["slug"]]: PathText<P> }
  // For the comments in the given code of exercises, by their English.
  comments: Comments
}

// Every path in one language. Without `texts` it's the English the paths are
// written in.
export function buildLessons(texts?: LessonTexts) {
  const words = texts?.paths as Record<string, AnyPathText> | undefined
  return {
    paths: paths.map((path: Path) =>
      words ? translatePath(path, words[path.slug], texts?.comments) : path
    ),
    tracks: tracks.map((track) => {
      const text = texts?.tracks[track.slug] ?? track
      return {
        slug: track.slug,
        title: text.title,
        summary: text.summary,
        stages: track.stages.map((stage, i) => ({
          title: texts?.tracks[track.slug].stages[i] ?? stage.title,
          parts: stage.parts.map((part) => ({ ...part })),
        })),
      }
    }) as unknown as Outline["tracks"],
  }
}

const english = (n: number): Path => paths[n]

export const outlineOf = (all: ReturnType<typeof buildLessons>): Outline => ({
  paths: all.paths.map((p, n) => ({
    ...p,
    ...(p.levels.some((v) =>
      v.lessons.some((l) =>
        l.blocks.some(
          (b) =>
            b.kind === "write" &&
            (b.lang === "py" || ("python" in b && !!b.python))
        )
      )
    ) && { python: true as const }),
    levels: p.levels.map((level, v): LevelOutline => ({
      ...level,
      lessons: level.lessons.map(({ blocks, ...l }, i) => ({
        ...l,
        steps: blocks.length,
        // From the English, so both languages say the same.
        minutes: minutesOf(english(n).levels[v].lessons[i], level.id),
      })),
    })),
  })),
  tracks: all.tracks,
})
