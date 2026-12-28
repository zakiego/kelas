import type { ReactNode } from "react"
import { Label, Mouth, type Point } from "./scene-kit"

// The world the API scenes play in: a post room inside a coral reef. The server is an
// octopus who only knows what comes down the tube. A request and an answer travel in a
// brass capsule, and whoever sent it is a fish somewhere out in the water.

export const ink = {
  sea: "oklch(0.88 0.055 205)",
  far: "oklch(0.8 0.075 208)",
  deep: "oklch(0.7 0.085 212)",
  sand: "oklch(0.93 0.045 85)",
  dune: "oklch(0.86 0.06 80)",
  wall: "oklch(0.89 0.055 45)",
  shade: "oklch(0.82 0.08 42)",
  coral: "oklch(0.69 0.155 33)",
  dark: "oklch(0.28 0.055 300)",
  octo: "oklch(0.58 0.135 305)",
  octoLight: "oklch(0.78 0.085 305)",
  paper: "oklch(0.99 0.008 90)",
  gap: "oklch(0.8 0.025 300)",
  brass: "oklch(0.83 0.13 85)",
  glass: "oklch(0.96 0.02 205)",
  wood: "oklch(0.63 0.085 55)",
  plank: "oklch(0.5 0.075 50)",
  red: "oklch(0.6 0.19 27)",
  green: "oklch(0.62 0.13 155)",
  blue: "oklch(0.6 0.13 250)",
  grey: "oklch(0.62 0.03 250)",
}

export const at0 = ([x, y]: Point) => `translate(${x} ${y})`

export type Mood = "calm" | "happy" | "oh" | "sad"
const MOUTHS: Record<Mood, string> = {
  calm: "M-5 0Q0 3.500 5 0",
  happy: "M-7-1Q0 9 7-1Z",
  oh: "M-3 1A3 3.800 0 1 0 3 1A3 3.800 0 1 0-3 1Z",
  sad: "M-5 3Q0-2.500 5 3",
}
const Smile = ({ mood, delay }: { mood: Mood; delay?: number }) => (
  <Mouth
    shapes={MOUTHS}
    filled={["happy", "oh"]}
    mood={mood}
    delay={delay}
    line={ink.dark}
    width={2}
  />
)

// --- Places ---

const Weed = ({ s = 1 }: { s?: number }) => (
  <g transform={`scale(${s})`}>
    <path
      d="M0 0Q-10-16-1-30T0-60M9 0Q18-12 10-24T13-42"
      fill="none"
      stroke={ink.green}
      strokeWidth={6}
      strokeLinecap="round"
    />
  </g>
)

// Open water with the sea floor at `floor`.
export const Sea = ({
  w,
  h,
  floor,
  children,
}: {
  w: number
  h: number
  floor: number
  children?: ReactNode
}) => (
  <>
    <rect width={w} height={h} fill={ink.sea} />
    <path
      d={`M0 ${floor}V${floor * 0.62}Q${w * 0.08} ${floor * 0.36} ${w * 0.2} ${floor * 0.6}T${w * 0.42} ${floor * 0.64}T${w * 0.68} ${floor * 0.5}T${w} ${floor * 0.6}V${floor}Z`}
      fill={ink.far}
    />
    {children}
    <path
      d={`M0 ${h}V${floor}Q${w * 0.25} ${floor - 9} ${w * 0.5} ${floor + 1}T${w} ${floor - 2}V${h}Z`}
      fill={ink.sand}
    />
    <path
      d={`M${w * 0.1} ${floor + 16}h${w * 0.09}M${w * 0.6} ${floor + 20}h${w * 0.13}`}
      stroke={ink.dune}
      strokeWidth={4}
      strokeLinecap="round"
    />
  </>
)

export const Bubbles = ({ at }: { at: Point }) => (
  <g transform={at0(at)} fill="none" stroke={ink.paper} strokeWidth={2.2}>
    <circle r={6} />
    <circle cx={11} cy={-15} r={3.6} />
    <circle cx={-2} cy={-27} r={2.4} />
  </g>
)

// The post room, cut open: a coral wall with bumps on top, and a floor of planks.
export const Room = ({
  x,
  y,
  w,
  h,
}: {
  x: number
  y: number
  w: number
  h: number
}) => {
  const bumps = Math.round(w / 46)
  const step = w / bumps
  return (
    <>
      <path
        d={`M${x - 9} ${y + h}V${y + 4}${Array.from({ length: bumps }, () => `q${step / 2 + 18 / bumps / 2}-30 ${step + 18 / bumps} 0`).join("")}V${y + h}Z`}
        fill={ink.coral}
        stroke={ink.dark}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <rect x={x} y={y + 8} width={w} height={h - 8} fill={ink.wall} />
      <path
        d={`M${x} ${y + h - 13}H${x + w}`}
        stroke={ink.shade}
        strokeWidth={2}
      />
      <rect x={x} y={y + h - 12} width={w} height={12} fill={ink.plank} />
    </>
  )
}

