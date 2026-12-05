import { redirect, type ParsedLocation } from "@tanstack/react-router"
import { getAuthState } from "./sync"

const isBrowser = typeof window !== "undefined"

// Once this browser passes the check, client-side navigations skip the round trip.
// Only ever set in the browser: on the server this module is shared across requests.
let passed = false

export async function requireSignIn(location: ParsedLocation) {
  // The landing at / is public, so visitors and link previews can see it.
  if (location.pathname === "/") return
  if (location.pathname.replace(/\/$/, "") === "/login") return
  if (import.meta.env.DEV && location.pathname.startsWith("/dev/")) return
  if (isBrowser && passed) return
  const { user } = await getAuthState()
  if (!user) throw redirect({ to: "/login", search: { next: location.href } })
  if (isBrowser) passed = true
}

export function resetSignIn() {
  passed = false
}
