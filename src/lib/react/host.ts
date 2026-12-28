import type { FaultKey } from "../fault"

// What the worker (script-runner.ts) gives the React file.
export type Host = {
  // Puts work in line, right after what's waiting now. Missing on a live page, where
  // React uses the browser's own way.
  task?: (fn: () => void) => void
  // Done when nothing is left for this moment.
  settle: () => Promise<void>
  wait: (ms: number) => Promise<void>
  // Not on a live page: what's in state can't be changed, and mistakes that only show
  // in Strict Mode do.
  careful: boolean
  // Stops the program with a message of ours.
  fail: (key: FaultKey, ...args: string[]) => never
  // An error nobody caught.
  flawed: (err: unknown) => void
  // Throws when something went wrong while React was drawing.
  check: () => void
  // React went over the page once more.
  drawn: () => void
  // The browser's own, not the one that counts what a learner left waiting.
  Promise: PromiseConstructor
  tell: {
    warnings: string[]
    console: Pick<Console, "log" | "warn" | "error" | "info">
  }
}
