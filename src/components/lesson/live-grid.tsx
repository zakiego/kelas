import { useEffect, useState } from "react"
import { useLang, useUi } from "@/i18n"
import { python, usesNumpy } from "@/lib/python"
import type { Grid, WriteBlock } from "@/lessons/types"
import { cn } from "@/lib/utils"

const isNumber = (v: unknown): v is number => Number.isFinite(v)

// With more columns than this there's no room for a number in a square.
const ROOM = 5

// A table of shares from the learner's code, as squares with a stronger color for more. Its
// rows and columns are there from the start, so nothing moves when it fills up.
export function LiveGrid({
  grid,
  block,
  src,
  onDrawn,
}: {
  grid: Grid
  // The step it belongs to.
  block: WriteBlock
  // The step's whole code, or nothing before the first run.
  src?: string
  onDrawn?: () => void
}) {
  const t = useUi().plot
  const spoken = useLang()
  const { rows, cols, cells } = grid
  const [drawn, setDrawn] = useState<unknown[][] | null>(null)

  useEffect(() => {
    if (!src) return
    let live = true
    void python()!
      .draw(src, { cells }, [], {
        files: block.files,
        numpy: usesNumpy(block),
      })
      .catch(() => undefined)
      .then((got) => {
        if (live) setDrawn(got?.cells ?? [])
      })
    return () => {
      live = false
    }
    // The grid only changes together with the step.
  }, [src])

  useEffect(() => {
    if (drawn) onDrawn?.()
    // Only a new drawing counts, not a new function.
  }, [drawn])

  const fits =
    drawn?.length === rows.length &&
    drawn.every((r) => r.length === cols.length && r.every(isNumber))
  const table = fits ? (drawn as number[][]) : null
  const number = (n: number) =>
    new Intl.NumberFormat(spoken === "id" ? "id-ID" : "en-US", {
      style: "percent",
      maximumFractionDigits: 0,
    }).format(n)
  const wordy = cols.length > ROOM

  return (
    <figure className="@container flex flex-col gap-3 rounded-xl bg-muted/60 p-4 ring-1 ring-foreground/5">
      {/* Always room for two lines, so the first result doesn't push the code down. */}
      <figcaption
        className="min-h-[2lh] text-[0.9375rem] font-medium @min-[22rem]:min-h-[1lh]"
        aria-live="polite"
      >
        {table ? t.shares : drawn ? t.none : t.first}
      </figcaption>
      <div
        aria-hidden="true"
        className={cn(
          "grid items-center gap-0.5 text-xs text-muted-foreground",
          !wordy && "max-w-96 gap-1"
        )}
        style={{
          gridTemplateColumns: `max-content repeat(${cols.length}, minmax(0, 1fr))`,
        }}
      >
        <span />
        {cols.map((name, i) => (
          <span
            key={i}
            className={cn(
              "justify-self-center font-mono",
              wordy && "rotate-180 self-end [writing-mode:vertical-rl]"
            )}
          >
            {name}
          </span>
        ))}
        {rows.map((name, r) => [
          <span key={name} className="pr-1.5 text-right font-mono">
            {name}
          </span>,
          ...cols.map((_, c) => {
            const share = table?.[r][c] ?? 0
            return (
              <span
                key={`${r}-${c}`}
                className={cn(
                  "relative grid place-items-center overflow-hidden rounded-[3px] bg-background ring-1 ring-foreground/10",
                  wordy ? "h-8" : "h-11"
                )}
              >
                <span
                  className="absolute inset-0 bg-brand transition-opacity duration-300 motion-reduce:transition-none"
                  style={{ opacity: Math.min(1, Math.max(0, share)) }}
                />
                {!wordy && table && (
                  <span
                    className={cn(
                      "relative font-mono tabular-nums",
                      // Black or white, whichever stands out: the other one is under
                      // 4.5 to 1 from here on.
                      share >= 0.94 ? "text-white" : "text-black",
                      share >= 0.62 ? "dark:text-black" : "dark:text-white"
                    )}
                  >
                    {number(share)}
                  </span>
                )}
              </span>
            )
          }),
        ])}
      </div>
      {table && (
        <ul className="sr-only">
          {table.map((row, r) => {
            const best = row.indexOf(Math.max(...row))
            return (
              <li key={r}>{t.most(rows[r], cols[best], number(row[best]))}</li>
            )
          })}
        </ul>
      )}
    </figure>
  )
}
