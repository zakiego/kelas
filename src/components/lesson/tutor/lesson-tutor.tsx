import { useCallback, useEffect, useRef, useState, type RefObject } from "react"
import { AskPill, readSelection } from "./ask-pill"
import { TutorPanel, type TutorPanelHandle } from "./tutor-panel"
import { useTutor, type Quote } from "./use-tutor"
import type { CodeLang } from "@/lessons/in-code"

type Options = {
  lessonKey: string
  step: number
  stepTitle: string
  isRead: boolean
  stepDone: boolean
  // What they write in, where the lesson has two.
  code?: CodeLang
  content: RefObject<HTMLElement | null>
  // Off on the loading and finish screens, where there's no step to ask about.
  enabled: boolean
}

const supportsHighlight = () =>
  typeof CSS !== "undefined" && "highlights" in CSS

export const isMac = () =>
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad/.test(navigator.userAgent)

// Everything the lesson player needs for the tutor: the window, the pill and ⌘K.
export function useLessonTutor({
  lessonKey,
  step,
  stepTitle,
  isRead,
  stepDone,
  code,
  content,
  enabled,
}: Options) {
  const [open, setOpen] = useState(false)
  // Opened or closed from the keyboard: no animation, keyboard actions shouldn't animate.
  const [instant, setInstant] = useState(false)
  const [quote, setQuote] = useState<Quote | null>(null)
  const panelRef = useRef<TutorPanelHandle>(null)
  const openRef = useRef(open)
  openRef.current = open
  const returnTo = useRef<HTMLElement | null>(null)
  const solved = isRead || stepDone
  const chat = useTutor({
    lessonKey,
    step,
    stepTitle,
    solved,
    canUnlock: !isRead,
    code,
  })

  const show = useCallback((next?: Quote | null, fromKey = false) => {
    if (next) setQuote(next)
    const active = document.activeElement
    // Already open: keep where the learner came from the first time.
    if (!openRef.current) {
      returnTo.current =
        active instanceof HTMLElement &&
        active !== document.body &&
        !active.closest("[data-tutor]")
          ? active
          : null
    }
    setInstant(fromKey)
    setOpen(true)
    // On a phone, focusing would throw the keyboard over the starter prompts.
    if (fromKey || matchMedia("(pointer: fine)").matches) {
      // Waits for the window to stop being inert before focusing into it.
      requestAnimationFrame(() => panelRef.current?.focus())
    }
  }, [])

  const close = useCallback((fromKey = false) => {
    setInstant(fromKey)
    setOpen(false)
    setQuote(null)
    // The window goes inert, so focus goes back to where the learner was.
    requestAnimationFrame(() => {
      const now = document.activeElement
      const lost =
        !now || now === document.body || !!now.closest("[data-tutor]")
      if (!lost) return
      const back = returnTo.current
      if (back?.isConnected) back.focus({ preventScroll: true })
      else document.querySelector<HTMLElement>("[data-tutor-toggle]")?.focus()
    })
  }, [])

  // On a phone the keyboard leaves no room for both, so typing in the lesson closes
  // the window. The chat is still there when it opens again.
  useEffect(() => {
    if (!open) return
    const onFocus = (e: FocusEvent) => {
      const field = e.target as Element
      if (
        // With inputmode none no keyboard comes up, like while Format swaps the text.
        field.matches("textarea:not([inputmode=none]), input") &&
        content.current?.contains(field) &&
        matchMedia("(max-width: 639px)").matches
      )
        close()
    }
    document.addEventListener("focusin", onFocus)
    return () => document.removeEventListener("focusin", onFocus)
  }, [open, close, content])

  // The quoted words stay lit in the lesson while they're attached.
  useEffect(() => {
    if (!supportsHighlight()) return
    if (quote?.range) {
      CSS.highlights.set("tutor-quote", new Highlight(quote.range))
    } else {
      CSS.highlights.delete("tutor-quote")
    }
    return () => {
      CSS.highlights.delete("tutor-quote")
    }
  }, [quote])

  // A new step renders new text, so a quote from the last one no longer points anywhere.
  useEffect(() => setQuote(null), [step])

  // ⌘K or Ctrl+K opens the tutor, bringing the selection along when there is one.
  useEffect(() => {
    if (!enabled) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return
      if (e.repeat || e.shiftKey || e.altKey) return
      e.preventDefault()
      const picked = readSelection(content.current)
      if (open && !picked) {
        close(true)
        return
      }
      window.getSelection()?.removeAllRanges()
      show(picked, true)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [content, enabled, open, show, close])

  const send = (text: string) => {
    chat.send(text, quote?.text)
    setQuote(null)
  }

  const ui = enabled && (
    <>
      <AskPill root={content} onAsk={(q) => show(q)} />
      <TutorPanel
        ref={panelRef}
        draftKey={`${lessonKey}:ask`}
        open={open}
        instant={instant}
        onClose={close}
        items={chat.items}
        busy={chat.busy}
        quote={quote}
        onClearQuote={() => setQuote(null)}
        onSend={send}
        onRetry={chat.retry}
        onStop={chat.stop}
        onReset={chat.reset}
        gated={!isRead}
        solved={solved}
        currentStep={step}
      />
    </>
  )

  return {
    open: open && enabled,
    toggle: () => (open ? close() : show()),
    ui,
  }
}
