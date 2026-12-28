import type { ReactNode } from "react"
import { Label, Mouth, Move, type Point } from "./scene-kit"

// The world the React scenes play in: the attic of a painter. The duck is React. It
// never decides what's in a painting, it only paints what the notebook says, and the
// painting on the wall is all that visitors see.

export const ink = {
  wall: "oklch(0.84 0.065 172)",
  stripe: "oklch(0.81 0.07 172)",
  board: "oklch(0.93 0.025 165)",
  floor: "oklch(0.66 0.085 58)",
  plank: "oklch(0.6 0.085 56)",
  wood: "oklch(0.5 0.08 52)",
  dark: "oklch(0.28 0.045 190)",
  white: "oklch(0.985 0.006 100)",
  paper: "oklch(0.96 0.025 92)",
  rule: "oklch(0.86 0.04 220)",
  gold: "oklch(0.76 0.13 80)",
  shine: "oklch(0.86 0.12 88)",
  duck: "oklch(0.89 0.165 98)",
  wing: "oklch(0.82 0.16 90)",
  beak: "oklch(0.72 0.17 52)",
  beret: "oklch(0.5 0.15 330)",
  apple: "oklch(0.6 0.2 25)",
  leaf: "oklch(0.58 0.13 148)",
  cloth: "oklch(0.72 0.09 235)",
  snail: "oklch(0.86 0.05 75)",
  shell: "oklch(0.62 0.13 300)",
  whorl: "oklch(0.5 0.13 300)",
  cat: "oklch(0.68 0.13 48)",
  bear: "oklch(0.55 0.07 50)",
  fox: "oklch(0.62 0.03 260)",
  balloon: "oklch(0.62 0.19 12)",
}

export const at0 = ([x, y]: Point) => `translate(${x} ${y})`

