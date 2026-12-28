import { useEffect, useRef, useState, type ReactNode } from "react"
import { useLang, useUi } from "@/i18n"
import type { Plot, WriteBlock } from "@/lessons/types"
import { reduceMotion } from "@/lib/motion"
import { python, usesNumpy } from "@/lib/python"
import { runFunction } from "@/lib/run-code"
import { cn } from "@/lib/utils"

type Spot = readonly [x: number, y: number]
type Drawing = {
  line: unknown[]
  walk: unknown[] | null
  sides?: unknown[][] | null
  curves?: unknown[][] | null
}

// How many places the line is worked out at. Enough for a curve to look round.
const SPOTS = 41
// How many places the border is worked out at, across and up. A thin stripe of one kind
// shows, and a phone still does it in a blink.
const ACROSS = 37
const UP = 25

const isNumber = (v: unknown): v is number => Number.isFinite(v)
const isSpot = (v: unknown): v is Spot =>
  Array.isArray(v) && isNumber(v[0]) && isNumber(v[1])

// The step's code, and then a function that says what to draw.
const drawingCode = ({ line = "null", walk }: Plot, src: string) =>
  `"use strict"
const console = { log() {}, info() {}, warn() {}, error() {} }
${src}
function drawing(spots) {
  return { line: spots.map((x) => (${line})), walk: ${walk ?? "null"} }
}`

async function draw(
  plot: Plot,
  src: string,
  spots: number[] | number[][],
  block: WriteBlock
) {
  if (block.lang === "py")
    return python()!
      .draw(src, plot, spots, {
        files: block.files,
        numpy: usesNumpy(block),
      })
      .catch(() => undefined)
  const res = await runFunction(drawingCode(plot, src), "drawing", [[spots]])
  return res.ok ? (res.values[0].value as Drawing | undefined) : undefined
}

