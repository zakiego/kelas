import { createIsomorphicFn } from "@tanstack/react-start"
import {
  getCookie,
  getRequestHeader,
  setCookie,
} from "@tanstack/react-start/server"

export const LANGS = ["en", "id"] as const
export type Lang = (typeof LANGS)[number]

// Each language in its own words, so people find theirs in either setting.
export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  id: "Bahasa Indonesia",
}

const COOKIE = "kelas_lang"
const YEAR = 60 * 60 * 24 * 365

export const isLang = (v: unknown): v is Lang => LANGS.includes(v as Lang)

// The first of our languages in the browser's own order, else English.
export function preferredLang(header: string | undefined): Lang {
  const wanted = (header ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";")
      const q = params.find((p) => p.trim().startsWith("q="))
      return { tag: tag.split("-")[0], q: q ? Number(q.split("=")[1]) : 1 }
    })
    .filter((w) => w.q > 0)
    .sort((a, b) => b.q - a.q)
  for (const { tag } of wanted) {
    // Some older devices still send "in", the old code for Indonesian.
    if (tag === "id" || tag === "in") return "id"
    if (tag === "en") return "en"
  }
  return "en"
}

// Covers a browser that blocks cookies: the choice still holds until a reload.
let chosen: Lang | undefined

const cookieLang = () => {
  const value = new RegExp(`(?:^|; )${COOKIE}=(\\w+)`).exec(
    document.cookie
  )?.[1]
  return isLang(value) ? value : undefined
}

// The setting, else the browser's language. In the browser, a page with no setting
// keeps the language the server picked.
export const readLang = createIsomorphicFn()
  .server((): Lang => {
    const saved = getCookie(COOKIE)
    if (!isLang(saved))
      return preferredLang(getRequestHeader("accept-language"))
    // Safari drops cookies set by scripts after 7 days, but not ones from the
    // server, so each page load sends it back.
    setCookie(COOKIE, saved, { path: "/", maxAge: YEAR, sameSite: "lax" })
    return saved
  })
  .client((): Lang => {
    const page = document.documentElement.lang
    return cookieLang() ?? chosen ?? (isLang(page) ? page : "en")
  })

export function saveLang(lang: Lang) {
  chosen = lang
  try {
    document.cookie = `${COOKIE}=${lang}; Path=/; Max-Age=${YEAR}; SameSite=Lax`
  } catch {}
}
