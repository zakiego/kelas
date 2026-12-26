import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react"
import { createPortal } from "react-dom"
import { TextQuoteIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUi } from "@/i18n"
import type { Quote } from "./use-tutor"

const MIN = 2
const MAX = 1500
const GAP = 8
const EDGE = 8

type Spot = { x: number; y: number; above: boolean }

// The text selected inside the lesson, or null when there's nothing worth asking about.
export function readSelection(root: HTMLElement | null): Quote | null {
  const sel = window.getSelection()
  if (!root || !sel || sel.isCollapsed || sel.rangeCount === 0) return null
  // Text picked inside the learner's own answer field isn't lesson content.
  if (document.activeElement?.matches("input, textarea, [contenteditable]"))
    return null
  const range = sel.getRangeAt(0)
  if (!root.contains(range.commonAncestorContainer)) return null
  const text = sel.toString().replace(/\s+\n/g, "\n").trim()
  if (text.length < MIN) return null
  return { text: text.slice(0, MAX), range: range.cloneRange() }
}

// Sits just under the end of the selection, the way a native callout would.
function place(range: Range, width: number, height: number): Spot | null {
  const rects = range.getClientRects()
  const box = range.getBoundingClientRect()
  const last = rects.length ? rects[rects.length - 1] : box
  const first = rects.length ? rects[0] : box
  if (!last.width && !last.height) return null
  const vw = document.documentElement.clientWidth
  const vh = window.innerHeight
  const x = Math.min(Math.max(last.right - width / 2, EDGE), vw - width - EDGE)
  const below = last.bottom + GAP
  if (below + height <= vh - EDGE) return { x, y: below, above: false }
  return { x, y: Math.max(first.top - GAP - height, EDGE), above: true }
}

type Props = {
  root: RefObject<HTMLElement | null>
  onAsk: (quote: Quote) => void
}

// "Ask AI" appears next to whatever the learner selects in the lesson.
export function AskPill({ root, onAsk }: Props) {
  const t = useUi().tutor
  const [quote, setQuote] = useState<Quote | null>(null)
  const [spot, setSpot] = useState<Spot | null>(null)
  const pillRef = useRef<HTMLButtonElement>(null)
  const dragging = useRef(false)

  useEffect(() => {
    let timer = 0
    const check = () => {
      if (dragging.current) return
      setQuote(readSelection(root.current))
    }
    const onDown = (e: PointerEvent) => {
      if (pillRef.current?.contains(e.target as Node)) return
      setQuote(null)
      // Touch selections end in pointercancel or a long-press, never a drag up.
      if (e.pointerType === "mouse") dragging.current = true
    }
    const onUp = () => {
      dragging.current = false
      // Let the browser finish the selection first (a double click selects a word on up).
      requestAnimationFrame(check)
    }
    // Keyboard and touch selections only report through selectionchange.
    const onChange = () => {
      clearTimeout(timer)
      timer = window.setTimeout(check, 200)
    }
    document.addEventListener("pointerdown", onDown)
    document.addEventListener("pointerup", onUp)
    document.addEventListener("pointercancel", onUp)
    document.addEventListener("selectionchange", onChange)
    return () => {
      clearTimeout(timer)
      document.removeEventListener("pointerdown", onDown)
      document.removeEventListener("pointerup", onUp)
      document.removeEventListener("pointercancel", onUp)
      document.removeEventListener("selectionchange", onChange)
    }
  }, [root])

  // Follows the selection while the page scrolls or resizes.
  useLayoutEffect(() => {
    if (!quote?.range) {
      setSpot(null)
      return
    }
    const range = quote.range
    let frame = 0
    const update = () => {
      const el = pillRef.current
      setSpot(place(range, el?.offsetWidth ?? 84, el?.offsetHeight ?? 32))
    }
    const onMove = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onMove, { passive: true, capture: true })
    window.addEventListener("resize", onMove)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onMove, { capture: true })
      window.removeEventListener("resize", onMove)
    }
  }, [quote])

  if (!quote || typeof document === "undefined") return null

  const ask = () => {
    onAsk(quote)
    window.getSelection()?.removeAllRanges()
    setQuote(null)
  }

  return createPortal(
    <Button
      ref={pillRef}
      variant="outline"
      // Keeps the selection alive: focusing the button would clear it on some browsers.
      onPointerDown={(e) => e.preventDefault()}
      onMouseDown={(e) => e.preventDefault()}
      onClick={ask}
      style={{
        left: spot?.x ?? -9999,
        top: spot?.y ?? -9999,
        transformOrigin: spot?.above ? "center bottom" : "center top",
      }}
      className="fixed z-50 h-8 animate-pop rounded-full bg-popover pr-3.5 pl-3 text-[0.8125rem] shadow-[0_1px_2px_rgb(0_0_0/0.06),0_4px_14px_-2px_rgb(0_0_0/0.12)] transition-colors dark:bg-popover"
    >
      <TextQuoteIcon className="size-3.5 text-brand" aria-hidden="true" />
      {t.ask}
    </Button>,
    document.body
  )
}
