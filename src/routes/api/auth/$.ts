import { createFileRoute } from "@tanstack/react-router"
import { auth } from "@/lib/auth.server"
import { reasonOf } from "@/lib/reason"

async function handle(request: Request) {
  const res = await auth.handler(request).catch((error: unknown) => {
    console.error("sign-in request failed", { reason: reasonOf(error) })
    return new Response(null, { status: 500 })
  })
  // Someone comes back from GitHub to this address, so a failure has to end on a page.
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
      GET: ({ request }) => handle(request),
      POST: ({ request }) => handle(request),
    },
  },
})
