import { createIsomorphicFn } from "@tanstack/react-start"
import { getCookie, setCookie } from "@tanstack/react-start/server"

// The learner's font size for code. It's a `data-code-size` attribute on <html>,
// and styles.css turns that into the sizes. No attribute means the default.
const COOKIE = "kelas_code_size"
const YEAR = 60 * 60 * 24 * 365

export const CODE_SIZES = [
  { value: "xs", label: "Smallest" },
  { value: "s", label: "Small" },
  { value: "m", label: "Default" },
  { value: "l", label: "Large" },
  { value: "xl", label: "Largest" },
] as const

export type CodeSize = (typeof CODE_SIZES)[number]["value"]

const parse = (raw: string | undefined): CodeSize =>
  CODE_SIZES.find((s) => s.value === raw)?.value ?? "m"

export const attribute = (size: CodeSize | undefined) =>
  size === "m" ? undefined : size

// For the root loader, so the first HTML already has the right size.
export const loadCodeSize = createIsomorphicFn()
  .server(() => {
    const size = parse(getCookie(COOKIE))
    // Safari drops cookies set by scripts after 7 days, but not ones from the
    // server, so each page load sends it back.
    if (size !== "m")
      setCookie(COOKIE, size, { path: "/", maxAge: YEAR, sameSite: "lax" })
    return size
  })
  .client(currentCodeSize)

export function currentCodeSize() {
  return parse(document.documentElement.dataset.codeSize)
}

export function saveCodeSize(size: CodeSize) {
  const root = document.documentElement
  if (size === "m") delete root.dataset.codeSize
  else root.dataset.codeSize = size
  try {
    document.cookie = `${COOKIE}=${size}; Path=/; Max-Age=${size === "m" ? 0 : YEAR}; SameSite=Lax`
  } catch {}
}
