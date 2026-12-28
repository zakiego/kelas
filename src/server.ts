import { env } from "cloudflare:workers"
import handler from "@tanstack/react-start/server-entry"
import { oldPage } from "@/lib/old-site"
import { NONCE, policy } from "@/lib/policy"

// The one frame in the app holds a learner's page, and it's made by the app itself. So
// no frame may ever go to an address, whatever is in it.
function withPolicy(answer: Response, nonce: string) {
  if (!answer.headers.get("content-type")?.startsWith("text/html"))
    return answer
  const headers = new Headers(answer.headers)
  headers.append("content-security-policy", "frame-src 'none'")
  headers.append("content-security-policy-report-only", policy(nonce))
  return new Response(answer.body, {
    status: answer.status,
    statusText: answer.statusText,
    headers,
  })
}

// Go's compiler is saved compressed, because Cloudflare squeezes less and takes no file
// over 25 MB. The page asks for it without the ".br", and the browser unpacks it.
async function goFile(url: URL) {
  const file = await env.ASSETS.fetch(new URL(`${url.pathname}.br`, url))
  if (!file.ok) return
  return new Response(file.body, {
    encodeBody: "manual",
    headers: {
      "content-type": "application/octet-stream",
      "content-encoding": "br",
      "cache-control": "public, max-age=31536000, immutable",
    },
  })
}

export default {
  async fetch(request: Request) {
    const url = new URL(request.url)
    const old = oldPage(url)
    if (old) return Response.redirect(old, 301)
    if (/^\/assets\/go-[\w-]+$/.test(url.pathname)) {
      const file = await goFile(url)
      if (file) return file
    }
    // Files that exist are served before this runs. The app would answer with the login
    // page, and a browser can't import that.
    if (url.pathname.startsWith("/assets/")) {
      return new Response("Not found", {
        status: 404,
        headers: { "cache-control": "no-store" },
      })
    }
    const nonce = btoa(
      String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16)))
    )
    const headers = new Headers(request.headers)
    headers.set(NONCE, nonce)
    const answer = await handler.fetch(new Request(request, { headers }))
    return withPolicy(answer, nonce)
  },
}
