import { useEffect } from "react"
import { draftsSaved } from "./drafts"

// Every file in /assets/ has a hash in its name, so a release renames what changed.
// A page that's still open asks for the old names. The build keeps those for a while
// (scripts/keep-files.ts), and this file covers the rest: a page older than that, and
// Safari, where an import that failed once keeps failing until the page reloads.

const PLACE = "kelas:reload"
const ONCE = "kelas:reloaded"
const LOAD_FAILED = "A part of the app didn't load"

export const isLoadError = (err: unknown) =>
  err instanceof Error && err.message.startsWith(LOAD_FAILED)

// --- Where the learner was, carried over a reload ---

// What they typed is a draft already, see drafts.ts. A page load opens the first
// unfinished step, which isn't always the one they were on.
type Place = {
  lesson: string
  step: number
  // They pressed Run and it couldn't finish.
  rerun?: boolean
}

let place: Place | undefined

export function usePlace(lesson: string, step: number) {
  useEffect(() => {
    place = { lesson, step }
    return () => {
      place = undefined
    }
  }, [lesson, step])
}

// Only once, so a later reload by the learner opens the lesson as usual.
export function takePlace(lesson: string) {
  try {
    const saved = JSON.parse(
      sessionStorage.getItem(PLACE) ?? "null"
    ) as Place | null
    if (saved?.lesson !== lesson) return undefined
    sessionStorage.removeItem(PLACE)
    return saved
  } catch {
    return undefined
  }
}

// --- Which release is live ---

// The file this page's code runs from. Its name changes with every release.
let page = ""

async function askServer() {
  try {
    const res = await fetch("/release.json", {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    })
    const live = (await res.json().catch(() => ({}))) as { page?: string }
    return { reached: true, isNew: !!live.page && live.page !== page }
  } catch {
    return { reached: false, isNew: false }
  }
}

// --- Reloading ---

// Safari also remembers a failed preload for some seconds after a reload, and then the
// new page fails the same way without asking the network. Fetching the file here
// replaces what it remembers.
async function refetchFailed() {
  const loaded = new Set(
    performance.getEntriesByType("resource").map((r) => r.name)
  )
  const links = document.querySelectorAll<HTMLLinkElement>(
    "link[rel=modulepreload]"
  )
  const failed = [...links].map((l) => l.href).filter((url) => !loaded.has(url))
  const signal = AbortSignal.timeout(5000)
  await Promise.allSettled(
    failed.map((url) => fetch(url, { cache: "reload", signal }))
  )
}

type Recover = {
  // Reload only when there's a newer release, for a download that can simply be
  // tried again.
  onlyIfNew?: boolean
  rerun?: boolean
  onReload?: () => void
}

// Reloads the page with what's typed kept. Gives false, and leaves the page alone,
// when the server can't be reached or the text can't be saved. Call it for something
// the learner pressed. Code that runs by itself uses `recoverOnce`, or it can loop.
export async function recover({ onlyIfNew, rerun, onReload }: Recover = {}) {
  const { reached, isNew } = await askServer()
  if (!reached || (onlyIfNew && !isNew)) return false
  await refetchFailed()
  if (!draftsSaved()) return false
  try {
    if (place)
      sessionStorage.setItem(PLACE, JSON.stringify({ ...place, rerun }))
    onReload?.()
  } catch {
    return false
  }
  location.reload()
  return true
}

// At most one reload for each address and release.
export async function recoverOnce() {
  const mark = `${page} ${location.pathname}`
  try {
    const marks: string[] = JSON.parse(sessionStorage.getItem(ONCE) ?? "[]")
    if (marks.includes(mark)) return false
    return await recover({
      onReload: () =>
        sessionStorage.setItem(ONCE, JSON.stringify([...marks, mark])),
    })
  } catch {
    return false
  }
}

// --- Moving to a new release at a page change ---

const CHECK_EVERY = 5 * 60_000
let checkedAt = 0
let outdated = false
let path = ""

async function check() {
  if (Date.now() - checkedAt < CHECK_EVERY) return
  checkedAt = Date.now()
  outdated = (await askServer()).isNew
}

// Call once in the browser, with the entry file's own address.
export function watchReleases(url: string) {
  page = url.split("/").pop()!.split("?")[0]
  path = location.pathname
  checkedAt = Date.now()
  // A phone brings back a tab that was open for hours.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void check()
  })
  // This also fires for downloads nobody waits for (warm-pages.ts), so it never
  // reloads. It only renames the error: the router knows the browser's own text and
  // reloads for it, also with no connection, and then the whole page is gone. Under
  // our text the error reaches LoadFailed instead, once the page is really needed.
  window.addEventListener("vite:preloadError", ({ payload }) => {
    if (!isLoadError(payload))
      payload.message = `${LOAD_FAILED}: ${payload.message}`
  })
}

// Before a page change: when a newer release is out, the next page loads from the
// server instead, so nobody is moved to it in the middle of a step.
export async function changePage(to: string) {
  if (to === path) return
  path = to
  if (!outdated) return void check()
  if (!(await askServer()).reached) return
  // The address has usually changed by now, and then this opens the new page.
  if (location.pathname === to) location.reload()
  else location.assign(to)
  // Holds the old page still, but not forever if the load is stopped.
  await new Promise((done) => setTimeout(done, 10_000))
}
