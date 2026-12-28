// Runs inside each browser, see scripts/check-html.mjs.
import { en } from "@/i18n/en"
import { buildLessons } from "@/lessons/all"
import type { PageBlock } from "@/lessons/types"
import { gradeWrite, noteText, type Note } from "@/lib/grade-write"
import { words } from "@/components/lesson/page-words"
import { setPageKit } from "@/lib/page"
import { checkPage } from "@/lib/page-check"
// @ts-expect-error It has no types, like the other tries.
import answers from "../tries/html.mjs"
import { engineProblems } from "./engine"
import { escapes } from "./escape"

type Wrong = string | { src: string; say: number }
const tries = answers as Record<string, { right: string[]; wrong: Wrong[] }>

// Only the part of the kit that grades. The rest is for the screen.
setPageKit({ check: checkPage, words } as unknown as Parameters<
  typeof setPageKit
>[0])

const problems: string[] = []
const said: string[] = []
const only = new URLSearchParams(location.search).get("only")

const tell = (block: PageBlock, notes: Note[]) =>
  notes.map((n) => noteText(en, block, n)).join(" / ")

async function gradeAll() {
  let count = 0
  const known = new Set<string>()
  for (const path of buildLessons().paths)
    for (const lesson of path.levels.flatMap((l) => l.lessons))
      for (const [i, block] of lesson.blocks.entries()) {
        if (block.kind !== "write" || block.lang !== "html") continue
        const where = `${path.slug}/${lesson.slug} step ${i + 1}`
        known.add(where)
        if (only && !where.includes(only)) continue
        const grade = async (src: string) => {
          count++
          return gradeWrite(block, src)
        }
        const own = await grade(block.solution)
        if (own.status !== "right")
          problems.push(
            `${where} refuses its own solution: ${own.status} ${tell(block, own.notes)}`
          )
        if ((await grade("")).status !== "wrong")
          problems.push(`${where} accepts an empty answer`)
        const { right = [], wrong = [] } = tries[where] ?? {}
        for (const src of right) {
          const { status, notes } = await grade(src)
          if (status !== "right")
            problems.push(
              `${where} refuses a right answer:\n${src}\n    ${tell(block, notes)}`
            )
        }
        for (const one of wrong) {
          const { src, say } =
            typeof one === "string" ? { src: one, say: undefined } : one
          const { status, notes } = await grade(src)
          const look = notes.find((n) => n.kind === "look")
          if (status !== "wrong")
            problems.push(`${where} accepts a wrong answer:\n${src}`)
          else if (say !== undefined && look?.at !== say)
            problems.push(
              `${where} says the wrong thing about:\n${src}\n    ${tell(block, notes)}`
            )
        }
      }
  for (const where of Object.keys(tries))
    if (!known.has(where))
      problems.push(`${where} has tries, but isn't an html step`)
  said.push(`${known.size} steps, ${count} answers graded`)
}

// What a learner reads for each of these answers.
async function answer(mine: Record<string, string>) {
  const blocks = buildLessons().paths.flatMap((p) =>
    p.levels
      .flatMap((l) => l.lessons)
      .flatMap((l) =>
        l.blocks.map(
          (b, i) => [`${p.slug}/${l.slug} step ${i + 1}`, b] as const
        )
      )
  )
  for (const [where, src] of Object.entries(mine)) {
    const block = blocks.find(([at]) => at === where)?.[1]
    if (block?.kind !== "write" || block.lang !== "html") {
      problems.push(`${where} isn't an html step`)
      continue
    }
    const { status, notes } = await gradeWrite(block, src)
    said.push(`${where}: ${status} ${tell(block, notes)}`)
  }
}

const mine: Record<string, string> | null = await (
  await fetch("answers")
).json()

try {
  if (mine) await answer(mine)
  if (!only && !mine) {
    const [tried, out] = await escapes()
    problems.push(...out)
    said.push(`${tried} ways out tried`)
    const [asked, wrong] = await engineProblems()
    problems.push(...wrong)
    said.push(`${asked} facts asked`)
  }
  if (!mine) await gradeAll()
} catch (e) {
  problems.push(`stopped: ${(e as Error).stack ?? String(e)}`)
}
await fetch("done", {
  method: "POST",
  body: JSON.stringify({ problems, said }),
})
