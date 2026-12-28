import { useEffect, useState } from "react"
import { useLang, useUi } from "@/i18n"
import { python, usesNumpy } from "@/lib/python"
import type { Pictures, WriteBlock } from "@/lessons/types"
import { cn } from "@/lib/utils"

type Said = readonly [answer: number, chance: number]

const SIZE = 8
const FULL = 16

const isSaid = (v: unknown): v is Said =>
  Array.isArray(v) && v.length > 1 && v.every((n) => Number.isFinite(n))

// Small pictures the learner's code reads, with what it makes of each. The pictures are
// there from the start, the answers come from running the code.
export function LivePictures({
  show,
  block,
  src,
  onDrawn,
}: {
  show: Pictures
  // The step it belongs to.
  block: WriteBlock
  // The step's whole code, or nothing before the first run.
  src?: string
  onDrawn?: () => void
}) {
  const t = useUi().plot
  const spoken = useLang()
  const { pictures, says, numbers } = show
  // The run on screen and the one before it.
  const [[drawn, last], setRuns] = useState<(unknown[] | null)[]>([null, null])

  useEffect(() => {
    if (!src || !says) return
    let live = true
    void python()!
      .draw(src, { says }, [], {
        files: block.files,
        numpy: usesNumpy(block),
      })
      .catch(() => undefined)
      .then((got) => {
        if (live) setRuns(([was]) => [got?.says ?? [], was])
      })
    return () => {
      live = false
    }
    // The pictures only change together with the step.
  }, [src])

  useEffect(() => {
    if (drawn) onDrawn?.()
    // Only a new drawing counts, not a new function.
  }, [drawn])

  const number = (n: number, style?: "percent") =>
    new Intl.NumberFormat(spoken === "id" ? "id-ID" : "en-US", {
      style,
      maximumFractionDigits: 0,
    }).format(n)
  const answers = (run: unknown[] | null) =>
    run?.length === pictures.length && run.every(isSaid) ? run : null
  const said = answers(drawn)
  const right = (run: readonly Said[] | null) =>
    run && run.filter(([n], i) => n === pictures[i].real).length

  const say = () => {
    if (!drawn) return t.first
    const [now, before] = [right(said), right(answers(last))]
    if (now === null) return t.none
    const all = t.read(number(now), number(pictures.length))
    if (before === null) return all
    return `${all}, ${now > before ? t.closer : now < before ? t.further : t.same}`
  }

  return (
    <figure className="@container flex flex-col gap-3 rounded-xl bg-muted/60 p-4 ring-1 ring-foreground/5">
      {says && (
        // Always room for two lines, so the first result doesn't push the code down.
        <figcaption
          className="min-h-[2lh] text-[0.9375rem] font-medium @min-[22rem]:min-h-[1lh]"
          aria-live="polite"
        >
          {say()}
        </figcaption>
      )}
      <ul
        className={cn(
          "grid gap-3",
          pictures.length > 1
            ? "grid-cols-4 @min-[26rem]:grid-cols-6"
            : "mx-auto w-full max-w-80"
        )}
      >
        {pictures.map(({ dots, real }, i) => {
          const answer = said?.[i]
          const wrong = !!answer && answer[0] !== real
          return (
            <li key={i} className="flex min-w-0 flex-col gap-1">
              <Picture dots={dots} numbers={numbers} />
              {real !== undefined && (
                <span className="sr-only">
                  {t.picture(number(i + 1), number(real))}
                  {answer &&
                    `: ${t.says(number(answer[0]), number(answer[1], "percent"))}`}
                </span>
              )}
              {says && (
                // Keeps its place before there's an answer, so nothing moves.
                <p
                  aria-hidden="true"
                  className={cn(
                    "text-center text-xs leading-tight text-muted-foreground tabular-nums",
                    !answer && "invisible"
                  )}
                >
                  <span
                    className={cn(
                      "block font-mono text-lg leading-tight font-medium text-foreground",
                      wrong && "text-bad line-through decoration-2"
                    )}
                  >
                    {answer?.[0] ?? 0}
                  </span>
                  <span className="block">
                    {number(answer?.[1] ?? 0, "percent")}
                  </span>
                  <span className={cn("block text-bad", !wrong && "invisible")}>
                    {t.really(number(real ?? 0))}
                  </span>
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </figure>
  )
}

// One picture, drawn from its numbers.
function Picture({ dots, numbers }: { dots: string; numbers?: true }) {
  return (
    <svg
      viewBox={`0 0 ${SIZE * 10} ${SIZE * 10}`}
      aria-hidden="true"
      shapeRendering="crispEdges"
      className="w-full rounded-md bg-background ring-1 ring-foreground/15"
    >
      {Array.from(dots, (letter, i) => {
        const ink = parseInt(letter, FULL + 1)
        const [x, y] = [(i % SIZE) * 10, Math.floor(i / SIZE) * 10]
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              // A bit over the next one, or Safari shows a light line between them.
              width={numbers ? 10 : 10.4}
              height={numbers ? 10 : 10.4}
              style={{
                fill: `color-mix(in oklab, var(--foreground) ${(ink / FULL) * 100}%, var(--background))`,
              }}
              className={cn(numbers && "stroke-foreground/15")}
              strokeWidth={0.2}
            />
            {numbers && (
              <text
                x={x + 5}
                y={y + 6.6}
                fontSize={4.6}
                textAnchor="middle"
                className={cn(
                  "font-mono",
                  // Halfway, white is the one that stands out in both themes.
                  ink >= FULL / 2 ? "fill-white" : "fill-black",
                  ink > FULL / 2 ? "dark:fill-black" : "dark:fill-white"
                )}
              >
                {ink}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
