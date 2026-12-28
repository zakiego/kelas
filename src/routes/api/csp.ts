import { createFileRoute } from "@tanstack/react-router"
import { env } from "cloudflare:workers"
import { readJson } from "@/lib/read-json.server"

// An address without what's after it, because that can say who somebody is.
function short(value: unknown) {
  if (typeof value !== "string") return ""
  try {
    const url = new URL(value)
    return url.protocol.startsWith("http")
      ? `${url.origin}${url.pathname}`.slice(0, 200)
      : url.protocol
  } catch {
    // "inline" and "eval" are words, not addresses.
    return value.slice(0, 40)
  }
}

// Browsers send what src/lib/policy.ts would have blocked here. It's logged without
// anything about the person. Extensions add things to a page too, and those aren't ours.
async function handle(request: Request) {
  const done = new Response(null, { status: 204 })
  const { success } = await env.REPORT_LIMIT.limit({ key: "csp" })
  if (!success) return done
  const body = (await readJson(request)) as {
    "csp-report"?: Record<string, unknown>
  } | null
  const report = body?.["csp-report"]
  if (!report) return done
  const source = short(report["source-file"])
  if (/^[\w-]+-extension:/.test(source)) return done
  console.warn("policy report", {
    rule: short(report["effective-directive"] ?? report["violated-directive"]),
    blocked: short(report["blocked-uri"]),
    page: short(report["document-uri"]),
    source,
    line: Number(report["line-number"]) || undefined,
  })
  return done
}

export const Route = createFileRoute("/api/csp")({
  server: {
    handlers: {
      POST: ({ request }) => handle(request),
    },
  },
})
