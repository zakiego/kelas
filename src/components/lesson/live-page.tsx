import { useEffect, useMemo, useRef, useState } from "react"
import { ALargeSmallIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useWords } from "@/i18n"
import {
  filesOf,
  swapped,
  TINY_DESKTOP,
  usesPhoneWidth,
  withText,
} from "@/lib/page-check"
import { readPage, showPage, titleOf } from "@/lib/page-dom"
import { PICS } from "@/lib/page-pics"
import type { PageBlock, PageCheck } from "@/lessons/types"
import { cn } from "@/lib/utils"
import { PageFrame } from "./page-frame"
import { words } from "./page-words"

// What a wrong page looked like when it went wrong: which screen, whose settings.
export type Seen = Pick<PageCheck, "text" | "swap"> & { width: number }

const PHONE = 360
// Shows which thing the voice is at.
const HEARD =
  "[data-kelas-heard] { outline: 3px solid #0b7d8c !important; outline-offset: 3px !important }"

// The learner's page, right away while they type.
export function LivePage({
  block,
  src,
  seen,
  onShown,
}: {
  block: PageBlock
  src: string
  // Goes to where the last check went wrong. A new object each time.
  seen?: Seen
  // Told every time there's a new page in the frame.
  onShown?: (doc: Document) => void
}) {
  const t = useWords(words)
  const { widths, whole, checks } = block.look
  const [view, setView] = useState<Seen>({ width: widths?.at(-1) ?? PHONE })
  const biggest = Math.max(...checks.map((c) => c.text ?? 1))
  const { text = 1, swap } = view

  const doc = useRef<Document>(null)
  const { html, css } = filesOf(block, src)
  const page = useMemo(() => {
    // The server has no parser, and no frame to show it in.
    if (typeof DOMParser === "undefined") return undefined
    return readPage(swapped(html, swap))
  }, [html, swap])

  const styles = useMemo(() => withText(css, text), [css, text])

  const show = () => {
    if (!doc.current || !page) return
    showPage(doc.current, page, PICS)
    onShown?.(doc.current)
  }
  useEffect(show, [page])

  useEffect(() => {
    if (seen) setView(seen)
  }, [seen])
  // The other words only show what went wrong. Typing on is about their own page.
  useEffect(() => setView((v) => ({ ...v, swap: undefined })), [src])

  // A phone without the viewport line acts like a desktop and shrinks the result.
  const tiny = whole && page && !usesPhoneWidth(page)
  const width = widths ? view.width : tiny ? TINY_DESKTOP : undefined
  const [min, max] = [widths?.[0] ?? 0, widths?.at(-1) ?? 0]

  return (
    <section
      aria-label={t.yourPage}
      className="sticky top-0 z-1 flex flex-col overflow-hidden rounded-xl bg-muted ring-1 ring-foreground/10 split:static split:z-auto split:col-start-1 split:row-start-3 split:self-start"
    >
      <div className="flex h-9 shrink-0 items-center gap-2 border-b border-foreground/10 pr-1 pl-3 text-xs text-muted-foreground">
        <span className="min-w-0 truncate">
          {(whole && page && titleOf(page)) ||
            (whole ? "index.html" : t.yourPage)}
        </span>
        <div className="ml-auto flex shrink-0 items-center gap-1">
          {biggest > 1 && (
            <Button
              variant={text > 1 ? "outline" : "ghost"}
              size="sm"
              className="h-7 px-2 text-xs"
              aria-pressed={text > 1}
              onClick={() =>
                setView((v) => ({ ...v, text: text > 1 ? 1 : biggest }))
              }
            >
              <ALargeSmallIcon data-icon="inline-start" />
              {t.bigText}
            </Button>
          )}
        </div>
      </div>
      <PageFrame
        title={t.yourPage}
        width={width}
        css={`
          ${settings(text)}\n${css}\n${HEARD}
        `}
        onReady={(ready) => {
          doc.current = ready
          show()
        }}
        className={cn(
          "h-44 split:h-72",
          widths && "h-52 bg-muted split:h-[22rem]",
          whole && "mx-auto w-full max-w-[22.5rem]"
        )}
      />
      {widths && (
        <div className="flex h-10 items-center gap-3 border-t border-foreground/10 px-3 text-xs text-muted-foreground tabular-nums">
          <button
            type="button"
            className="shrink-0 py-2 hover:text-foreground"
            onClick={() => setView((v) => ({ ...v, width: min }))}
          >
            {t.phone}
          </button>
          <input
            type="range"
            min={min}
            max={max}
            value={view.width}
            aria-label={t.screenWidth}
            aria-valuetext={t.px(view.width)}
            onChange={(e) => {
              const next = Number(e.target.value)
              setView((v) => ({ ...v, width: next }))
            }}
            className="h-6 min-w-0 flex-1 cursor-ew-resize accent-(--ok)"
          />
          <button
            type="button"
            className="shrink-0 py-2 hover:text-foreground"
            onClick={() => setView((v) => ({ ...v, width: max }))}
          >
            {t.laptop}
          </button>
          <span className="w-14 shrink-0 text-right text-foreground">
            {t.px(view.width)}
          </span>
        </div>
      )}
    </section>
  )
}
