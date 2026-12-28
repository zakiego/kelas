import { createFileRoute } from "@tanstack/react-router"
import type Anthropic from "@anthropic-ai/sdk"
import { env } from "cloudflare:workers"
import { isLang, type Lang } from "@/i18n/lang"
import { isCode, type CodeLang } from "@/lessons/in-code"
import { isAiOn, offResponse } from "@/lib/ai-switch"
import { aiClient } from "@/lib/ai.server"
import { readJson } from "@/lib/read-json.server"
import { checkSession } from "@/lib/session.server"
import { recentTurns, type Turn } from "@/lib/tutor"
import {
  TUTOR_RULES,
  findLesson,
  lessonContext,
  stepNote,
} from "@/lib/tutor.server"

type Body = {
  lesson: string
  step: number
  solved: boolean
  lang: Lang
  // What they write in, where a lesson has two.
  code: CodeLang
  messages: Turn[]
}

// What the browser reads: one JSON object per line.
export type TutorEvent =
  { t: "text"; v: string } | { t: "end"; v: "done" | "refusal" | "error" }

function parse(raw: unknown): Body | null {
  if (!raw || typeof raw !== "object") return null
  const b = raw as Partial<Body>
  if (typeof b.lesson !== "string" || typeof b.step !== "number") return null
  if (!Array.isArray(b.messages) || b.messages.length === 0) return null
  // Untrusted input: check every field, keep only well-formed turns.
  const messages = recentTurns(
    (b.messages as unknown[]).flatMap((item): Turn[] => {
      const m = item as Partial<Record<keyof Turn, unknown>> | null
      const role = m?.role
      const content = m?.content
      return (role === "user" || role === "assistant") &&
        typeof content === "string" &&
        content.trim()
        ? [{ role, content }]
        : []
    })
  )
  if (messages.at(-1)?.role !== "user") return null
  return {
    lesson: b.lesson,
    step: b.step,
    solved: !!b.solved,
    lang: isLang(b.lang) ? b.lang : "en",
    code: isCode(b.code) ? b.code : "py",
    messages,
  }
}

async function handle(request: Request) {
  if (!isAiOn()) return offResponse()
  const { user, checked } = await checkSession()
  if (!user) {
    return checked
      ? new Response("Sign in first", { status: 401 })
      : new Response("Couldn't check the session", { status: 503 })
  }

  const body = parse(await readJson(request))
  const hit = body && (await findLesson(body.lesson, body.lang, body.code))
  if (!body || !hit || !hit.lesson.blocks[body.step]) {
    return new Response("Bad request", { status: 400 })
  }

  const { success } = await env.TUTOR_LIMIT.limit({ key: user.id })
  if (!success) return new Response("Too many questions", { status: 429 })

  const client = aiClient()

  // Two cache points: the lesson (shared by every learner on it) and the newest
  // question (so the next turn reads the whole thread back from cache).
  const last = body.messages.length - 1
  const turns = body.messages.map((m, i): Anthropic.Beta.BetaMessageParam =>
    i === last
      ? {
          role: m.role,
          content: [
            {
              type: "text",
              text: m.content,
              cache_control: { type: "ephemeral" },
            },
          ],
        }
      : m
  )

  const stream = client.beta.messages.stream(
    {
      model: "claude-opus-5-6",
      // Replies are a few sentences; this only caps the worst case.
      max_tokens: 4000,
      // Chat replies are short, so low effort keeps the first word quick.
      output_config: { effort: "low" },
      // A declined reply is re-run on the recommended fallback model in the same stream.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: [
        { type: "text", text: TUTOR_RULES },
        {
          type: "text",
          text: lessonContext(hit.lesson, hit.course),
          cache_control: { type: "ephemeral" },
        },
      ],
      messages: [
        ...turns,
        // Where the learner is right now. Last, so the cached prefix stays the same.
        {
          role: "system",
          content: stepNote(hit.lesson, body.step, body.solved, body.lang),
        },
      ],
    },
    { signal: request.signal }
  )

  const encoder = new TextEncoder()
  const send = (
    controller: ReadableStreamDefaultController,
    event: TutorEvent
  ) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`))

  return new Response(
    new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              send(controller, { t: "text", v: event.delta.text })
            }
          }
          const final = await stream.finalMessage()
          send(controller, {
            t: "end",
            v: final.stop_reason === "refusal" ? "refusal" : "done",
          })
        } catch (error) {
          if (!request.signal.aborted) {
            console.error("tutor stream failed", error)
            send(controller, { t: "end", v: "error" })
          }
        } finally {
          controller.close()
        }
      },
      cancel() {
        stream.abort()
      },
    }),
    {
      headers: {
        "content-type": "application/x-ndjson; charset=utf-8",
        "cache-control": "no-store",
      },
    }
  )
}

export const Route = createFileRoute("/api/tutor")({
  server: {
    handlers: {
      POST: ({ request }) => handle(request),
    },
  },
})
