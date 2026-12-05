import { useLayoutEffect, useRef } from "react"
import { MinusIcon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const BUCKET_KEYS = [
  "a",
  "ab",
  "cat",
  "dog",
  "hash",
  "key",
  "zoe",
  "web",
]

const charSum = (k: string) => [...k].reduce((s, c) => s + c.charCodeAt(0), 0)
export const expectedBucket = (k: string, size: number) => charSum(k) % size

type Props = {
  size: number
  onSize: (size: number) => void
  values?: unknown[]
  passed: boolean
}

const reduceMotion = () =>
  typeof matchMedia !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches

export function BucketBoard({ size, onSize, values, passed }: Props) {
  const chips = useRef(new Map<string, HTMLElement>())
  const rects = useRef(new Map<string, DOMRect>())

  const placed = BUCKET_KEYS.map((k, i) => {
    const v = values?.[i]
    const inRange =
      Number.isInteger(v) && (v as number) >= 0 && (v as number) < size
    return { k, v, inRange, ok: v === expectedBucket(k, size) }
  })
  const spill = values ? placed.filter((p) => !p.inRange) : []
  const used = new Set(placed.filter((p) => p.inRange).map((p) => p.v)).size

  // FLIP: a chip that changed bucket starts where it was, then slides home.
  useLayoutEffect(() => {
    const next = new Map<string, DOMRect>()
    chips.current.forEach((el, k) => {
      const now = el.getBoundingClientRect()
      next.set(k, now)
      const was = rects.current.get(k)
      if (!was || reduceMotion()) return
      // Rects are in screen px; the translate runs inside the zoomed player.
      const zoom =
        (el as HTMLElement & { currentCSSZoom?: number }).currentCSSZoom ?? 1
      const dx = (was.left - now.left) / zoom
      const dy = (was.top - now.top) / zoom
      if (Math.abs(dx) + Math.abs(dy) < 1) return
      el.animate(
        [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }],
        {
          duration: 420,
          easing: "cubic-bezier(.23, 1, .32, 1)",
        }
      )
    })
    rects.current = next
  })

  const ref = (k: string) => (el: HTMLElement | null) => {
    if (el) chips.current.set(k, el)
    else chips.current.delete(k)
  }

  const first = spill[0]
  const say = !values ? (
    "Running your code…"
  ) : passed ? (
    `${used} of ${size} buckets used`
  ) : first ? (
    <>
      <code className="font-mono text-brand">{first.k}</code> asked for bucket{" "}
      <code className="font-mono text-brand">{String(first.v)}</code>. Keep it
      under {size}
    </>
  ) : used === 1 ? (
    `Every key piled into bucket ${String(placed[0].v)}. Add each char code`
  ) : (
    "Some keys are in the wrong bucket"
  )

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-muted/60 p-4 ring-1 ring-foreground/5">
      <div className="flex flex-wrap items-center gap-3">
        <p
          className={cn(
            "min-w-48 flex-1 text-[15px] font-medium",
            passed && "text-ok"
          )}
          aria-live="polite"
        >
          {say}
        </p>
        <div className="inline-flex items-center gap-1 rounded-full bg-background p-0.5 ring-1 ring-foreground/10">
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-full"
            aria-label="Fewer buckets"
            disabled={size <= 2}
            onClick={() => onSize(size - 1)}
          >
            <MinusIcon />
          </Button>
          <span className="min-w-[72px] text-center font-mono text-xs text-muted-foreground tabular-nums">
            {size} buckets
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-full"
            aria-label="More buckets"
            disabled={size >= 8}
            onClick={() => onSize(size + 1)}
          >
            <PlusIcon />
          </Button>
        </div>
      </div>
      <div
        className="grid gap-1 sm:gap-2"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: size }, (_, b) => (
          <div
            key={b}
            className="flex min-h-40 flex-col-reverse gap-1 rounded-lg bg-background p-1 ring-1 ring-foreground/10 sm:gap-1.5 sm:p-2"
          >
            <span className="mt-1 text-center font-mono text-xs text-muted-foreground">
              {b}
            </span>
            {placed
              .filter((p) => p.v === b)
              .map((p) => (
                <span
                  key={p.k}
                  ref={ref(p.k)}
                  className={cn(
                    "truncate rounded-md bg-muted px-0.5 py-1.5 text-center font-mono text-[11px] leading-none font-medium ring-1 ring-foreground/10 sm:text-xs",
                    p.ok && "bg-ok-soft ring-ok/40"
                  )}
                >
                  {p.k}
                </span>
              ))}
          </div>
        ))}
      </div>
      {spill.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-bad-soft p-2.5 ring-1 ring-bad/30">
          <span className="mr-1 text-xs text-bad">No bucket</span>
          {spill.map((p) => (
            <span
              key={p.k}
              ref={ref(p.k)}
              className="rounded-md bg-background px-2 py-1.5 font-mono text-xs leading-none font-medium text-bad ring-1 ring-bad/30"
            >
              {p.k}
              <span className="ml-1.5 opacity-70">{String(p.v)}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
