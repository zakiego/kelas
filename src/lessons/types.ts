import type { FigureName } from "@/components/lesson/figures"

export type CodeTest = { args: unknown[]; want: unknown }

export type Snippet = { lang: string; src: string }

export type Block =
  | {
      kind: "read"
      title: string
      body: string
      figure?: FigureName
      code?: Snippet
    }
  | {
      kind: "fill"
      title: string
      prompt: string
      lang: string
      before: string
      after: string
      answers: string[]
      hint: string
      // Runs the function from before + answer + after and shows where keys land.
      // `start` is the code to run before the blank is solved.
      visual?: { kind: "buckets"; fn: string; start: string }
    }
  | {
      kind: "run"
      title: string
      prompt: string
      lang: "js" | "ts"
      starter: string
      solution: string
      expected: string
      hint: string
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

// A short lesson stands alone. A path lesson lives inside a path.
export type Lesson = {
  slug: string
  title: string
  summary: string
  minutes: number
  blocks: Block[]
}

export type ShortLesson = Lesson & { topic: string }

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
