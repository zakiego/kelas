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

export default {
  fetch(request: Request) {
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
    return handler.fetch(request)
  },
}
