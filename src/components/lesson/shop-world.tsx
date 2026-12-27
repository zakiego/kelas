import type { ReactNode } from "react"
import { ANA, BUDI, Person, type Mood } from "./program-world"
import { Label, Mouth, Move, type Point } from "./scene-kit"

// The world the SQL scenes play in: a small bookshop with brick walls, in the path's
// own terracotta. The database is a tortoise in an apron. She does exactly what the
// note says and never asks if you're sure.

export const ink = {
  wall: "oklch(0.56 0.105 38)",
  brick: "oklch(0.51 0.105 38)",
  floor: "oklch(0.84 0.055 65)",
  edge: "oklch(0.76 0.065 60)",
  wood: "oklch(0.42 0.065 45)",
  plank: "oklch(0.33 0.05 42)",
  dark: "oklch(0.25 0.035 40)",
  paper: "oklch(0.985 0.012 85)",
  soft: "oklch(0.9 0.03 75)",
  shell: "oklch(0.47 0.085 145)",
  plate: "oklch(0.58 0.1 140)",
  skin: "oklch(0.77 0.105 125)",
  apron: "oklch(0.86 0.13 88)",
  sun: "oklch(0.9 0.12 90)",
  red: "oklch(0.57 0.19 27)",
  blue: "oklch(0.55 0.12 250)",
  green: "oklch(0.55 0.12 155)",
  teal: "oklch(0.55 0.085 200)",
  plum: "oklch(0.48 0.12 340)",
  box: "oklch(0.74 0.085 70)",
  tape: "oklch(0.88 0.06 80)",
}

// Everyone who buys here, by the number they have in the shop.
export const PEOPLE = {
  1: { name: "Ana", look: ANA },
  2: { name: "Budi", look: BUDI },
  3: {
    name: "Citra",
    look: {
      shirt: ink.blue,
      skin: "oklch(0.72 0.075 58)",
      hair: "oklch(0.42 0.09 40)",
      cut: "long",
    },
  },
  4: {
    name: "Dewi",
    look: {
      shirt: ink.apron,
      skin: "oklch(0.8 0.06 62)",
      hair: ink.dark,
      cut: "short",
    },
  },
} as const
export type Customer = keyof typeof PEOPLE

// A brick wall with a floor from `floor` down.
export function Room({
  w,
  h,
  floor,
  children,
}: {
  w: number
  h: number
  floor: number
  children?: ReactNode
}) {
  const bricks: string[] = []
  // Only a few, spread out, or the wall is louder than what's in front of it.
  for (let row = 0; row * 22 < floor; row++)
    for (let i = 0; i * 52 < w + 52; i++)
      if ((row * 7 + i * 5) % 6 === 0)
        bricks.push(
          `M${i * 52 - (row % 2) * 26 + 3} ${row * 22 + 3}h46v16h-46Z`
        )
  return (
    <>
      <rect width={w} height={h} fill={ink.wall} />
      <path d={bricks.join("")} fill={ink.brick} />
      {children}
      <rect y={floor} width={w} height={h - floor} fill={ink.floor} />
      <rect y={floor} width={w} height={5} fill={ink.edge} />
    </>
  )
}

const MOUTHS: Record<Mood, string> = {
  calm: "M-4 0Q0 2.500 4 0",
  happy: "M-5-1Q0 6 5-1Z",
  oh: "M-2.500 1A2.500 3 0 1 0 2.500 1A2.500 3 0 1 0-2.500 1Z",
  sad: "M-4 2.500Q0-1.500 4 2.500",
}

