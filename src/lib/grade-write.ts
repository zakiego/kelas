import { runScript } from "./run-code"
import { checkTypes } from "./type-check"
import type { WriteBlock } from "@/lessons/types"

export type Grade = {
  status: "right" | "wrong" | "offline"
  logs: string[]
  error?: string
  // Why it's wrong, when the output alone doesn't show it.
  notes: string[]
}

const norm = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n")
    .trim()

export const joinCode = (before = "", src = "", after = "") =>
  [before, src, after].filter(Boolean).join("\n")

// Drops comments and what's inside quotes, so `needs` only sees code.
const bare = (src: string) =>
  src
    .replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""')
    .replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, "")

// Strict mode, so a variable that was never declared is an error.
const run = (src: string, lang: WriteBlock["lang"], sim = "") =>
  runScript(`${lang === "js" ? '"use strict"\n' : ""}${src}\n${sim}`, lang)

const quote = (s: string) => (s ? s.split("\n").join(", ") : "nothing")

export async function gradeWrite(
  block: WriteBlock,
  src: string
): Promise<Grade> {
  const { lang, before, after, expected, cases = [], types, sim } = block
  // Given code has no semicolons, so a line starting with one of these would
  // otherwise run into the line above it.
  const mine = lang !== "go" && /^\s*[[(`]/.test(src) ? `;${src}` : src
  const main = await run(joinCode(before, mine, after), lang, sim)
  const grade = (status: Grade["status"], notes: string[] = []) => ({
    ...main,
    status,
    notes,
  })

  if (lang === "ts") {
    const probes = types?.probes ?? []
    const found = await checkTypes({
      src: joinCode(before, mine, after),
      typed: types?.typed,
      probes: probes.map((p) => p.code),
    })
    if (!found) return grade("offline")
    if (found.errors.length) return grade("wrong", found.errors)
    const notes = [
      ...found.untyped.map((name) => `${name} has no type written on it`),
      ...probes.filter((p, i) => found.probes[i] === !!p.bad).map((p) => p.say),
    ]
    if (notes.length) return grade("wrong", notes.slice(0, 1))
  }

  if (main.error || norm(main.logs.join("\n")) !== norm(expected))
    return grade("wrong")

  for (const c of cases) {
    const res = await run(
      joinCode(c.before ?? before, mine, c.after ?? after),
      lang,
      sim
    )
    const got = norm(res.logs.join("\n"))
    if (res.error || got !== norm(c.expected))
      return grade("wrong", [
        `It should also work when ${c.when}. Then it should print ${quote(c.expected)}, and yours prints ${res.error ? `an error: ${res.error}` : quote(got)}`,
      ])
  }

  if (block.needs && !block.needs.match.test(bare(src)))
    return grade("wrong", [block.needs.say])
  return grade("right")
}
