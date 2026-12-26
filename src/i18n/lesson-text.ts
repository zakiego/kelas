import type { Block, Path } from "@/lessons/types"

// The words of a lesson, without its code. The types below read the English path,
// so a translation with a missing step, option, hint or case doesn't typecheck.

// One string for every item of a list.
type Each<T> = { -readonly [K in keyof T]: string }

type WriteText<B> = {
  title: string
  prompt: string
  hints: [string, string, string]
} & (B extends { cases: infer C } ? { cases: Each<C> } : unknown) &
  (B extends { types: { probes: infer P } } ? { probes: Each<P> } : unknown) &
  (B extends { needs: object } ? { needs: string } : unknown)

type BlockText<B> = B extends { kind: "write" }
  ? WriteText<B>
  : B extends { kind: "read" }
    ? // `code` is only for a snippet with words in it, like comments.
      { title: string; body: string; code?: string }
    : B extends { kind: "quiz"; options: infer O }
      ? {
          title: string
          question: string
          options: Each<O>
          why: string
          code?: string
        }
      : B extends { kind: "essay" }
        ? // The key points stay in English. Only the grader reads them, so an
          // answer is checked the same way in every language.
          { title: string; question: string; sample: string }
        : B extends { kind: "fill" | "run" }
          ? { title: string; prompt: string; hint: string }
          : { title: string }

type LessonText<L> = L extends { blocks: infer B }
  ? {
      title: string
      summary: string
      blocks: { -readonly [K in keyof B]: BlockText<B[K]> }
    }
  : never

export type PathText<P extends Path> = {
  title: string
  summary: string
  lang: string
  lessons: {
    [L in P["lessons"][number] as L["slug"]]: LessonText<L>
  }
}

export type RoadmapText<R extends { stages: unknown }> = {
  title: string
  summary: string
  stages: Each<R["stages"]>
}

type AnyBlockText = {
  title: string
  body?: string
  prompt?: string
  question?: string
  why?: string
  sample?: string
  hint?: string
  code?: string
  options?: string[]
  hints?: [string, string, string]
  cases?: string[]
  probes?: string[]
  needs?: string
}
export type AnyPathText = Omit<PathText<Path>, "lessons"> & {
  lessons: Record<
    string,
    { title: string; summary: string; blocks: AnyBlockText[] }
  >
}

// Puts translated words on a block. Everything that decides an answer (code,
// expected output, answer index, checks) comes from the English block.
function translateBlock(block: Block, text: AnyBlockText): Block {
  const { cases, probes, needs, code, ...words } = text
  const out = { ...block, ...words } as Block
  if (out.kind === "write") {
    if (out.cases && cases)
      out.cases = out.cases.map((c, i) => ({ ...c, when: cases[i] }))
    if (out.types?.probes && probes)
      out.types = {
        ...out.types,
        probes: out.types.probes.map((p, i) => ({ ...p, say: probes[i] })),
      }
    if (out.needs && needs) out.needs = { ...out.needs, say: needs }
  }
  if ((out.kind === "read" || out.kind === "quiz") && out.code && code)
    out.code = { ...out.code, src: code }
  return out
}

export function translatePath(path: Path, text: AnyPathText): Path {
  return {
    ...path,
    title: text.title,
    summary: text.summary,
    lang: text.lang,
    lessons: path.lessons.map((lesson) => {
      const { title, summary, blocks } = text.lessons[lesson.slug]
      return {
        ...lesson,
        title,
        summary,
        blocks: lesson.blocks.map((b, i) => translateBlock(b, blocks[i])),
      }
    }),
  }
}
