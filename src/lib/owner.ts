// Whose progress is in this browser. On a shared computer one person's steps must never
// end up in the next one's account, so the account's id is kept next to them. No id means
// they were made without an account, and those go to whoever signs in first.
const OWNER = "kelas:owner"

export function readOwner() {
  try {
    return localStorage.getItem(OWNER)
  } catch {
    return null
  }
}

// Makes what's here `next`'s, or nobody's when they sign out. Someone else's progress,
// drafts, last lesson and goal go. Their steps are set aside under their own id, because
// some may not be in their account yet, and come back only when they do. With `saved` all
// of them are in the account, so nothing is left behind. The goal is never in the account,
// so it's always set aside. Gives true when `next` got theirs back.
//
// This also runs as an inline script before the page shows anything, so it can't use
// anything from outside itself.
export function handOver(next: string | null, saved = false) {
  type Steps = Record<string, number[]>
  const PROGRESS = "kelas:progress:"
  const ASIDE = "kelas:aside:"
  const GOAL = "kelas:goal:"
  const setGoal = (goal: string, age: number) => {
    document.cookie = `kelas_track=${goal}; Path=/; Max-Age=${age}; SameSite=Lax`
  }
  try {
    const owner = localStorage.getItem("kelas:owner")
    if (owner === next) return false
    const read = (key: string, empty: Steps | number[]) => {
      try {
        return JSON.parse(localStorage.getItem(key) ?? "null") ?? empty
      } catch {
        return empty
      }
    }
    const both = (a: number[] = [], b: number[] = []) =>
      [...new Set([...a, ...b])].sort((x, y) => x - y)

    if (owner) {
      const keys = Object.keys(localStorage)
      for (const key of keys)
        if (key.startsWith("kelas:draft:") || key === "kelas:last")
          localStorage.removeItem(key)
      for (const key of Object.keys(sessionStorage))
        if (key.startsWith("kelas:essay:") || key === "kelas:reload")
          sessionStorage.removeItem(key)
      const mine = keys.filter((key) => key.startsWith(PROGRESS))
      if (!saved && mine.length) {
        const aside = read(ASIDE + owner, {}) as Steps
        for (const key of mine) {
          const lesson = key.slice(PROGRESS.length)
          aside[lesson] = both(aside[lesson], read(key, []) as number[])
          // Before saving them, because that needs less room than this frees.
          localStorage.removeItem(key)
        }
        localStorage.setItem(ASIDE + owner, JSON.stringify(aside))
      }
      for (const key of mine) localStorage.removeItem(key)
      document.cookie = "kelas_progress=; Path=/; Max-Age=0; SameSite=Lax"
      const goal = /(?:^|; )kelas_track=([\w-]+)/.exec(document.cookie)?.[1]
      if (goal) localStorage.setItem(GOAL + owner, goal)
      setGoal("", 0)
    }

    if (!next) {
      localStorage.removeItem("kelas:owner")
      return false
    }
    localStorage.setItem("kelas:owner", next)
    const back = read(ASIDE + next, {}) as Steps
    for (const lesson of Object.keys(back)) {
      const key = PROGRESS + lesson
      const steps = both(read(key, []) as number[], back[lesson])
      localStorage.setItem(key, JSON.stringify(steps))
    }
    localStorage.removeItem(ASIDE + next)
    const goal = localStorage.getItem(GOAL + next)
    localStorage.removeItem(GOAL + next)
    // One they just picked without an account is newer.
    if (!goal || document.cookie.includes("kelas_track=")) return false
    setGoal(goal, 31536000)
    return true
  } catch {
    // Storage is blocked, and then nothing was kept.
    return false
  }
}

// For <head>: the server knows who asks, and the page still holds the last person's.
// The server didn't know their goal yet when it came back, so the page has to look again.
declare global {
  interface Window {
    kelasGoalBack?: boolean
  }
}
export const handOverScript = (id: string) =>
  `window.kelasGoalBack = (${handOver.toString()})(${JSON.stringify(id).replaceAll("<", "\\u003c")})`

// Whose steps this tab shows.
let mine: string | null = null

export function claim(id: string | null, saved?: boolean) {
  const before = readOwner()
  handOver(id, saved)
  mine = readOwner()
  return mine !== before
}

// Another tab signed out, or somebody else signed in there. What this one shows is no
// longer theirs, so it starts again.
export function watchOwner() {
  mine = readOwner()
  const look = () => {
    const now = readOwner()
    if (mine && now !== mine) {
      try {
        sessionStorage.clear()
      } catch {}
      return location.reload()
    }
    mine = now
  }
  const onStorage = (e: StorageEvent) => {
    // No key means everything was cleared.
    if (e.key === OWNER || e.key === null) look()
  }
  // The browser can bring back a page from before.
  const onShow = (e: PageTransitionEvent) => {
    if (e.persisted) look()
  }
  window.addEventListener("storage", onStorage)
  window.addEventListener("pageshow", onShow)
  return () => {
    window.removeEventListener("storage", onStorage)
    window.removeEventListener("pageshow", onShow)
  }
}
