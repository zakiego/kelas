// Progress lives in localStorage, which the server can't read. A copy in this
// cookie lets the server render the layout the browser is about to render, so
// pages don't rebuild themselves once the scripts load.
export const PROGRESS_COOKIE = "kelas_progress"

export type Last = { path: string; lesson: string }
export type Snapshot = {
  progress: Partial<Record<string, number[]>>
  last: Last | null
}

export const emptySnapshot = (): Snapshot => ({ progress: {}, last: null })

// "hashing/what:0.1.2|hashing/change:0|>hashing/change". Slugs are [a-z0-9-],
// so every character here is valid in a cookie value without escaping.
export function encodeSnapshot({ progress, last }: Snapshot) {
  const parts = Object.entries(progress).flatMap(([key, steps]) =>
    steps?.length ? [`${key}:${steps.join(".")}`] : []
  )
  if (last) parts.push(`>${last.path}/${last.lesson}`)
  return parts.join("|")
}

export function decodeSnapshot(raw: string | undefined): Snapshot {
  const snap = emptySnapshot()
  if (!raw) return snap
  for (const part of raw.split("|")) {
    if (part.startsWith(">")) {
      const [path, lesson] = part.slice(1).split("/")
      if (path && lesson) snap.last = { path, lesson }
      continue
    }
    const at = part.lastIndexOf(":")
    if (at < 1) continue
    snap.progress[part.slice(0, at)] = part
      .slice(at + 1)
      .split(".")
      .map(Number)
      .filter((n) => Number.isInteger(n) && n >= 0 && n < 100)
  }
  return snap
}
