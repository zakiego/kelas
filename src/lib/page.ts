import type { pageKit } from "./page-kit"

type Kit = typeof pageKit

let kit: Kit | undefined

// Called when the steps of a path with pages arrive, see src/lessons/text.ts.
export const setPageKit = (loaded: Kit) => {
  kit = loaded
}

// There's always one on a page that shows an html step.
export const pages = () => kit