// The wall and the floor of the attic. Things stand on `floor`.
export const Attic = ({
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
    {Array.from({ length: Math.ceil(w / 40) }, (_, i) => (
      <rect key={i} x={i * 40} width={14} height={floor} fill={ink.stripe} />
    ))}
    <rect y={floor - 12} width={w} height={10} fill={ink.board} />
    <rect y={floor - 3} width={w} height={h - floor + 3} fill={ink.floor} />
    <path
      d={`M0 ${floor + 14}H${w}M0 ${floor + 32}H${w}M${w * 0.2} ${floor - 3}v17M${w * 0.62} ${floor - 3}v17M${w * 0.4} ${floor + 14}v18M${w * 0.85} ${floor + 14}v18`}
      fill="none"
      stroke={ink.plank}
      strokeWidth={2}
    />
  </>
)

export type Mood = "calm" | "happy" | "sad" | "talk"
const MOUTHS: Record<Mood, string> = {
  calm: "M-4 0h8",
  happy: "M-6-2q6 7 12 0",
  sad: "M-5 2q5-5 10 0",
  talk: "M-4-1a4 4.500 0 1 0 8 0 4 4.500 0 1 0-8 0Z",
}
const Smile = ({
  mood,
  delay,
  at,
}: {
  mood: Mood
  delay?: number
  at: Point
}) => (
  <g transform={at0(at)}>
    <Mouth
      shapes={MOUTHS}
      filled={["talk"]}
      mood={mood}
      delay={delay}
      line={ink.dark}
    />
  </g>
)

// The painter. Its feet are on 0,0, it's 92 tall and looks to the right. The brush
// is in a group of its own, so it can go up while painting.
export const Duck = ({
  brush = 0,
  left,
  holds,
}: {
  // How far the arm with the brush is up, in degrees.
  brush?: number
  left?: boolean
  // Something else than the brush, drawn around the end of its wing.
  holds?: ReactNode
}) => (
  <>
    <ellipse rx={30} ry={4} fill={ink.dark} opacity={0.18} />
    <g transform={left ? "scale(-1 1)" : undefined}>
      <path
        d="M-9-8v7h9M9-8v7h9"
        fill="none"
        stroke={ink.beak}
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M-30-33Q-40-44-42-48-26-46-18-42-8-52 6-50 26-46 26-28 26-7 2-7-26-7-30-33Z"
        fill={ink.duck}
      />
      <Move to={[0, -32]} turn={-brush}>
        {holds ? (
          <g transform="translate(24 -8)">{holds}</g>
        ) : (
          <>
            <path d="M20-9 45-22" stroke={ink.wood} strokeWidth={3.4} />
            <path
              d="M43-26q7-5 12-3-2 6-9 8Z"
              fill={ink.apple}
              stroke={ink.dark}
              strokeWidth={1}
            />
          </>
        )}
        <path d="M-12-8Q4-16 24-12 26-2 10 5-8 8-12-8Z" fill={ink.wing} />
      </Move>
      <circle cx={8} cy={-64} r={20} fill={ink.duck} />
      <path
        d="M24-68q15 2 17 8-6 6-19 4Z"
        fill={ink.beak}
        stroke={ink.dark}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path d="M25-61h13" stroke={ink.dark} strokeWidth={1.4} />
      <circle cx={16} cy={-69} r={5} fill={ink.white} />
      <circle cx={17.5} cy={-68.5} r={2.6} fill={ink.dark} />
      <path d="M-13-76Q-16-92 8-92 32-92 27-79 8-86-13-76Z" fill={ink.beret} />
      <path
        d="M9-91v-5"
        stroke={ink.beret}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </g>
  </>
)

// An apple of 18 wide, around 0,0.
export const Apple = () => (
  <>
    <path
      d="M0-6C-5-10-10-6-9 1S-3 10 0 8 8 8 9 1 5-10 0-6Z"
      fill={ink.apple}
    />
    <path
      d="M0-6Q0-10 2-12"
      fill="none"
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
    <path d="M2-9q5-4 8-1-3 4-8 1Z" fill={ink.leaf} />
  </>
)

// What a painting shows: a plate with so many apples on a table. 96 by 74.
export const Still = ({ apples }: { apples: number }) => (
  <>
    <rect width={96} height={74} fill={ink.paper} />
    <rect y={50} width={96} height={24} fill={ink.cloth} />
    <ellipse cx={48} cy={53} rx={34} ry={7} fill={ink.white} />
    <ellipse cx={48} cy={52} rx={24} ry={4} fill={ink.rule} />
    {[
      [48, 42],
      [30, 42],
      [66, 42],
    ]
      .slice(0, apples)
      .map(([x, y], i) => (
        <g key={i} transform={at0([x, y])}>
          <Apple />
        </g>
      ))}
  </>
)

// A gold frame around a painting, with its top left corner on 0,0. 112 by 90.
export const Framed = ({ children }: { children: ReactNode }) => (
  <>
    <rect
      x={3}
      y={4}
      width={112}
      height={90}
      rx={3}
      fill={ink.dark}
      opacity={0.2}
    />
    <rect width={112} height={90} rx={3} fill={ink.gold} />
    <rect
      x={3.5}
      y={3.5}
      width={105}
      height={83}
      rx={1.5}
      fill="none"
      stroke={ink.shine}
      strokeWidth={2}
    />
    <g transform="translate(8 8)">{children}</g>
  </>
)

// The notebook on its stand. 0,0 is on the floor under it, and it's 92 tall. Every
// number in `pages` is a page, and `open` says which one is on top.
export const Notebook = ({
  pages,
  open,
  delay = 0,
}: {
  pages: readonly ReactNode[]
  open: number
  delay?: number
}) => (
  <>
    <ellipse rx={24} ry={3.5} fill={ink.dark} opacity={0.18} />
    <path
      d="M0-44V-6M0-8-16-1M0-8 16-1"
      stroke={ink.wood}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <rect x={-29} y={-94} width={58} height={54} rx={4} fill={ink.beret} />
    <rect x={-25} y={-91} width={50} height={47} rx={2} fill={ink.white} />
    {pages.map((page, i) => (
      <Move
        key={i}
        to={i <= open ? [0, -67] : [0, -98]}
        show={i <= open}
        delay={i === open ? delay : 0}
      >
        <rect x={-25} y={-24} width={50} height={47} rx={2} fill={ink.white} />
        <path
          d="M-20-10h40M-20 1h40M-20 12h40"
          stroke={ink.rule}
          strokeWidth={1.4}
        />
        <Label at={[0, 9]} size={27} fill={ink.dark} mono>
          {page}
        </Label>
      </Move>
    ))}
    <path
      d="M-17-97v8M-6-97v8M6-97v8M17-97v8"
      stroke={ink.dark}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
  </>
)

// A bell on a small table, with the paw of someone who presses it. It stands on 0,0.
export const Bell = ({
  pressed,
  children,
}: {
  pressed: boolean
  // The words on it.
  children: ReactNode
}) => (
  <>
    <ellipse rx={30} ry={3.5} fill={ink.dark} opacity={0.18} />
    <path
      d="M-20-26-23-1M20-26 23-1"
      stroke={ink.wood}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <rect x={-32} y={-32} width={64} height={9} rx={3} fill={ink.wood} />
    <path d="M-17-35a17 15 0 0 1 34 0Z" fill={ink.gold} />
    <rect x={-20} y={-36} width={40} height={4} rx={2} fill={ink.dark} />
    <Move to={pressed ? [0, -49] : [0, -52]} ms={140}>
      <rect x={-4} y={-4} width={8} height={7} rx={2} fill={ink.dark} />
    </Move>
    <Move to={pressed ? [0, -56] : [-10, -88]} ms={260}>
      <path d="M10-2Q12-15 0-17L-150-74V-46L-8 5Q6 9 10-2Z" fill={ink.cat} />
      <path
        d="M4-4v5M-2-6v6"
        stroke={ink.dark}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </Move>
    <Label at={[0, -9]} size={13} fill={ink.dark}>
      {children}
    </Label>
  </>
)

// The slowest messenger there is. It walks to the right, its foot is on 0,0 and it
// carries something on its back, drawn around 0,0.
export const Snail = ({
  mood = "calm",
  delay,
  children,
}: {
  mood?: Mood
  delay?: number
  children?: ReactNode
}) => (
  <>
    <ellipse cx={2} rx={34} ry={3.5} fill={ink.dark} opacity={0.18} />
    <path
      d="M-34 0Q-30-10-10-10H16Q18-30 26-38 38-42 42-32 44-22 36-14 32 0 22 0Z"
      fill={ink.snail}
    />
    <path
      d="M30-38 26-52M38-38 43-51"
      stroke={ink.snail}
      strokeWidth={3.6}
      strokeLinecap="round"
    />
    <circle cx={26} cy={-53} r={4.6} fill={ink.white} />
    <circle cx={43} cy={-52} r={4.6} fill={ink.white} />
    <circle cx={27.5} cy={-53} r={2.3} fill={ink.dark} />
    <circle cx={44.5} cy={-52} r={2.3} fill={ink.dark} />
    <Smile mood={mood} delay={delay} at={[35, -27]} />
    <circle cx={-4} cy={-24} r={20} fill={ink.shell} />
    <path
      d="M-4-24a5 5 0 1 1 5 5 11 11 0 1 1-16-6A16 16 0 0 1 12-28"
      fill="none"
      stroke={ink.whorl}
      strokeWidth={3.4}
      strokeLinecap="round"
    />
    <g transform="translate(-4 -46)">{children}</g>
  </>
)

export const GUESTS = {
  ana: { color: ink.cat, ears: "M-19-53-15-75-3-65ZM19-53 15-75 3-65Z" },
  budi: {
    color: ink.bear,
    ears: "M-24-62a8 8 0 1 0 16 0 8 8 0 1 0-16 0ZM8-62a8 8 0 1 0 16 0 8 8 0 1 0-16 0Z",
  },
  zul: {
    color: ink.fox,
    ears: "M-10-62Q-19-92-10-94-1-90-3-64ZM10-62Q19-92 10-94 1-90 3-64Z",
  },
} as const
export type Guest = keyof typeof GUESTS

// Someone who sits for a painting. Their feet are on 0,0 and they're about 75 tall.
export const Sitter = ({
  who,
  mood = "calm",
  delay,
  tag,
  holds,
}: {
  who: Guest
  mood?: Mood
  delay?: number
  // A name on their chest.
  tag?: string
  // Their paw is up, at 23,-28.
  holds?: boolean
}) => {
  const { color, ears } = GUESTS[who]
  return (
    <>
      <ellipse rx={24} ry={3.5} fill={ink.dark} opacity={0.18} />
      <path d={ears} fill={color} />
      <path d="M-20-2Q-24-36 0-36T20-2Q10 0 0 0T-20-2Z" fill={color} />
      <circle cy={-48} r={21} fill={color} />
      <ellipse cy={-41} rx={10} ry={8} fill={ink.white} opacity={0.75} />
      <circle cx={-8} cy={-52} r={2.6} fill={ink.dark} />
      <circle cx={8} cy={-52} r={2.6} fill={ink.dark} />
      <ellipse cy={-46} rx={3} ry={2.2} fill={ink.dark} />
      <Smile mood={mood} delay={delay} at={[0, -39]} />
      <Move to={holds ? [19, -27] : [13, -18]} show={!!holds} ms={300}>
        <ellipse
          rx={7.5}
          ry={6}
          fill={color}
          stroke={ink.dark}
          strokeWidth={1.4}
        />
      </Move>
      {tag && (
        <>
          <path
            d="M-10-29 0-19 10-29"
            fill="none"
            stroke={ink.dark}
            strokeWidth={1.6}
          />
          <rect
            x={-19}
            y={-20}
            width={38}
            height={16}
            rx={4}
            fill={ink.white}
            stroke={ink.dark}
            strokeWidth={1.6}
          />
          <Label at={[0, -8]} size={12} fill={ink.dark} mono>
            {tag}
          </Label>
        </>
      )}
    </>
  )
}

// A balloon on a string. The hand that holds it is on 0,0.
export const Balloon = () => (
  <>
    <path d="M0 0Q6-20 0-44" fill="none" stroke={ink.dark} strokeWidth={1.6} />
    <path d="M-4-42h8L0-48Z" fill={ink.balloon} />
    <ellipse cy={-65} rx={16} ry={19} fill={ink.balloon} />
    <path
      d="M-8-70q1-8 7-9"
      fill="none"
      stroke={ink.white}
      strokeWidth={2.6}
      strokeLinecap="round"
      opacity={0.8}
    />
  </>
)

// What somebody says, with its point down on 0,0.
export const Says = ({
  w,
  side = 0,
  children,
}: {
  w: number
  // How far the bubble is to the right of its point.
  side?: number
  children: ReactNode
}) => {
  // Where the point leaves the bubble, always along its straight edge.
  const tail = Math.min(Math.max(0, side - w / 2 + 20), side + w / 2 - 20)
  return (
    <>
      <path
        d={`M${side - w / 2 + 11}-46H${side + w / 2 - 11}a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10H${tail + 7}L0 0 ${tail - 7}-12H${side - w / 2 + 11}a10 10 0 0 1-10-10v-14a10 10 0 0 1 10-10Z`}
        fill={ink.white}
        stroke={ink.dark}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <g transform={at0([side, -29])}>{children}</g>
    </>
  )
}
