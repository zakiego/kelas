import { createIsomorphicFn } from "@tanstack/react-start"
import { getCookie, setCookie } from "@tanstack/react-start/server"
import { PROGRESS_COOKIE, ownerOf } from "./progress-cookie"

// The track the learner picked on the roadmap. It's in a cookie, so the server
// renders the right one. It goes with the progress it belongs to, see owner.ts.
const COOKIE = "kelas_track"
const YEAR = 60 * 60 * 24 * 365

export const readTrack = createIsomorphicFn()
  .server((learner?: string | null) => {
    const owner = ownerOf(getCookie(PROGRESS_COOKIE))
    if (learner && owner && owner !== learner) return undefined
    const track = getCookie(COOKIE)
    // Safari drops cookies set by scripts after 7 days, but not ones from the
    // server, so each page load sends it back.
    if (track)
      setCookie(COOKIE, track, { path: "/", maxAge: YEAR, sameSite: "lax" })
    return track
  })
  .client(
    (_learner?: string | null) =>
      new RegExp(`(?:^|; )${COOKIE}=([\\w-]+)`).exec(document.cookie)?.[1]
  )

export function saveTrack(track: string) {
  try {
    document.cookie = `${COOKIE}=${track}; Path=/; Max-Age=${YEAR}; SameSite=Lax`
  } catch {}
}
