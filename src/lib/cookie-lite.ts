// Stands in for a browser's cookie jar when a step asks for an HTTP header. It reads
// the headers the way RFC 6265bis says a browser does, so flags pass in any order and
// letter case, and a step is checked by where the cookie goes afterwards.
type Cookie = {
  name: string
  value: string
  // Empty when the header has no Domain.
  domain: string
  path: string
  secure: boolean
  httpOnly: boolean
  sameSite: "strict" | "lax" | "none" | "unset"
}

const HOST = "shop.example"
const HEADER = /^([\w-]+)\s*:\s*(.*)$/

function readCookie(header: string, page: string) {
  const [pair, ...rest] = header.split(";").map((s) => s.trim())
  const at = pair.indexOf("=")
  const cookie: Cookie = {
    name: pair.slice(0, Math.max(at, 0)).trim(),
    value: pair.slice(at + 1).trim(),
    domain: "",
    path: page.slice(0, page.lastIndexOf("/")) || "/",
    secure: false,
    httpOnly: false,
    sameSite: "unset",
  }
  const home = cookie.path
  let expires = Infinity
  let maxAge: number | undefined
  for (const part of rest) {
    const [key, ...more] = part.split("=")
    const value = more.join("=").trim()
    const low = value.toLowerCase()
    switch (key.trim().toLowerCase()) {
      case "path":
        cookie.path = value.startsWith("/") ? value : home
        break
      case "domain":
        cookie.domain = low.replace(/^\./, "")
        break
      case "secure":
        cookie.secure = true
        break
      case "httponly":
        cookie.httpOnly = true
        break
      case "samesite":
        cookie.sameSite =
          low === "strict" || low === "lax" || low === "none" ? low : "unset"
        break
      case "max-age":
        if (/^-?\d+$/.test(value)) maxAge = Number(value)
        break
      case "expires":
        if (!Number.isNaN(Date.parse(value))) expires = Date.parse(value)
        break
    }
  }
  if (cookie.sameSite === "none" && !cookie.secure)
    throw new Error("Browsers refuse a SameSite=None cookie without Secure")
  // Max-Age wins over Expires when a header has both.
  const gone = maxAge === undefined ? expires <= Date.now() : maxAge <= 0
  const { domain } = cookie
  const foreign = domain && HOST !== domain && !HOST.endsWith(`.${domain}`)
  return { cookie, gone, foreign }
}

// Takes lines like "POST /login" and the headers the server answers with, and gives
// back the cookies the browser holds at the end.
export function readHeaders(src: string) {
  const lines: string[] = []
  for (const raw of src.split("\n")) {
    const line = raw.trim()
    if (!line) continue
    // An indented line goes on with the header above it.
    if (/^\s/.test(raw) && lines.length && !HEADER.test(line))
      lines[lines.length - 1] += ` ${line}`
    else lines.push(line)
  }

  let page = "/"
  let jar: Cookie[] = []
  for (const line of lines) {
    const request = /^(?:GET|POST) (\/\S*)$/.exec(line)
    if (request) {
      page = request[1]
      continue
    }
    const [, name, value] = HEADER.exec(line) ?? []
    if (!name)
      throw new Error(
        `"${line}" isn't a header. A header is one line: its name, a colon, then its value`
      )
    if (name.toLowerCase() === "clear-site-data") {
      if (/"(?:cookies|\*)"/.test(value)) jar = []
    }
    if (name.toLowerCase() !== "set-cookie") continue
    const { cookie, gone, foreign } = readCookie(value, page)
    if (foreign) continue
    jar = jar.filter(
      (c) =>
        c.name !== cookie.name ||
        c.path !== cookie.path ||
        c.domain !== cookie.domain
    )
    if (!gone) jar.push(cookie)
  }
  return jar
}

// `carry(name, how)` is for a step's `sim`. It says what happens to a cookie when the
// browser opens /orders over HTTPS, or over plain `http`, or when a form on `other`
// site posts there, or when a `script` on that page looks for it.
const CARRY = `
const carry = (name, { http, other, script } = {}) => {
  const does = script ? "reads" : "sends"
  const fits = (path) => "/orders" === path || "/orders".startsWith(path.endsWith("/") ? path : path + "/")
  const c = __jar.find((c) => c.name === name && fits(c.path))
  if (!c || (http && c.secure) || (script && c.httpOnly) || (other && (c.sameSite === "lax" || c.sameSite === "strict"))) return does + " nothing"
  return does + " " + c.name + "=" + c.value + (other && c.sameSite === "unset" ? " in some browsers" : "")
}
`

export const headersToJs = (src: string) =>
  `const __jar = ${JSON.stringify(readHeaders(src))}${CARRY}`
