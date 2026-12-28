import type { ReactNode } from "react"
import { Label, Move, type Point } from "./scene-kit"

// The world the Go scenes play in: a small harbor in the path's own blue. The work is
// done by pelicans, and what they carry are crates. A name from the code stands on what
// it names, in the code font.

export const ink = {
  sky: "oklch(0.93 0.032 225)",
  sun: "oklch(0.97 0.04 95)",
  far: "oklch(0.85 0.045 226)",
  sea: "oklch(0.62 0.095 230)",
  wave: "oklch(0.72 0.08 227)",
  quay: "oklch(0.86 0.022 85)",
  edge: "oklch(0.72 0.03 78)",
  stone: "oklch(0.79 0.026 80)",
  wood: "oklch(0.7 0.085 65)",
  plank: "oklch(0.55 0.08 55)",
  dark: "oklch(0.27 0.04 245)",
  paper: "oklch(0.99 0.006 220)",
  wing: "oklch(0.86 0.022 232)",
  beak: "oklch(0.74 0.16 58)",
  pouch: "oklch(0.86 0.11 75)",
  red: "oklch(0.6 0.19 28)",
  blue: "oklch(0.56 0.15 256)",
  green: "oklch(0.6 0.13 155)",
  gold: "oklch(0.84 0.155 90)",
  pink: "oklch(0.64 0.17 354)",
  plum: "oklch(0.5 0.13 330)",
  gray: "oklch(0.74 0.014 240)",
  rope: "oklch(0.62 0.09 70)",
  night: "oklch(0.36 0.06 250)",
}

// Sky, a strip of sea with a ship far away, and the quay from `quay` down.
export function Harbor({
  w,
  h,
  quay,
  ship = 0.8,
  sun = 0.14,
}: {
  w: number
  h: number
  quay: number
  // Where the ship on the horizon is, from 0 to 1.
  ship?: number
  sun?: number
}) {
  const sea = quay - 46
  const joints: string[] = []
  for (let row = 0; quay + 16 + row * 30 < h; row++)
    for (let i = 0; i * 92 < w + 92; i++)
      joints.push(`M${i * 92 - (row % 2) * 46 + 20} ${quay + 16 + row * 30}v30`)
  return (
    <>
      <rect width={w} height={h} fill={ink.sky} />
      <circle cx={w * sun} cy={sea - 44} r={17} fill={ink.sun} />
      <g transform={`translate(${w * ship} ${sea})`} fill={ink.far}>
        <path d="M-34 0L-28-11H26L34 0Z" />
        <path d="M-14-11V-25H4V-11ZM8-11V-19H18V-11Z" />
      </g>
      <rect y={sea} width={w} height={46} fill={ink.sea} />
      <path
        d={Array.from(
          { length: Math.ceil(w / 80) },
          (_, i) =>
            `M${i * 80 + 12} ${sea + 14}q8-6 16 0t16 0M${i * 80 + 48} ${sea + 31}q7-5 14 0t14 0`
        ).join("")}
        fill="none"
        stroke={ink.wave}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <rect y={quay} width={w} height={h - quay} fill={ink.quay} />
      <path d={joints.join("")} stroke={ink.stone} strokeWidth={2} />
      <path
        d={Array.from(
          { length: Math.ceil((h - quay - 16) / 30) },
          (_, i) => `M0 ${quay + 16 + i * 30}H${w}`
        ).join("")}
        stroke={ink.stone}
        strokeWidth={2}
      />
      <rect y={quay} width={w} height={9} fill={ink.edge} />
    </>
  )
}

export type Mood = "calm" | "happy" | "oh"

// Stands on 0,0, looks right and is about 78 tall. What it holds hangs from the tip of
// the beak, and is drawn around 0,0.
export function Pelican({
  cap,
  mood = "calm",
  left,
  holds,
  wing = 0,
  thinks,
  delay = 0,
}: {
  // The color of the cap, to tell them apart.
  cap: string
  mood?: Mood
  // Looks the other way.
  left?: boolean
  holds?: ReactNode
  // How far the wing is up, in degrees.
  wing?: number
  // On the cap, readable whichever way it looks.
  thinks?: ReactNode
  delay?: number
}) {
  const s = left ? -1 : 1
  return (
    <>
      <ellipse rx={24} ry={4} fill={ink.dark} opacity={0.18} />
      <g transform={`scale(${s} 1)`}>
        <path
          d="M-5-16V0M-5 0h9M7-16V0M7 0h9"
          stroke={ink.beak}
          strokeWidth={3.2}
          strokeLinecap="round"
        />
        <path d="M-14-34L-34-30-15-22Z" fill={ink.wing} />
        <path
          d="M6-40C14-46 8-58 10-66"
          fill="none"
          stroke={ink.paper}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <ellipse cx={0} cy={-31} rx={21} ry={17} fill={ink.paper} />
        <path d="M19-66L62-58Q46-36 27-48 19-54 19-60Z" fill={ink.pouch} />
        <path d="M18-71L64-59 62-56 18-62Z" fill={ink.beak} />
        <circle cx={12} cy={-67} r={10} fill={ink.paper} />
        <path d="M2-70C1-81 22-82 22-71Z" fill={cap} />
        <path d="M20-73h7" stroke={cap} strokeWidth={4} strokeLinecap="round" />
        {mood === "happy" ? (
          <path
            d="M10.500-65.500q2.500-3.500 5 0"
            fill="none"
            stroke={ink.dark}
            strokeWidth={1.9}
            strokeLinecap="round"
          />
        ) : (
          <>
            <circle
              cx={13.5}
              cy={-66}
              r={mood === "oh" ? 2.9 : 2}
              fill={ink.dark}
            />
            {mood === "oh" && (
              <circle cx={14.3} cy={-66.8} r={1} fill={ink.paper} />
            )}
          </>
        )}
        <Move to={[-3, -36]} turn={-wing} ms={350} delay={delay}>
          <path d="M8-5C2-9-16-5-21 9-10 13 6 12 11 3Z" fill={ink.wing} />
        </Move>
      </g>
      {holds && (
        <g transform={`translate(${58 * s} -50)`}>
          <path d="M0-7V0" stroke={ink.dark} strokeWidth={1.8} />
          {holds}
        </g>
      )}
      {thinks}
    </>
  )
}

