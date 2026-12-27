import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { useUi } from "@/i18n"
import { MAX_ESSAY_CHARS, type EssayReply } from "@/lib/essay"
import { cn } from "@/lib/utils"
import type { Kept } from "./kept"

type Props = {
  question: string
  sample: string
  // Where the answer is kept, so going back to reread a step doesn't lose it.
  // Left out in a review, where only `kept` brings an answer back.
  draftKey?: string
  kept?: Kept
  onKeep?: (kept: Kept) => void
  check: (answer: string, signal: AbortSignal) => Promise<EssayReply>
  done?: boolean
  onDone: () => void
}

// Real tries before the sample answer is on offer, so nobody stays stuck.
const TRIES = 3
// Failed checks in a row before the learner can compare with the sample instead.
const FAILS = 2

type Draft = { text: string; tries: number }

const storageKey = (key: string) => `kelas:essay:${key}`

function readDraft(key: string): Draft | null {
  try {
    const raw = sessionStorage.getItem(storageKey(key))
    return raw ? (JSON.parse(raw) as Draft) : null
  } catch {
    return null
  }
}

function saveDraft(key: string, draft: Draft) {
  try {
    sessionStorage.setItem(storageKey(key), JSON.stringify(draft))
  } catch {}
}

export function EssayBlock({
  question,
  sample,
  draftKey,
  kept,
  onKeep,
  check,
  done = false,
  onDone,
}: Props) {
  const ui = useUi()
  const t = ui.essay
  const [text, setText] = useState(kept?.text ?? "")
  const [tries, setTries] = useState(kept?.tries ?? 0)
  const [fails, setFails] = useState(0)
  const [checking, setChecking] = useState(false)
  const [reply, setReply] = useState<EssayReply | null>(null)
  // The last answer that got a grade. Checking the same words again is pointless.
  const [graded, setGraded] = useState("")
  const [finished, setFinished] = useState(done)
  const field = useRef<HTMLTextAreaElement>(null)
  const request = useRef<AbortController | null>(null)
  const id = useId()

  useEffect(() => {
    const draft = draftKey ? readDraft(draftKey) : null
    if (draft) {
      setText(draft.text)
      setTries(draft.tries)
    }
  }, [draftKey])

  // On its own, because the draft key can go away while a check is running.
  useEffect(() => () => request.current?.abort(), [])

  const keep = (next: Draft) => {
    setText(next.text)
    setTries(next.tries)
    onKeep?.(next)
    if (draftKey) saveDraft(draftKey, next)
  }

  const finish = () => {
    // The field goes away. Leaving it first brings the Continue bar back on phones.
    field.current?.blur()
    setFinished(true)
    onDone()
  }

  const answer = text.trim()
  const canCheck = !!answer && answer !== graded && !checking

  const submit = async (e: FormEvent | KeyboardEvent) => {
    e.preventDefault()
    if (!canCheck) return
    // On a phone, put the keyboard away so the feedback is in view.
    if (matchMedia("(pointer: coarse)").matches) field.current?.blur()
    const controller = new AbortController()
    request.current = controller
    setChecking(true)
    const next = await check(answer, controller.signal)
    if (controller.signal.aborted) return
    setChecking(false)
    setReply(next)
    if (next.kind === "down") setFails((n) => n + 1)
    if (next.kind !== "graded") return
    setFails(0)
    setGraded(answer)
    if (next.pass) finish()
    else if (next.attempt) keep({ text, tries: tries + 1 })
  }

  const passed = reply?.kind === "graded" && reply.pass
  const failed = reply !== null && reply.kind !== "graded"
  const left = MAX_ESSAY_CHARS - text.length

  return (
    <form className="flex flex-col gap-4" onSubmit={submit}>
      <p id={id} className="font-medium">
        {question}
      </p>

      {finished ? (
        answer && <Written label={t.yours}>{answer}</Written>
      ) : (
        <div className="flex flex-col gap-1.5">
          <Textarea
            ref={field}
            aria-labelledby={id}
            aria-describedby={`${id}-reply`}
            placeholder={t.placeholder}
            value={text}
            onChange={(e) => keep({ text: e.target.value, tries })}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) void submit(e)
            }}
            readOnly={checking}
            maxLength={MAX_ESSAY_CHARS}
            // 16px or more at every width, so iOS never zooms in on focus.
            className={cn(
              "min-h-36 rounded-xl bg-card px-3.5 py-3 text-base leading-relaxed md:text-base",
              checking && "text-muted-foreground"
            )}
          />
          {left <= 200 && (
            <p className="text-right text-xs text-muted-foreground tabular-nums">
              {t.left(left)}
            </p>
          )}
        </div>
      )}

      <div id={`${id}-reply`} aria-live="polite" className="empty:hidden">
        {checking ? null : reply?.kind === "graded" ? (
          <p>
            <span
              className={cn("font-semibold", passed ? "text-ok" : "text-bad")}
            >
              {passed ? ui.common.right : t.notYet}
            </span>{" "}
            {reply.feedback}
          </p>
        ) : failed && !finished ? (
          <p>{reply.kind === "busy" ? t.busy : t.down}</p>
        ) : null}
      </div>

      {finished ? (
        <Written label={t.sample}>{sample}</Written>
      ) : (
        <div className="flex min-h-8 flex-wrap items-center gap-2">
          <Button type="submit" disabled={!canCheck}>
            {checking && <Spinner data-icon="inline-start" />}
            {checking
              ? t.checking
              : failed
                ? ui.common.tryAgain
                : ui.common.check}
          </Button>
          {!checking && (tries >= TRIES || fails >= FAILS) && (
            <Button variant="ghost" type="button" onClick={finish}>
              {fails >= FAILS ? t.compare : t.showSample}
            </Button>
          )}
        </div>
      )}
    </form>
  )
}

function Written({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl bg-card px-3.5 py-3 ring-1 ring-foreground/10">
      <p className="text-[0.8125rem] font-medium text-muted-foreground">
        {label}
      </p>
      <p className="leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap">
        {children}
      </p>
    </div>
  )
}
