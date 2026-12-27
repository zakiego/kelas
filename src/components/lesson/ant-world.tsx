import type { ReactNode } from "react"
import { Label, Move, type Point } from "./scene-kit"

// The world the algorithm scenes play in: inside an ant hill at night, cut open so you
// can look in. Every look is one step, and a step is something an ant really does.

export const ink = {
  soil: "oklch(0.36 0.075 272)",
  deep: "oklch(0.3 0.07 274)",
  stone: "oklch(0.44 0.07 272)",
  gray: "oklch(0.7 0.02 260)",
  room: "oklch(0.93 0.04 88)",
  back: "oklch(0.87 0.055 84)",
  floor: "oklch(0.74 0.075 70)",
  ant: "oklch(0.56 0.15 38)",
  shell: "oklch(0.47 0.14 34)",
  dark: "oklch(0.25 0.05 280)",
  white: "oklch(0.99 0.005 90)",
  clay: "oklch(0.68 0.1 48)",
  rim: "oklch(0.58 0.1 42)",
  amber: "oklch(0.82 0.16 78)",
  leaf: "oklch(0.62 0.13 150)",
  sky: "oklch(0.72 0.09 235)",
  pink: "oklch(0.72 0.14 5)",
  pale: "oklch(0.94 0.03 280)",
  red: "oklch(0.58 0.19 25)",
}

export const at0 = ([x, y]: Point) => `translate(${x} ${y})`

export type Mood = "calm" | "happy" | "sad"
const MOUTHS: Record<Mood, string> = {
  calm: "M17-16h6",
  happy: "M15-18q4 5 8 0",
  sad: "M16-14q4-4 8 0",
}

// An ant that looks to the right. Her feet are on 0,0 and she's about 60 wide.
export function Ant({
  mood = "calm",
  helmet,
  left,
  color = ink.ant,
  holds,
}: {
  mood?: Mood
  // The one the story is about.
  helmet?: boolean
  left?: boolean
  color?: string
  // Drawn around 0,0, over her back.
  holds?: ReactNode
}) {
  return (
    <>
      <ellipse cx={-3} rx={27} ry={3.5} fill={ink.dark} opacity={0.18} />
      <g transform={left ? "scale(-1 1)" : undefined}>
        <path
          d="M-8-13-16 0M-2-11-4 0M5-13 12 0"
          fill="none"
          stroke={ink.dark}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <ellipse
          cx={-21}
          cy={-18}
          rx={15}
          ry={11.5}
          fill={color}
          transform="rotate(12 -21 -18)"
        />
        <path
          d="M-23-29Q-17-18-22-7M-31-27Q-26-18-31-10"
          fill="none"
          stroke={ink.dark}
          strokeWidth={2}
          opacity={0.3}
        />
        <ellipse cx={-2} cy={-16} rx={8.5} ry={7} fill={color} />
        <path
          d="M10-34Q9-45 17-49M18-35Q22-45 30-44"
          fill="none"
          stroke={ink.dark}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        <circle cx={14} cy={-24} r={12.5} fill={color} />
        {helmet && (
          <>
            <path d="M1-28A13 13 0 0 1 27-28Z" fill={ink.amber} />
            <path
              d="M-1-28H30"
              stroke={ink.dark}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
            <circle cx={24} cy={-34} r={3.6} fill={ink.white} />
          </>
        )}
        <circle cx={18} cy={-23} r={4.6} fill={ink.white} />
        <circle cx={19.5} cy={-22.5} r={2.3} fill={ink.dark} />
        <path
          d={MOUTHS[mood]}
          fill="none"
          stroke={ink.dark}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      </g>
      {holds}
    </>
  )
}

// Soil with a few stones and roots in it. The same places every time.
export const Soil = ({ w, h }: { w: number; h: number }) => (
  <>
    <rect width={w} height={h} fill={ink.soil} />
    {Array.from({ length: Math.round((w * h) / 5200) }, (_, i) => (
      <ellipse
        key={i}
        cx={(i * 97 + 23) % w}
        cy={(i * 61 + 14) % h}
        rx={3 + ((i * 7) % 5)}
        ry={2 + ((i * 3) % 3)}
        fill={i % 3 ? ink.stone : ink.deep}
      />
    ))}
  </>
)

// A room the ants dug, with a floor. Not quite straight, because it was dug.
export const Room = ({
  x,
  y,
  w,
  h,
  floor = 12,
}: {
  x: number
  y: number
  w: number
  h: number
  floor?: number
}) => {
  // A small one has no room for a wavy ceiling.
  const small = w < 90
  const r = small ? 11 : Math.min(26, h / 2.4)
  const shape = small
    ? `M${r} 0H${w - r}Q${w} 0 ${w} ${r}V${h - r}Q${w} ${h} ${w - r} ${h}H${r}Q0 ${h} 0 ${h - r}V${r}Q0 0 ${r} 0Z`
    : `M${r} 3Q${w / 3} -4 ${w / 2} 2T${w - r} 1Q${w + 2} 0 ${w} ${r}Q${w - 3} ${h / 2} ${w} ${h - r / 2}Q${w} ${h} ${w - r / 2} ${h}H${r / 2}Q0 ${h} 0 ${h - r / 2}Q3 ${h / 2} 0 ${r}Q-1 4 ${r} 3Z`
  return (
    <g transform={at0([x, y])}>
      <path d={shape} fill={ink.deep} transform="translate(0 -4)" />
      <path d={shape} fill={ink.room} />
      <path
        d={`M1 ${h - floor}H${w - 1}V${h - r / 2}Q${w} ${h} ${w - r / 2} ${h}H${r / 2}Q0 ${h} 1 ${h - r / 2}Z`}
        fill={ink.floor}
      />
    </g>
  )
}

