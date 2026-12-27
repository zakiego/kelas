import type { ReactNode } from "react"
import { Label, Move } from "./scene-kit"

// The world the JavaScript scenes play in: Ana's street on a sunny day, in the path's
// own yellow. People stand on 0,0 and are about 80 tall.

export const ink = {
  sky: "oklch(0.93 0.055 90)",
  sun: "oklch(0.97 0.05 95)",
  far: "oklch(0.86 0.08 88)",
  road: "oklch(0.77 0.1 80)",
  edge: "oklch(0.7 0.1 76)",
  wall: "oklch(0.98 0.015 90)",
  shade: "oklch(0.92 0.03 85)",
  roof: "oklch(0.5 0.08 55)",
  wood: "oklch(0.64 0.1 62)",
  dark: "oklch(0.29 0.04 60)",
  paper: "oklch(0.99 0.01 95)",
  yellow: "oklch(0.83 0.16 88)",
  blue: "oklch(0.58 0.14 250)",
  red: "oklch(0.62 0.18 30)",
  green: "oklch(0.6 0.12 155)",
  plum: "oklch(0.48 0.12 340)",
  glass: "oklch(0.86 0.06 220)",
  gray: "oklch(0.8 0.02 240)",
  cloud: "oklch(0.62 0.025 250)",
  dusk: "oklch(0.72 0.075 300)",
  skin: "oklch(0.78 0.07 60)",
  tan: "oklch(0.68 0.08 55)",
}

export type Mood = "calm" | "happy" | "oh" | "sad"

const MOUTHS: Record<Mood, string> = {
  calm: "M-3.500 0Q0 2.500 3.500 0",
  happy: "M-5-1Q0 6 5-1Z",
  oh: "M-2.500 1A2.500 3 0 1 0 2.500 1A2.500 3 0 1 0-2.500 1Z",
  sad: "M-4 2.500Q0-1.500 4 2.500",
}

const HAIR = {
  // Ana's, down to the shoulders.
  long: "M-15-58C-17-82-8-88 1-88S18-81 15-58Q15-50 11-50V-66Q3-68-2-76-6-68-11-66V-50Q-15-50-15-58Z",
  short:
    "M-13-68C-14-84-7-88 1-88S15-83 13-68Q9-72 8-76-2-74-9-77-11-73-13-68Z",
  // A cap with its peak to the right.
  cap: "M-13-71C-13-83-7-88 0-88S13-83 13-73H24Q25-69 21-69H-13Z",
  // The same one, looking the other way.
  "cap-left": "M13-71C13-83 7-88 0-88S-13-83-13-73H-24Q-25-69-21-69H13Z",
}

type Look = {
  shirt: string
  skin: string
  hair: string
  cut: keyof typeof HAIR
}
export const ANA: Look = {
  shirt: ink.red,
  skin: ink.skin,
  hair: ink.dark,
  cut: "long",
}
export const BUDI: Look = {
  shirt: ink.green,
  skin: ink.tan,
  hair: ink.dark,
  cut: "short",
}

// The arms turn around the shoulders: 0 hangs down, -90 points right for the right
// one, 90 points left for the left one. What a hand holds is drawn around 0,0.
export function Person({
  look: { shirt, skin, hair, cut },
  mood = "calm",
  eyes = 0,
  left = 8,
  right = -8,
  inLeft,
  inRight,
  delay = 0,
  behind,
}: {
  look: Look
  mood?: Mood
  // Where they look, from -1 to 1.
  eyes?: number
  left?: number
  right?: number
  inLeft?: ReactNode
  inRight?: ReactNode
  delay?: number
  // On their back.
  behind?: ReactNode
}) {
  const arm = (x: number, turn: number, held?: ReactNode) => (
    <Move to={[x, -46]} turn={turn} delay={delay}>
      <path
        d="M0 0V19"
        stroke={shirt}
        strokeWidth={8.5}
        strokeLinecap="round"
      />
      <circle cy={25} r={4.8} fill={skin} />
      {/* What they hold stays upright, whatever the arm does. */}
      <Move to={[0, 25]} turn={-turn} delay={delay}>
        {held}
      </Move>
    </Move>
  )
  return (
    <>
      <ellipse rx={18} ry={4} fill={ink.dark} opacity={0.16} />
      {behind}
      <path
        d="M-6-20V-2M6-20V-2"
        stroke={ink.dark}
        strokeWidth={8}
        strokeLinecap="round"
      />
      {arm(-11, left, inLeft)}
      <path d="M-13-18V-42Q-13-53 0-53T13-42V-18Q0-14-13-18Z" fill={shirt} />
      <path d="M-4-58H4V-50Q0-46-4-50Z" fill={skin} />
      <circle cy={-68} r={12.5} fill={skin} />
      <path d={HAIR[cut]} fill={hair} />
      <g transform={`translate(${eyes * 3} -66)`}>
        <circle cx={-4.5} r={1.7} fill={ink.dark} />
        <circle cx={4.5} r={1.7} fill={ink.dark} />
        <g transform="translate(0 5.500)">
          <path
            d={MOUTHS[mood]}
            fill={mood === "happy" || mood === "oh" ? ink.dark : "none"}
            stroke={ink.dark}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
      {arm(11, right, inRight)}
    </>
  )
}

