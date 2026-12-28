import type { dockerKit } from "./docker-kit"

type Kit = typeof dockerKit

let kit: Kit | undefined

// Called when the steps of a path with a Dockerfile arrive, see src/lessons/text.ts.
export const setDocker = (loaded: Kit) => {
  kit = loaded
}

// There's always one on a page that shows a docker step.
export const docker = () => kit
