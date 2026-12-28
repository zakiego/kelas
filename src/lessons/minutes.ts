import type { Block, LevelId, Lesson } from "./types"

// How long a lesson takes, worked out from its steps while building, so nobody writes it
// by hand. The rules are estimates from the release audit of December 2026: reading,
// thinking, typing and one wrong try. Only one lesson was timed for real, a checkpoint of
// about 40 minutes, and it fits. Once more people were timed, move the numbers here, and
// never the minutes of a single lesson.
const RULES: Record<LevelId, Rules> = {
  basic: {
    words: 150,
    code: 60,
    quiz: 20,
    card: 9,
    plan: 30,
    line: 15,
    typing: 70,
    retry: 50,
    essay: { words: 45, speed: 14 },
  },
  intermediate: {
    words: 180,
    code: 90,
    quiz: 30,
    card: 10,
    plan: 45,
    line: 18,
    typing: 110,
    retry: 75,
    essay: { words: 65, speed: 17 },
  },
  advanced: {
    words: 190,
    code: 110,
    quiz: 40,
    card: 11,
    plan: 70,
    line: 22,
    typing: 140,
    retry: 100,
    essay: { words: 90, speed: 18 },
  },
}

type Rules = {
  // A minute: words of text, pieces of code, and characters typed.
  words: number
  code: number
  typing: number
  // Seconds: to think about a question, for one card of a sorting step, to plan code,
  // for every line of it, and to read why it's wrong and fix it.
  quiz: number
  card: number
  plan: number
  line: number
  retry: number
  // How many words an answer has, and how many a minute with the thinking.
  essay: { words: number; speed: number }
}

const FEEDBACK = 22
const SCENE = 25
const TAKE_IN = 10
const LAB = 60
// Changing a design and watching a crowd use it, a few times.
const LOAD = 210

const count = (text = "") => text.split(/\s+/).filter(Boolean).length

const wordsOf = (b: Block) =>
  ("body" in b ? count(b.body) : 0) +
  ("table" in b && b.table
    ? count(
        [b.table.caption, ...b.table.head, ...b.table.rows.flat()].join(" ")
      )
    : 0) +
  ("question" in b ? count(b.question) : 0) +
  ("prompt" in b ? count(b.prompt) : 0) +
  ("options" in b ? count(b.options.join(" ")) : 0) +
  (b.kind === "sort" ? count(b.items.map((i) => i.text).join(" ")) : 0) +
  (b.kind === "order"
    ? count([...b.pieces, ...(b.extra ?? [])].map((p) => p.text).join(" "))
    : 0)

function codeOf(b: Block) {
  if (b.kind === "write")
    return (
      count(b.before) +
      count(b.after) +
      (b.files ?? []).reduce((n, f) => n + (f.folded ? 0 : count(f.src)), 0)
    )
  return "code" in b && b.code ? count(b.code.src) : 0
}

function seconds(b: Block, r: Rules) {
  const code = codeOf(b)
  // Nobody reads all of a long piece of code.
  const pieces = Math.min(code, 60) + Math.max(0, code - 60) / 4
  const reading = (wordsOf(b) / r.words + pieces / r.code) * 60
  switch (b.kind) {
    case "read":
      return reading + (b.figure ? SCENE : TAKE_IN)
    case "quiz":
      return reading + r.quiz + FEEDBACK
    case "sort":
      return reading + r.card * b.items.length + 30
    case "order":
      return reading + r.card * b.pieces.length + r.retry
    // The lines in between run by themselves.
    case "trace":
      return reading + r.quiz * b.asks.length + r.retry
    case "write": {
      const src = b.solution.trim()
      return (
        reading +
        r.plan +
        r.line * src.split("\n").length +
        (src.length / r.typing) * 60 +
        r.retry
      )
    }
    case "essay":
      return reading + (r.essay.words / r.essay.speed) * 60 + 60
    case "load":
      return reading + LOAD
    default:
      return reading + LAB
  }
}

// Above ten minutes it's a guess, so it's rounded to five.
export function minutesOf({ blocks }: Pick<Lesson, "blocks">, level: LevelId) {
  const all = blocks.reduce((n, b) => n + seconds(b, RULES[level]), 0) / 60
  return all > 10 ? Math.round(all / 5) * 5 : Math.max(2, Math.round(all))
}