// The database. She stands on 0,0 and is about 82 tall. `right` turns her arm: 0 hangs
// down and -90 points right.
export function Tortoise({
  mood = "calm",
  moodDelay,
  eyes = 0,
  left = 16,
  right = -16,
  inLeft,
  inRight,
  delay = 0,
}: {
  mood?: Mood
  moodDelay?: number
  eyes?: number
  left?: number
  right?: number
  inLeft?: ReactNode
  inRight?: ReactNode
  delay?: number
}) {
  const arm = (x: number, turn: number, held?: ReactNode) => (
    <Move to={[x, -38]} turn={turn} delay={delay}>
      <path
        d="M0 0V17"
        stroke={ink.skin}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <circle cy={21} r={5.4} fill={ink.skin} />
      <Move to={[0, 21]} turn={-turn} delay={delay}>
        {held}
      </Move>
    </Move>
  )
  return (
    <>
      <ellipse rx={28} ry={4.5} fill={ink.dark} opacity={0.2} />
      {/* The shell on her back shows on both sides. */}
      <ellipse
        cy={-29}
        rx={31}
        ry={27}
        fill={ink.shell}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <path
        d="M-30-36-17-31M-30-22-17-24M30-36 17-31M30-22 17-24"
        stroke={ink.plate}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path
        d="M-9-8V-2M9-8V-2"
        stroke={ink.skin}
        strokeWidth={11}
        strokeLinecap="round"
      />
      <path d="M-17-6V-36Q-17-46 0-46T17-36V-6Q0-1-17-6Z" fill={ink.skin} />
      <path d="M-12-5V-30H12V-5Q0-1.500-12-5Z" fill={ink.apron} />
      <path d="M-12-30-8-44M12-30 8-44" stroke={ink.apron} strokeWidth={3} />
      <path d="M-6-40H6V-52H-6Z" fill={ink.skin} />
      <ellipse cy={-63} rx={17} ry={14.5} fill={ink.skin} />
      <g transform={`translate(${eyes * 3.5} -64)`}>
        {[-7, 7].map((x) => (
          <g key={x} transform={`translate(${x} -1)`}>
            <circle
              r={6}
              fill={ink.paper}
              stroke={ink.dark}
              strokeWidth={1.8}
            />
            <circle cx={eyes * 2} cy={0.5} r={2.2} fill={ink.dark} />
          </g>
        ))}
        <path d="M-1-1.500H1" stroke={ink.dark} strokeWidth={1.8} />
        <g transform="translate(0 8.500) scale(0.85)">
          <Mouth
            shapes={MOUTHS}
            filled={["happy", "oh"]}
            mood={mood}
            delay={moodDelay}
            line={ink.dark}
          />
        </g>
      </g>
      {arm(-18, left, inLeft)}
      {arm(18, right, inRight)}
    </>
  )
}

// A number to match, on a chest or on a parcel.
export const Number = ({
  n,
  r = 10,
  fill = ink.dark,
}: {
  n: number
  r?: number
  fill?: string
}) => (
  <>
    <circle r={r} fill={fill} stroke={ink.paper} strokeWidth={1.6} />
    <Label at={[0, r * 0.44]} size={r * 1.3} fill={ink.paper} mono>
      {n}
    </Label>
  </>
)

// A parcel on 0,0, of 34 by 28, with the number of the customer it's for.
export const Parcel = ({ to }: { to: number }) => (
  <>
    <rect
      x={-18}
      y={-29}
      width={36}
      height={29}
      rx={2.5}
      fill={ink.box}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path d="M-18-22H18M0-29V0" stroke={ink.tape} strokeWidth={4} />
    <g transform="translate(0 -13)">
      <Number n={to} r={9} />
    </g>
  </>
)

// A customer with their number.
export const Shopper = ({
  id,
  mood,
  moodDelay,
  eyes,
  left,
  right,
}: {
  id: Customer
  mood?: Mood
  moodDelay?: number
  eyes?: number
  left?: number
  right?: number
}) => (
  <>
    <Person
      look={PEOPLE[id].look}
      mood={mood}
      moodDelay={moodDelay}
      eyes={eyes}
      left={left}
      right={right}
    />
    <g transform="translate(0 -32)">
      <Number n={id} r={8} />
    </g>
  </>
)

