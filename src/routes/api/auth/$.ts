import { createFileRoute } from "@tanstack/react-router"
import { auth } from "@/lib/auth.server"

// Someone comes back from GitHub to this address, so a failure has to end on a page.
async function get(request: Request) {
  const res = await auth.handler(request)
  if (res.status < 500 || !new URL(request.url).pathname.includes("/callback/"))
    return res
  return new Response(null, {
    status: 302,
    headers: { location: "/login?error=internal_server_error" },
  })
}

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: ({ request }) => get(request),
      POST: ({ request }) => auth.handler(request),
    },
  },
})