// Goes to a new line bit by bit, so the learner sees which way it moved.
function useSlide(to: number[] | null) {
  const [now, setNow] = useState(to)
  const at = useRef(to)
  useEffect(() => {
    const from = at.current
    const put = (v: number[] | null) => {
      at.current = v
      setNow(v)
    }
    if (!to || !from || reduceMotion()) return put(to)
    const start = performance.now()
    let raf = requestAnimationFrame(function tick(time) {
      const t = Math.min(1, Math.max(0, time - start) / 450)
      const done = 1 - (1 - t) ** 3
      put(t < 1 ? to.map((v, i) => from[i] + (v - from[i]) * done) : to)
      if (t < 1) raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [to])
  return now
}

// The points, the learner's line and how far apart they are. Everything but the
// points is what their code returned.
export function LivePlot({
  plot,
  block,
  src,
  onDrawn,
}: {
  plot: Plot
  // The step it belongs to.
  block: WriteBlock
  // The step's whole code, or nothing before the first run.
  src?: string
  onDrawn?: () => void
}) {
  const t = useUi().plot
  const spoken = useLang()
  const { x, y, points = [], score, axes, kinds } = plot
  const bordered = !!(plot.side || plot.sides)
  // The run on screen and the one before it.
  const [[drawn, last], setRuns] = useState<(Drawing | null)[]>([null, null])

  useEffect(() => {
    if (!src) return
    let live = true
    const spots = Array.from(
      { length: SPOTS },
      (_, i) => x[0] + ((x[1] - x[0]) * i) / (SPOTS - 1)
    )
    // The points come last, to know how far the line is from each one, or which side
    // they're on.
    const all = bordered
      ? [...grid(plot), ...points.map(([a, b]) => [a, b])]
      : [...spots, ...points.map((p) => p[0])]
    void draw(plot, src, all, block).then((got) => {
      if (!live) return
      setRuns(([was]) => [got || { line: [], walk: null }, was])
    })
    return () => {
      live = false
    }
    // The plot only changes together with the step.
  }, [src])

  useEffect(() => {
    if (drawn) onDrawn?.()
    // Only a new drawing counts, not a new function.
  }, [drawn])

  const sides = marginsOf(plot, drawn)
  const sidesWere = marginsOf(plot, last)
  const target = bordered ? null : lineOf(drawn)
  const slid = useSlide(useSame(target))
  const line = target && slid
  const was = bordered ? null : lineOf(last)
  const moved = was && target && was.some((v, i) => v !== target[i])
  const walk = drawn?.walk?.filter(isSpot) ?? []
  const curves = (drawn?.curves ?? []).map((c) => c.filter(isSpot))
  // How many points are on the wrong side of a border.
  const misses = (at: Margins | null) =>
    at &&
    points.filter(([, , kind = 0], i) => {
      const spot = ACROSS * UP + i
      return at.length === 1
        ? at[0][spot] >= 0 !== (kind === 1)
        : at[kind][spot] < 0
    }).length

  const number = (n: number, digits = 1) =>
    new Intl.NumberFormat(spoken === "id" ? "id-ID" : "en-US", {
      maximumFractionDigits: digits,
    }).format(n)
  const tick = (n: number) =>
    Math.abs(n) >= 10_000 ? t.thousand(number(n / 1000)) : number(n, 2)

  // From 0 to 100, so the drawing can be any size.
  const left = (v: number) => ((v - x[0]) / (x[1] - x[0])) * 100
  const top = (v: number) => 100 - ((v - y[0]) / (y[1] - y[0])) * 100
  const inside = ([a, b]: Spot) =>
    a >= x[0] && a <= x[1] && b >= y[0] && b <= y[1]
  // Far outside is as good as a little outside, and a browser can't draw 1e30.
  const near = (v: number) => Math.min(400, Math.max(-300, v)).toFixed(2)
  const path = (spots: Spot[]) =>
    `M${spots.map(([a, b]) => `${near(left(a))} ${near(top(b))}`).join("L")}`
  const curve = (values: number[]) =>
    path(
      values
        .slice(0, SPOTS)
        .map((v, i) => [x[0] + ((x[1] - x[0]) * i) / (SPOTS - 1), v])
    )
  const guesses = line?.slice(SPOTS)
  const borders = sides && bordersOf(sides)

  const say = () => {
    if (!drawn) return t.first
    if (bordered) {
      const [now, before] = [misses(sides), misses(sidesWere)]
      if (now === null) return t.none
      const said = t.wrong(number(now), number(points.length))
      if (before === null || sides?.join() === sidesWere?.join()) return said
      return `${said}, ${now < before ? t.closer : now > before ? t.further : t.same}`
    }
    if (plot.curves) {
      const second = curves.at(1)
      if (!kinds || !second?.length) return t.none
      const low = second.reduce((a, b) => (b[1] < a[1] ? b : a))
      return t.lowest(kinds[1], number(low[0]))
    }
    if (!target) return t.none
    const end = walk.at(-1)
    if (plot.walk)
      return !end || walk.length < (drawn.walk?.length ?? 0)
        ? t.none
        : inside(end)
          ? t.walked(number(walk[0][1], 0), number(end[1], 0))
          : t.away
    if (!score) return t.drawn
    const now = scoreOf(plot, target)
    if (now === null) return t.outside
    const before = was && scoreOf(plot, was)
    const said = score === "loss" ? t.loss(number(now)) : t.off(number(now))
    if (!isNumber(before) || !moved) return said
    return `${said}, ${now < before ? t.closer : now > before ? t.further : t.same}`
  }

  return (
    <figure className="@container flex flex-col gap-3 rounded-xl bg-muted/60 p-4 ring-1 ring-foreground/5">
      {/* Always room for two lines, so the first result doesn't push the code down. */}
      <figcaption
        className="min-h-[2lh] text-[0.9375rem] font-medium @min-[22rem]:min-h-[1lh]"
        aria-live="polite"
      >
        {say()}
      </figcaption>
      <div aria-hidden="true" className="flex flex-col gap-1.5">
        <p className="text-xs text-muted-foreground">{axes[1]}</p>
        <div className="flex gap-2">
          <div className="relative min-w-8 text-right font-mono text-xs leading-none text-muted-foreground tabular-nums">
            {/* The longest one gives this column its width. */}
            <span className="invisible">{tick(y[1])}</span>
            <span className="absolute top-0 right-0">{tick(y[1])}</span>
            <span className="absolute right-0 bottom-0">{tick(y[0])}</span>
          </div>
          <div className="relative h-40 flex-1 rounded-md bg-background ring-1 ring-foreground/10 @min-[26rem]:h-56">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-hidden rounded-md fill-none [&_path]:[vector-effect:non-scaling-stroke]"
            >
              {!sides && <path d="M0 50H100" className="stroke-foreground/8" />}
              {sidesWere && sides && (
                <path
                  d={bordersOf(sidesWere).line}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  className="stroke-foreground/35"
                />
              )}
              {borders && (
                <g className="animate-in duration-200 fade-in">
                  {borders.areas.map((area, i) => (
                    <path key={i} d={area} className={TINTS[i]} />
                  ))}
                  <path
                    d={borders.line}
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-brand"
                  />
                </g>
              )}
              {curves.map(
                (c, i) =>
                  c.length > 1 && (
                    <path
                      key={i}
                      d={path(c)}
                      strokeWidth={i ? 3 : 2}
                      strokeDasharray={i ? undefined : "6 4"}
                      strokeLinejoin="round"
                      className={i ? "stroke-brand" : "stroke-foreground/60"}
                    />
                  )
              )}
              {moved && (
                <path
                  d={curve(was)}
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  className="stroke-foreground/35"
                />
              )}
              {guesses &&
                !kinds &&
                points.map((p, i) => (
                  <path
                    key={i}
                    d={path([
                      [p[0], p[1]],
                      [p[0], guesses[i]],
                    ])}
                    strokeWidth={2}
                    strokeDasharray="2 3"
                    className="stroke-bad"
                  />
                ))}
              {line && (
                <path
                  d={curve(line)}
                  strokeWidth={3}
                  strokeLinejoin="round"
                  className="animate-in stroke-brand duration-200 fade-in"
                />
              )}
              {walk.length > 1 && (
                <path
                  d={path(walk)}
                  strokeWidth={1.5}
                  strokeDasharray="3 3"
                  className="stroke-foreground/60"
                />
              )}
            </svg>
            {points.map((p, i) =>
              p[2] === 2 ? (
                <Cross key={i} left={left(p[0])} top={top(p[1])} />
              ) : (
                <Dot
                  key={i}
                  left={left(p[0])}
                  top={top(p[1])}
                  className={cn(
                    // A hundred of them need room.
                    points.length > 40 ? "size-2" : "size-2.5",
                    kinds && p[2] !== 1
                      ? "border-2 border-foreground bg-card ring-0"
                      : "bg-foreground",
                    kinds &&
                      points.length > 40 &&
                      p[2] !== 1 &&
                      "border-[1.5px]",
                    kinds && "ring-0"
                  )}
                />
              )
            )}
            {curves.map((c, i) =>
              c.map((p) => (
                <Dot
                  key={`${i}-${p[0]}`}
                  left={left(p[0])}
                  top={top(p[1])}
                  className={i ? "size-2 bg-brand" : "size-1.5 bg-foreground"}
                />
              ))
            )}
            {walk.map(
              (p, i) =>
                inside(p) && (
                  <Dot
                    key={i}
                    left={left(p[0])}
                    top={top(p[1])}
                    className={cn(
                      "size-2 bg-foreground/60",
                      i === 0 && "size-3 border-2 border-foreground bg-card",
                      i > 0 && i === walk.length - 1 && "size-3.5 bg-foreground"
                    )}
                  />
                )
            )}
          </div>
        </div>
        <div className="flex justify-between gap-2 pl-10 font-mono text-xs text-muted-foreground tabular-nums">
          <span>{tick(x[0])}</span>
          <span className="font-sans">{axes[0]}</span>
          <span>{tick(x[1])}</span>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground"
      >
        {kinds && !plot.curves && (
          <>
            <Key name={kinds[0]}>
              <circle
                cx={9}
                cy={5}
                r={3.5}
                strokeWidth={1.8}
                className="fill-card stroke-foreground"
              />
            </Key>
            <Key name={kinds[1]}>
              {plot.sides && (
                <rect width={18} height={10} className={TINTS[0]} />
              )}
              <circle cx={9} cy={5} r={4} className="fill-foreground" />
            </Key>
            {kinds[2] && (
              <Key name={kinds[2]}>
                <rect width={18} height={10} className={TINTS[1]} />
                <path
                  d="M5.500 1.500l7 7m0-7l-7 7"
                  strokeWidth={2}
                  strokeLinecap="round"
                  className="stroke-foreground"
                />
              </Key>
            )}
          </>
        )}
        {kinds && plot.curves && (
          <>
            <Key name={kinds[0]}>
              <path
                d="M0 5H18"
                strokeWidth={2}
                strokeDasharray="5 3"
                className="stroke-foreground/60"
              />
            </Key>
            <Key name={kinds[1]}>
              <path d="M0 5H18" strokeWidth={3} className="stroke-brand" />
            </Key>
          </>
        )}
        {bordered && (
          <Key name={t.border}>
            <path d="M0 5H18" strokeWidth={3} className="stroke-brand" />
          </Key>
        )}
        {!kinds && points.length > 0 && (
          <Key name={t.real}>
            <circle cx={9} cy={5} r={4} className="fill-foreground" />
          </Key>
        )}
        {plot.line && !plot.walk && (
          <Key name={t.line}>
            <path d="M0 5H18" strokeWidth={3} className="stroke-brand" />
          </Key>
        )}
        {plot.walk ? (
          <Key name={t.steps}>
            <path
              d="M0 5H18"
              strokeDasharray="3 3"
              strokeWidth={1.5}
              className="stroke-foreground/60"
            />
            <circle cx={9} cy={5} r={3.5} className="fill-foreground" />
          </Key>
        ) : (
          // Keeps its place before there is one, so nothing moves.
          <Key name={t.before} hidden={!moved && !(sides && sidesWere)}>
            <path
              d="M0 5H18"
              strokeDasharray="4 3"
              strokeWidth={2}
              className="stroke-foreground/35"
            />
          </Key>
        )}
      </div>
      {target && points.length > 0 && (
        <ul className="sr-only">
          {points.map((p, i) => (
            <li key={i}>
              {t.point(
                axes[0],
                number(p[0]),
                number(p[1]),
                number(target[SPOTS + i])
              )}
            </li>
          ))}
        </ul>
      )}
    </figure>
  )
}

const lineOf = (run: Drawing | null) =>
  run?.line.length && run.line.every(isNumber) ? run.line : null

// For every kind, how far it's ahead of the best other kind at each place, so it wins
// where that's 0 or more. Two kinds need only one of these, for the kind that's 1.
type Margins = number[][]

function marginsOf(plot: Plot, run: Drawing | null): Margins | null {
  if (plot.side) return lineOf(run) && [lineOf(run)!.map((v) => v - 0.5)]
  const spots = run?.sides
  const kinds = plot.kinds?.length ?? 0
  if (
    !plot.sides ||
    !spots?.length ||
    !spots.every((at) => at.length === kinds && at.every(isNumber))
  )
    return null
  return Array.from({ length: kinds }, (_, kind) =>
    (spots as number[][]).map(
      (at) => at[kind] - Math.max(...at.filter((_v, i) => i !== kind))
    )
  )
}

// The areas to tint, one for every kind but the first, and the line between them.
function bordersOf(margins: Margins) {
  const all = margins.map(borderOf)
  return margins.length === 1
    ? { areas: [all[0].area], line: all[0].line }
    : {
        areas: all.slice(1).map((b) => b.area),
        line: all.map((b) => b.line).join(""),
      }
}
const TINTS = ["fill-brand/15", "fill-foreground/12"]

// The places a border is worked out at, row by row from the bottom.
const grid = ({ x, y }: Plot) =>
  Array.from({ length: ACROSS * UP }, (_, i) => [
    x[0] + ((x[1] - x[0]) * (i % ACROSS)) / (ACROSS - 1),
    y[0] + ((y[1] - y[0]) * Math.floor(i / ACROSS)) / (UP - 1),
  ])

// Where the margin crosses 0, and the area above it. Every square of the grid adds
// its own piece (marching squares), with the crossing between two corners worked out.
function borderOf(at: number[]) {
  const area: string[] = []
  const line: string[] = []
  const put = ([a, b]: Spot) =>
    `${((a / (ACROSS - 1)) * 100).toFixed(2)} ${(100 - (b / (UP - 1)) * 100).toFixed(2)}`
  for (let r = 0; r < UP - 1; r++)
    for (let c = 0; c < ACROSS - 1; c++) {
      const corners: Spot[] = [
        [c, r],
        [c + 1, r],
        [c + 1, r + 1],
        [c, r + 1],
      ]
      const v = corners.map(([a, b]) => at[b * ACROSS + a])
      const shape: Spot[] = []
      const cuts: Spot[] = []
      corners.forEach((p, i) => {
        const j = (i + 1) % 4
        const q = corners[j]
        if (v[i] >= 0) shape.push(p)
        if (v[i] >= 0 === v[j] >= 0) return
        const part = v[i] / (v[i] - v[j])
        const cut: Spot = [
          p[0] + (q[0] - p[0]) * part,
          p[1] + (q[1] - p[1]) * part,
        ]
        shape.push(cut)
        cuts.push(cut)
      })
      if (shape.length) area.push(`M${shape.map(put).join("L")}Z`)
      for (let i = 0; i + 1 < cuts.length; i += 2)
        line.push(`M${put(cuts[i])}L${put(cuts[i + 1])}`)
    }
  return { area: area.join(""), line: line.join("") }
}

// How far the line is from the points, or nothing when it's nowhere near them.
function scoreOf({ points = [], score, y }: Plot, line: number[]) {
  if (!points.length) return null
  if (line.slice(SPOTS).every((v) => v < y[0] || v > y[1])) return null
  const sum = points.reduce((all, p, i) => {
    const miss = line[SPOTS + i] - p[1]
    return all + (score === "loss" ? miss * miss : Math.abs(miss))
  }, 0)
  return sum / points.length
}

// The same list until its numbers change, so an effect on it doesn't run again.
function useSame(list: number[] | null) {
  const kept = useRef(list)
  if (kept.current?.join() !== list?.join()) kept.current = list
  return kept.current
}

const Dot = ({
  left,
  top,
  className = "size-2.5 bg-foreground",
}: {
  left: number
  top: number
  className?: string
}) => (
  <span
    className={cn(
      "absolute -translate-1/2 rounded-full ring-2 ring-background",
      className
    )}
    style={{ left: `${left}%`, top: `${top}%` }}
  />
)

// The third kind of point. A shape of its own, so it doesn't rest on color.
const Cross = ({ left, top }: { left: number; top: number }) => (
  <svg
    viewBox="0 0 10 10"
    className="absolute size-2.5 -translate-1/2 fill-none stroke-foreground"
    style={{ left: `${left}%`, top: `${top}%` }}
  >
    <path
      d="M1.500 1.500l7 7m0-7l-7 7"
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </svg>
)

const Key = ({
  name,
  hidden,
  children,
}: {
  name: string
  hidden?: boolean
  children: ReactNode
}) => (
  <span className={cn("flex items-center gap-1.5", hidden && "invisible")}>
    <svg viewBox="0 0 18 10" className="h-2.5 w-[1.125rem] fill-none">
      {children}
    </svg>
    {name}
  </span>
)