// A photo of a customer with one parcel, hanging from 0,0.
export const Photo = ({ id, order }: { id: Customer; order: number }) => (
  <>
    <rect
      x={-33}
      width={66}
      height={76}
      rx={2}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <rect x={-28} y={5} width={56} height={52} fill={ink.sun} />
    <g transform="translate(-11 69) scale(0.66)">
      <Person look={PEOPLE[id].look} mood="happy" eyes={0.4} />
    </g>
    <g transform="translate(13 56) scale(0.72)">
      <Parcel to={id} />
    </g>
    <rect x={-31} y={57} width={62} height={17} fill={ink.paper} />
    <Label at={[0, 70]} size={10.5} fill={ink.dark}>
      {`#${order} ${PEOPLE[id].name}`}
    </Label>
    <path d="M-4-5H4V7H-4Z" fill={ink.red} />
  </>
)

// A strip of paper with SQL on it. A line can be torn off.
export const Slip = ({
  lines,
  w = 118,
}: {
  lines: readonly string[]
  w?: number
}) => (
  <>
    <rect
      x={-w / 2}
      width={w}
      height={lines.length * 17 + 9}
      rx={2}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    {lines.map((line, i) => (
      <Label
        key={line}
        at={[-w / 2 + 9, 17 + i * 17]}
        size={11}
        fill={ink.dark}
        anchor="start"
        mono
      >
        {line}
      </Label>
    ))}
  </>
)

export const COVERS = [
  ink.plum,
  ink.dark,
  ink.teal,
  ink.blue,
  ink.green,
  ink.red,
]

// A book with its front to the room, standing on 0,0.
export const Cover = ({
  title,
  id,
  color,
  mood = "calm",
  delay,
}: {
  title: string
  id: number
  color: string
  mood?: Mood
  delay?: number
}) => (
  <>
    <rect
      x={-33}
      y={-86}
      width={66}
      height={86}
      rx={3}
      fill={color}
      stroke={ink.plank}
      strokeWidth={2}
    />
    <path d="M-27-86V0" stroke={ink.paper} strokeWidth={1.4} opacity={0.45} />
    <Label at={[2.5, -68]} size={8.6} fill={ink.paper}>
      {title}
    </Label>
    <g transform="translate(2.500 -42)">
      <circle cx={-8} cy={-5} r={2.6} fill={ink.paper} />
      <circle cx={8} cy={-5} r={2.6} fill={ink.paper} />
      <g transform="translate(0 4)">
        <Mouth
          shapes={MOUTHS}
          filled={["happy", "oh"]}
          mood={mood}
          delay={delay}
          line={ink.paper}
        />
      </g>
    </g>
    <Label at={[2.5, -9]} size={11} fill={ink.paper} mono>
      {`id ${id}`}
    </Label>
  </>
)

// A price tag on the edge of a shelf. A new price is stuck over the old one.
export const Tag = ({
  price,
  next,
  changed,
  delay = 0,
}: {
  price: number
  next: number
  changed: boolean
  delay?: number
}) => (
  <>
    <rect
      x={-17}
      width={34}
      height={23}
      rx={3}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <Label at={[0, 16.5]} size={14} fill={ink.dark} mono>
      {price}
    </Label>
    <Move
      to={[0, changed ? 0 : -14]}
      show={changed}
      scale={changed ? 1 : 1.5}
      delay={delay}
      ms={260}
      ease="pop"
    >
      <rect
        x={-19}
        y={-1.5}
        width={38}
        height={26}
        rx={3}
        fill={ink.apron}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      <Label at={[0, 16.5]} size={14.5} fill={ink.dark} mono>
        {next}
      </Label>
    </Move>
  </>
)

export const Plank = ({ from, to }: { from: Point; to: number }) => (
  <>
    <rect
      x={from[0]}
      y={from[1]}
      width={to - from[0]}
      height={10}
      rx={2}
      fill={ink.wood}
    />
    <rect
      x={from[0]}
      y={from[1] + 8}
      width={to - from[0]}
      height={4}
      fill={ink.plank}
    />
  </>
)
