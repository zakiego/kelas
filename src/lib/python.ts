import type { Block } from "@/lessons/types"
import type { pythonKit } from "./python-kit"

type Kit = typeof pythonKit

let kit: Kit | undefined

// Called when the steps of a path with Python arrive, see src/lessons/text.ts.
export const setPython = (loaded: Kit) => {
  kit = loaded
}

// There's always one on a page that shows a Python step.
export const python = () => kit

// NumPy is a download of its own, so only the steps that import it ask for it.
export const usesNumpy = (block: Block) =>
  block.kind === "write" &&
  block.lang === "py" &&
  [
    block.before,
    block.after,
    block.solution,
    block.sim,
    ...(block.files ?? []).map((f) => f.src),
  ].some((src) => src && /^\s*(?:import|from) numpy\b/m.test(src))
