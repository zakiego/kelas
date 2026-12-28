import { useSyncExternalStore } from "react"
import { useLoaderData } from "@tanstack/react-router"
import { createIsomorphicFn } from "@tanstack/react-start"
import { getCookie, setCookie } from "@tanstack/react-start/server"

// Light, dark, or what the device says. It's a `data-theme` attribute on <html>, and
// styles.css does the rest. No attribute means the device decides, with a media query and
// no script, so the first paint is right and there's nothing for the policy to allow.
const COOKIE = "kelas_theme"
const YEAR = 60 * 60 * 24 * 365

// Their names are in the dictionaries, under `settings.themes`.
export const THEMES = ["device", "light", "dark"] as const

export type Theme = (typeof THEMES)[number]

const parse = (raw: string | undefined): Theme =>
  THEMES.find((t) => t === raw) ?? "device"

export const themeAttribute = (theme: Theme) =>
  theme === "device" ? undefined : theme

// For the root loader, so the first HTML already has the right one.
export const loadTheme = createIsomorphicFn()
  .server(() => {
    const theme = parse(getCookie(COOKIE))
    // Sent back on every page load, for the same reason as the code size.
    if (theme !== "device")
      setCookie(COOKIE, theme, { path: "/", maxAge: YEAR, sameSite: "lax" })
    return theme
  })
  .client(currentTheme)

function currentTheme() {
  return parse(document.documentElement.dataset.theme)
}

const listeners = new Set<() => void>()

export function saveTheme(theme: Theme) {
  const root = document.documentElement
  // Everything changes at once. Without this every button fades at its own speed.
  root.dataset.themeChange = ""
  if (theme === "device") delete root.dataset.theme
  else root.dataset.theme = theme
  getComputedStyle(document.body).getPropertyValue("color")
  requestAnimationFrame(() => delete root.dataset.themeChange)
  try {
    document.cookie = `${COOKIE}=${theme}; Path=/; Max-Age=${theme === "device" ? 0 : YEAR}; SameSite=Lax`
  } catch {}
  listeners.forEach((tell) => tell())
}

const subscribe = (tell: () => void) => {
  listeners.add(tell)
  return () => void listeners.delete(tell)
}

// What's picked, not what it looks like: "device" can be either. Use `dark:` for that.
export function useTheme() {
  const { theme } = useLoaderData({ from: "__root__" })
  return useSyncExternalStore(subscribe, currentTheme, () => theme)
}
