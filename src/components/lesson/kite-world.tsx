import type { ReactNode } from "react"
import { BUDI, Person } from "./program-world"
import { Label, type Point } from "./scene-kit"

// The world the HTML and CSS scenes play in: Pak Tarno's yard, where he makes kites from
// bamboo and paper. Bamboo is what something is, paper is how it looks. Everyone stands
// on 0,0, and what hangs is held at 0,0.

export const ink = {
  sky: "oklch(0.9 0.05 190)",
  high: "oklch(0.95 0.03 180)",
  cloud: "oklch(0.985 0.008 180)",
  grass: "oklch(0.72 0.09 165)",
  edge: "oklch(0.58 0.09 168)",
  wall: "oklch(0.93 0.035 170)",
  floor: "oklch(0.8 0.06 75)",
  dark: "oklch(0.28 0.045 190)",
  paper: "oklch(0.99 0.008 95)",
  cream: "oklch(0.94 0.045 90)",
  bamboo: "oklch(0.76 0.11 85)",
  knot: "oklch(0.58 0.09 75)",
  string: "oklch(0.45 0.03 60)",
  red: "oklch(0.6 0.19 28)",
  orange: "oklch(0.76 0.16 60)",
  yellow: "oklch(0.88 0.14 92)",
  blue: "oklch(0.6 0.12 240)",
  teal: "oklch(0.52 0.08 190)",
  green: "oklch(0.62 0.13 155)",
  plum: "oklch(0.52 0.12 340)",
}

export const at0 = ([x, y]: Point) => `translate(${x} ${y})`

// A pole with knots, from 0,0 to the right.
export const Pole = ({ long, thick = 6 }: { long: number; thick?: number }) => (
  <>
    <rect
      y={-thick / 2}
      width={long}
      height={thick}
      rx={thick / 2}
      fill={ink.bamboo}
    />
    {Array.from({ length: Math.floor(long / 34) }, (_, i) => (
      <path
        key={i}
        d={`M${20 + i * 34} ${-thick / 2}v${thick}`}
        stroke={ink.knot}
        strokeWidth={1.8}
      />
    ))}
  </>
)

// A diamond of 60 by 76 around 0,0, in two colors. The frame shows on its back.
export const Diamond = ({
  a,
  b,
  back,
}: {
  a: string
  b: string
  back?: "bamboo" | "tape"
}) => (
  <>
    <path d="M0-34 30-8 0 42-30-8Z" fill={a} />
    <path d="M0-34 30-8H0ZM0 42-30-8H0Z" fill={b} />
    <path
      d="M0-34 30-8 0 42-30-8Z"
      fill={back ? ink.cream : "none"}
      stroke={ink.dark}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
    {back === "bamboo" && (
      <path
        d="M0-34V42M-30-8Q0-20 30-8"
        fill="none"
        stroke={ink.knot}
        strokeWidth={5}
        strokeLinecap="round"
      />
    )}
    {back === "tape" && (
      <g fill={ink.paper} stroke={ink.dark} strokeWidth={1}>
        <path d="M-9-24 8-30 11-23-6-17Z" />
        <path d="M-24-6-8-2-10 5-26 1Z" />
        <path d="M4 14 14 6 18 12 8 20Z" />
      </g>
    )}
  </>
)

export const Tail = ({ color = ink.red }: { color?: string }) => (
  <>
    <path
      d="M0 0q10 10 3 20t5 20"
      fill="none"
      stroke={ink.string}
      strokeWidth={1.6}
    />
    {[
      [6, 11],
      [2, 24],
      [8, 37],
    ].map(([x, y]) => (
      <path
        key={y}
        d={`M${x} ${y}l-6-3.500v7zM${x} ${y}l6-3.500v7z`}
        fill={color}
      />
    ))}
  </>
)

export const Cloud = ({ at, s = 1 }: { at: Point; s?: number }) => (
  <g transform={`${at0(at)} scale(${s})`} fill={ink.cloud}>
    <ellipse rx={30} ry={9} />
    <ellipse cx={-8} cy={-7} rx={15} ry={10} />
    <ellipse cx={11} cy={-5} rx={13} ry={8} />
  </g>
)

export const Yard = ({
  w,
  h,
  ground,
  children,
}: {
  w: number
  h: number
  ground: number
  children: ReactNode
}) => (
  <>
    <rect width={w} height={h} fill={ink.sky} />
    <rect width={w} height={ground * 0.45} fill={ink.high} opacity={0.6} />
    <rect y={ground} width={w} height={h - ground} fill={ink.grass} />
    <rect y={ground} width={w} height={3} fill={ink.edge} />
    {children}
  </>
)

type PersonProps = Omit<Parameters<typeof Person>[0], "look">

// The kite maker, in his straw hat.
export const Tarno = (props: PersonProps) => (
  <>
    <Person
      look={{ ...BUDI, shirt: ink.teal, hair: "oklch(0.75 0.01 90)" }}
      {...props}
    />
    <path
      d="M-7-61Q-3-65 0-62 3-65 7-61 3-60.500 0-61-3-60.500-7-61Z"
      fill="oklch(0.93 0.01 90)"
    />
    <path d="M-24-74Q0-83 24-74L4-93Q0-96-4-93Z" fill={ink.bamboo} />
    <path
      d="M-24-74Q0-83 24-74M-12-83Q0-88 12-83"
      fill="none"
      stroke={ink.knot}
      strokeWidth={1.6}
    />
  </>
)

// Budi listens: dark glasses, one earphone, a phone in one hand and his cane in the other.
export const BudiListens = ({
  look = 1,
  ...props
}: PersonProps & { look?: 1 | -1 }) => (
  <g transform={`scale(${look} 1)`}>
    <Person
      look={BUDI}
      left={42}
      right={-26}
      inLeft={
        <g transform="translate(-1 -3)">
          <rect x={-5} y={-9} width={10} height={16} rx={2} fill={ink.dark} />
          <rect x={-3.4} y={-7} width={6.8} height={11} fill={ink.high} />
        </g>
      }
      inRight={
        <path
          d="M0-6 15 21"
          stroke={ink.paper}
          strokeWidth={3.4}
          strokeLinecap="round"
        />
      }
      {...props}
    />
    <path d="M-7-70H9.500V-66Q6-62 3-66 0-62-5-66Z" fill={ink.dark} />
    <circle cx={-10.5} cy={-66} r={2.8} fill={ink.paper} />
    <path
      d="M-10.500-63Q-14-50-17-40"
      fill="none"
      stroke={ink.paper}
      strokeWidth={1.3}
    />
  </g>
)

// A name from the code on a paper tag, hanging from its string at 0,0.
export const Tag = ({ children, w = 32 }: { children: string; w?: number }) => (
  <>
    <rect
      x={-w / 2}
      y={-9}
      width={w}
      height={18}
      rx={4}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.4}
    />
    <Label at={[0, 4.2]} size={12} fill={ink.dark} mono>
      {children}
    </Label>
  </>
)