export type Inside = "leaf" | "seed" | "stone" | "honey"

export const Thing = ({ is }: { is: Inside }) => {
  switch (is) {
    case "leaf":
      return (
        <>
          <path d="M-8 5Q-9-9 9-9 8 7-8 5Z" fill={ink.leaf} />
          <path d="M-8 6 4-5" stroke={ink.dark} strokeWidth={1.4} />
        </>
      )
    case "seed":
      return (
        <ellipse
          rx={5}
          ry={8}
          fill={ink.shell}
          transform="rotate(35)"
          stroke={ink.dark}
          strokeWidth={1.2}
        />
      )
    case "stone":
      return (
        <path
          d="M-9 5Q-10-4-2-7T9-1 8 5Z"
          fill={ink.gray}
          stroke={ink.dark}
          strokeWidth={1.2}
        />
      )
    case "honey":
      return (
        <>
          <path
            d="M0-12Q9 0 8 4A8 7 0 0 1-8 4Q-9 0 0-12Z"
            fill={ink.amber}
            stroke={ink.dark}
            strokeWidth={1.4}
          />
          <path
            d="M-4 3Q-4 6-1 7"
            fill="none"
            stroke={ink.white}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        </>
      )
  }
}

// A clay pot, 30 wide and 32 tall with its lid on. It stands on 0,0. Nobody can see
// what's in it before it's open.
export const Pot = ({
  open,
  delay = 0,
  children,
}: {
  open: boolean
  delay?: number
  // What comes out when it's open, around 0,0.
  children?: ReactNode
}) => (
  <>
    <Move
      to={open ? [0, -39] : [0, -18]}
      show={open}
      scale={open ? 1 : 0.5}
      delay={delay}
      ease="pop"
    >
      {children}
    </Move>
    <path
      d="M-11-25Q-17-14-13-4-11 0-7 0H7Q11 0 13-4 17-14 11-25Z"
      fill={ink.clay}
    />
    <path
      d="M-14-15Q0-10 14-15"
      fill="none"
      stroke={ink.rim}
      strokeWidth={2.4}
    />
    <rect x={-12} y={-28} width={24} height={5} rx={2.5} fill={ink.rim} />
    <Move
      to={open ? [17, -31] : [0, -30]}
      turn={open ? 58 : 0}
      delay={delay}
      ms={350}
    >
      <rect x={-13} y={-3} width={26} height={5} rx={2.5} fill={ink.dark} />
      <circle cy={-5} r={3} fill={ink.dark} />
    </Move>
  </>
)

// A wooden sign that hangs from the ceiling. 0,0 is the middle of its top.
export const Sign = ({
  w = 92,
  children,
  small,
}: {
  w?: number
  children: ReactNode
  small?: ReactNode
}) => (
  <>
    <path
      d={`M${-w / 3}-14V2M${w / 3}-14V2`}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <rect
      x={-w / 2}
      width={w}
      height={small ? 40 : 28}
      rx={5}
      fill={ink.dark}
    />
    <Label at={[0, 19.5]} size={15} fill={ink.amber}>
      {children}
    </Label>
    {small && (
      <Label at={[0, 33.5]} size={11.5} fill={ink.pale}>
        {small}
      </Label>
    )}
  </>
)

// Shows one of a few texts, the one whose turn it is.
export const Turns = ({
  at,
  of,
  delay = 0,
}: {
  at: number
  of: readonly string[]
  delay?: number
}) =>
  of.map((text, i) => (
    <tspan
      key={i}
      x={0}
      style={{
        opacity: i === at ? 1 : 0,
        transition: `opacity 160ms ease ${i === at ? delay : 0}ms`,
      }}
    >
      {text}
    </tspan>
  ))

// What someone says or looks for. 0,0 is the tip of its tail.
export const Bubble = ({
  w,
  h = 28,
  tail = 0,
  children,
}: {
  w: number
  h?: number
  // How far the bubble's middle is from its tail.
  tail?: number
  children: ReactNode
}) => (
  <>
    <path d="M-6-11 0 0 6-11Z" fill={ink.white} stroke={ink.dark} />
    <rect
      x={tail - w / 2}
      y={-10 - h}
      width={w}
      height={h}
      rx={Math.min(14, h / 2)}
      fill={ink.white}
      stroke={ink.dark}
    />
    <path d="M-5-11H5" stroke={ink.white} strokeWidth={2} />
    <g transform={at0([tail, -10 - h / 2])}>{children}</g>
  </>
)

// A name on a string, around someone's neck or on a hook. 0,0 is where it hangs.
export const Tag = ({ name, on }: { name: string; on?: boolean }) => {
  const w = name.length * 7 + 11
  return (
    <>
      <rect
        x={-w / 2}
        width={w}
        height={17}
        rx={4}
        fill={ink.white}
        stroke={ink.dark}
        strokeWidth={1.4}
      />
      <Move to={[0, 0]} show={!!on}>
        <rect
          x={-w / 2}
          width={w}
          height={17}
          rx={4}
          fill={ink.amber}
          stroke={ink.dark}
          strokeWidth={2}
        />
      </Move>
      <Label at={[0, 12.5]} size={11.5} fill={ink.dark} mono>
        {name}
      </Label>
    </>
  )
}
