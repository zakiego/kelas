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

export type GivenFile = { name: string; src: string; folded?: true }

export type WriteLang = "js" | "ts" | "tsx" | "go" | "http" | "py"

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
  // The first part of `before`, when the learner has already seen or written it. It's
  // folded away until they open it, so a phone doesn't start with a page of old code.
  fold?: string
  // The other files of a js step, shown read-only next to the editor. The code starts
  // with main.js. `folded` shows only the name of one they don't have to read.
  files?: GivenFile[]
  // The learner's own file, when it isn't main.js. Then `files` has a main.js that
  // imports from it.
  file?: string
  // One right way to write the learner's part.
  solution: string
  // What it prints. Leave it empty in a step with `tests`.
  expected: string
  // A js step with tests, that imports from "vitest" (see src/lib/test-lite.ts). With
  // "mine" the learner writes them, in `file`, for the code in `files`. With "given"
  // they write the code in `file`, and the tests are the file in `files` that ends with
  // .test.js. Each of the `cases` has other tests then.
  tests?: "mine" | "given"
  // The code on screen has the bug, so the learner's tests have to fail on it, and pass
  // on a copy that's fixed.
  red?: true
  // Other copies of the code the learner writes tests for. Their tests have to pass on
  // the step's own files and on every copy that still works, and one has to fail on
  // every `bad` one. `say` is what's different, in a few words.
  copies?: { say: string; bad?: true; files: GivenFile[] }[]
  // The same code again with other given code, so an answer that only fits the
  // values on screen doesn't pass. `when` finishes "It should also work when".
  cases?: {
    when: string
    before?: string
    after?: string
    // Take the place of the files with the same name.
    files?: GivenFile[]
    // Takes the place of the step's own `web`.
    web?: string
    expected: string
  }[]
  // TypeScript is stripped before it runs, so ts steps check the types here.
  types?: {
    // Names that need a written type.
    typed?: string[]
    // Lines TypeScript should accept, or refuse when `bad`. `say` is for the learner.
    probes?: { code: string; bad?: boolean; say: string }[]
    // The same code with other given code, for an answer that has to keep up with a
    // change, like one more state in a union. TypeScript should accept it, or refuse
    // it when `bad`.
    again?: { before?: string; after?: string; bad?: boolean; say: string }[]
  }
  // For the rare rule that running can't check, like "let the code do the math".
  // Tested against the learner's code without its text and comments.
  needs?: { match: RegExp; say: string }
  // Gives a js step a stand-in web page, with document and localStorage.
  page?: true
  // Gives an http or js step a small web of its own: hidden code that sets up servers,
  // caches and browsers with `$web`, see src/lib/web-lite.ts. An http step's text is
  // read as whole messages then, and a js step gets a `fetch` that asks those servers.
  // Leave it empty when `sim` does it all. Not for steps with files.
  web?: string
  // Hidden code that runs last and prints what the learner's code did: what a
  // component shows, what's on the page, or where a cookie goes. It's JavaScript, and
  // Python in a py step.
  sim?: string
  // The same code once more with a lot of data, where the steps are counted. So an
  // answer that's right but takes too much work can be told apart. For js steps
  // without files.
  work?: Work
  // Draws where keys land. `start` is what to draw before the first run.
  visual?: { kind: "buckets"; fn: string; start: string } | Plot
  // Shown one per wrong try: the idea, then where to look, then nearly there.
  hints: [string, string, string]
  // The same step in Python, for a lesson that can be done in both. See in-code.ts.
  python?: PythonVersion
}

// Everything about a step that's code. Its words come from the step itself, and so do
// the `when` of the cases, in the same order.
export type PythonVersion = {
  before?: string
  after?: string
  fold?: string
  solution: string
  expected: string
  cases?: { before?: string; after?: string; expected: string }[]
  sim?: string
  // What to draw, when the names in it differ.
  plot?: { line: string; walk?: string }
}

// What counts as a step is in src/lib/count-steps.ts.
export type Work = {
  // How much data, to finish "With": "1,000 names".
  when: string
  // Makes the data, as code that runs first and isn't counted.
  data?: string
  // Take the place of the step's own given code.
  before?: string
  after?: string
  expected: string
  // The steps the solution takes. `pnpm check:lessons` counts them.
  enough: number
  // More than this is too many. Leave room for other good ways to write it.
  most: number
}