export const Porthole = ({ children }: { children?: ReactNode }) => (
  <>
    <circle r={27} fill={ink.brass} stroke={ink.dark} strokeWidth={2.2} />
    <circle r={20} fill={ink.sea} stroke={ink.dark} strokeWidth={1.8} />
    {children}
    <path
      d="M-12-9Q-8-15 0-16"
      fill="none"
      stroke={ink.paper}
      strokeWidth={3}
      strokeLinecap="round"
    />
  </>
)

// Everything on it stands on 0,0.
export const Counter = ({ w, h = 52 }: { w: number; h?: number }) => (
  <>
    <rect
      x={-w / 2 + 8}
      width={w - 16}
      height={h}
      fill={ink.wood}
      stroke={ink.dark}
      strokeWidth={2.2}
    />
    <path
      d={`M${-w / 6} 11V${h - 1}M${w / 6} 11V${h - 1}`}
      stroke={ink.plank}
      strokeWidth={2}
    />
    <rect
      x={-w / 2}
      y={-4}
      width={w}
      height={13}
      rx={4}
      fill={ink.plank}
      stroke={ink.dark}
      strokeWidth={2.2}
    />
  </>
)

// A glass tube along a path. What rides in it is drawn between the two halves.
export const Tube = ({ d, children }: { d: string; children?: ReactNode }) => (
  <>
    {(
      [
        [ink.dark, 45],
        [ink.glass, 40.5],
      ] as const
    ).map(([stroke, width]) => (
      <path
        key={stroke}
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={width}
        strokeLinejoin="round"
      />
    ))}
    {children}
  </>
)
// The brass ring at an end of the tube, across at 0,0.
export const Ring = () => (
  <rect
    x={-28}
    y={-7}
    width={56}
    height={14}
    rx={4}
    fill={ink.brass}
    stroke={ink.dark}
    strokeWidth={2.2}
  />
)

// --- What travels ---

// Fits in the tube upright: 28 wide and 46 tall, around 0,0.
export const Capsule = ({
  color = ink.brass,
  empty,
}: {
  color?: string
  empty?: boolean
}) => (
  <>
    <rect
      x={-13}
      y={-22}
      width={26}
      height={44}
      rx={11}
      fill={ink.glass}
      stroke={ink.dark}
      strokeWidth={2.2}
    />
    {!empty && (
      <>
        <rect x={-7} y={-11} width={14} height={22} rx={2} fill={ink.paper} />
        <path
          d="M-4-5H4M-4 0H4M-4 5H1"
          stroke={ink.dark}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      </>
    )}
    {[1, -1].map((side) => (
      <path
        key={side}
        d="M-13-11Q-13-22 0-22T13-11Z"
        transform={`scale(1 ${side})`}
        fill={color}
        stroke={ink.dark}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
    ))}
  </>
)

// A sheet of paper with lines of text on it, around 0,0. A line can be a color bar for
// something that nobody has to read.
export const Sheet = ({
  w,
  lines,
  color,
}: {
  w: number
  lines: readonly string[]
  // Of the first line, when it's what to look at.
  color?: string
}) => {
  const h = lines.length * 17 + 11
  return (
    <>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={4}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={2}
      />
      {lines.map((line, i) => (
        <Label
          key={i}
          at={[0, -h / 2 + 18 + i * 17]}
          size={12.5}
          fill={i === 0 && color ? color : ink.dark}
          mono
        >
          {line}
        </Label>
      ))}
    </>
  )
}

export const Coin = () => (
  <>
    <circle r={8.5} fill={ink.brass} stroke={ink.dark} strokeWidth={2} />
    <circle r={4.6} fill="none" stroke={ink.dark} strokeWidth={1.4} />
  </>
)

// A round stamp with a status on it.
export const Stamp = ({
  color,
  children,
}: {
  color: string
  children: string
}) => (
  <g transform="rotate(-9)">
    <rect
      x={-25}
      y={-14}
      width={50}
      height={28}
      rx={6}
      fill={ink.paper}
      stroke={color}
      strokeWidth={3.4}
    />
    <Label at={[0, 6]} size={17} fill={color} mono>
      {children}
    </Label>
  </g>
)

// --- Who's there ---