// A wooden crate around 0,0, 38 wide. Paint covers the planks.
export const Crate = ({
  name,
  paint,
  size = 14,
}: {
  name?: string | number
  paint?: string
  size?: number
}) => (
  <>
    <rect
      x={-19}
      y={-17}
      width={38}
      height={34}
      rx={2.5}
      fill={ink.wood}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <path d="M-18-6H18M-18 6H18" stroke={ink.plank} strokeWidth={1.6} />
    <rect
      x={-18}
      y={-16}
      width={36}
      height={32}
      rx={1.8}
      fill={paint ?? ink.wood}
      style={{
        opacity: paint ? 1 : 0,
        transition: "opacity 300ms ease, fill 300ms ease",
      }}
    />
    {name !== undefined && (
      <>
        <rect
          x={-15}
          y={-9}
          width={30}
          height={18}
          rx={2}
          fill={ink.paper}
          opacity={0.94}
        />
        <Label at={[0, size * 0.35]} size={size} fill={ink.dark} mono>
          {name}
        </Label>
      </>
    )}
  </>
)

// A name from the code on a little board.
export const Board = ({
  children,
  w,
  fill = ink.dark,
  size = 14,
}: {
  children: ReactNode
  w: number
  fill?: string
  size?: number
}) => (
  <>
    <rect x={-w / 2} y={-12} width={w} height={24} rx={5} fill={fill} />
    <Label at={[0, 5]} size={size} fill={ink.paper} mono>
      {children}
    </Label>
  </>
)

// The line of code the picture is about, on a strip of paper around 0,0.
export const Strip = ({
  w,
  lines,
  size = 14,
}: {
  w: number
  lines: readonly string[]
  size?: number
}) => {
  const h = lines.length * 20 + 14
  return (
    <>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={6}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      {lines.map((line, i) => (
        <Label
          key={i}
          at={[0, -h / 2 + 22 + i * 20]}
          size={size}
          fill={ink.dark}
          mono
        >
          {line}
        </Label>
      ))}
    </>
  )
}

export const Flag = ({ ok }: { ok: boolean }) => (
  <>
    <path
      d="M0 2V-36"
      stroke={ink.dark}
      strokeWidth={2.6}
      strokeLinecap="round"
    />
    <path
      d="M1-36H31L23-26 31-16H1Z"
      fill={ok ? ink.green : ink.red}
      stroke={ink.dark}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
    <path
      d={ok ? "M7-26l4 4 8-8" : "M8-31l9 10M17-31l-9 10"}
      fill="none"
      stroke={ink.paper}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
)

// A little boat that floats on 0,0, about 96 long. `tank` is how full its tank is, from 0
// to 1.
export function Boat({
  name,
  color,
  tank,
  ghost,
}: {
  name: string
  color: string
  tank?: number
  ghost?: boolean
}) {
  return (
    <g opacity={ghost ? 0.72 : 1}>
      <path
        d="M-14-22V-46H14V-22Z"
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={1.8}
        strokeDasharray={ghost ? "4 4" : undefined}
      />
      <rect x={-8} y={-40} width={16} height={9} rx={1.5} fill={ink.sky} />
      <path
        d="M-48-22H50L38 4H-36Z"
        fill={color}
        stroke={ink.dark}
        strokeWidth={1.8}
        strokeLinejoin="round"
        strokeDasharray={ghost ? "5 4" : undefined}
      />
      <Label at={[0, -4]} size={13.5} fill={ghost ? ink.dark : ink.paper}>
        {name}
      </Label>
      {tank !== undefined && (
        <g transform="translate(27 -30)">
          <rect
            x={-5}
            y={-26}
            width={13}
            height={32}
            rx={2.5}
            fill={ink.paper}
            stroke={ink.dark}
            strokeWidth={1.8}
          />
          <rect
            x={-3}
            y={-24}
            width={9}
            height={28}
            fill={ink.gold}
            style={{
              transformBox: "fill-box",
              transformOrigin: "bottom",
              scale: `1 ${Math.max(tank, 0.02)}`,
              transition: "scale 600ms ease",
            }}
          />
        </g>
      )}
    </g>
  )
}

export const at = (narrow: Point, wide: Point, isWide: boolean): Point =>
  isWide ? wide : narrow
