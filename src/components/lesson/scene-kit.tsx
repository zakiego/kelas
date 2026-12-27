import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react"
import { ArrowRightIcon, RotateCcwIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUi } from "@/i18n"
import { EASE, reduceMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

// What every drawn scene needs, whatever world it plays in. A scene is a drawing of
// one step. Going to the next step only changes where things are, and every `Move`
// goes there on its own. Parts draw around their own 0,0.

export type Point = readonly [x: number, y: number]

const eases = {
  out: EASE,

  // Overshoots a little, for things that pop up.
  pop: "cubic-bezier(.34,1.4,.64,1)",
}

// Something that can be elsewhere in the next step. `delay` and `via` are only for
// entering the current step, so leave them out in the others.
export function Move({
  to: [x, y],
  via,
  scale = 1,
  turn = 0,
  show = true,
  delay = 0,
  ms = 500,
  ease = "out",
  children,
}: {
  to: Point
  // Points to pass on the way, evenly spread over `ms`, instead of a straight slide.
  // Without `show` it's only there until it arrives.
  via?: readonly Point[]
  scale?: number
  turn?: number
  show?: boolean
  delay?: number
  ms?: number
  ease?: keyof typeof eases
  children: ReactNode
}) {
  const ref = useRef<SVGGElement>(null)

  const route = via?.map((p) => p.join()).join(" ")

  useLayoutEffect(() => {
    if (!via || reduceMotion()) return
    ref.current?.animate(
      [...via, [x, y] as const].map((p, i) => ({
        translate: `${p[0]}px ${p[1]}px`,
        ...(!show && { opacity: i < via.length ? 1 : 0 }),
      })),
      { duration: ms, delay, fill: "backwards" }
    )
    // Only a new route starts it. The rest is read as it is at that moment.
  }, [route])

  const style: CSSProperties = {
    // Apart from each other, so a jump along `via` still grows or shrinks on the way.
    translate: `${x}px ${y}px`,
    rotate: `${turn}deg`,
    scale,
    opacity: show ? 1 : 0,
    transition: `${["translate", "rotate", "scale"].map((k) => `${k} ${ms}ms ${eases[ease]} ${delay}ms`).join()}, opacity 160ms ease ${delay}ms`,
  }
  return (
    // The important delay beats the inline one, so a still step is still at once.
    <g ref={ref} className="motion-reduce:delay-0!" style={style}>
      {children}
    </g>
  )
}

// Points of one jump, for `via`.
export const hop = (from: Point, to: Point, height: number): Point[] =>
  Array.from({ length: 9 }, (_, i) => {
    const t = i / 8
    return [
      from[0] + (to[0] - from[0]) * t,
      from[1] + (to[1] - from[1]) * t - height * 4 * t * (1 - t),
    ]
  })

export function Label({
  at: [x, y],
  size = 12.5,
  fill,
  anchor = "middle",
  mono,
  children,
}: {
  at: Point
  size?: number
  fill: string
  anchor?: "start" | "middle" | "end"
  mono?: boolean
  children: ReactNode
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={600}
      textAnchor={anchor}
      fill={fill}
      className={cn(mono && "font-mono")}
    >
      {children}
    </text>
  )
}

// A mouth that changes at once, but only after `delay`, when the thing it reacts to
// has happened. `filled` are the shapes that are open.
export const Mouth = <T extends string>({
  shapes,
  filled,
  mood,
  delay = 0,
  line,
  width = 1.8,
}: {
  shapes: Record<T, string>
  filled: readonly T[]
  mood: T
  delay?: number
  line: string
  width?: number
}) =>
  (Object.keys(shapes) as T[]).map((m) => (
    <path
      key={m}
      d={shapes[m]}
      fill={filled.includes(m) ? line : "none"}
      stroke={line}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="motion-reduce:delay-0!"
      style={{
        opacity: m === mood ? 1 : 0,
        transition: `opacity 0s ${delay}ms`,
      }}
    />
  ))

const badges = {
  same: "M-5-3.500H5M-5 3.500H5",
  different: "M-5-3.500H5M-5 3.500H5M3.500-8-3.500 8",
  yes: "M-5.500 .5-1.500 4.500 6-4",
  no: "M-4.500-4.500 4.500 4.500M4.500-4.500-4.500 4.500",
}
// A round sign of 26 wide.
export const Badge = ({
  kind,
  fill,
  line,
}: {
  kind: keyof typeof badges
  fill: string
  line: string
}) => (
  <>
    <circle r={13} fill={fill} />
    <path
      d={badges[kind]}
      fill="none"
      stroke={line}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
)

export type SceneProps = { at: number; wide: boolean }
type Size = readonly [w: number, h: number]

// The card around a scene: the drawing on top, a caption and one button below. It
// moves one step per tap and keeps its height, whatever the caption says.
export function SceneFigure({
  scene: Scene,
  narrow,
  wide,
  text,
}: {
  scene: (props: SceneProps) => ReactNode
  // The drawing's size on a phone and from 36rem up.
  narrow: Size
  wide: Size
  text: {
    captions: readonly string[]
    actions: readonly string[]
    alt: readonly string[]
  }
}) {
  const { replay } = useUi().player
  const [at, setAt] = useState(0)
  const [run, setRun] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const last = text.captions.length - 1

  const next = () => {
    // A tap in the middle of a step finishes that step first.
    stage.current?.getAnimations({ subtree: true }).forEach((a) => a.finish())
    if (at < last) return setAt(at + 1)
    // Start over with a fresh drawing instead of playing everything backwards.
    setAt(0)
    setRun(run + 1)
  }

  return (
    <figure className="@container overflow-hidden rounded-xl bg-muted/50 ring-1 ring-foreground/5">
      <div ref={stage} aria-hidden="true">
        {[narrow, wide].map(([w, h], i) => (
          <svg
            key={`${i}-${run}`}
            viewBox={`0 0 ${w} ${h}`}
            className={cn(
              "w-full select-none",
              i ? "hidden @xl:block" : "block @xl:hidden",
              run > 0 && "animate-in duration-200 fade-in"
            )}
          >
            <Scene at={at} wide={i === 1} />
          </svg>
        ))}
      </div>
      <div className="flex flex-col gap-3 p-4 @xl:flex-row @xl:items-center">
        <figcaption
          className="grid flex-1 text-[0.8125rem] text-foreground/80 @xl:min-h-[2lh] @xl:items-center"
          aria-live="polite"
        >
          <span className="[grid-area:1/1]">
            {text.captions[at]}
            {/* What the picture shows, for whoever can't see it. */}
            <span className="sr-only">. {text.alt[at]}</span>
          </span>
          {/* All captions take up room in the same cell, so the longest sets the height. */}
          {text.captions.map((caption, i) => (
            <span
              key={i}
              className="invisible [grid-area:1/1]"
              aria-hidden="true"
            >
              {caption}
            </span>
          ))}
        </figcaption>
        <Button
          variant="outline"
          className="self-end bg-background @xl:self-auto"
          onClick={next}
        >
          {at === last ? (
            <>
              <RotateCcwIcon data-icon="inline-start" />
              {replay}
            </>
          ) : (
            <>
              {text.actions[at]}
              <ArrowRightIcon data-icon="inline-end" />
            </>
          )}
        </Button>
      </div>
    </figure>
  )
}
