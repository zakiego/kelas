import { createFileRoute } from "@tanstack/react-router"
import { env } from "cloudflare:workers"
import { isLang } from "@/i18n/lang"
import { isAiOn, offResponse } from "@/lib/ai-switch"
import { aiClient } from "@/lib/ai.server"
import { MAX_ESSAY_CHARS, type EssayRequest } from "@/lib/essay"
import { gradeEssay } from "@/lib/essay.server"
import { readJson } from "@/lib/read-json.server"
import { checkSession } from "@/lib/session.server"
import { findLesson } from "@/lib/tutor.server"

function parse(raw: unknown): EssayRequest | null {
  if (!raw || typeof raw !== "object") return null
  const { lesson, step, answer, lang } = raw as Partial<EssayRequest>
  if (typeof lesson !== "string" || typeof step !== "number") return null
  if (typeof answer !== "string") return null
  const text = answer.trim()
  if (!text || text.length > MAX_ESSAY_CHARS) return null
  return { lesson, step, answer: text, lang: isLang(lang) ? lang : "en" }
}

async function handle(request: Request) {
  if (!isAiOn()) return offResponse()
  const { user, checked } = await checkSession()
  if (!user) {
    return checked
      ? new Response("Sign in first", { status: 401 })
      : new Response("Couldn't check the session", { status: 503 })
  }

  // The browser only says which step it's on. The question, the key points and
  // the sample answer come from the lesson here, always the English one, so every
  // language is graded against the same words.
  const body = parse(await readJson(request))
  const hit = body && (await findLesson(body.lesson, "en", "py"))
  const block = body && hit?.lesson.blocks[body.step]
  if (!body || block?.kind !== "essay") {
    return new Response("Bad request", { status: 400 })
  }

  const { success } = await env.ESSAY_LIMIT.limit({ key: user.id })
  if (!success) return new Response("Too many checks", { status: 429 })

  try {
    const { grade, stop } = await gradeEssay(
      aiClient(),
      block,
      body.answer,
      body.lang,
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
