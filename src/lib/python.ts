import type { pythonKit } from "./python-kit"

type Kit = typeof pythonKit

let kit: Kit | undefined

// Called when the steps of a path with Python arrive, see src/lessons/text.ts.
export const setPython = (loaded: Kit) => {
  kit = loaded
}

// There's always one on a page that shows a Python step.
export const python = () => kit
