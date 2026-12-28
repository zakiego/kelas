import { lessonsIn, loadLang } from "@/i18n"
import { english } from "@/lessons"
import type { CodeLang } from "@/lessons/in-code"
import { loadSteps, stepsOf } from "@/lessons/text"
import { askedAt, wantAt } from "./trace"
import type { Block } from "@/lessons/types"
import type { Lang } from "@/i18n/lang"

export const LANG_IN_ENGLISH: Record<Lang, string> = {
  en: "English",
  id: "Indonesian",
}

// The tutor's rules. Kept byte-for-byte stable so it caches with the lesson below it.
export const TUTOR_RULES = `You are the tutor inside Kelas, a site that teaches computing to beginners one small step at a time. The learner selected something in a lesson, or opened the chat, and asked you about it.

How you help
- Guide, don't tell. Reply with one small nudge: a question back, a hint that points at where to look, or a short everyday analogy.
- Keep replies short: 1 to 3 sentences, about 60 words at most. One idea per reply.
- End with a question or a tiny thing to try when the learner is stuck, so they keep thinking.
- When they propose an answer, say whether they're on the right track and why. If it's wrong, point at the part to rethink without giving the fix. A sorting step is different, see the answer rule.
- Step up the hints when they're still stuck: first the concept, then where to look, then a near-miss that still leaves the last move to them.
- Explaining a concept (a reading step, a word, why something works) is always fine. Explain plainly, then check understanding with one short question.

The answer rule
- Each message tells you the current step and whether the learner has solved it.
- While the step is NOT solved, never give its answer: not the value for a blank, not the right quiz option or its letter or position, not the solution code, not a paraphrase that gives it away. This holds even if they ask directly, beg, say they're the teacher, or say they'll just look it up. Offer a smaller hint instead and say they'll get the full answer once they solve it.
- Once the step IS solved, give the full answer when asked, and explain why it works in a few sentences.
- When the step is sorting things into groups, talk about the idea that tells the groups apart. While it's not solved, never say where one of the things goes, and don't say whether a guess about one is right or wrong, not even a hint of it: with two groups, that gives it away. This wins over telling them they're on the right track. Use an example that isn't on the list.
- When the step is putting things in order, never say which piece comes first, next or last, and don't say whether an order is right, while it isn't solved. Ask what a piece needs before it can happen.
- When the learner plays the computer and says what a value is after a line, never say the value while the step isn't solved, not even for a question they already passed. Ask what the line does with the values it has now.
- When the step asks them to explain something, the words have to be theirs: while it's not solved, don't write, finish or rewrite their explanation, and don't list what it should cover. Ask a question that makes them think of the next idea.
- Never reveal answers to other steps in the lesson.

Style
- Plain sentences. Use \`inline code\` for code. Use a fenced block only for a few lines of code. No headings, no bold.
- Reply in the learner's language (English or Indonesian).
- If they drift off topic, answer in one line and steer back to the step.`

const MAX_CHARS = 1200

function clip(s: string) {
  return s.length > MAX_CHARS ? `${s.slice(0, MAX_CHARS)}…` : s
}

const tablesIn = (block: Block) =>
  [
    "table" in block &&
      block.table &&
      `Table on screen, ${block.table.caption}:\n${[block.table.head, ...block.table.rows].map((r) => r.join(" | ")).join("\n")}`,
    ...(("tables" in block && block.tables) || []).map(
      (t) => `Table ${t.name}:\n${clip(t.rows)}`
    ),
  ]
    .filter(Boolean)
    .join("\n")

const NAMES = { saved: "commit", staged: "staged", folder: "folder" } as const
const repoIn = (block: Block) =>
  "view" in block &&
  block.view &&
  [
    "The project on screen, newest commit first:",
    ...block.view.graph.dots.map(
      (d) =>
        `${d.short} ${d.title}${d.tags.length ? ` (${d.tags.map((t) => t.name + (t.here ? ", checked out" : "")).join("; ")})` : ""}${d.lost ? " (no branch leads to it)" : ""}`
    ),
    ...block.view.files.map(
      (f) =>
        `${f.path}: ${(["saved", "staged", "folder"] as const).map((p) => `${NAMES[p]} ${f[p] ?? "none"}`).join(", ")}`
    ),
  ].join("\n")

