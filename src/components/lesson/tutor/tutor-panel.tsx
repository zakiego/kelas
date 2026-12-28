import {
  forwardRef,
  useEffect,
  useId,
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
  MoveIcon,
  RotateCcwIcon,
  SquareIcon,
  SquarePenIcon,
  XIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import { dropDraft, readDraft, saveDraft } from "@/lib/drafts"
import { MAX_QUESTION_CHARS } from "@/lib/tutor"
import { cn } from "@/lib/utils"
import { RichText } from "./rich-text"
import {
  CORNERS,
  SIZES,
  useWindow,
  type Corner,
  type Edge,
  type Size,
} from "./use-window"
import type { Item, Quote } from "./use-tutor"

export type TutorPanelHandle = { focus: () => void }

type Props = {
  // Where a question that isn't sent yet is kept.
  draftKey: string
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
  // Opened from the keyboard: no animation, it just appears.
  instant: boolean
}

// The edges and corners that resize the window. They reach outside it, so they don't
// take presses meant for the chat, and further on touch screens.
const EDGES: Record<Edge, string> = {
  n: "inset-x-3 -top-1.5 h-2.5 cursor-ns-resize pointer-coarse:-top-3 pointer-coarse:h-4",
  s: "inset-x-3 -bottom-1.5 h-2.5 cursor-ns-resize pointer-coarse:-bottom-3 pointer-coarse:h-4",
  w: "inset-y-3 -left-1.5 w-2.5 cursor-ew-resize pointer-coarse:-left-3 pointer-coarse:w-4",
  e: "inset-y-3 -right-1.5 w-2.5 cursor-ew-resize pointer-coarse:-right-3 pointer-coarse:w-4",
  nw: "-top-1.5 -left-1.5 size-4.5 cursor-nwse-resize pointer-coarse:-top-3 pointer-coarse:-left-3 pointer-coarse:size-6",
  ne: "-top-1.5 -right-1.5 size-4.5 cursor-nesw-resize pointer-coarse:-top-3 pointer-coarse:-right-3 pointer-coarse:size-6",
  sw: "-bottom-1.5 -left-1.5 size-4.5 cursor-nesw-resize pointer-coarse:-bottom-3 pointer-coarse:-left-3 pointer-coarse:size-6",
  se: "-right-1.5 -bottom-1.5 size-4.5 cursor-nwse-resize pointer-coarse:-right-3 pointer-coarse:-bottom-3 pointer-coarse:size-6",
}

// The tutor lives in a window that floats over the lesson and never blocks it. It's a
// dialog the page stays usable beside. It isn't the ui-sdk Dialog, because that one
// opens in the top layer, over the Ask AI pill, and moves the focus by its own rules.
export const TutorPanel = forwardRef<TutorPanelHandle, Props>(function Panel(
  {
    draftKey,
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
  const [draft, setDraft] = useState(() => readDraft(draftKey)?.text ?? "")
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const pinned = useRef(true)
  const lastTop = useRef(0)
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const empty = items.length === 0
  const win = useWindow(panelRef, open, {
    step: currentStep,
    empty,
    quoted: !!quote,
  })

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus({ preventScroll: true }),
  }))

  // Stays at the newest message while it streams, unless the learner scrolled up to read.
  const follow = () => {
    const el = scrollRef.current
    if (el && pinned.current) el.scrollTop = el.scrollHeight
  }
  useLayoutEffect(follow, [items])
  // Also when the window or a longer question leaves less room for the chat.
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    const sizes = new ResizeObserver(follow)
    sizes.observe(el)
    return () => sizes.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || e.isComposing) return
      // In the lesson's own fields Escape is for the field.
      const active = document.activeElement
      if (
        panelRef.current?.contains(active) ||
        !active?.matches("input, textarea")
      ) {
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
    dropDraft(draftKey)
    pinned.current = true
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      submit()
    }
    if (e.key === "Backspace" && !draft && quote) onClearQuote()
  }

  const last = items.at(-1)
  const failed =
    last?.kind === "ai" && ["error", "refusal", "busy"].includes(last.status)

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-labelledby={titleId}
      data-tutor
      // A click on its text keeps the focus in here, not on the lesson behind it.
      tabIndex={-1}
      inert={!open}
      className={cn(
        // Its place and size come from useWindow.
        "fixed top-0 left-0 z-40 rounded-2xl border bg-card shadow-[0_2px_6px_rgb(0_0_0/0.05),0_16px_40px_-8px_rgb(0_0_0/0.2)] outline-none",
        "transition-[opacity,scale] ease-[cubic-bezier(0.23,1,0.32,1)]",
        open ? "duration-200" : "scale-[0.97] opacity-0 duration-[120ms]",
        instant && "duration-0"
      )}
    >
      <div className="flex h-full flex-col overflow-hidden rounded-[inherit]">
        <header
          onPointerDown={(e) => {
            // The buttons and the open menu are inside the header too.
            const on = e.target as Element
            if (!on.closest("button, [role=menu]")) win.grab(e)
          }}
          className={cn(
            "flex h-12 shrink-0 items-center gap-1 border-b pr-2 pl-4",
            !win.phone &&
              "cursor-grab touch-none select-none active:cursor-grabbing"
          )}
        >
          <div className="flex min-w-0 flex-1 items-baseline gap-2.5">
            <h2 id={titleId} className="shrink-0 text-sm font-semibold">
              {t.title}
            </h2>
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
          {!win.phone && <WindowMenu {...win} />}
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
            const end = el.scrollHeight - el.scrollTop - el.clientHeight < 48
            // Only scrolling up lets go of the end. A resize also makes a gap there.
            if (end) pinned.current = true
            else if (el.scrollTop < lastTop.current) pinned.current = false
            lastTop.current = el.scrollTop
          }}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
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

        <div className="shrink-0 px-3 pt-1 pb-3">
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
              maxLength={MAX_QUESTION_CHARS}
              onChange={(e) => {
                setDraft(e.target.value)
                saveDraft(draftKey, { text: e.target.value })
              }}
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
      </div>
      {!win.phone &&
        (Object.keys(EDGES) as Edge[]).map((edge) => (
          <div
            key={edge}
            aria-hidden="true"
            onPointerDown={(e) => win.grab(e, edge)}
            className={cn("absolute touch-none", EDGES[edge])}
          />
        ))}
    </div>
  )
})

