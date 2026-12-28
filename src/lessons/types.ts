import type { FigureName } from "@/components/lesson/figures/names"
import type { Outcome } from "@/lib/git/look"
import type { RepoView } from "@/lib/git/view"
import type { CodeColor } from "@/lib/code-colors"
import type { Design, Goal, Knob, World } from "@/lib/load-sim"
import type { Page } from "@/lib/page-check"

export type CodeTest = { args: unknown[]; want: unknown }

export type Snippet = {
  lang: string
  src: string
  // Worked out while building, never written by hand: how many characters, and the
  // color they have.
  colors?: ColorRun[]
  // Run it while building. For SQL that's on the step's `db`, and `gives` gets the rows
  // that come back. For Git it's in the step's project, and the sample shows what every
  // command says.
  run?: true
  gives?: string
}
export type ColorRun = [length: number, color: CodeColor | ""]

export type GivenFile = { name: string; src: string; folded?: true }

export type WriteLang =
  | "js"
  | "ts"
  | "tsx"
  | "jsx"
  | "go"
  | "http"
  | "py"
  | "sql"
  | "html"
  | "git"
  | "docker"

// The database a step is about. Every run starts with a new one.
export type OnDatabase = {
  // Hidden SQL that makes the tables and fills them.
  db?: string
  // More SQL after it, for what's different in this step.
  add?: string
  // The tables to show, and the ones to show folded, with only their columns.
  show?: readonly string[]
  folded?: readonly string[]
  // Worked out from those while building, never written by hand.
  tables?: readonly GivenTable[]
}
// `rows` is the text form in src/lib/sql-table.ts. `more` is how many rows it leaves
// out.
export type GivenTable = {
  name: string
  rows: string
  more?: number
  folded?: true
}

// A small table that's part of the explanation, like how many steps three kinds of code
// take. Backticks work in every cell, and columns of numbers go to the right.
export type TextTable = {
  // What the numbers or words in it are, in one short line above it.
  caption: string
  // The first heading is for the names of the rows.
  head: readonly string[]
  rows: readonly (readonly string[])[]
}
export type OnTable = { table?: TextTable }

// The project a step with Git is about.
export type OnRepo = {
  // Hidden commands that make it. The learner starts where they end, see README.md.
  setup?: string
  // What to draw of it: the commits, the three places a file is in, and the commits on
  // the server. Steps in a terminal draw the commits and the files on their own.
  see?: readonly ("graph" | "files" | "server")[]
  // Worked out from those while building, never written by hand.
  view?: RepoView
}

// What every step has where the learner writes the code from an empty editor. It's
// checked by running it, never by comparing text, so every correct way to write it
// passes.
type WriteStep = {
  kind: "write"
  title: string
  // Says what the result should do, not what to type. An empty line starts a new
  // paragraph, for a new sign that has to be explained first.
  prompt: string
  // Given code, shown read-only above and below the empty editor.
  before?: string
  after?: string
  // The first part of `before`, when the learner has already seen or written it. It's
  // folded away until they open it, so a phone doesn't start with a page of old code.
  fold?: string
  // The other files of a js or py step, shown read-only next to the editor. The code starts
  // with main.js. `folded` shows only the name of one they don't have to read. An html
  // step has at most the other one of index.html and style.css.
  files?: GivenFile[]
  // The learner's own file, when it isn't main.js. Then `files` has a main.js that
  // imports from it. An html step is about index.html, unless this says style.css.
  file?: string
  // One right way to write the learner's part.
  solution: string
  // Shown one per wrong try: the idea, then where to look, then nearly there.
  hints: [string, string, string]
}

// A step where the learner writes a page, or how it looks. The page is live next to the
// editor, and it's checked by asking it what's in it and where that is.
export type PageBlock = WriteStep & { lang: "html"; look: Look }

export type Look = {
  // What has to be true, most basic first. The first one that isn't gets told, so
  // `say` is what's wrong with the page now. `ok` can only use `page`: the build writes
  // it down as text.
  checks: PageCheck[]
  // Screens to look at, narrow to wide. The learner can drag between them, and every
  // check without its own `at` has to hold on each.
  widths?: number[]
  // The step is about the whole file, so a phone treats it like a real one: without the
  // viewport line it shows a tiny desktop page.
  whole?: true
  // For when hearing the page says nothing new.
  quiet?: true
}

export type PageCheck = {
  say: string
  ok: (page: Page) => boolean
  // Only on a screen this wide.
  at?: number
  // For somebody who set their browser's text this many times bigger.
  text?: number
  // The same page with other words in it, like a much longer name.
  swap?: [from: string, to: string][]
}

// A step in a terminal, where the learner types real Git commands. It's checked by what
// the project looks like afterwards, never by what they typed.
export type GitBlock = WriteStep &
  OnRepo & {
    lang: "git"
    // What has to be true, most basic first. The first one that isn't gets told, so `say`
    // is what's wrong now, never which command to type. `ok` can only use `repo`: the
    // build writes it down as text.
    goal: RepoCheck[]
    // Hidden commands that run on a copy afterwards, like a teammate who pulls. The
    // checks see how that went in `repo.next`.
    next?: string
  }