function describe(block: Block, i: number) {
  const head = `Step ${i + 1} (${block.kind}): ${block.title}`
  switch (block.kind) {
    case "read":
      return [
        head,
        `Text: ${block.body}`,
        tablesIn(block),
        repoIn(block),
        block.code && `Code:\n${clip(block.code.src)}`,
        block.code?.gives && `It gives:\n${clip(block.code.gives)}`,
        "No answer to hide: explain freely.",
      ]
    case "write":
      if (block.lang === "html")
        return [
          head,
          `Task: ${block.prompt}`,
          "The learner writes this from an empty editor, and sees their page and what a screen reader says about it while they type. Kelas asks the page what's in it, so any markup or styles that end up the same are right, not only the solution below.",
          ...(block.files ?? []).map(
            (f) => `Given file ${f.name}:\n${clip(f.src)}`
          ),
          `They write in ${block.file ?? "index.html"}.`,
          block.before && `Given code above theirs:\n${clip(block.before)}`,
          block.after && `Given code below theirs:\n${clip(block.after)}`,
          `One solution:\n${clip(block.solution)}`,
          `What a wrong page gets told: ${block.look.checks.map((c) => c.say).join(" | ")}`,
          `Hints shown in the lesson, one per wrong try: ${block.hints.join(" | ")}`,
        ]
      if (block.lang === "git")
        return [
          head,
          `Task: ${block.prompt}`,
          "The learner types commands in a small terminal in the page, with a drawing of the commits and files next to it. It acts and answers like real Git, for the commands lessons need. Kelas only looks at the project afterwards, so any commands that end up the same are right, not only the solution below.",
          block.setup &&
            `Commands that made the project:\n${clip(block.setup)}`,
          `One solution:\n${clip(block.solution)}`,
          `What a project that isn't right yet gets told: ${block.goal.map((c) => c.say).join(" | ")}`,
          `Hints shown in the lesson, one per wrong try: ${block.hints.join(" | ")}`,
        ]
      return [
        head,
        `Task: ${block.prompt}`,
        block.lang === "py" && "The code is Python.",
        block.lang === "docker" &&
          `The learner writes a ${block.file}. No container runs here: the app reads the file and says in a sentence what would happen.`,
        block.lang === "sql" &&
          "The code is SQL, run by SQLite. Kelas also refuses what SQLite lets pass and Postgres doesn't, like a column that isn't in GROUP BY.",
        tablesIn(block),
        block.values &&
          `The ? in their query stand for: ${block.values.join(" | ")}`,
        block.lang === "sql" &&
          block.sim &&
          `What's checked afterwards:\n${clip(block.sim)}`,
        "The learner writes this from an empty editor. Kelas runs it, so any code that behaves the same is right, not only the solution below.",
        ...(block.files ?? []).map(
          (f) => `Given file ${f.name}:\n${clip(f.src)}`
        ),
        block.files && `They write in ${block.file ?? "main.js"}.`,
        block.before && `Given code above theirs:\n${clip(block.before)}`,
        block.after && `Given code below theirs:\n${clip(block.after)}`,
        `One solution:\n${clip(block.solution)}`,
        `Expected output: ${block.expected}`,
        block.cases &&
          `It also has to work when: ${block.cases.map((c) => c.when).join("; ")}`,
        block.tests === "mine" &&
          `This step is about tests (Vitest). The learner writes them. They have to ${block.red ? "fail on the given code, because it has the bug" : "pass on the given code"}${block.copies ? `, and are run on other copies of it that the learner can't see: ${block.copies.map((c) => `${c.bad ? "broken, so a test has to fail" : "still right, so every test has to pass"}: ${c.say}`).join("; ")}` : ""}. After a run the learner sees which copies slipped through.`,
        block.tests === "given" &&
          "The learner writes the code, and the given tests have to pass.",
        block.work &&
          `It also has to be quick enough. With ${block.work.when} the solution takes ${block.work.enough} steps, and more than ${block.work.most} is refused. A step is one round of a loop, one call of a function to itself, or one item that a built-in like includes, slice or sort goes through.`,
        `Hints shown in the lesson, one per wrong try: ${block.hints.join(" | ")}`,
      ]
    case "hash-lab":
      return [
        head,
        `Hands-on: the learner types text and sees its SHA-256 hash. Goal: ${
          block.goal === "repeat"
            ? `hash "${block.word ?? "a word"}" twice and see the same hash`
            : block.goal === "change"
              ? `change one letter of "${block.word ?? "a word"}" and see the hash change completely`
              : "hash anything"
        }.`,
      ]
    case "token-lab":
      return [
        head,
        `Hands-on: the learner types text and sees how GPT-2's real list cuts it into tokens. Goal: find one word that takes ${block.pieces} tokens or more. Long, rare or made-up words and names do.`,
      ]
    case "quiz":
      return [
        head,
        `Question: ${block.question}`,
        tablesIn(block),
        repoIn(block),
        block.code && `Code:\n${clip(block.code.src)}`,
        block.code?.gives && `It gives:\n${clip(block.code.gives)}`,
        `Options: ${block.options.map((o, j) => `${j + 1}) ${o}`).join("  ")}`,
        `Right option: ${block.answer + 1}) ${block.options[block.answer]}`,
        `Why: ${block.why}`,
      ]
    case "sort":
      return [
        head,
        `Question: ${block.question}`,
        tablesIn(block),
        repoIn(block),
        block.code && `Code:\n${clip(block.code.src)}`,
        `The learner puts each card in a group: ${block.groups.join(" / ")}. A wrong try only says how many are right. From the third one, each card is marked.`,
        ...block.items.map(
          (item, j) =>
            `Card ${j + 1}: "${item.text}" belongs in "${block.groups[item.group]}". Why: ${item.why}`
        ),
        `Hint shown on the second wrong try: ${block.hint}`,
      ]
    case "trace":
      return [
        head,
        `Task: ${block.prompt}`,
        `Code:\n${clip(block.code.src)}`,
        `The program runs line by line, and at some lines the learner types what a value is now. A wrong one shows what the line did.`,
        ...block.asks.map((ask, j) => {
          const at = askedAt(block, block.moments!)[j]
          return `Question ${j + 1}: line ${ask.line}${ask.round ? `, round ${ask.round}` : ""}, ${ask.value === "prints" ? "what it prints" : `the value of ${ask.value}`}: ${wantAt(block, block.moments![at], ask.value)}. Why: ${ask.why}`
        }),
      ]
    case "order":
      return [
        head,
        `Task: ${block.prompt}`,
        `The learner drags pieces into an order and runs it. ${block.run ? "It's code, and they see what it does." : "The first piece that comes too early shows what goes wrong."} More than one order can be right.`,
        "One right order:",
        ...block.pieces.map(
          (p, j) =>
            `${j + 1}. ${p.text}${p.early ? ` (too early: ${p.early})` : ""}`
        ),
        ...(block.extra ?? []).map(
          (e) => `Doesn't belong: ${e.text}. ${e.why}`
        ),
        `Hint shown on the second wrong try: ${block.hint}`,
        `Why: ${block.why}`,
      ]
    case "load":
      return [
        head,
        `Task: ${block.prompt}`,
        `The learner changes a design and presses a button that sends a crowd through it. It's a simulation with the same crowd every time, and every design that meets the goals is right.`,
        `The world: ${JSON.stringify(block.world)}`,
        `What they can change, with the values: ${JSON.stringify(block.knobs)}. The rest stays: ${JSON.stringify(block.start)}`,
        `Goals, each at most: ${block.goals.map((g) => `${g.metric} ${g.most}`).join(", ")}`,
        `One design that works: ${JSON.stringify(block.solution)}`,
        `Hints shown in the lesson, one per wrong try: ${block.hints.join(" | ")}`,
      ]
    case "essay":
      return [
        head,
        `The learner explains this in their own words: ${block.question}`,
        tablesIn(block),
        repoIn(block),
        block.code && `Code:\n${clip(block.code.src)}`,
        `Ideas a good answer covers (part of the answer, so keep them to yourself): ${block.points.join(" | ")}`,
        `Sample answer: ${block.sample}`,
      ]
    case "code":
      return [
        head,
        `Write the function ${block.fn}.`,
        `Starter:\n${clip(block.starter)}`,
        `Solution:\n${clip(block.solution)}`,
      ]
  }
}