// Moves and resizes the window without dragging, for the keyboard and for anyone
// who can't drag.
function WindowMenu({
  corner,
  size,
  setCorner,
  setSize,
}: Pick<
  ReturnType<typeof useWindow>,
  "corner" | "size" | "setCorner" | "setSize"
>) {
  const t = useUi().tutor.window
  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger
          render={
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" size="icon" aria-label={t.title} />
              }
            />
          }
        >
          <MoveIcon />
        </TooltipTrigger>
        <TooltipContent>{t.title}</TooltipContent>
      </Tooltip>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t.position}</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={corner ?? ""}
            onValueChange={(next) => setCorner(next as Corner)}
          >
            {CORNERS.map((value) => (
              <DropdownMenuRadioItem
                key={value}
                value={value}
                // The window moves out from under the menu, so it closes.
                closeOnSelect
                className="pointer-coarse:py-2.5"
              >
                {t.corners[value]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t.size}</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={size ?? ""}
            onValueChange={(next) => setSize(next as Size)}
          >
            {SIZES.map((value) => (
              <DropdownMenuRadioItem
                key={value}
                value={value}
                closeOnSelect
                className="pointer-coarse:py-2.5"
              >
                {t.sizes[value]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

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
    <div className="flex min-h-full flex-col justify-end gap-2 px-4 pt-4 pb-3">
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
          {item.status === "busy" && (
            <p className="mt-1.5 text-xs text-muted-foreground">{t.busy}</p>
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
