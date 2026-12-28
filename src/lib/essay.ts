import type { Lang } from "@/i18n/lang"
import { saysOff } from "./ai-switch"

// Shared by the essay step and its API route.

export const MAX_ESSAY_CHARS = 1500

export type EssayRequest = {
  lesson: string
  step: number
  answer: string
  // What the app is set to, for feedback on an answer that doesn't show a language.
  lang: Lang
}

export type EssayGrade = {
  pass: boolean
  // False for filler, gibberish or text aimed at the grader. Those tries don't
  // count toward seeing the sample answer.
  attempt: boolean
  feedback: string
}

export type EssayReply =
  | ({ kind: "graded" } & EssayGrade)
  // Too many checks in a row from this learner.
  | { kind: "busy" }
  // The AI is down, slow, over its cap, or gave nothing usable.
  | { kind: "down" }
  // AI is turned off, so nobody checks it.
  | { kind: "off" }

// A bit longer than the server's own limit, so its answer wins when it has one.
const TIMEOUT_MS = 35_000

export async function checkEssay(
  body: EssayRequest,
  signal: AbortSignal
): Promise<EssayReply> {
  try {
    const res = await fetch("/api/essay", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.any([signal, AbortSignal.timeout(TIMEOUT_MS)]),
    })
    if (res.status === 429) return { kind: "busy" }
    if (!res.ok) return { kind: saysOff(res) ? "off" : "down" }
    const grade: EssayGrade = await res.json()
    return { kind: "graded", ...grade }
  } catch {
    return { kind: "down" }
  }
}
