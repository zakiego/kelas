import handler from "@tanstack/react-start/server-entry"

// kelas.zakiego.com used to redirect to belajar.zakiego.com. Paths this app doesn't
// own still go there, so old links like /hashing/ keep working.
const OWN = [
  "/home",
  "/paths",
  "/roadmap",
  "/learn",
  "/login",
  "/api",
  "/_serverFn",
  "/assets",
]
const OLD_HOME = "https://belajar.zakiego.com"

function isOwn(pathname: string) {
  if (pathname === "/") return true
  if (OWN.some((p) => pathname === p || pathname.startsWith(`${p}/`)))
    return true
  // Static files at the root: favicon.svg, manifest.json, robots.txt and the like.
  return /^\/[^/]+\.[a-z0-9]+$/i.test(pathname)
}

// The one frame in the app holds a learner's page, and it's made by the app itself. So
// no frame may ever go to an address, whatever is in it.
function withPolicy(answer: Response) {
  if (!answer.headers.get("content-type")?.startsWith("text/html"))
    return answer
  const headers = new Headers(answer.headers)
  headers.append("content-security-policy", "frame-src 'none'")
  return new Response(answer.body, {
    status: answer.status,
    statusText: answer.statusText,
    headers,
  })
}

export default {
  async fetch(request: Request) {
    const url = new URL(request.url)
    if (url.hostname === "kelas.zakiego.com" && !isOwn(url.pathname)) {
      return Response.redirect(`${OLD_HOME}${url.pathname}${url.search}`, 301)
    }
    // Files that exist are served before this runs. The app would answer with the login
    // page, and a browser can't import that.
    if (url.pathname.startsWith("/assets/")) {
      return new Response("Not found", {
        status: 404,
        headers: { "cache-control": "no-store" },
      })
    }
    return withPolicy(await handler.fetch(request))
  },
}
