import type { Block } from "@/lessons/types"
import type { goKit } from "./go-kit"
import type { GoPack } from "./go.worker"

type Kit = typeof goKit

let kit: Kit | undefined

// Called when the steps of a path with Go arrive, see src/lessons/text.ts.
export const setGo = (loaded: Kit) => {
  kit = loaded
}

// There's always one on a page that shows a Go step.
export const go = () => kit

// Tests and net/http are downloads of their own, so only the steps that import them
// ask for them.
export function goPacks(block: Block): GoPack[] {
  if (block.kind !== "write" || block.lang !== "go") return []
  const src = [
    block.before,
    block.solution,
    ...(block.files ?? []).map((f) => f.src),
  ].join("\n")
  return [
    ...(block.tests || /"testing"/.test(src) ? (["test"] as const) : []),
    ...(/"(?:net\/|encoding\/json)/.test(src) ? (["http"] as const) : []),
  ]
}
