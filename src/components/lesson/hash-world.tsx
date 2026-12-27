import type { ReactNode } from "react"
import { sha256 } from "@/lib/sha256"
import { Label, Move, type Point } from "./scene-kit"

// The world the hashing scenes play in: a teal room with a cream counter, where
// texts are paper creatures and a hash is the print of their finger.

export const ink = {
  wall: "oklch(0.45 0.075 192)",
  deep: "oklch(0.35 0.06 195)",
  shade: "oklch(0.4 0.068 193)",
  cream: "oklch(0.94 0.035 88)",
  edge: "oklch(0.86 0.045 85)",
  paper: "oklch(0.985 0.012 88)",
  dark: "oklch(0.27 0.045 200)",
  coral: "oklch(0.7 0.155 35)",
  rust: "oklch(0.55 0.155 33)",
  sun: "oklch(0.84 0.13 85)",
  mint: "oklch(0.85 0.07 175)",
  light: "oklch(0.96 0.02 180)",
}

// SHA-256 of 500,000 characters: "Once upon a time " over and over, cut off there.
// Written down because hashing that much text on a phone takes a moment.
const BOOK = "f12348810d780983c54ac903afbba22cb75dbbec95b452aa83dd116d103db507"
export const TEXTS = {
  hi: sha256("hi"),
  sentence: sha256("a whole sentence of text"),
  book: BOOK,
}

export const short = (hash: string) => `${hash.slice(0, 8)}…`

const RINGS = [5, 9, 13, 17, 20]
// The second color of a print. The end of the hash picks one.
const SOFT = [ink.rust, "oklch(0.6 0.12 75)", "oklch(0.5 0.15 325)", ink.wall]

// A hash as a fingerprint. Each of its 64 characters is one ridge, longer and darker
// for a higher value, so equal hashes look equal and any other hash looks different.
export function Print({
  hash,
  size = 1,
  dark = ink.dark,
  soft = SOFT[parseInt(hash.slice(-2), 16) % SOFT.length],
}: {
  hash: string
  size?: number
  dark?: string
  soft?: string
}) {
  const paths = { long: "", short: "" }
  const values = [...hash].map((c) => parseInt(c, 16))
  // The inner rings lean to one side, like the loop in a real print. Which side, how
  // far and how round it is all come from the hash too.
  const lean = (values[1] / 16) * Math.PI * 2
  const step = 0.5 + (values[2] / 15) * 1.5
  const round = 0.74 + (values[3] / 15) * 0.24
  let i = 0
  RINGS.forEach((ridges, ring) => {
    const r = 4.5 + ring * 5.4
    const off = (RINGS.length - 1 - ring) * step
    const spot = (a: number) =>
      [
        (Math.cos(a) * r + Math.cos(lean) * off) * round,
        Math.sin(a) * r + Math.sin(lean) * off,
      ]
        .map((n) => n.toFixed(1))
        .join(" ")
    const slot = (Math.PI * 2) / ridges
    for (let n = 0; n < ridges; n++) {
      const v = values[i++]
      const from = n * slot + ring * 0.9
      const to = from + slot * (0.03 + (v / 15) * 0.72)
      paths[v > 7 ? "long" : "short"] +=
        `M${spot(from)}A${(r * round).toFixed(1)} ${r.toFixed(1)} 0 0 1 ${spot(to)}`
    }
  })
  const tilt = ((values[0] / 15 - 0.5) * 80).toFixed(1)
  return (
    <g
      transform={`rotate(${tilt}) scale(${size})`}
      fill="none"
      strokeWidth={3.2}
      strokeLinecap="round"
    >
      <path d={paths.short} stroke={soft} />
      <path d={paths.long} stroke={dark} />
    </g>
  )
}

// The small card a print goes on, always the same size: 88 wide, 84 tall.
export function PrintCard({
  hash,
  show,
  delay = 0,
  note,
}: {
  hash: string
  show: boolean
  delay?: number
  note?: string
}) {
  return (
    <>
      <rect x={-44} y={-40} width={88} height={84} rx={6} fill={ink.edge} />
      <rect x={-44} y={-42} width={88} height={84} rx={6} fill={ink.paper} />
      <Move to={[0, 0]} show={show} delay={delay}>
        <g transform={`translate(0 ${note ? -17 : -12})`}>
          <Print hash={hash} size={note ? 0.76 : 0.92} />
        </g>
        <Label at={[0, note ? 20 : 33]} size={11.5} fill={ink.dark} mono>
          {short(hash)}
        </Label>
        {note && (
          <Label at={[0, 34]} size={11} fill={ink.dark}>
            {note}
          </Label>
        )}
      </Move>
    </>
  )
}

type Mood = "smile" | "sad"
const mouths: Record<Mood, string> = {
  smile: "M-4 5Q0 9 4 5",

  sad: "M-4 8Q0 4 4 8",
}
export const Face = ({
  size = 1,
  mood = "smile",
}: {
  size?: number
  mood?: Mood
}) => (
  <g transform={`scale(${size})`}>
    <circle cx={-6} r={2.4} fill={ink.dark} />
    <circle cx={6} r={2.4} fill={ink.dark} />
    <path
      d={mouths[mood]}
      fill="none"
      stroke={ink.dark}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </g>
)

