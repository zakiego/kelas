import { server, ui, url } from "virtual:react-file"

export type Half = "browser" | "server" | "ui"
const FILES = { browser: url, server, ui }

// A connection that gives nothing for this long is gone.
const SLOWEST = 30_000

// React for the worker, as text. Rejects when it can't be downloaded, and the next
// call tries again. The lesson check in Node has its own version of this file, see
// scripts/app.mjs.
export async function fetchReact(half: Half) {
  const res = await fetch(FILES[half], {
    signal: AbortSignal.timeout(SLOWEST),
  })
  if (!res.ok) throw new Error(`${res.status} for React`)
  return res.text()
}
