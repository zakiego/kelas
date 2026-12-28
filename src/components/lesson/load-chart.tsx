import { useId, useState, type PointerEvent, type ReactNode } from "react"
import { useLang, useWords } from "@/i18n"
import { words } from "./load-words"
import type { Result, World } from "@/lib/load-sim"
import { cn } from "@/lib/utils"

// What happened in every second: who got an answer, who left without one, and how many
// were waiting. The scales belong to the crowd and not to the run, so two runs can be
// compared by looking.
export function LoadChart({
  world,
  jobs,
  turned,
  result,
  run,
  play,
  old,
}: {
  world: World
  // Also draw the jobs that wait on the queue.
  jobs: boolean
  // Somebody can be told to come back later.
  turned: boolean
  result?: Result
  // Goes up with every run, to draw it from the left again.
  run: number
  // How long that takes, or 0 for at once.
  play: number
  // The design has changed since.
  old: boolean
}) {
  const t = useWords(words).chart
  const lang = useLang()
  const id = useId()
  const { seconds, crowd } = world
  const [at, setAt] = useState<number>()

  const number = (n: number) =>
    new Intl.NumberFormat(lang === "id" ? "id-ID" : "en-US").format(n)
  const coming = Array.from(
    { length: seconds },
    (_, s) => crowd.findLast(([from]) => s >= from)?.[1] ?? 0
  )
  const most = Math.max(...coming)
  const top = Math.ceil((most * 1.3) / 10) * 10
  const line = Math.ceil((most * world.patience) / 100) * 100
  const allJobs =
    Math.ceil(
      (coming.reduce((sum, n) => sum + n, 0) * (world.writes ?? 0) * 0.6) / 100
    ) * 100

  const x = (s: number) => (s / seconds) * 100
  const y = (n: number, max: number) =>
    (100 - (Math.min(n, max) / max) * 100).toFixed(2)
  // One flat piece for every second.
  const steps = (list: number[], max: number) =>
    list
      .map((n, s) => `${x(s).toFixed(2)} ${y(n, max)}H${x(s + 1).toFixed(2)}`)
      .join("L")
  const area = (list: number[], max: number) =>
    `M0 100L${steps(list, max)}V100Z`

  const {
    answered = [],
    failed = [],
    waiting = [],
    turned: away = [],
  } = result ?? {}
  // Drawn from the back to the front, so each one stands on top of the one before it.
  const upTo = (...lists: number[][]) =>
    answered.map((_, s) => lists.reduce((sum, list) => sum + list[s], 0))

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (!result) return
    const box = e.currentTarget.getBoundingClientRect()
    const s = Math.floor(((e.clientX - box.left) / box.width) * seconds)
    setAt(Math.min(seconds - 1, Math.max(0, s)))
  }
  const plot = (
    max: number,
    name: string,
    children: ReactNode,
    over?: ReactNode
  ) => (
    <div className="flex flex-col gap-1">
      <p className="text-xs text-muted-foreground">{name}</p>
      <div className="flex gap-2">
        <div className="relative w-9 text-right font-mono text-xs leading-none text-muted-foreground tabular-nums">
          <span className="absolute top-0 right-0">{number(max)}</span>
          <span className="absolute right-0 bottom-0">0</span>
        </div>
        <div
          className={cn(
            "relative flex-1 touch-pan-y overflow-hidden rounded-md bg-background ring-1 ring-foreground/10",
            over ? "h-28 @min-[26rem]:h-36" : "h-14 @min-[26rem]:h-18"
          )}
          onPointerMove={follow}
          onPointerDown={follow}
          onPointerLeave={() => setAt(undefined)}
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute size-0"
          >
            <defs>
              {/* Stripes, so red isn't the only thing that says it. */}
              <pattern
                id={`${id}-stripes`}
                width={1.6}
                height={5}
                patternUnits="userSpaceOnUse"
                patternTransform="skewX(-20)"
              >
                <rect width={1.6} height={5} className="fill-bad/25" />
                <rect width={0.8} height={5} className="fill-bad" />
              </pattern>
            </defs>
          </svg>
          {/* Opens from left to right, as the time goes by. */}
          <svg
            key={run}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={
              play
                ? { animation: `load-open ${play}ms linear both` }
                : undefined
            }
            className={cn(
              "absolute inset-0 size-full transition-opacity duration-200",
              old && "opacity-35"
            )}
          >
            {children}
          </svg>
          {over && (
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full [&_path]:[vector-effect:non-scaling-stroke]"
            >
              {over}
            </svg>
          )}
          {at !== undefined && (
            <span
              className="absolute inset-y-0 w-px bg-foreground/50"
              style={{ left: `${x(at + 0.5)}%` }}
            />
          )}
        </div>
      </div>
    </div>
  )

  const values = (s: number) =>
    [
      `${number(answered[s])} ${t.answered}`,
      `${number(failed[s])} ${t.failed}`,
      turned && `${number(away[s])} ${t.turned}`,
      `${number(waiting[s])} ${t.waiting.toLowerCase()}`,
      jobs && result && `${number(result.jobs[s])} ${t.jobs.toLowerCase()}`,
    ]
      .filter(Boolean)
      .join(", ")

  return (
    <figure className="@container flex flex-col gap-2.5 rounded-xl bg-muted/60 p-4 ring-1 ring-foreground/5">
      <div aria-hidden="true" className="flex flex-col gap-2.5">
        {plot(
          top,
          t.perSecond,
          result && (
            <>
              <path
                d={area(upTo(answered, failed, away), top)}
                className="fill-foreground/25"
              />
              <path
                d={area(upTo(answered, failed), top)}
                className="fill-background"
              />
              <path
                d={area(upTo(answered, failed), top)}
                fill={`url(#${id}-stripes)`}
              />
              <path d={area(answered, top)} className="fill-brand" />
            </>
          ),
          <path
            d={`M${steps(coming, top)}`}
            strokeWidth={2}
            strokeDasharray="5 4"
            className="fill-none stroke-foreground"
          />
        )}
        {plot(
          line,
          t.waiting,
          result && (
            <path d={area(waiting, line)} className="fill-foreground/55" />
          )
        )}
        {jobs &&
          plot(
            allJobs,
            t.jobs,
            result && (
              <path
                d={area(result.jobs, allJobs)}
                className="fill-foreground/55"
              />
            )
          )}
        <div className="flex justify-between pl-11 font-mono text-xs text-muted-foreground tabular-nums">
          <span>{t.start}</span>
          <span>{t.end(seconds)}</span>
        </div>
      </div>
      {/* The names of the colors, or what one second was like. */}
      <figcaption className="min-h-[2lh] text-xs text-muted-foreground">
        {at !== undefined && result ? (
          <span aria-hidden="true" className="tabular-nums">
            <span className="font-medium text-foreground">{t.at(at)}</span>:{" "}
            {values(at)}
          </span>
        ) : (
          <span className="flex flex-wrap gap-x-4 gap-y-1" aria-hidden="true">
            <Key name={t.coming}>
              <path
                d="M0 5H18"
                strokeWidth={2}
                strokeDasharray="5 3"
                className="stroke-foreground"
              />
            </Key>
            <Key name={t.answered}>
              <path d="M0 0H18V10H0Z" className="fill-brand" />
            </Key>
            <Key name={t.failed}>
              <path d="M0 0H18V10H0Z" className="fill-bad/25" />
              <path
                d="M2 0V10M7 0V10M12 0V10M17 0V10"
                strokeWidth={2.4}
                className="stroke-bad"
              />
            </Key>
            {turned && (
              <Key name={t.turned}>
                <path d="M0 0H18V10H0Z" className="fill-foreground/25" />
              </Key>
            )}
          </span>
        )}
        {result && (
          <span className="sr-only">
            {[0, 0.25, 0.5, 0.75, 1].map((part) => {
              const s = Math.round(part * (seconds - 1))
              return `${t.at(s)}: ${values(s)}. `
            })}
          </span>
        )}
      </figcaption>
    </figure>
  )
}

const Key = ({ name, children }: { name: string; children: ReactNode }) => (
  <span className="flex items-center gap-1.5">
    <svg viewBox="0 0 18 10" className="h-2.5 w-[1.125rem] rounded-[2px]">
      {children}
    </svg>
    {name}
  </span>
)