// Feet on the floor at 0,0, so a body stands on top of them.
const LEG = 10
const Legs = ({ apart }: { apart: number }) => (
  <path
    d={`M${-apart} ${-LEG - 1}V-1.5h-4M${apart} ${-LEG - 1}V-1.5h4`}
    fill="none"
    stroke={ink.dark}
    strokeWidth={2.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
)

// A piece of paper on legs. Its text is written by whoever draws it.
export function Paper({
  w,
  h,
  face,
  children,
}: {
  w: number
  h: number
  // Where the face goes, measured up from the bottom edge, and how big.
  face: readonly [up: number, size: number]
  children?: ReactNode
}) {
  const x = w / 2
  const fold = Math.min(12, h * 0.24)
  return (
    <>
      <Legs apart={w * 0.22} />
      <g transform={`translate(0 ${-LEG})`}>
        <path
          d={`M${-x} 0V${-h}H${x - fold}L${x} ${fold - h}V0Z`}
          fill={ink.paper}
        />
        <path d={`M${x - fold} ${-h}V${fold - h}H${x}Z`} fill={ink.mint} />
        <g transform={`translate(0 ${-face[0]})`}>
          <Face size={face[1]} />
        </g>
        {children}
      </g>
    </>
  )
}

export const Book = ({ name }: { name: readonly string[] }) => (
  <>
    <Legs apart={28} />
    <g transform={`translate(0 ${-LEG})`}>
      <rect x={-44} y={-190} width={106} height={190} rx={5} fill={ink.paper} />
      <path
        d="M50-186V-4M54-186V-4M58-186V-4"
        stroke={ink.mint}
        strokeWidth={1.2}
      />
      <rect x={-54} y={-194} width={100} height={194} rx={5} fill={ink.coral} />
      <path
        d="M-49-194H-41V0H-49A5 5 0 0 1-54-5V-189A5 5 0 0 1-49-194Z"
        fill={ink.rust}
      />
      <g transform="translate(3 -84)">
        <Face size={1.6} />
      </g>
      {name.map((line, i) => (
        <Label key={line} at={[3, -44 + i * 15]} size={12.5} fill={ink.dark}>
          {line}
        </Label>
      ))}
    </g>
  </>
)

// An arm from a shoulder at 0,0 to a card below. One finger touches it at `to`.
export const Arm = ({ to: [x, y] }: { to: Point }) => (
  <g stroke={ink.dark} strokeLinecap="round" fill="none">
    <circle r={3} strokeWidth={3} fill={ink.dark} />
    <path
      d={`M0 0Q${Math.max(x, 0) + 14} ${y * 0.35} ${x + 6} ${y - 21}`}
      strokeWidth={5}
    />
    <path d={`M${x} ${y - 19}V${y - 3.5}`} strokeWidth={6.5} />
    <path d={`M${x + 1} ${y - 20}H${x + 9}`} strokeWidth={8} />
    <path
      d={`M${x + 6.5} ${y - 18}V${y - 14.5}M${x + 11} ${y - 19}V${y - 16.5}`}
      strokeWidth={5.5}
    />
  </g>
)

// One letter as a creature, sitting on 0,0. 26 wide and 32 tall.
export const LetterBuddy = ({
  letter,
  fill,
}: {
  letter: string
  fill: string
}) => (
  <>
    <path d="M-13 0V-19A13 13 0 0 1 13-19V0Z" fill={fill} />
    {[-5, 5].map((x) => (
      <g key={x}>
        <circle cx={x} cy={-21} r={3.6} fill={ink.paper} />
        <circle cx={x + 0.5} cy={-20.5} r={1.8} fill={ink.dark} />
      </g>
    ))}
    <Label at={[0, -4]} size={15} fill={ink.dark} mono>
      {letter}
    </Label>
  </>
)

// An arrow drawn as a line, so a still picture shows the way something went.
export function Arrow({
  d,
  tip,
  turn,
  show,
  delay = 0,
  fill = ink.sun,
  dashed,
}: {
  d: string
  tip: Point
  turn: number
  show: boolean
  delay?: number
  fill?: string
  dashed?: boolean
}) {
  return (
    <Move to={[0, 0]} show={show} delay={show ? delay : 0}>
      <path
        d={d}
        fill="none"
        stroke={fill}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={dashed ? "0.1 7" : undefined}
      />
      <path
        d="M-7-6.500 4 0-7 6.500Z"
        transform={`translate(${tip.join(" ")}) rotate(${turn})`}
        fill={fill}
        stroke={fill}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Move>
  )
}

const signs = {
  same: "M-5-3.500H5M-5 3.500H5",
  different: "M-5-3.500H5M-5 3.500H5M3.500-8-3.500 8",
  no: "M-4.500-4.500 4.500 4.500M4.500-4.500-4.500 4.500",
}
export const Sign = ({ kind }: { kind: keyof typeof signs }) => (
  <>
    <circle r={13} fill={kind === "same" ? ink.dark : ink.rust} />
    <path
      d={signs[kind]}
      fill="none"
      stroke={ink.paper}
      strokeWidth={2.6}
      strokeLinecap="round"
    />
  </>
)

// The room: a wall and a counter from `floor` down.
export const Room = ({
  w,
  h,
  floor,
}: {
  w: number
  h: number
  floor: number
}) => (
  <>
    <rect width={w} height={h} fill={ink.wall} />
    <rect y={floor} width={w} height={h - floor} fill={ink.cream} />
    <rect y={floor} width={w} height={4} fill={ink.edge} />
  </>
)
