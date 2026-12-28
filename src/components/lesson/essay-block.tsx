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
import { useDraft } from "@/hooks/use-draft"
import { useUi } from "@/i18n"
import type { Draft } from "@/lib/drafts"
import { MAX_ESSAY_CHARS, type EssayReply } from "@/lib/essay"
import type { OnDatabase, OnRepo, OnTable, Snippet } from "@/lessons/types"
import { cn } from "@/lib/utils"
import type { Kept } from "./kept"
import { GivenRepo } from "./given-repo"
import { GivenTables } from "./rows-table"
import { CodeSnippet, RichText } from "./snippet"
import { TextTable } from "./text-table"

type Props = OnTable & {
  question: string
  code?: Snippet
  tables?: OnDatabase["tables"]
  repo?: OnRepo
  sample: string
  draftKey?: string
  // The finished answer from earlier in a review.
  kept?: Kept
  onKeep?: (kept: Kept) => void
  // AI is turned off, so the learner compares their answer with the sample.
  unchecked?: boolean
  check: (answer: string, signal: AbortSignal) => Promise<EssayReply>
  done?: boolean
  onDone: () => void
  // Never offers the sample answer for wrong tries. A check that fails isn't one.
  solo?: boolean
  // The sample can be read after some tries, but the learner still has to write
  // their own.
  mustPass?: boolean
}

// Real tries before the sample answer is on offer, so nobody stays stuck.
const TRIES = 3
// Failed checks in a row before the learner can compare with the sample instead.
const FAILS = 2

// A finished answer, next to the sample when the learner comes back to the step.
// Only for this visit, and a review never reads it.
const storageKey = (key: string) => `kelas:essay:${key}`

function readAnswer(key?: string) {
  if (!key) return ""
  try {
    const raw = sessionStorage.getItem(storageKey(key))
    return raw ? (JSON.parse(raw) as { text: string }).text : ""
  } catch {
    return ""
  }
}

function saveAnswer(key: string, text: string) {
  try {
    sessionStorage.setItem(storageKey(key), JSON.stringify({ text }))
  } catch {}
}

export function EssayBlock({
  question,
  code,
  table,
  tables,
  repo,
  sample,
  draftKey,
  kept,
  onKeep,
  unchecked = false,
  check,
  done = false,
  onDone,
  solo = false,
  mustPass = false,
}: Props) {
  const ui = useUi()
  const t = ui.essay
  const root = useRef<HTMLFormElement>(null)
  const draft = useDraft({
    draftKey,
    done,
    root,
    restore: (old) => show(old),
  })
  const [text, setText] = useState(() =>
    done ? (kept?.text ?? readAnswer(draftKey)) : (draft.first?.text ?? "")
  )
  const [tries, setTries] = useState(draft.first?.tries ?? 0)
  const [fails, setFails] = useState(0)
  const [checking, setChecking] = useState(false)
  const [off, setOff] = useState(unchecked)
  const [reply, setReply] = useState<EssayReply | null>(null)
  // The last answer that got a grade. Checking the same words again is pointless.
  const [graded, setGraded] = useState("")
  const [finished, setFinished] = useState(done)
  const [peeked, setPeeked] = useState(false)
  const field = useRef<HTMLTextAreaElement>(null)
  const request = useRef<AbortController | null>(null)
  const id = useId()

  useEffect(() => () => request.current?.abort(), [])

  const show = (next: Draft) => {
    setText(next.text)
    setTries(next.tries ?? 0)
  }
  const keep = (next: Draft) => {
    show(next)
    draft.save(next)
  }

  const finish = () => {
    // The field goes away. Leaving it first brings the Continue bar back on phones.
    field.current?.blur()
    setFinished(true)
    draft.drop()
    if (draftKey) saveAnswer(draftKey, text)
    onKeep?.({ text })
    onDone()
  }

  const answer = text.trim()
  const canCheck = !!answer && answer !== graded && !checking

  const submit = async (e: FormEvent | KeyboardEvent) => {
    e.preventDefault()
    if (!canCheck) return
    if (off) return finish()
    // On a phone, put the keyboard away so the feedback is in view.
    if (matchMedia("(pointer: coarse)").matches) field.current?.blur()
    const controller = new AbortController()
    request.current = controller
    setChecking(true)
    const next = await check(answer, controller.signal)
    if (controller.signal.aborted) return
    setChecking(false)
    if (next.kind === "off") return setOff(true)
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
    <form ref={root} className="flex flex-col gap-4" onSubmit={submit}>
      <p id={id} className="font-medium">
        <RichText text={question} />
      </p>
      <TextTable table={table} />
      <GivenTables tables={tables} />
      <GivenRepo repo={repo} />
      {code && <CodeSnippet code={code} />}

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
            // Browsers put old text back after a reload, maybe from another step.
            autoComplete="off"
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
        ) : failed && !finished && !off ? (
          <p>{reply.kind === "busy" ? t.busy : t.down}</p>
        ) : null}
      </div>

      {peeked && !finished && (
        <Written label={t.sampleThenYou}>{sample}</Written>
      )}
      {finished ? (
        <Written label={t.sample}>{sample}</Written>
      ) : (
        <div className="flex min-h-8 flex-wrap items-center gap-2">
          <Button type="submit" disabled={!canCheck}>
            {checking && <Spinner data-icon="inline-start" />}
            {checking
              ? t.checking
              : off
                ? t.compare
                : failed
                  ? ui.common.tryAgain
                  : ui.common.check}
          </Button>
          {/* When the check itself is down, comparing finishes the step, so it never
              holds anyone up, someone skipping ahead included. */}
          {!checking && !off && fails >= FAILS ? (
            <Button variant="ghost" type="button" onClick={finish}>
              {t.compare}
            </Button>
          ) : (
            !checking &&
            tries >= TRIES &&
            !solo &&
            !peeked && (
              <Button
                variant="ghost"
                type="button"
                onClick={mustPass ? () => setPeeked(true) : finish}
              >
                {t.showSample}
              </Button>
            )
          )}
        </div>
      )}
      {draft.early}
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
