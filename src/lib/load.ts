import type { loadKit } from "./load-kit"

type Kit = typeof loadKit

let kit: Kit | undefined

// Called when the steps of a path with load steps arrive, see src/lessons/text.ts.
export const setLoadKit = (loaded: Kit) => {
  kit = loaded
}

// There's always one on a page that shows a load step.
export const loadParts = () => kit
