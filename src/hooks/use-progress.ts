import { useCallback, useEffect, useState } from "react"
import { createIsomorphicFn } from "@tanstack/react-start"
import { getCookie } from "@tanstack/react-start/server"
import { claim, readOwner } from "@/lib/owner"
import {
  PROGRESS_COOKIE,
  decodeSnapshot,
  emptySnapshot,
  encodeSnapshot,
  lastAt,
  type Last,
  type Snapshot,
} from "@/lib/progress-cookie"
import { realSteps } from "@/lib/real-steps"
import { retrier } from "@/lib/retrier"
import { pullProgress, pushProgress } from "@/lib/sync"

const PREFIX = "kelas:progress:"
const LAST = "kelas:last"
const EVENT = "kelas:progress"
const key = (slug: string) => `${PREFIX}${slug}`

// The browser copy is always written first, so lessons work offline and signed out.
// When signed in, every change also goes to the account, and sign-in merges both. This is
// the account's id. Whose steps are in the browser is in owner.ts.
let me: string | null = null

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
  return {
    progress: localEntries(),
    last: readLast(),
    owner: readOwner() ?? undefined,
  }
}

// Keeps the cookie copy in step, so the next page the server renders matches.
function mirrorCookie() {
  try {
    document.cookie = `${PROGRESS_COOKIE}=${encodeSnapshot(localSnapshot())}; Path=/; Max-Age=31536000; SameSite=Lax`
  } catch {}
}

// For route loaders: the cookie copy on the server, localStorage in the browser.
// `learner` is who's signed in. On a shared computer the cookie can still be the last
// person's, and then the page starts empty until this one's steps are here.
export const readSnapshot = createIsomorphicFn()
  .server((learner?: string | null) => {
    const snap = decodeSnapshot(getCookie(PROGRESS_COOKIE))
    return learner && snap.owner && snap.owner !== learner
      ? emptySnapshot()
      : snap
  })
  .client((_learner?: string | null) => localSnapshot())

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
const again = retrier(() => {
  // Not when somebody else signed in in another tab, because they aren't theirs.
  if (me && (readOwner() ?? me) === me) void syncProgress(me)
})
const LIMIT_MS = 10_000

// Gives true when all of them are in the account.
async function push(entries: { key: string; steps: number[] }[]) {
  const owner = me
  if (!owner) return false
  const parts = []
  for (let at = 0; at < entries.length; at += PUSH)
    parts.push(entries.slice(at, at + PUSH))
  const saved = await Promise.all(
    parts.map((part) =>
      pushProgress({
        data: { entries: part, owner },
        signal: AbortSignal.timeout(LIMIT_MS),
      }).then(
        ({ ok }) => ok,
        () => {
          again.later()
          return false
        }
      )
    )
  )
  return saved.every(Boolean)
}

// Gives true when the account and this browser have the same steps.
export async function syncProgress(id: string | null) {
  me = id
  if (!id) {
    again.done()
    return false
  }
  if (claim(id)) {
    mirrorCookie()
    notify()
  }
  let remote
  try {
    remote = await pullProgress({
      data: { owner: id },
      signal: AbortSignal.timeout(LIMIT_MS),
    })
  } catch {
    again.later()
    return false
  }
  again.done()
  // Signed out in the meantime, or somebody else signed in.
  if (!remote || me !== id || (readOwner() ?? id) !== id) return false
  const local = localEntries()
  const toPush: { key: string; steps: number[] }[] = []
  for (const k of new Set([...Object.keys(local), ...Object.keys(remote)])) {
    const mine = local[k] ?? []
    const theirs = remote[k] ?? []
    const merged = [...new Set([...mine, ...theirs])].sort((a, b) => a - b)
    if (merged.length !== mine.length) write(k, merged)
    // The account only takes steps that exist, so asking again for others is no use.
    const news = realSteps(k, mine).filter((n) => !theirs.includes(n))
    if (news.length) toPush.push({ key: k, steps: news })
  }
  notify()
  return push(toPush)
}

// After signing out. Steps that may not be in the account yet are set aside for when
// they're back, see owner.ts.
export function forgetProgress(saved: boolean) {
  me = null
  again.done()
  claim(null, saved)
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
      void push([{ key: slug, steps: next }])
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
