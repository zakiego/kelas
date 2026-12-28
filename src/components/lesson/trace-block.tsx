import {
  type CSSProperties,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { CheckIcon, RotateCcwIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useDraft } from "@/hooks/use-draft"
import { useUi } from "@/i18n"
import type { TraceBlock as Block } from "@/lessons/types"
import { codeColor } from "@/lib/code-colors"
import { reduceMotion } from "@/lib/motion"
import {
  askedAt,
  judge,
  PRINTS,
  readTrace,
  wantAt,
  writeTrace,
  type Verdict,
} from "@/lib/trace"
import { cn } from "@/lib/utils"
import { HUES, TINT } from "./hues"
import { RunKeyTip, useRunKey } from "./run-key"
import { codeLines, RichText } from "./snippet"

type Props = {
  block: Block
  draftKey?: string
  done?: boolean
  onDone: () => void
  onNext?: () => void
  // Only says that a value is wrong, see FocusPlayer.
  solo?: boolean
}

// One line of the run, and never more than this for all of them up to the next question.
const TICK_MS = 380
const MOST_MS = 3200
// Long enough to see the right value land in its box.
const LAND_MS = 650
// A key that's pressed twice doesn't skip the result.
const SEE_RESULT = 500
const SHOW_AT = 2

// "shown" is after they asked for the value. It waits, so the reason can be read.
type Phase = "ready" | "running" | "asking" | "right" | "shown" | "done"

// The learner is the computer. The program runs by itself, one line after the other, and
// stops at the lines worth thinking about. There they type what a value is now, right
// under the line, so a wrong idea shows at the line it's about.
export function TraceBlock({ block, draftKey, done = false, ...props }: Props) {
  const { onDone, onNext, solo } = props
  const { watch, asks, strict } = block
  const moments = block.moments!
  const ui = useUi()
  const t = ui.trace
  const id = useId()
  const at = useMemo(() => askedAt(block, moments), [block])
  const lines = useMemo(() => codeLines(block.code), [block])
  const sources = block.code.src.split("\n")

  const root = useRef<HTMLDivElement>(null)
  const draft = useDraft({
    draftKey,
    done,
    root,
    // The field comes later, so there's nothing to fill before React is here.
    early: () => "0",
    restore: ({ text, wrongs: was = [] }) => resume(text, was),
  })
  const first = draft.first && readTrace(draft.first.text, asks.length)

  // The question they're at, or the one that comes next.
  const [ask, setAsk] = useState(first?.ask ?? 0)
  // The line that runs now, as its place in `moments`.
  const [now, setNow] = useState(
    done ? moments.length - 1 : first ? at[first.ask] : -1
  )
  const [phase, setPhase] = useState<Phase>(
    done ? "done" : first ? "asking" : "ready"
  )
  const [typed, setTyped] = useState(first?.typed ?? "")
  // Every wrong value, like "2:12" for the third question.
  const [wrongs, setWrongs] = useState(draft.first?.wrongs ?? [])
  // The questions where they asked for the value.
  const [shown, setShown] = useState(first?.shown ?? [])
  const [verdict, setVerdict] = useState<{ is: Verdict; typed: string }>()
  const [said, setSaid] = useState("")
  const finished = useRef(0)

  function resume(text: string, was: string[]) {
    const old = readTrace(text, asks.length)
    if (!old) return
    setAsk(old.ask)
    setNow(at[old.ask])
    setPhase("asking")
    setTyped(old.typed)
    setShown(old.shown)
    setWrongs(was)
  }

  const field = useRef<HTMLInputElement>(null)
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLParagraphElement>(null)
  // Only something they pressed moves the page, never a draft that came back.
  const pressed = useRef(false)

  const start = () => {
    pressed.current = true
    setAsk(0)
    setTyped("")
    setVerdict(undefined)
    setWrongs([])
    setShown([])
    setNow(-1)
    setPhase("running")
    // Right in the press, or a phone doesn't open its keyboard.
    field.current?.focus({ preventScroll: true })
  }

  const goOn = () => {
    setTyped("")
    setVerdict(undefined)
    setAsk(ask + 1)
    setPhase("running")
  }

  // The lines between two questions run by themselves.
  useEffect(() => {
    if (phase === "right") {
      const wait = setTimeout(goOn, LAND_MS)
      return () => clearTimeout(wait)
    }
    if (phase !== "running") return
    const stop = ask < asks.length ? at[ask] : moments.length - 1
    if (now >= stop) return arrive()
    const left = stop - now
    const tick = reduceMotion()
      ? 0
      : Math.min(TICK_MS, MOST_MS / Math.max(left, 1))
    const wait = setTimeout(() => setNow(reduceMotion() ? stop : now + 1), tick)
    return () => clearTimeout(wait)
  }, [phase, now, ask])

  const arrive = () => {
    if (ask < asks.length) return setPhase("asking")
    setPhase("done")
    finished.current = performance.now()
    draft.drop()
    onDone()
  }

  useEffect(() => {
    if (!pressed.current) return
    const elsewhere = document.activeElement?.closest("[data-tutor]")
    if (phase === "asking" && !elsewhere)
      field.current?.focus({ preventScroll: true })
    if (phase === "done" && !elsewhere)
      result.current?.focus({ preventScroll: true })
    if (phase === "asking" || phase === "done")
      (phase === "asking" ? form : result).current?.scrollIntoView({
        block: "nearest",
        behavior: reduceMotion() ? "instant" : "smooth",
      })
  }, [phase, ask, verdict])

  const asking = ["asking", "right", "shown"].includes(phase)
  const question = asking ? asks[ask] : undefined
  const want = question && wantAt(block, moments[now], question.value)!
  const mine = wrongs.filter((w) => w.startsWith(`${ask}:`))

  const save = (
    next: { typed?: string; ask?: number; shown?: number[] },
    w = wrongs
  ) =>
    draft.save({
      text: writeTrace({ ask, typed, shown, ...next }),
      wrongs: w,
    })

  const pass = (text: string) => {
    setSaid(text)
    setPhase("right")
    if (ask + 1 < asks.length) save({ ask: ask + 1, typed: "" })
  }

  const check = () => {
    if (phase === "shown") return goOn()
    if (phase !== "asking" || !typed.trim() || want === undefined) return
    pressed.current = true
    const is = judge(typed, want, {
      strict,
      printed: question?.value === PRINTS,
    })
    setVerdict({ is, typed: typed.trim() })
    if (is === "right") return pass(t.right(want))
    // The value itself was right, so it doesn't count.
    if (is !== "wrong") return
    const one = `${ask}:${typed.trim()}`
    if (wrongs.includes(one)) return
    setWrongs([...wrongs, one])
    save({}, [...wrongs, one])
  }

  const show = () => {
    const next = [...shown, ask]
    setShown(next)
    setTyped(want!)
    setVerdict({ is: "right", typed: want! })
    setSaid(`${t.was(want!)}. ${question!.why.replaceAll("`", "")}`)
    setPhase("shown")
    if (ask + 1 < asks.length) save({ ask: ask + 1, typed: "", shown: next })
  }

  useRunKey((e) => {
    if (phase === "ready") start()
    else if (phase === "asking" || phase === "shown") check()
    else if (phase === "done" && e.timeStamp - finished.current > SEE_RESULT)
      onNext?.()
  })

  // --- What's on screen ---

  const moment = moments[now] as (typeof moments)[number] | undefined
  // The line they're asked about hasn't done its work yet.
  const waiting = phase === "asking"
  const values = waiting ? moment!.before : moment?.after
  const past = moments.slice(0, Math.max(now + (waiting ? 0 : 1), 0))
  const printed = past.flatMap((m) => m.out ?? [])
  const line = phase === "ready" || phase === "done" ? undefined : moment?.line
  // The lines where a value was wrong or asked for. They stay marked.
  const isMissed = (i: number) =>
    shown.includes(i) || wrongs.some((w) => w.startsWith(`${i}:`))
  const missed = new Set(asks.flatMap((a, i) => (isMissed(i) ? a.line : [])))
  const firstTry = asks.filter((_, i) => !isMissed(i)).length

  // The computer stands next to the line it runs.
  const code = useRef<HTMLDivElement>(null)
  const face = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (!line || !face.current) return
    const row = code.current?.querySelector<HTMLElement>(
      `[data-line="${line}"]`
    )
    face.current.style.transform = `translateY(${row?.offsetTop ?? 0}px)`
  }, [line, asking])

  return (
    <div
      ref={root}
      role="group"
      aria-labelledby={`${id}-task`}
      className="flex flex-col gap-4"
    >
      <p id={`${id}-task`} className="font-medium">
        <RichText text={block.prompt} />
      </p>
      <div className="flex flex-col gap-4 split:grid split:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] split:grid-rows-[auto_1fr] split:items-start split:gap-x-8">
        {/* On a phone the values stay in view above the line and the keyboard. */}
        <section
          aria-label={t.values}
          className="top-0 z-10 -mx-1 flex flex-wrap gap-2 bg-background px-1 py-2 split:static split:col-start-2 split:row-start-1 split:py-0 [@media(height>=32rem)]:sticky"
        >
          <p className="basis-full text-xs text-muted-foreground">{t.values}</p>
          {watch.map((name, w) => {
            const value = values?.[w] ?? null
            const longest = Math.max(
              ...moments.map((m) => m.after[w]?.length ?? 0)
            )
            const long = longest > 14
            // As wide as it'll ever need, so the boxes don't move while it runs.
            const room = Math.max(name.length, longest * 1.7)
            // Inside a function a value is gone for a while, and that's no change.
            const old = past
              .flatMap((m) => m.after[w] ?? [])
              .filter((v, i, all) => v !== all[i - 1])
              .slice(0, value === null ? undefined : -1)
              .slice(watch.length > 3 ? -2 : -3)
            const asked = question?.value === name && waiting
            return (
              <div
                key={name}
                style={
                  {
                    "--hue": HUES[w % HUES.length],
                    flexBasis: `calc(${room}ch + 1.75rem)`,
                  } as CSSProperties
                }
                className={cn(
                  "relative flex min-w-0 grow flex-col rounded-xl border-2 px-3 pt-1.5 pb-2 font-mono text-xs transition-[background-color,border-color,opacity] duration-200",
                  value === null && !asked
                    ? "border-dashed border-border bg-transparent"
                    : TINT
                )}
              >
                <code className="text-foreground/70">{name}</code>
                <span className="flex min-h-7 items-center font-mono text-lg leading-tight font-semibold [overflow-wrap:anywhere] sm:text-xl">
                  {asked && value === null ? (
                    <span aria-hidden="true">?</span>
                  ) : (
                    <span
                      key={value}
                      className={cn(
                        now >= 0 && value !== null && "animate-pop"
                      )}
                    >
                      {value ?? <span className="sr-only">{t.none}</span>}
                    </span>
                  )}
                </span>
                {!long && (
                  <span className="min-h-[1lh] truncate text-foreground/70">
                    {old.length > 0 && (
                      <>
                        <s aria-hidden="true">{old.join(" ")}</s>
                        <span className="sr-only">{t.old(old.join(", "))}</span>
                      </>
                    )}
                  </span>
                )}
              </div>
            )
          })}
        </section>

        <div className="flex min-w-0 flex-col gap-3 split:col-start-1 split:row-span-2 split:row-start-1">
          <div className="overflow-clip rounded-xl bg-code ring-1 ring-foreground/10">
            <div
              ref={code}
              className={cn(
                "relative grid grid-cols-1 py-2.5 font-mono code-text text-code-foreground [--ask:4.625rem]",
                // The question has its place already, so the page doesn't jump when it
                // opens.
                phase === "running" && "pb-[calc(0.625rem+var(--ask))]"
              )}
            >
              {lines.map((parts, i) => {
                const n = i + 1
                const here = n === line
                const miss = missed.has(n)
                return (
                  <div
                    key={i}
                    data-line={n}
                    aria-current={here ? "step" : undefined}
                    style={{ gridRow: 2 * i + 1 }}
                    className={cn(
                      "flex transition-colors duration-150",
                      here && "bg-brand/10",
                      miss && !here && "bg-bad-soft/60",
                      verdict?.is === "wrong" && here && "bg-bad-soft/60"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "w-9 shrink-0 pr-2.5 text-right text-code-muted select-none",
                        here && "opacity-0",
                        miss && "font-semibold text-bad"
                      )}
                    >
                      {n}
                    </span>
                    <code className="min-w-0 flex-1 pr-3 [overflow-wrap:anywhere] whitespace-pre-wrap [tab-size:2]">
                      {parts.map(([text, color], k) => (
                        <span
                          key={k}
                          style={
                            color ? { color: codeColor(color) } : undefined
                          }
                        >
                          {text}
                        </span>
                      ))}
                      {parts.length === 0 && "\n"}
                      {miss && (
                        <span className="sr-only">, {t.missedLine}</span>
                      )}
                    </code>
                  </div>
                )
              })}
              {line && (
                <span
                  ref={face}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-2 flex h-[1lh] items-center transition-transform duration-200 ease-[cubic-bezier(.23,1,.32,1)]"
                >
                  <Computer
                    mood={
                      phase === "right"
                        ? "happy"
                        : verdict?.is === "wrong"
                          ? "oh"
                          : "calm"
                    }
                  />
                </span>
              )}
              {phase === "ready" && (
                // Over the end of a long program, so a phone always shows it.
                <div
                  style={{ gridRow: 2 * lines.length + 1 }}
                  className="sticky bottom-[4.5rem] flex h-(--ask) items-center gap-3 bg-code pr-3 pl-9 font-sans"
                >
                  <RunKeyTip>
                    <Button onClick={start}>{t.start}</Button>
                  </RunKeyTip>
                  <p className="text-[0.8125rem] leading-snug text-muted-foreground">
                    {t.how}
                  </p>
                </div>
              )}
              {/* One field for every question. It never goes away while the program runs,
                  or a phone would close its keyboard each time. */}
              <form
                ref={form}
                noValidate
                onSubmit={(e) => {
                  e.preventDefault()
                  check()
                }}
                style={{
                  gridRow: question ? 2 * question.line : 1,
                  ...(question &&
                    question.value !== PRINTS && {
                      "--hue":
                        HUES[watch.indexOf(question.value) % HUES.length],
                    }),
                }}
                className={cn(
                  "scroll-mt-28 scroll-mb-24 bg-card py-2 pr-3 pl-9 font-sans text-sm shadow-[inset_0_1px_0_var(--border),inset_0_-1px_0_var(--border)]",
                  !question && "pointer-events-none absolute opacity-0"
                )}
                aria-hidden={(!question && phase !== "running") || undefined}
              >
                <p className="pb-1.5 text-xs text-muted-foreground">
                  {question?.value === PRINTS ? t.prints : t.after}
                  {question?.round && ` · ${t.round(question.round)}`}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {question && question.value !== PRINTS && (
                    <>
                      <code
                        className={cn(
                          "max-w-full rounded-md border px-1.5 py-0.5 font-mono text-[0.8125rem] font-semibold [overflow-wrap:anywhere]",
                          TINT
                        )}
                      >
                        {question.value}
                      </code>
                      <span aria-hidden="true" className="font-mono">
                        =
                      </span>
                    </>
                  )}
                  <div className="flex flex-1 basis-40 items-center gap-2">
                    <input
                      ref={field}
                      value={typed}
                      readOnly={phase !== "asking"}
                      tabIndex={question ? 0 : -1}
                      aria-label={
                        question &&
                        [
                          t.line(
                            question.line,
                            sources[question.line - 1].trim()
                          ),
                          question.round && t.round(question.round),
                          question.value === PRINTS
                            ? t.prints
                            : `${t.after}, ${question.value}`,
                        ]
                          .filter(Boolean)
                          .join(". ")
                      }
                      aria-describedby={`${id}-say`}
                      aria-invalid={verdict?.is === "wrong" || undefined}
                      autoCapitalize="none"
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck={false}
                      enterKeyHint="go"
                      onChange={(e) => {
                        if (phase !== "asking") return
                        setTyped(e.target.value)
                        setVerdict(undefined)
                        save({ typed: e.target.value })
                      }}
                      className={cn(
                        // 16px, or iOS zooms in on it.
                        "h-9 w-24 min-w-0 flex-1 rounded-lg border-2 border-foreground/25 bg-background px-2.5 font-mono text-base font-semibold outline-none focus:border-foreground/60 sm:max-w-56",
                        verdict?.is === "wrong" &&
                          "border-bad focus:border-bad",
                        (phase === "right" || phase === "shown") &&
                          "border-ok bg-ok-soft focus:border-ok"
                      )}
                    />
                    <Button
                      type="submit"
                      className="h-9"
                      tabIndex={question ? 0 : -1}
                      aria-disabled={
                        phase !== "shown" &&
                        (phase !== "asking" || !typed.trim())
                      }
                    >
                      {phase === "right" ? (
                        <CheckIcon
                          strokeWidth={3}
                          aria-label={ui.common.correct}
                        />
                      ) : phase === "shown" ? (
                        t.goOn
                      ) : (
                        ui.common.check
                      )}
                    </Button>
                  </div>
                </div>
                {phase === "shown" && (
                  <p className="pt-1 pb-0.5 leading-snug text-foreground/80">
                    <RichText text={question!.why} />
                  </p>
                )}
                <div id={`${id}-say`} aria-live="polite">
                  {verdict && verdict.is !== "right" && phase === "asking" && (
                    <p className="animate-rise pt-1 pb-0.5 leading-snug text-foreground/80">
                      {verdict.is === "wrong" ? (
                        <>
                          <strong className="font-semibold text-bad">
                            {t.not(verdict.typed)}
                          </strong>{" "}
                          {!solo && <RichText text={question!.why} />}
                        </>
                      ) : verdict.is === "quotes" ? (
                        t.needsQuotes
                      ) : (
                        t.noQuotes
                      )}
                    </p>
                  )}
                </div>
                {!solo && phase === "asking" && mine.length >= SHOW_AT && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={show}
                    className="-ml-2.5 text-muted-foreground"
                  >
                    {t.show}
                  </Button>
                )}
              </form>
            </div>
          </div>

          {phase === "done" && (
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <p
                ref={result}
                tabIndex={-1}
                className="flex scroll-mb-28 items-start gap-1.5 text-sm outline-none"
              >
                <CheckIcon
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-ok"
                  strokeWidth={2.5}
                />
                <span>
                  <span className="font-semibold">
                    {finished.current
                      ? t.first(firstTry, asks.length)
                      : ui.common.correct}
                  </span>
                </span>
              </p>
              {missed.size > 0 && (
                <ul className="flex basis-full flex-col gap-2 pl-[1.375rem] text-sm leading-snug">
                  <li className="text-muted-foreground">{t.missed}</li>
                  {asks.map(
                    (a, i) =>
                      isMissed(i) && (
                        <li key={i}>
                          <span className="font-medium">
                            {t.at(a.line, a.round)}:{" "}
                            <code className="font-mono">
                              {a.value === PRINTS
                                ? wantAt(block, moments[at[i]], a.value)
                                : `${a.value} = ${wantAt(block, moments[at[i]], a.value)}`}
                            </code>
                          </span>
                          <span className="block text-muted-foreground">
                            <RichText text={a.why} />
                          </span>
                        </li>
                      )
                  )}
                </ul>
              )}
              <Button variant="outline" size="sm" onClick={start}>
                <RotateCcwIcon data-icon="inline-start" />
                {t.again}
              </Button>
            </div>
          )}
        </div>

        {moments.some((m) => m.out) && (
          <section
            aria-label={t.output}
            className="flex flex-col gap-1 split:col-start-2 split:row-start-2"
          >
            <p className="text-xs text-muted-foreground">{t.output}</p>
            <pre className="min-h-10 rounded-xl border-2 border-border px-3 py-2 font-mono code-text whitespace-pre-wrap">
              {printed.join("\n")}
            </pre>
          </section>
        )}
      </div>
      <div className="sr-only" aria-live="polite">
        {said && <p key={`${ask}${said}`}>{said}</p>}
      </div>
      {draft.early}
    </div>
  )
}

// The learner's own part in this: a small computer that goes from line to line.
function Computer({ mood }: { mood: "calm" | "happy" | "oh" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[1.375rem]">
      <path
        d="M9 20.5h6M12 17v3"
        stroke="var(--brand)"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      <rect
        x="2.4"
        y="3"
        width="19.2"
        height="14.6"
        rx="4"
        fill="var(--brand)"
      />
      <g
        fill="none"
        stroke="var(--card)"
        strokeWidth="1.9"
        strokeLinecap="round"
      >
        {mood === "happy" ? (
          <path d="M6.8 9.4q1.2-1.8 2.4 0M14.8 9.4q1.2-1.8 2.4 0M9.6 12.6q2.4 2 4.8 0" />
        ) : (
          <path d="M8 8.4v1.4M16 8.4v1.4" />
        )}
        {mood === "calm" && <path d="M10.4 13.2h3.2" />}
        {mood === "oh" && <circle cx="12" cy="13.2" r="1.1" />}
      </g>
    </svg>
  )
}