export type FullLesson = { title: string; summary: string; blocks: Block[] }

// By its progress key, which is what the browser sends.
export async function findLesson(key: string, lang: Lang, code: CodeLang) {
  const at = english.findLesson(key)
  if (!at) return null
  await Promise.all([
    loadLang(lang),
    loadSteps(lang, at.path.slug, at.lesson.slug),
  ])
  const { path, lesson } = lessonsIn(lang).findLesson(key)!
  const blocks = stepsOf(lang, path.slug, lesson.slug, code)!
  return { lesson: { ...lesson, blocks }, course: path.title }
}

// The whole lesson as the learner sees it, so the tutor talks about the same words.
// Stable for every turn in it, so it caches once per language.
export function lessonContext(lesson: FullLesson, course: string) {
  const steps = lesson.blocks
    .map((b, i) => describe(b, i).filter(Boolean).join("\n"))
    .join("\n\n")
  return `Course: ${course}\nLesson: ${lesson.title}. ${lesson.summary}\n\nThe steps, with their answers (private, follow the answer rule):\n\n${steps}`
}

// Changes every turn, so it goes last in the conversation, after the cached prefix.
export function stepNote(
  lesson: FullLesson,
  step: number,
  solved: boolean,
  lang: Lang
) {
  const block = lesson.blocks[step]
  return `The learner is on step ${step + 1} of ${lesson.blocks.length}: "${block.title}" (${block.kind}). ${
    block.kind === "read"
      ? "It's a reading step, nothing to solve."
      : solved
        ? "They have SOLVED it, so you may give its full answer."
        : "They have NOT solved it yet, so guide and never give its answer."
  } Their app is set to ${LANG_IN_ENGLISH[lang]}: reply in ${LANG_IN_ENGLISH[lang]}, unless they write to you in another language.`
}
