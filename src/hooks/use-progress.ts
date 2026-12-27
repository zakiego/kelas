import { useCallback, useEffect, useState } from "react"
import { createIsomorphicFn } from "@tanstack/react-start"
import { getCookie } from "@tanstack/react-start/server"
import {
  PROGRESS_COOKIE,
  decodeSnapshot,
  encodeSnapshot,
  lastAt,
  type Last,
  type Snapshot,
} from "@/lib/progress-cookie"
import { retrier } from "@/lib/retrier"
import { pullProgress, pushProgress } from "@/lib/sync"

const PREFIX = "kelas:progress:"
const LAST = "kelas:last"
const EVENT = "kelas:progress"
const key = (slug: string) => `${PREFIX}${slug}`

// The browser copy is always written first, so lessons work offline and signed out.
// When signed in, every change also goes to the account, and sign-in merges both.
let signedIn = false

function read(slug: string): number[] {
  try {
    const raw = localStorage.getItem(key(slug))
    return raw ? (JSON.parse(raw) as number[]) : []
  } catch {
    return []
  }
}

// Returns false when the browser blocks storage or it's full.
function write(slug: string, steps: number[]) {
  let saved = true
  try {
    localStorage.setItem(key(slug), JSON.stringify(steps))
  } catch {
    saved = false
  }
  mirrorCookie()
  return saved
}

function localEntries() {
  const out: Record<string, number[]> = {}
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k?.startsWith(PREFIX))
        out[k.slice(PREFIX.length)] = read(k.slice(PREFIX.length))
    }
  } catch {}
  return out
}

export function saveLast(path: string, lesson: string) {
  try {
    localStorage.setItem(LAST, JSON.stringify({ path, lesson }))
  } catch {}
  mirrorCookie()
}

export function readLast(): Last | null {
  try {
    const raw = localStorage.getItem(LAST)
    const last = JSON.parse(raw ?? "null") as Last | null
    return last && lastAt(`${last.path}/${last.lesson}`)
  } catch {
    return null
  }
}

function localSnapshot(): Snapshot {
  return { progress: localEntries(), last: readLast() }
}

// Keeps the cookie copy in step, so the next page the server renders matches.
function mirrorCookie() {
  try {
    document.cookie = `${PROGRESS_COOKIE}=${encodeSnapshot(localSnapshot())}; Path=/; Max-Age=31536000; SameSite=Lax`
  } catch {}
}

// For route loaders: the cookie copy on the server, localStorage in the browser.
export const readSnapshot = createIsomorphicFn()
  .server(() => decodeSnapshot(getCookie(PROGRESS_COOKIE)))
  .client(localSnapshot)

// The first render after a page load has to match the server's HTML. Anything
// that mounts later (a client navigation) can read localStorage right away.
let hydrated = false

export function useSnapshot(initial: Snapshot) {
  const [snap, setSnap] = useState(() => (hydrated ? localSnapshot() : initial))
  const version = useProgressVersion()

  useEffect(() => {
    hydrated = true
    setSnap(localSnapshot())
    // Writes the cookie for progress saved before the cookie existed.
    mirrorCookie()
  }, [version])

  return snap
}

const notify = () => window.dispatchEvent(new Event(EVENT))

// A first sign-in can bring every lesson at once, and the server takes 200 at most.
const PUSH = 100

// Steps that couldn't be saved are still in the browser, and a full sync sends them.
const again = retrier(() => void syncProgress(signedIn))

function push(entries: { key: string; steps: number[] }[]) {
  if (!signedIn) return
  for (let at = 0; at < entries.length; at += PUSH)
    pushProgress({ data: { entries: entries.slice(at, at + PUSH) } }).catch(
      again.later
    )
}

export async function syncProgress(isSignedIn: boolean) {
  signedIn = isSignedIn
  if (!isSignedIn) return again.done()
  let remote
  try {
    remote = await pullProgress()
  } catch {
    return again.later()
  }
  again.done()
  // Signed out in the meantime.
  if (!remote) return
  const local = localEntries()
  const toPush: { key: string; steps: number[] }[] = []
  for (const k of new Set([...Object.keys(local), ...Object.keys(remote)])) {
    const mine = local[k] ?? []
    const theirs = remote[k] ?? []
    const merged = [...new Set([...mine, ...theirs])].sort((a, b) => a - b)
    if (merged.length !== mine.length) write(k, merged)
    if (merged.length !== theirs.length) toPush.push({ key: k, steps: merged })
  }
  push(toPush)
  notify()
}

// Bumps when a step is completed or synced progress lands, so pages that stay
// mounted (Next opens another lesson on the same route) re-read progress.
export function useProgressVersion() {
  const [version, setVersion] = useState(0)
  useEffect(() => {
    const on = () => setVersion((v) => v + 1)
    window.addEventListener(EVENT, on)
    return () => window.removeEventListener(EVENT, on)
  }, [])
  return version
}

// `initial` comes from the route's snapshot, so the server can render the
// step the learner is on. `loaded` turns true once localStorage has been read.
export function useProgress(slug: string, initial?: number[]) {
  const [done, setDone] = useState<number[]>(() =>
    hydrated ? read(slug) : (initial ?? [])
  )
  const [loaded, setLoaded] = useState(false)
  const version = useProgressVersion()

  useEffect(() => {
    hydrated = true
    setDone(read(slug))
    setLoaded(true)
  }, [slug, version])

  const complete = useCallback(
    (i: number) => {
      setDone((prev) => (prev.includes(i) ? prev : [...prev, i]))
      // Builds on what's saved, not on React state, so quick calls in a row all count.
      const saved = read(slug)
      if (saved.includes(i)) return
      const next = [...saved, i]
      // Re-reading after a failed save would drop the step that's only in state.
      if (write(slug, next)) notify()
      push([{ key: slug, steps: next }])
    },
    [slug]
  )

  const reset = useCallback(() => {
    setDone([])
    if (write(slug, [])) notify()
  }, [slug])

  const ready = loaded || hydrated || initial !== undefined
  return { done, ready, loaded, complete, reset }
}
