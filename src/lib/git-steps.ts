import type { gitKit } from "./git-kit"

type Kit = typeof gitKit

let kit: Kit | undefined

// Called when the steps of a path with Git arrive, see src/lessons/text.ts.
export const setGit = (loaded: Kit) => {
  kit = loaded
}

// There's always one on a page that shows a project in Git.
export const git = () => kit
