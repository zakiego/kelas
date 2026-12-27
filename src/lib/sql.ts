import type { sqlKit } from "./sql-kit"

type Kit = typeof sqlKit

let kit: Kit | undefined

// Called when the steps of a path with SQL arrive, see src/lessons/text.ts.
export const setSql = (loaded: Kit) => {
  kit = loaded
}

// There's always one on a page that shows an SQL step.
export const sql = () => kit
