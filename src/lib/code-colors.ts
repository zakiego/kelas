import { colors, samples } from "virtual:code-colors"
import type { Snippet } from "@/lessons/types"
import { sampleKey } from "./sample-key"

// One piece of code and its color.
export type ColoredText = [text: string, color: string]

// The colors were worked out while building, see scripts/code-colors. Code that
// isn't a lesson's sample has none.
export function colored(code: Snippet): ColoredText[] | undefined {
  const runs = samples[sampleKey(code)]
  if (!runs) return
  const out: ColoredText[] = []
  let at = 0
  for (let i = 0; i < runs.length; i += 2) {
    out.push([code.src.slice(at, (at += runs[i])), colors[runs[i + 1]]])
  }
  return out
}
