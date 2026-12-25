import { createFileRoute } from "@tanstack/react-router"
import { env } from "cloudflare:workers"
import { aiClient } from "@/lib/ai.server"
import { auth } from "@/lib/auth.server"
import { MAX_ESSAY_CHARS, type EssayRequest } from "@/lib/essay"
import { gradeEssay } from "@/lib/essay.server"
import { findLesson } from "@/lib/tutor.server"

function parse(raw: unknown): EssayRequest | null {
  if (!raw || typeof raw !== "object") return null
  const { lesson, step, answer } = raw as Partial<EssayRequest>
  if (typeof lesson !== "string" || typeof step !== "number") return null
  if (typeof answer !== "string") return null
  const text = answer.trim()
  if (!text || text.length > MAX_ESSAY_CHARS) return null
  return { lesson, step, answer: text }
}

async function handle(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session) return new Response("Sign in first", { status: 401 })

  // The browser only says which step it's on. The question, the key points and
  // the sample answer come from the lesson here.
  const body = parse(await request.json().catch(() => null))
  const block = body && findLesson(body.lesson)?.lesson.blocks[body.step]
  if (!body || block?.kind !== "essay") {
    return new Response("Bad request", { status: 400 })
  }

  const { success } = await env.ESSAY_LIMIT.limit({ key: session.user.id })
  if (!success) return new Response("Too many checks", { status: 429 })

  try {
    const { grade, stop } = await gradeEssay(
      aiClient(),
      block,
      body.answer,
      request.signal
    )
    if (grade) {
      return Response.json(grade, { headers: { "cache-control": "no-store" } })
    }
    console.error("essay check gave no usable grade", stop)
  } catch (error) {
    if (!request.signal.aborted) console.error("essay check failed", error)
  }
  return new Response("Couldn't check it", { status: 502 })
}

export const Route = createFileRoute("/api/essay")({
  server: {
    handlers: {
      POST: ({ request }) => handle(request),
    },
  },
})