// A chart next to the code. The points are there from the start, everything else
// comes from running the learner's code, so it changes when they press Run.
export type Plot = {
  kind: "plot"
  // What's along the bottom and up the side, in one or two words.
  axes: readonly [x: string, y: string]
  // The part that shows, from left to right and from bottom to top.
  x: readonly [from: number, to: number]
  y: readonly [from: number, to: number]
  points?: readonly (readonly [x: number, y: number])[]
  // What to draw at each `x`, as code that runs after the step's own: "guess(x)".
  line: string
  // The places the code has been, as code that gives a list of [x, y].
  walk?: string
  // One number for how far the line is from the points: the average miss, or the
  // loss (the average of every miss times itself).
  score?: "off" | "loss"
}

// A step where the answer is a decision about each thing on a list. All the cards are on
// screen, and the learner puts each one in a named group.
export type SortBlock = {
  kind: "sort"
  title: string
  question: string
  code?: Snippet
  // Two or three, named in one to three words.
  groups: [string, string] | [string, string, string]
  items: {
    // A real situation, so the answer needs the idea and not a word it shares with
    // the group's name.
    text: string
    // Which group it belongs in, from 0.
    group: number
    // Shows once the card is marked. It says what to look at, never the group's name.
    why: string
  }[]
  // The question to ask about every card. Shows on the second wrong try.
  hint: string
}

export type Block =
  | WriteBlock
  | SortBlock
  | {
      kind: "read"
      title: string
      body: string
      figure?: FigureName
      code?: Snippet
      // The same sample in Python.
      python?: Snippet
    }
  | {
      kind: "hash-lab"
      title: string
      goal: "any" | "repeat" | "change"
      word?: string
    }
  | {
      // The learner types a word and sees the real tokens it's cut into.
      kind: "token-lab"
      title: string
      // One word that takes at least this many tokens finishes the step.
      pieces: number
    }
  | {
      kind: "quiz"
      title: string
      question: string
      code?: Snippet
      python?: Snippet
      options: string[]
      answer: number
      why: string
    }
  | {
      // The learner explains something in their own words and the AI checks it.
      kind: "essay"
      title: string
      question: string
      // What the question is about, like code with a mistake in it.
      code?: Snippet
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

export const LEVELS = ["basic", "intermediate", "advanced"] as const
export type LevelId = (typeof LEVELS)[number]

export type Lesson = {
  slug: string
  title: string
  summary: string
  minutes: number
  // The task at the end of a level. It's open from the start, and passing it passes
  // the level.
  checkpoint?: true
  // Every address this lesson had before, the first one first, like
  // "hashing/build". Old links go to the new address, and progress stays saved
  // under the first one, so nobody loses it.
  was?: readonly [string, ...string[]]
  blocks: Block[]
}

export type Level = {
  id: LevelId
  // Finishes "After this you can".
  goal: string
  // What to know first, when that isn't nothing.
  needs?: string
  lessons: Lesson[]
}

export type Path = {
  slug: string
  title: string
  summary: string
  // Only the levels that exist, in order.
  levels: Level[]
}

// A track is a goal made of stages, taken in order. A path can be in many tracks, or
// only some of its levels.
export type Track = {
  slug: string
  title: string
  summary: string
  stages: { title: string; parts: { path: string; levels?: LevelId[] }[] }[]
}

// What every page has: each path and lesson, with how many steps a lesson has instead
// of the steps.
export type LessonOutline = Omit<Lesson, "blocks"> & { steps: number }
export type LevelOutline = Omit<Level, "lessons"> & { lessons: LessonOutline[] }
export type PathOutline = Omit<Path, "levels"> & { levels: LevelOutline[] }
export type Outline = { paths: PathOutline[]; tracks: Track[] }

// This keeps the exact slugs and step counts in the type, so the compiler can tell
// when a translation misses something.
export const definePath = <const TPath extends Path>(path: TPath) => path
// The same for one level, when a path is too long for one file.
export const defineLevel = <const TLevel extends Level>(level: TLevel) => level