// An arm of the octopus, from the body to where it holds something. It draws in front
// of the counter or behind it, wherever it's put.
export const Tentacle = ({
  from,
  to,
  bend = 26,
}: {
  from: Point
  to: Point
  // How far it hangs down in between.
  bend?: number
}) => {
  const d = `M${from.join(" ")}Q${(from[0] + to[0]) / 2} ${Math.max(from[1], to[1]) + bend} ${to.join(" ")}`
  return (
    <>
      {(
        [
          [ink.dark, 15.5],
          [ink.octo, 11.5],
        ] as const
      ).map(([stroke, width]) => (
        <path
          key={stroke}
          d={d}
          fill="none"
          stroke={stroke}
          strokeWidth={width}
          strokeLinecap="round"
        />
      ))}
      <circle cx={to[0]} cy={to[1]} r={2.4} fill={ink.octoLight} />
    </>
  )
}

// The clerk, about 92 tall, with a cap. Usually behind a counter.
export const Octo = ({
  mood = "calm",
  eyes = [0, 0],
  delay,
}: {
  mood?: Mood
  // Where it looks, both from -1 to 1.
  eyes?: Point
  delay?: number
}) => (
  <>
    <path
      d="M-34 6Q-30-14-37-34Q-44-82 0-84T37-34Q30-14 34 6Z"
      fill={ink.octo}
      stroke={ink.dark}
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
    <path
      d="M22-66Q31-58 31-44"
      fill="none"
      stroke={ink.octoLight}
      strokeWidth={5}
      strokeLinecap="round"
    />
    {[-14, 14].map((x) => (
      <g key={x}>
        <circle
          cx={x}
          cy={-40}
          r={10.5}
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <g
          style={{
            translate: `${eyes[0] * 4.5}px ${eyes[1] * 4.5}px`,
            transition: `translate 300ms ease ${delay ?? 0}ms`,
          }}
        >
          <circle cx={x} cy={-40} r={5} fill={ink.dark} />
        </g>
      </g>
    ))}
    <g transform="translate(0 -18)">
      <Smile mood={mood} delay={delay} />
    </g>
    {/* A clerk's cap. */}
    <path
      d="M-24-72Q-24-94 0-94T24-72Z"
      fill={ink.coral}
      stroke={ink.dark}
      strokeWidth={2.2}
    />
    <path
      d="M-31-70H31"
      stroke={ink.dark}
      strokeWidth={7.5}
      strokeLinecap="round"
    />
  </>
)

// A customer, about 64 long, that looks to the right. `turn` makes it look left.
export const Fish = ({
  color,
  mood = "calm",
  turn,
  delay,
}: {
  color: string
  mood?: Mood
  turn?: boolean
  delay?: number
}) => (
  <g transform={turn ? "scale(-1 1)" : undefined}>
    <path
      d="M-20 0L-40-15Q-34 0-40 15Z"
      fill={color}
      stroke={ink.dark}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    <path
      d="M-8-18Q2-32 14-17Z"
      fill={color}
      stroke={ink.dark}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    <ellipse rx={28} ry={20} fill={color} stroke={ink.dark} strokeWidth={2.2} />
    <path
      d="M-10-9Q-4 0-10 9"
      fill="none"
      stroke={ink.dark}
      strokeWidth={2}
      strokeLinecap="round"
      opacity={0.55}
    />
    <circle
      cx={11}
      cy={-6}
      r={6.5}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <circle cx={13} cy={-6} r={3} fill={ink.dark} />
    <g transform="translate(15 7) scale(0.75)">
      <Smile mood={mood} delay={delay} />
    </g>
  </g>
)

// Someone who doesn't use the form: long, grey, with teeth. Looks to the right.
export const Pike = ({
  turn,
  happy = true,
}: {
  turn?: boolean
  happy?: boolean
}) => (
  <g transform={turn ? "scale(-1 1)" : undefined}>
    <path
      d="M-38 0L-58-15Q-52 0-58 15Z"
      fill={ink.grey}
      stroke={ink.dark}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    <path
      d="M-42 0Q-24-20 8-17Q34-15 50 0Q34 13 8 15Q-24 19-42 0Z"
      fill={ink.grey}
      stroke={ink.dark}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    <path
      d={happy ? "M50 0Q34 5 20 3L24 9 28 4 33 9 37 3Z" : "M46 4Q34 1 22 6"}
      fill={happy ? ink.paper : "none"}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    <circle
      cx={18}
      cy={-6}
      r={5.6}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <circle cx={20} cy={-5.5} r={2.6} fill={ink.dark} />
    <path
      d="M11-14L25-10"
      stroke={ink.dark}
      strokeWidth={2.8}
      strokeLinecap="round"
    />
  </g>
)

export { Weed }