export type RepoCheck = { say: string; ok: (repo: Outcome) => boolean }

// A step where the learner's code runs and prints something.
export type WriteBlock = WriteStep &
  OnDatabase & {
    lang: Exclude<WriteLang, "html" | "git">
    // What it prints. In an sql step these are the rows, as a table in text:
    // "title | price\nDune | 12".
    // Leave it empty in a step with `tests`.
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
    // The order of the rows counts too, because the task asks for one. Only for sql.
    ordered?: true
    // Everything the learner changes has to happen in one transaction. Only for sql.
    together?: true
    // How many rows the learner's SQL changes. An app looks at that number to know if it
    // worked, so changing a row into itself isn't the same as changing none.
    changes?: number
    // The comments in `sim` in another language, in the same order. Learners read them
    // next to what happened. Only a translation has them.
    outcomes?: readonly string[]
    // What each `?` in the learner's SQL stands for, in order. It's on screen too.
    values?: readonly (string | number)[]
    // The same code again with other given code, so an answer that only fits the
    // values on screen doesn't pass. `when` finishes "It should also work when".
    cases?: {
      when: string
      before?: string
      after?: string
      // Take the place of the files with the same name.
      files?: GivenFile[]
      // Take the place of the step's own `web`, `app` and `ssr`.
      web?: string
      app?: string
      ssr?: string
      // SQL that changes the rows, after the step's own `db` and `add`.
      add?: string
      changes?: number
      values?: readonly (string | number)[]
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
    // The component a jsx or tsx step shows, as JSX: "<Counter start={3} />". The learner can use
    // it after every Run, and `sim` gets it as `app`, see src/lib/react/engine.ts.
    app?: string
    // Imports that only `app` needs. The learner doesn't see them.
    uses?: string
    // Without Strict Mode, for a step where drawing twice or starting an effect twice
    // would show.
    loose?: true
    // Draws `app` on a server first, and lets React join that page in the browser. The
    // code in it runs in between: what only the browser knows, like something saved.
    ssr?: string
    // More room for what it shows.
    tall?: true
    // Hidden code that runs last and prints what the learner's code did: what a
    // component shows, what's on the page, or where a cookie goes. It's JavaScript, and
    // Python in a py step. In an sql step it's SQL: its last rows are the answer then,
    // and a statement under a comment gives a row that says if it worked.
    sim?: string
    // The same code once more with a lot of data, where the steps are counted. So an
    // answer that's right but takes too much work can be told apart. For js steps
    // without files.
    work?: Work
    // Draws where keys land. `start` is what to draw before the first run.
    visual?:
      { kind: "buckets"; fn: string; start: string } | Plot | Pictures | Grid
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
  // Makes the data, as code that runs first and isn't counted. SQL in an sql step.
  data?: string
  // Take the place of the step's own given code.
  before?: string
  after?: string
  values?: readonly (string | number)[]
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
  // `kind` is 0 or 1, for points of two kinds, or up to 2 for three.
  points?: readonly (readonly [x: number, y: number, kind?: number])[]
  // What the kinds are called, 0 first. With `curves` these are the two curves.
  kinds?:
    | readonly [zero: string, one: string]
    | readonly [zero: string, one: string, two: string]
  // What to draw at each `x`, as code that runs after the step's own: "guess(x)".
  line?: string
  // Which kind the code sees at a place, as a chance from 0 to 1: "chance(x, y)". Draws
  // the border at a half, and counts the points on the wrong side. Only in Python.
  side?: string
  // The same for three kinds: "chances(x, y)" gives a number for each kind, and the
  // highest one wins. Scores are fine too. Only in Python.
  sides?: string
  // Two curves, as code that gives two lists of [x, y]. Only in Python.
  curves?: string
  // The places the code has been, as code that gives a list of [x, y].
  walk?: string
  // One number for how far the line is from the points: the average miss, or the
  // loss (the average of every miss times itself).
  score?: "off" | "loss"
}

// Small pictures made of numbers next to the code, 8 by 8 squares each. Only in Python.
export type Pictures = {
  kind: "pictures"
  // `dots` is a square a letter, row by row from the top, from 0 (empty) to g (16, full
  // ink). `real` is what somebody meant to write.
  pictures: readonly { dots: string; real?: number }[]
  // Writes the number in every square. Only when there's one picture.
  numbers?: true
  // What the code says each one is, as code that runs after the step's own and gives a
  // list of [answer, chance], one for each picture.
  says?: string
}

// A table of shares next to the code, darker for more, like who looks at whom. Only in
// Python.
export type Grid = {
  kind: "grid"
  // What stands in front of every row and above every column.
  rows: readonly string[]
  cols: readonly string[]
  // Code that runs after the step's own and gives a number from 0 to 1 for each square.
  cells: string
}

// A step where the answer is a decision about each thing on a list. All the cards are on
// screen, and the learner puts each one in a named group.
export type SortBlock = OnDatabase &
  OnRepo &
  OnTable & {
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

// A design the learner changes and then puts under load. It's graded by what happens to
// the people in it, see src/lib/load-sim.ts, so every design that holds is right.
export type LoadBlock = {
  kind: "load"
  title: string
  prompt: string
  world: World
  // The design it starts with. What isn't in `knobs` stays like this.
  start: Design
  // What can be changed, and to which values, from low to high.
  knobs: Partial<Record<Knob, readonly number[]>>
  // What has to hold, all at once.
  goals: readonly Goal[]
  // One design that does it. Only the knobs.
  solution: Design
  // Shown one per wrong try, like in a write step.
  hints: [string, string, string]
}

// The learner is the computer: a program runs line by line, and at some lines they say
// what a value is now. The answers come from a real run, see `pnpm record:traces`.
export type TraceBlock = {
  kind: "trace"
  title: string
  // What the program is for. Never what to look out for.
  prompt: string
  // js, python or go. A Go program without a main gets one around it.
  code: Snippet
  // The values on screen, in the order they come up. A name, or a short expression like
  // `cart.length`.
  watch: readonly string[]
  // The lines to ask about, in the order they run. `value` is one of `watch`, or
  // "prints" for what the line prints. `round` is for a line that runs more than once,
  // and counts from 1.
  asks: readonly {
    line: number
    round?: number
    value: string
    // What the line did, for someone who got it wrong. It never says the value.
    why: string
  }[]
  // The difference between "5" and 5 is what this step is about.
  strict?: true
  // Added while building, never written by hand.
  moments?: readonly TraceMoment[]
}
// One line that ran, with the values before and after it.
export type TraceMoment = {
  line: number
  before: readonly (string | null)[]
  after: readonly (string | null)[]
  out?: readonly string[]
  // It called a function that runs first. The same line comes back when that's done.
  calls?: true
}

// The learner puts steps or lines of code in an order and then runs it. Events are
// played from the top, and the first one that comes too early shows what goes wrong.
// Code really runs, so every order that prints the right thing is right.
export type OrderBlock = {
  kind: "order"
  title: string
  prompt: string
  // Who does the steps, like the browser and the server. Each has a color and a place.
  actors?: readonly string[]
  // In one right order.
  pieces: readonly OrderPiece[]
  // Pieces that don't belong, for under the line. `why` shows when one gets used.
  extra?: readonly { text: string; who?: number; why: string }[]
  // The order on screen at first: places in `pieces`, and after those in `extra`.
  start: readonly number[]
  // The question to ask about every piece. Shows on the second wrong try.
  hint: string
  // Why this order works. Shows when it's right.
  why: string
  // The pieces are code. A js program gets the code around it, and prints something. For
  // Git they're commands, and `setup` is what's there before.
  run?:
    | { lang: "js"; before?: string; after?: string }
    | { lang: "git"; setup: string }
}
export type OrderPiece = {
  text: string
  // Its place in `actors`.
  who?: number
  // The pieces that have to come before this one, by place. Without it, that's the one
  // before it.
  needs?: readonly number[]
  // What happens when it comes before one of those. Code shows what it prints instead.
  early?: string
}

export type Block =
  | WriteBlock
  | TraceBlock
  | OrderBlock
  | PageBlock
  | GitBlock
  | SortBlock
  | LoadBlock
  | (OnDatabase &
      OnRepo &
      OnTable & {
        kind: "read"
        title: string
        // An empty line starts a new paragraph.
        body: string
        figure?: FigureName
        code?: Snippet
        // The same sample in Python.
        python?: Snippet
      })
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
  | (OnDatabase &
      OnRepo &
      OnTable & {
        kind: "quiz"
        title: string
        question: string
        code?: Snippet
        python?: Snippet
        options: string[]
        answer: number
        why: string
      })
  | (OnDatabase &
      OnRepo &
      OnTable & {
        // The learner explains something in their own words and the AI checks it.
        kind: "essay"
        title: string
        question: string
        // What the question is about, like code with a mistake in it.
        code?: Snippet
        // Every idea a good answer has to cover. Teach them all before this step.
        points: string[]
        sample: string
      })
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
export type LessonOutline = Omit<Lesson, "blocks"> & {
  steps: number
  // Worked out from the steps, see minutes.ts.
  minutes: number
}
export type LevelOutline = Omit<Level, "lessons"> & { lessons: LessonOutline[] }
export type PathOutline = Omit<Path, "levels"> & {
  levels: LevelOutline[]
  // Its code runs in Python, which is a big download the first time.
  python?: true
}
export type Outline = { paths: PathOutline[]; tracks: Track[] }

// This keeps the exact slugs and step counts in the type, so the compiler can tell
// when a translation misses something.
export const definePath = <const TPath extends Path>(path: TPath) => path
// The same for one level, when a path is too long for one file.
export const defineLevel = <const TLevel extends Level>(level: TLevel) => level
