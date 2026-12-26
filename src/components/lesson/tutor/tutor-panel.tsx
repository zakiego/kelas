import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react"
import {
  ArrowUpIcon,
  LockIcon,
  LockOpenIcon,
  RotateCcwIcon,
  SquareIcon,
  SquarePenIcon,
  XIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useUi } from "@/i18n"
import { cn } from "@/lib/utils"
import { RichText } from "./rich-text"
import type { Item, Quote } from "./use-tutor"

export type TutorPanelHandle = { focus: () => void }

type Props = {
  open: boolean
  onClose: (fromKey?: boolean) => void
  items: Item[]
  busy: boolean
  quote: Quote | null
  onClearQuote: () => void
  onSend: (text: string) => void
  onRetry: () => void
  onStop: () => void
  onReset: () => void
  // Reading steps have nothing to hide, so they show no lock.
  gated: boolean
  solved: boolean
  currentStep: number
  // Opened from the keyboard: no slide, it just appears.
  instant: boolean
}

// The tutor lives in a panel on the right. It never blocks the lesson, so it isn't a dialog.
export const TutorPanel = forwardRef<TutorPanelHandle, Props>(function Panel(
  {
    open,
    onClose,
    items,
    busy,
    quote,
    onClearQuote,
    onSend,
    onRetry,
    onStop,
    onReset,
    gated,
    solved,
    currentStep,
    instant,
  },
  ref
) {
  const { tutor: t, common: ui } = useUi()
  const [draft, setDraft] = useState("")
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const pinned = useRef(true)

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus({ preventScroll: true }),
  }))

  // Stays at the newest message while it streams, unless the learner scrolled up to read.
  useLayoutEffect(() => {
    const el = scrollRef.current
    if (el && pinned.current) el.scrollTop = el.scrollHeight
  }, [items])

  useEffect(() => {
    if (!open) return
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || e.isComposing) return
      const panel = scrollRef.current?.closest("aside")
      const active = document.activeElement
      if (panel?.contains(active) || active === document.body) {
        e.preventDefault()
        onClose(true)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, onClose])

  const submit = (text = draft) => {
    if (busy || !text.trim()) return
    onSend(text)
    setDraft("")
    pinned.current = true
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      submit()
    }
    if (e.key === "Backspace" && !draft && quote) onClearQuote()
  }

  const empty = items.length === 0
  const last = items.at(-1)
  const failed =
    last?.kind === "ai" &&
    (last.status === "error" || last.status === "refusal")

  return (
    <aside
      aria-label={t.title}
      inert={!open}
      className={cn(
        "fixed inset-0 z-40 flex flex-col bg-background sm:inset-y-0 sm:left-auto sm:w-[25rem] sm:border-l sm:bg-card",
        "transition-[translate,box-shadow] duration-[380ms] ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform",
        instant && "duration-0",
        open
          ? "translate-0 sm:shadow-[-12px_0_32px_-16px_rgb(0_0_0/0.18)] min-[88rem]:shadow-none"
          : "translate-y-full sm:translate-x-full sm:translate-y-0"
      )}
    >
      <header className="flex h-14 shrink-0 items-center gap-2 border-b px-3 sm:px-4">
        <div className="flex min-w-0 flex-1 items-baseline gap-2.5">
          <h2 className="text-sm font-semibold">{t.title}</h2>
          {gated && (
            <span
              key={String(solved)}
              className={cn(
                "inline-flex animate-pop items-center gap-1 text-xs",
                solved ? "text-ok" : "text-muted-foreground"
              )}
            >
              {solved ? (
                <LockOpenIcon className="size-3" aria-hidden="true" />
              ) : (
                <LockIcon className="size-3" aria-hidden="true" />
              )}
              {solved ? t.unlocked : t.hintsOnly}
            </span>
          )}
        </div>
        {!empty && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={t.newChat}
                  onClick={() => {
                    onReset()
                    inputRef.current?.focus()
                  }}
                />
              }
            >
              <SquarePenIcon />
            </TooltipTrigger>
            <TooltipContent>{t.newChat}</TooltipContent>
          </Tooltip>
        )}
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label={t.closeTutor}
                onClick={() => onClose()}
              />
            }
          >
            <XIcon />
          </TooltipTrigger>
          <TooltipContent>
            {ui.close} <Kbd>Esc</Kbd>
          </TooltipContent>
        </Tooltip>
      </header>

      <div
        ref={scrollRef}
        onScroll={(e) => {
          const el = e.currentTarget
          pinned.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48
        }}
        className="flex-1 overflow-y-auto overscroll-contain"
      >
        {empty ? (
          <Starters
            solved={solved}
            gated={gated}
            hasQuote={!!quote}
            onPick={submit}
          />
        ) : (
          <ol
            className="flex flex-col gap-5 px-4 py-5 text-sm leading-relaxed"
            aria-live="polite"
            aria-busy={busy}
          >
            {items.map((item) => (
              <Row
                key={item.id}
                item={item}
                currentStep={currentStep}
                onShowAnswer={() => submit(t.answer)}
                busy={busy}
              />
            ))}
            {failed && (
              <li>
                <Button variant="outline" size="sm" onClick={onRetry}>
                  <RotateCcwIcon data-icon="inline-start" />
                  {ui.tryAgain}
                </Button>
              </li>
            )}
          </ol>
        )}
      </div>

      <div className="shrink-0 px-3 pt-1 pb-[max(12px,env(safe-area-inset-bottom))] sm:px-4 sm:pb-4">
        <InputGroup className="rounded-xl bg-background shadow-xs dark:bg-background">
          {quote && (
            <InputGroupAddon
              align="block-start"
              className="animate-pop items-start gap-2 px-3 pt-2.5 font-normal"
            >
              <p className="line-clamp-2 min-w-0 flex-1 border-l-2 border-brand/60 pl-2 text-[0.8125rem] leading-snug">
                {quote.text}
              </p>
              <InputGroupButton
                size="icon-xs"
                aria-label={t.removeQuote}
                className="-mt-0.5 -mr-1"
                onClick={() => {
                  onClearQuote()
                  inputRef.current?.focus()
                }}
              >
                <XIcon />
              </InputGroupButton>
            </InputGroupAddon>
          )}
          <InputGroupTextarea
            ref={inputRef}
            value={draft}
            rows={1}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            enterKeyHint="send"
            placeholder={quote ? t.askThis : t.askStep}
            aria-label={t.message}
            // One line is exactly as tall as its text and padding. A taller minimum
            // would leave the extra space under the text and push it off center.
            className="max-h-40 min-h-0 px-3 py-2 text-base sm:py-2.5 sm:text-sm"
          />
          <InputGroupAddon
            align={quote ? "block-end" : "inline-end"}
            // Next to the last line, like the caret, however many there are.
            className={quote ? "justify-end pr-1.5 pb-1.5" : "self-end"}
          >
            {busy ? (
              <InputGroupButton
                size="icon-xs"
                variant="secondary"
                className="size-7 rounded-full"
                aria-label={t.stop}
                onClick={onStop}
              >
                <SquareIcon className="size-2.5 fill-current" />
              </InputGroupButton>
            ) : (
              <InputGroupButton
                size="icon-xs"
                variant="default"
                className="size-7 rounded-full"
                aria-label={t.send}
                disabled={!draft.trim()}
                onClick={() => submit()}
              >
                <ArrowUpIcon />
              </InputGroupButton>
            )}
          </InputGroupAddon>
        </InputGroup>
      </div>
    </aside>
  )
})

