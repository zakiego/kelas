import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { MinusIcon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUi } from "@/i18n"
import { reduceMotion } from "@/lib/motion"
import { runFunction } from "@/lib/run-code"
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

// The board sits in a full column or in the narrow half of a code step, so its
// parts follow its own width, not the window's.
const STACK =
  "col-start-1 row-start-1 flex min-w-0 flex-col-reverse gap-1 @min-[32rem]:gap-1.5"
const LABEL = "mt-1 text-center font-mono text-xs text-muted-foreground"
const CHIP =
  "truncate rounded-md bg-muted px-0.5 py-1.5 text-center font-mono text-[0.6875rem] leading-none font-medium ring-1 ring-foreground/10 @min-[32rem]:text-xs"

type Props = {
  size: number
  onSize: (size: number) => void
  values?: unknown[]
  passed: boolean
}

export function BucketBoard({ size, onSize, values, passed }: Props) {
  const t = useUi().board
  const chips = useRef(new Map<string, HTMLElement>())
  const rects = useRef(new Map<string, { left: number; top: number }>())
  const board = useRef<HTMLDivElement>(null)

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
    const next = new Map<string, { left: number; top: number }>()
    // From the board's corner, so scrolling the page doesn't count as a move.
    const from = board.current?.getBoundingClientRect()
    if (!from) return
    chips.current.forEach((el, k) => {
      const at = el.getBoundingClientRect()
      const now = { left: at.left - from.left, top: at.top - from.top }
      next.set(k, now)
      const was = rects.current.get(k)
      if (!was || reduceMotion()) return
      const dx = was.left - now.left
      const dy = was.top - now.top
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

  const first = spill.at(0)
  const say = !values
    ? t.running
    : passed
      ? t.used(used, size)
      : first
        ? t.outside(first.k, String(first.v), size)
        : used === 1
          ? t.piled(String(placed[0].v))
          : t.wrong

  return (
    <div
      ref={board}
      className="@container flex flex-col gap-4 rounded-xl bg-muted/60 p-4 ring-1 ring-foreground/5"
    >
      <div className="flex flex-wrap items-center gap-3">
        <p
          className={cn(
            // Two lines on a phone, where the longest message wraps, so the
            // first result doesn't push the board down.
            "min-h-[2lh] min-w-48 flex-1 text-[0.9375rem] font-medium @min-[32rem]:min-h-0",
            passed && "text-ok"
          )}
          aria-live="polite"
        >
          {say.split(/`([^`]*)`/).map((part, i) =>
            i % 2 ? (
              <code key={i} className="font-mono text-brand">
                {part}
              </code>
            ) : (
              part
            )
          )}
        </p>
        <div className="inline-flex items-center gap-1 rounded-full bg-background p-0.5 ring-1 ring-foreground/10">
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-full"
            aria-label={t.fewer}
            disabled={size <= 2}
            onClick={() => onSize(size - 1)}
          >
            <MinusIcon />
          </Button>
          <span className="min-w-[4.5rem] text-center font-mono text-xs text-muted-foreground tabular-nums">
            {t.size(size)}
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-full"
            aria-label={t.more}
            disabled={size >= 8}
            onClick={() => onSize(size + 1)}
          >
            <PlusIcon />
          </Button>
        </div>
      </div>
      <div
        className="grid gap-1 @min-[32rem]:gap-2"
        style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: size }, (_, b) => (
          <div
            key={b}
            className="grid rounded-lg bg-background p-1 ring-1 ring-foreground/10 @min-[32rem]:p-2"
          >
            {/* Room for every key in one bucket, so the board is already its
                full height before the first run lands and never grows. */}
            <div aria-hidden="true" className={cn(STACK, "invisible")}>
              <span className={LABEL}>{b}</span>
              {BUCKET_KEYS.map((k) => (
                <span key={k} className={CHIP}>
                  {k}
                </span>
              ))}
            </div>
            <div className={STACK}>
              <span className={LABEL}>{b}</span>
              {placed
                .filter((p) => p.v === b)
                .map((p) => (
                  <span
                    key={p.k}
                    ref={ref(p.k)}
                    className={cn(CHIP, p.ok && "bg-ok-soft ring-ok/40")}
                  >
                    {p.k}
                  </span>
                ))}
            </div>
          </div>
        ))}
      </div>
      {spill.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-bad-soft p-2.5 ring-1 ring-bad/30">
          <span className="mr-1 text-xs text-bad">{t.none}</span>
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

// Runs the code and draws where its function sends every key.
export function LiveBuckets({
  fn,
  src,
  onDrawn,
}: {
  fn: string
  src: string
  // After every new drawing, which can be taller than the last one.
  onDrawn?: () => void
}) {
  const [size, setSize] = useState(5)
  const [values, setValues] = useState<unknown[]>()

  useEffect(() => {
    let live = true
    runFunction(
      src,
      fn,
      BUCKET_KEYS.map((k) => [k, size])
    ).then((res) => {
      if (live) setValues(res.ok ? res.values.map((r) => r.value) : [])
    })
    return () => {
      live = false
    }
  }, [src, fn, size])

  useEffect(() => {
    if (values) onDrawn?.()
    // Only a new drawing counts, not a new function.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values])

  const passed =
    !!values &&
    BUCKET_KEYS.every((k, i) => values[i] === expectedBucket(k, size))

  return (
    <BucketBoard size={size} onSize={setSize} values={values} passed={passed} />
  )
}
