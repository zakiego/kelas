import { useCallback, useEffect, useRef, useState } from "react"
import { useLang, useUi } from "@/i18n"
import type { CodeLang } from "@/lessons/in-code"
import { MAX_QUOTE_CHARS, recentTurns, type Turn } from "@/lib/tutor"
import type { TutorEvent } from "@/routes/api/tutor"

export type Quote = { text: string; range: Range | null }

export type Item =
  | {
      kind: "user"
      id: string
      step: number
      // Whether the step was solved when this was asked, so a retry asks the same way.
      solved: boolean
      text: string
      quote?: string
    }
  | {
      kind: "ai"
      id: string
      step: number
      text: string
      status:
        | "waiting"
        | "streaming"
        | "done"
        | "stopped"
        | "error"
        | "refusal"
        // Too many questions in a row.
        | "busy"
    }
  | { kind: "step"; id: string; step: number; title: string }
  | { kind: "unlock"; id: string; step: number }

type Options = {
  lessonKey: string
  step: number
  stepTitle: string
  // True once the current step is solved, or for reading steps that have nothing to hide.
  solved: boolean
  canUnlock: boolean
  code?: CodeLang
}

const id = () => Math.random().toString(36).slice(2)

// One thread per lesson. Every message carries the step it was asked on.
export function useTutor({
  lessonKey,
  step,
  stepTitle,
  solved,
  canUnlock,
  code,
}: Options) {
  const lang = useLang()
  const { aboutPart } = useUi().tutor
  const [items, setItems] = useState<Item[]>([])
  const [busy, setBusy] = useState(false)
  const abortRef = useRef<AbortController | null>(null)
  const itemsRef = useRef(items)
  itemsRef.current = items

  // Solving the step while the chat is about it unlocks the answer, once.
  useEffect(() => {
    if (!solved || !canUnlock) return
    const list = itemsRef.current
    const asked = list.some((i) => i.kind === "user" && i.step === step)
    const shown = list.some((i) => i.kind === "unlock" && i.step === step)
    if (asked && !shown) {
      setItems((l) => [...l, { kind: "unlock", id: id(), step }])
    }
  }, [solved, canUnlock, step])

  const patchAi = (aiId: string, fn: (text: string) => Partial<Item>) =>
    setItems((l) =>
      l.map((i) =>
        i.id === aiId && i.kind === "ai" ? ({ ...i, ...fn(i.text) } as Item) : i
      )
    )

  const run = useCallback(
    async (history: Item[], aiId: string, at: number, open: boolean) => {
      const controller = new AbortController()
      abortRef.current = controller
      setBusy(true)
      const turns = history.flatMap((i): Turn[] => {
        if (i.kind === "user") {
          const content = i.quote
            ? `${aboutPart}\n> ${i.quote.replace(/\n/g, "\n> ")}\n\n${i.text}`
            : i.text
          return [{ role: "user", content }]
        }
        if (i.kind === "ai" && i.text.trim() && i.status !== "error") {
          return [{ role: "assistant", content: i.text }]
        }
        return []
      })
      try {
        const res = await fetch("/api/tutor", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            lesson: lessonKey,
            step: at,
            solved: open,
            lang,
            code,
            messages: recentTurns(turns),
          }),
          signal: controller.signal,
        })
        if (res.status === 429) return patchAi(aiId, () => ({ status: "busy" }))
        if (!res.ok || !res.body) throw new Error(String(res.status))
        const reader = res.body.pipeThrough(new TextDecoderStream()).getReader()
        let buffer = ""
        let ended = false
        for (;;) {
          const { value, done } = await reader.read()
          if (done) break
          buffer += value
          const lines = buffer.split("\n")
          buffer = lines.pop() ?? ""
          for (const line of lines) {
            if (!line) continue
            const event = JSON.parse(line) as TutorEvent
            if (event.t === "text") {
              patchAi(aiId, (t) => ({ text: t + event.v, status: "streaming" }))
            } else {
              ended = true
              patchAi(aiId, () => ({
                status: event.v === "done" ? "done" : event.v,
              }))
            }
          }
        }
        if (!ended) patchAi(aiId, () => ({ status: "error" }))
      } catch {
        patchAi(aiId, () => ({
          status: controller.signal.aborted ? "stopped" : "error",
        }))
      } finally {
        if (abortRef.current === controller) abortRef.current = null
        setBusy(false)
      }
    },
    [lessonKey, lang, code, aboutPart]
  )

  const send = useCallback(
    (text: string, quote?: string) => {
      if (busy || !text.trim()) return
      const list = itemsRef.current
      const lastStep = [...list].reverse().find((i) => i.kind === "user")?.step
      const next: Item[] = [...list]
      if (lastStep !== undefined && lastStep !== step) {
        next.push({ kind: "step", id: id(), step, title: stepTitle })
      }
      next.push({
        kind: "user",
        id: id(),
        step,
        solved,
        text: text.trim(),
        quote: quote?.slice(0, MAX_QUOTE_CHARS),
      })
      const ai: Item = {
        kind: "ai",
        id: id(),
        step,
        text: "",
        status: "waiting",
      }
      setItems([...next, ai])
      void run(next, ai.id, step, solved)
    },
    [busy, run, step, stepTitle, solved]
  )

  // Asks the last question again after a failed reply.
  const retry = useCallback(() => {
    const list = itemsRef.current
    const last = list.at(-1)
    if (busy || last?.kind !== "ai") return
    const history = list.slice(0, -1)
    const asked = [...history].reverse().find((i) => i.kind === "user")
    if (asked?.kind !== "user") return
    setItems([...history, { ...last, text: "", status: "waiting" }])
    void run(history, last.id, asked.step, asked.solved)
  }, [busy, run])

  const stop = useCallback(() => abortRef.current?.abort(), [])

  const reset = useCallback(() => {
    abortRef.current?.abort()
    setItems([])
  }, [])

  useEffect(() => () => abortRef.current?.abort(), [])

  return { items, busy, send, retry, stop, reset }
}