// A house of 92 wide with its number over the door. The ground is 0,0.
export const House = ({
  number,
  door,
  delay = 0,
}: {
  number: number
  door: string
  delay?: number
}) => (
  <>
    <rect x={-46} y={-70} width={92} height={70} fill={ink.wall} />
    <rect x={30} y={-70} width={16} height={70} fill={ink.shade} />
    <path d="M-56-68L0-110L56-68Z" fill={ink.roof} />
    <rect
      x={-38}
      y={-48}
      width={22}
      height={22}
      rx={2}
      fill={ink.glass}
      stroke={ink.wood}
      strokeWidth={2.5}
    />
    <path d="M-27-48V-26M-38-37H-16" stroke={ink.wood} strokeWidth={2} />
    <rect
      x={-6}
      y={-46}
      width={28}
      height={46}
      rx={2}
      fill={door}
      stroke={ink.dark}
      strokeWidth={2}
      style={{ transition: `fill 500ms ease ${delay}ms` }}
    />
    <circle cx={16} cy={-22} r={2.2} fill={ink.dark} />
    <circle cx={8} cy={-60} r={9.5} fill={ink.dark} />
    <Label at={[8, -55.5]} size={13} fill={ink.paper} mono>
      {number}
    </Label>
  </>
)

// A note with the number of a house on it. The name is the variable's.
export const Note = ({ name, number }: { name: string; number: number }) => (
  <g transform="translate(0 -6)">
    <rect
      x={-15}
      y={-27}
      width={30}
      height={32}
      rx={2.5}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <Label at={[0, -15]} size={11.5} fill={ink.blue} mono>
      {name}
    </Label>
    <path d="M-10 0V-7L-5-11 0-7V0Z" fill={ink.roof} />
    <Label at={[7, 1]} size={12.5} fill={ink.dark} mono>
      {number}
    </Label>
  </g>
)

export const Brush = ({ paint }: { paint: string }) => (
  <g transform="rotate(-48)">
    <path
      d="M0 4V-14"
      stroke={ink.wood}
      strokeWidth={4}
      strokeLinecap="round"
    />
    <rect x={-6} y={-20} width={12} height={7} fill={ink.dark} />
    <path d="M-6-20H6V-29Q0-33-6-29Z" fill={paint} />
  </g>
)

// The street: sky with a sun, roofs far away, and the road from `floor` down.
export const Street = ({
  w,
  h,
  floor,
  sun = 0.12,
}: {
  w: number
  h: number
  floor: number
  // How far to the right it stands, from 0 to 1.
  sun?: number
}) => (
  <>
    <rect width={w} height={h} fill={ink.sky} />
    <circle cx={w * sun} cy={44} r={20} fill={ink.sun} />
    <path
      d={`M0 ${floor}V${floor - 30}H${w * 0.09}L${w * 0.14} ${floor - 48}L${w * 0.19} ${floor - 30}H${w * 0.3}V${floor - 52}H${w * 0.42}V${floor - 24}H${w * 0.56}L${w * 0.62} ${floor - 46}L${w * 0.68} ${floor - 24}H${w * 0.8}V${floor - 60}H${w * 0.91}V${floor - 34}H${w}V${floor}Z`}
      fill={ink.far}
    />
    <rect y={floor} width={w} height={h - floor} fill={ink.road} />
    <rect y={floor} width={w} height={5} fill={ink.edge} />
  </>
)

// A food stall with a striped roof. `behind` stands behind its counter, and the ground
// is 0,0.
export const Stall = ({
  behind,
  children,
}: {
  behind: ReactNode
  children?: ReactNode
}) => (
  <>
    <rect x={-78} y={-128} width={156} height={128} fill={ink.shade} />
    {behind}
    <rect
      x={-84}
      y={-46}
      width={168}
      height={46}
      fill={ink.wood}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path d="M-84-34H84" stroke={ink.roof} strokeWidth={2} />
    {Array.from({ length: 6 }, (_, i) => (
      <path
        key={i}
        d={`M${-90 + i * 30}-138H${-60 + i * 30}V-122A15 13 0 0 1 ${-90 + i * 30}-122Z`}
        fill={i % 2 ? ink.paper : ink.red}
      />
    ))}
    {children}
  </>
)

export const COOK: Look = { ...BUDI, shirt: ink.paper }
export const COURIER: Look = {
  shirt: ink.blue,
  skin: ink.skin,
  hair: ink.red,
  cut: "cap",
}

export const Bowl = () => (
  <>
    <path
      d="M-5-22Q-9-28-5-33M5-22Q1-28 5-33"
      fill="none"
      stroke={ink.wood}
      strokeWidth={2}
      strokeLinecap="round"
    />
    <path d="M-16-14Q0-24 16-14Z" fill={ink.yellow} />
    <path d="M-19-14H19Q18 2 6 2H-6Q-18 2-19-14Z" fill={ink.red} />
  </>
)

// What someone says, over their head. `tail` is where the head is.
export const Says = ({
  w,
  tail = 0,
  answer,
  children,
}: {
  w: number
  tail?: number
  answer?: boolean
  children: ReactNode
}) => {
  const [back, front] = answer ? [ink.paper, ink.dark] : [ink.dark, ink.paper]
  return (
    <>
      <path d={`M${tail - 7} 8L${tail} 19L${tail + 7} 8Z`} fill={back} />
      <rect x={-w / 2} y={-14} width={w} height={26} rx={13} fill={back} />
      <Label at={[0, 4]} size={13} fill={front} mono>
        {children}
      </Label>
    </>
  )
}
