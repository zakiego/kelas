import { outcome } from "./git/look"
import { play, runLine, type Answer } from "./git/play"
import { newWorld, type World } from "./git/repo"
import { splitLines } from "./git/shell"
import type { Grade } from "./grade-write"
import type { GitBlock } from "@/lessons/types"

// The project a step starts with. Nothing in it is random, so it's the same every time.
export function startOf({ setup = "" }: Pick<GitBlock, "setup">): World {
  const { world, answers } = play(setup)
  const broken = answers.find((a) => a.code === 127)
  if (broken) throw new Error(`The setup of a step can't do: ${broken.typed}`)
  return world
}

export type Session = { start: World; world: World; answers: Answer[] }

// The whole session again, from the lines someone typed.
export function replay(block: Pick<GitBlock, "setup">, typed: string[]) {
  const start = startOf(block)
  const world = structuredClone(start)
  const answers = typed.map((line) => runLine(world, line))
  return { start, world, answers } satisfies Session
}

// Which check fails first, or nothing when the project is the way it should be.
export function missing(block: GitBlock, { start, world }: Session) {
  const next = play(block.next ?? "", structuredClone(world))
  const now = outcome(start, world, {
    world: next.world,
    worked: next.answers.every((a) => a.code === 0),
  })
  const at = block.goal.findIndex((check) => !check.ok(now))
  return at < 0 ? undefined : at
}

// Graded by what's there afterwards, so every way to get there is right.
export async function gradeGit(block: GitBlock, src: string): Promise<Grade> {
  const typed = splitLines(src)
  const session = replay(block, typed)
  const at = missing(block, session)
  return {
    status: at === undefined && typed.length ? "right" : "wrong",
    logs: [],
    notes: at === undefined ? [] : [{ kind: "repo", at }],
  }
}

// What a sample in a lesson shows: every command with what it says.
export function transcript(setup: string, src: string) {
  const { world } = play(setup, newWorld())
  const { answers } = play(src, world)
  return answers.map(({ typed, lines, code, notes }) => {
    if (code === 127)
      throw new Error(
        `A sample types ${typed}, and that's not here: ${notes.at(-1)?.key}`
      )
    return { typed, lines }
  })
}
