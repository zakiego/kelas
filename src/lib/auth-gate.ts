import { redirect, type ParsedLocation } from "@tanstack/react-router"
import { getAuthState } from "./sync"

const isBrowser = typeof window !== "undefined"
const SIGNED_OUT = "kelas:signed-out"

// Once the server has said this browser is signed in, client-side navigations
// skip the round trip. It only decides which pages open: every server call checks
// the session itself.
// Only ever set in the browser: on the server this module is shared across requests.
let passed = false
// Goes up on every lock, so an answer from before a sign-out can't open the gate.
let locks = 0

// Returns whether the server found a signed-in user. Pages open to everyone
// don't ask, so they return false.
export async function requireSignIn(location: ParsedLocation) {
  // The landing at / is public, so visitors and link previews can see it.
  if (location.pathname === "/") return false
  if (location.pathname.replace(/\/$/, "") === "/login") return false
  if (import.meta.env.DEV && location.pathname.startsWith("/dev/")) return false
  if (isBrowser && passed) return true
  const answer = signInGate()
  const { user, checked } = await getAuthState()
  // Without an answer from the database, the login page says so and can try again.
  if (user || checked) answer(!!user)
  if (!user) throw redirect({ to: "/login", search: { next: location.href } })
  return true
}

// Call it before asking the server, then pass on the answer.
export function signInGate() {
  const at = locks
  return (signedIn: boolean) => {
    if (!isBrowser) return
    if (!signedIn) resetSignIn()
    else if (at === locks) passed = true
  }
}

export const isSignedIn = () => passed

export function resetSignIn() {
  passed = false
  locks++
}

// Other open tabs have to ask the server again too.
export function lockOtherTabs() {
  try {
    localStorage.setItem(SIGNED_OUT, String(Date.now()))
  } catch {}
}

// Locks this tab when another one signs out, and when Back brings a page out of
// the browser's cache, which may be from before a sign-out. `onLock` asks again who
// is signed in.
export function watchSignOut(onLock: () => void) {
  const lock = () => {
    resetSignIn()
    onLock()
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === SIGNED_OUT) lock()
  }
  const onShow = (e: PageTransitionEvent) => {
    if (e.persisted) lock()
  }
  window.addEventListener("storage", onStorage)
  window.addEventListener("pageshow", onShow)
  return () => {
    window.removeEventListener("storage", onStorage)
    window.removeEventListener("pageshow", onShow)
  }
}
