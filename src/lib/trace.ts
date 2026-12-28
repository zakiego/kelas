import type { TraceBlock, TraceMoment } from "@/lessons/types"

// What a `trace` step knows about its run. The moments were written down by
// scripts/traces, from a real run.

// Which moment every question is about.
export const askedAt = (
  { asks }: TraceBlock,
  moments: readonly TraceMoment[]
) =>
  asks.map(({ line, round = 1 }) => {
    // A line that calls a function comes up twice, and is only done the second time.
    let left = round
    return moments.findIndex((m) => m.line === line && !m.calls && --left === 0)
  })

export const PRINTS = "prints"

// What's true once the line is done. Null when there's no such value then.
export function wantAt(
  { watch }: TraceBlock,
  moment: TraceMoment,
  value: string
) {
  if (value === PRINTS) return moment.out?.join("\n") ?? null
  return moment.after[watch.indexOf(value)] ?? null
}

// A phone writes “ and ’, and those are the same quotes.
const straight = (text: string) =>
  text.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'")
const QUOTED = /^(["'`])([\s\S]*)\1$/
const WORDS = /^(?:true|false|null|none|nil|undefined|nan)$/i

// Leaves only what makes a value another value: no quotes, no spaces around signs, and
// a list without the brackets and the type Go puts in front of it.
function bare(text: string) {
  const plain = text
    .trim()
    .replace(/^(?:\[\]|map\[\w+\])\w+(?=\{)/, "")
    .replace(/^[[{(](.*)[\])}]$/s, "$1")
    .replace(/["'`]/g, "")
    .replace(/\s*([,:=[\]{}()])\s*/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
  if (WORDS.test(plain)) return plain.toLowerCase()
  return plain !== "" && Number.isFinite(Number(plain))
    ? String(Number(plain))
    : plain
}

const commas = (text: string) => bare(text.replace(/[\s,]+/g, ","))
const isList = (text: string) => /^(?:\[|\{|\(|map\[)/.test(text)

export type Verdict = "right" | "wrong" | "quotes" | "noQuotes"

// `strict` is for a step about the difference between "5" and 5. Everywhere else a
// value isn't refused over quotes or spaces.
export function judge(
  typed: string,
  want: string,
  { strict, printed }: { strict?: boolean; printed?: boolean } = {}
): Verdict {
  const said = straight(typed).trim()
  let same = bare(said) === bare(want)
  // Go prints a list without commas, and people leave out the brackets.
  if (!same && isList(want)) same = commas(said) === commas(want)
  // "15, 12" for what a line prints as 15 12.
  if (!same && printed) same = commas(said) === commas(want)
  // Someone who types an empty text as "" and not as nothing.
  if (!said) return "wrong"
  if (!same) return "wrong"
  const text = QUOTED.test(want)
  if (!strict || isList(want) || text === QUOTED.test(said)) return "right"
  return text ? "quotes" : "noQuotes"
}

// The draft of a step: which question they're on, what's in the field, and the
// questions where they asked for the value.
export type TraceDraft = { ask: number; typed: string; shown: number[] }
export const writeTrace = ({ ask, typed, shown }: TraceDraft) =>
  JSON.stringify([ask, typed, shown])
export function readTrace(text: string, asks: number): TraceDraft | null {
  try {
    const [ask, typed, shown] = JSON.parse(text) as unknown[]
    return Number.isInteger(ask) &&
      (ask as number) >= 0 &&
      (ask as number) < asks &&
      typeof typed === "string" &&
      Array.isArray(shown)
      ? { ask: ask as number, typed, shown: shown as number[] }
      : null
  } catch {
    return null
  }
}
