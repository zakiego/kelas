import { createIsomorphicFn } from "@tanstack/react-start"
import { getCookie, setCookie } from "@tanstack/react-start/server"
import { isCode, type CodeLang } from "@/lessons/in-code"

// The language a learner writes in where a lesson has two. Python unless they picked
// JavaScript. It's in a cookie, so the server renders the right one.
const COOKIE = "kelas_code"
const YEAR = 60 * 60 * 24 * 365

// Covers a browser that blocks cookies: the choice still holds until a reload.
let chosen: CodeLang | undefined

export const readCode = createIsomorphicFn()
  .server((): CodeLang => {
    const saved = getCookie(COOKIE)
    if (!isCode(saved)) return "py"
    // Safari drops cookies set by scripts after 7 days, but not ones from the
    // server, so each page load sends it back.
    setCookie(COOKIE, saved, { path: "/", maxAge: YEAR, sameSite: "lax" })
    return saved
  })
  .client((): CodeLang => {
    const saved = new RegExp(`(?:^|; )${COOKIE}=(\\w+)`).exec(
      document.cookie
    )?.[1]
    return isCode(saved) ? saved : (chosen ?? "py")
  })

export function saveCode(code: CodeLang) {
  chosen = code
  try {
    document.cookie = `${COOKIE}=${code}; Path=/; Max-Age=${YEAR}; SameSite=Lax`
  } catch {}
}
