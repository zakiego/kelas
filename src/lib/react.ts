import type { reactKit } from "./react-kit"

type Kit = typeof reactKit

let kit: Kit | undefined

// Called when the steps of a path with React arrive, see src/lessons/text.ts.
export const setReact = (loaded: Kit) => {
  kit = loaded
}

// There's always one on a page that shows a React step.
export const react = () => kit