function Starters({
  solved,
  gated,
  hasQuote,
  onPick,
}: {
  solved: boolean
  gated: boolean
  hasQuote: boolean
  onPick: (text: string) => void
}) {
  const t = useUi().tutor
  const picks = [
    hasQuote ? t.simplerThis : t.simplerStep,
    gated && !solved ? t.hint : t.example,
    ...(gated && solved ? [t.answer] : []),
  ]
  return (
    <div className="flex h-full flex-col justify-end gap-2 px-4 pb-3">
      {picks.map((p, i) => (
        <Button
          key={i}
          variant="outline"
          style={{ animationDelay: `${i * 40}ms` }}
          className="h-auto animate-rise justify-start self-start rounded-full px-3.5 py-1.5 text-[0.8125rem] font-normal"
          onClick={() => onPick(p)}
        >
          {p}
        </Button>
      ))}
    </div>
  )
}

function Row({
  item,
  currentStep,
  onShowAnswer,
  busy,
}: {
  item: Item
  currentStep: number
  onShowAnswer: () => void
  busy: boolean
}) {
  const { tutor: t, common } = useUi()
  switch (item.kind) {
    case "user":
      return (
        <li className="flex animate-rise flex-col items-end gap-1.5 [animation-duration:220ms]">
          <div className="max-w-[88%] rounded-2xl rounded-br-md bg-muted px-3.5 py-2">
            {item.quote && (
              <p className="mb-1.5 line-clamp-3 border-l-2 border-brand/60 pl-2 text-[0.8125rem] leading-snug text-muted-foreground">
                {item.quote}
              </p>
            )}
            <p className="[overflow-wrap:anywhere] whitespace-pre-wrap">
              {item.text}
            </p>
          </div>
        </li>
      )
    case "ai":
      return (
        <li className="min-w-0 [overflow-wrap:anywhere]">
          {item.status === "waiting" ? (
            <span className="animate-shimmer bg-[linear-gradient(90deg,var(--muted-foreground)_40%,var(--foreground)_50%,var(--muted-foreground)_60%)] bg-[length:200%_100%] bg-clip-text text-transparent motion-reduce:animate-none motion-reduce:bg-none motion-reduce:text-muted-foreground">
              {t.thinking}
            </span>
          ) : (
            item.text && <RichText text={item.text} />
          )}
          {item.status === "stopped" && (
            <p className="mt-1.5 text-xs text-muted-foreground">{t.stopped}</p>
          )}
          {item.status === "error" && (
            <p className="mt-1.5 text-xs text-bad">{t.failed}</p>
          )}
          {item.status === "refusal" && (
            <p className="mt-1.5 text-xs text-muted-foreground">{t.refused}</p>
          )}
        </li>
      )
    case "step":
      return (
        <li className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          <span className="max-w-[70%] truncate">{item.title}</span>
          <span className="h-px flex-1 bg-border" />
        </li>
      )
    case "unlock":
      // Only the step on screen can show its answer; the header already says it's unlocked.
      if (item.step !== currentStep) return null
      return (
        <li className="animate-rise">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full text-ok"
            disabled={busy}
            onClick={onShowAnswer}
          >
            <LockOpenIcon data-icon="inline-start" />
            {common.showAnswer}
          </Button>
        </li>
      )
  }
}
