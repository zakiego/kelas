import type { FigureName } from "@/components/lesson/figures/names"

export type CodeTest = { args: unknown[]; want: unknown }

export type Snippet = {
  lang: string
  src: string
  // Worked out while building, never written by hand: how many characters, and the
  // color they have.
  colors?: ColorRun[]
}
export type ColorRun = [length: number, color: string]

export type WriteLang = "js" | "ts" | "tsx" | "go" | "http"

// A step where the learner writes the code from an empty editor. It's checked by
// running it, never by comparing text, so every correct way to write it passes.
export type WriteBlock = {
  kind: "write"
  title: string
  // Says what the result should do, not what to type.
  prompt: string
  lang: WriteLang
  // Given code, shown read-only above and below the empty editor.
  before?: string
  after?: string
  // One right way to write the learner's part.
  solution: string
  expected: string
  // The same code again with other given code, so an answer that only fits the
  // values on screen doesn't pass. `when` finishes "It should also work when".
  cases?: { when: string; before?: string; after?: string; expected: string }[]
  // TypeScript is stripped before it runs, so ts steps check the types here.
  types?: {
    // Names that need a written type.
    typed?: string[]
    // Lines TypeScript should accept, or refuse when `bad`. `say` is for the learner.
    probes?: { code: string; bad?: boolean; say: string }[]
  }
  // For the rare rule that running can't check, like "let the code do the math".
  // Tested against the learner's code without its text and comments.
  needs?: { match: RegExp; say: string }
  // Gives a js step a stand-in web page, with document and localStorage.
  page?: true
  // Hidden code that runs last and prints what the learner's code did: what a
  // component shows, what's on the page, or where a cookie goes.
  sim?: string
  // Draws where keys land. `start` is what to draw before the first run.
  visual?: { kind: "buckets"; fn: string; start: string }
  // Shown one per wrong try: the idea, then where to look, then nearly there.
  hints: [string, string, string]
}

export type Block =
  | WriteBlock
  | {
      kind: "read"
      title: string
      body: string
      figure?: FigureName
      code?: Snippet
    }
  | {
      kind: "hash-lab"
      title: string
      goal: "any" | "repeat" | "change"
      word?: string
    }
  | {
      kind: "quiz"
      title: string
      question: string
      code?: Snippet
      options: string[]
      answer: number
      why: string
    }
  | {
      // The learner explains something in their own words and the AI checks it.
      kind: "essay"
      title: string
      question: string
      // Every idea a good answer has to cover. Teach them all before this step.
      points: string[]
      sample: string
    }
  | {
      kind: "code"
      title: string
      fn: string
      starter: string
      solution: string
      tests: CodeTest[]
      visual?: "buckets"
    }

export type Lesson = {
  slug: string
  title: string
  summary: string
  minutes: number
  blocks: Block[]
}

export type Path = {
  slug: string
  title: string
  summary: string
  lang: string
  lessons: Lesson[]
}

// A roadmap is a goal made of stages, each stage one or more paths, taken in order.
export type Roadmap = {
  slug: string
  title: string
  summary: string
  stages: { title: string; paths: Path[] }[]
}

// What every page has: each path and lesson, with how many steps a lesson has instead
// of the steps.
export type LessonOutline = Omit<Lesson, "blocks"> & { steps: number }
export type PathOutline = Omit<Path, "lessons"> & { lessons: LessonOutline[] }
export type Outline = {
  paths: PathOutline[]
  // Paths by slug.
  roadmap: Omit<Roadmap, "stages"> & {
    stages: { title: string; paths: string[] }[]
  }
}

// These keep the exact slugs and step counts in the type, so the compiler can tell
// when a translation misses something.
export const definePath = <const TPath extends Path>(path: TPath) => path
export const defineRoadmap = <const TRoadmap extends Roadmap>(
  roadmap: TRoadmap
) => roadmap
