import type { ReactNode } from "react"
import { Label, Move, type Point } from "./scene-kit"

// The world the web scenes play in: a snowy valley in the mountains at dawn. The browser lives
// on one side, the server is a bear with a bakery on the other, and everything between
// them travels in a cable car. Everyone stands on 0,0.

export const ink = {
  sky: "oklch(0.91 0.045 325)",
  sun: "oklch(0.98 0.03 90)",
  far: "oklch(0.82 0.07 325)",
  mid: "oklch(0.72 0.09 325)",
  rock: "oklch(0.5 0.095 325)",
  snow: "oklch(0.985 0.008 325)",
  river: "oklch(0.8 0.07 225)",
  dark: "oklch(0.27 0.055 325)",
  paper: "oklch(0.99 0.006 100)",
  soft: "oklch(0.91 0.02 325)",
  gap: "oklch(0.78 0.035 325)",
  wood: "oklch(0.64 0.09 62)",
  plank: "oklch(0.5 0.075 55)",
  bear: "oklch(0.52 0.075 50)",
  snout: "oklch(0.8 0.06 70)",
  fox: "oklch(0.68 0.16 48)",
  owl: "oklch(0.62 0.05 220)",
  red: "oklch(0.62 0.18 28)",
  blue: "oklch(0.58 0.14 255)",
  green: "oklch(0.62 0.12 160)",
  yellow: "oklch(0.86 0.15 92)",
  cream: "oklch(0.93 0.06 90)",
  night: "oklch(0.42 0.05 325)",
}

export type Mood = "calm" | "happy" | "oh" | "sad"
const MOUTHS: Record<Mood, string> = {
  calm: "M-3.500 0Q0 2.500 3.500 0",
  happy: "M-5-1Q0 6 5-1Z",
  oh: "M-2.500 1A2.500 3 0 1 0 2.500 1A2.500 3 0 1 0-2.500 1Z",
  sad: "M-4 2.500Q0-1.500 4 2.500",
}
const Mouth = ({ mood }: { mood: Mood }) => (
  <path
    d={MOUTHS[mood]}
    fill={mood === "happy" || mood === "oh" ? ink.dark : "none"}
    stroke={ink.dark}
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
)

export const at0 = ([x, y]: Point) => `translate(${x} ${y})`

// Turns around the shoulder: 0 hangs down, -90 points right and 90 points left. What
// the hand holds stays upright.
function Arm({
  at,
  turn,
  color,
  hand,
  held,
  delay = 0,
}: {
  at: Point
  turn: number
  color: string
  hand: string
  held?: ReactNode
  delay?: number
}) {
  return (
    <Move to={at} turn={turn} delay={delay}>
      <path d="M0 0V19" stroke={color} strokeWidth={8} strokeLinecap="round" />
      <circle cy={24} r={5} fill={hand} />
      <Move to={[0, 24]} turn={-turn} delay={delay}>
        {held}
      </Move>
    </Move>
  )
}

type Pose = {
  mood?: Mood
  // Where they look, from -1 to 1.
  eyes?: number
  left?: number
  right?: number
  inLeft?: ReactNode
  inRight?: ReactNode
  delay?: number
}

// A window on legs, with its eyes in the bar on top. What it shows is drawn around 0,0
// in a space of 60 by 46.
export function Browser({
  color = ink.blue,
  mood = "calm",
  eyes = 0,
  left = 14,
  right = -14,
  inLeft,
  inRight,
  delay = 0,
  children,
}: Pose & { color?: string; children?: ReactNode }) {
  return (
    <>
      <ellipse rx={28} ry={4.5} fill={ink.dark} opacity={0.18} />
      <path
        d="M-13-14V-2M13-14V-2"
        stroke={ink.dark}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <Arm
        at={[-33, -44]}
        turn={left}
        color={color}
        hand={color}
        held={inLeft}
        delay={delay}
      />
      <rect
        x={-35}
        y={-91}
        width={70}
        height={79}
        rx={9}
        fill={color}
        stroke={ink.dark}
        strokeWidth={2.4}
      />
      <g transform={`translate(${eyes * 5} -76)`}>
        <circle cx={-8} r={4.6} fill={ink.paper} />
        <circle cx={8} r={4.6} fill={ink.paper} />
        <circle cx={-8 + eyes * 1.6} cy={0.6} r={2.3} fill={ink.dark} />
        <circle cx={8 + eyes * 1.6} cy={0.6} r={2.3} fill={ink.dark} />
        <g transform="translate(0 4.500) scale(0.8)">
          <Mouth mood={mood} />
        </g>
      </g>
      <rect x={-30} y={-64} width={60} height={46} rx={4} fill={ink.paper} />
      <g transform="translate(0 -41)">{children}</g>
      <Arm
        at={[33, -44]}
        turn={right}
        color={color}
        hand={color}
        held={inRight}
        delay={delay}
      />
    </>
  )
}

// The server. About 84 tall, usually behind a counter.
export function Bear({
  mood = "calm",
  eyes = 0,
  left = 14,
  right = -14,
  inLeft,
  inRight,
  delay = 0,
}: Pose) {
  return (
    <>
      <Arm
        at={[-20, -40]}
        turn={left}
        color={ink.bear}
        hand={ink.bear}
        held={inLeft}
        delay={delay}
      />
      <path
        d="M-22 0V-34Q-22-48 0-48T22-34V0Z"
        fill={ink.bear}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <path d="M-13 0V-34H13V0Z" fill={ink.paper} />
      <path d="M-13-34L-17-44M13-34L17-44" stroke={ink.paper} strokeWidth={3} />
      {[-14, 14].map((x) => (
        <g key={x}>
          <circle
            cx={x}
            cy={-79}
            r={7.5}
            fill={ink.bear}
            stroke={ink.dark}
            strokeWidth={2}
          />
          <circle cx={x} cy={-79} r={3.4} fill={ink.snout} />
        </g>
      ))}
      <ellipse
        cy={-63}
        rx={21}
        ry={18.5}
        fill={ink.bear}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <g transform={`translate(${eyes * 4} -60)`}>
        <circle cx={-8} cy={-7} r={2.2} fill={ink.dark} />
        <circle cx={8} cy={-7} r={2.2} fill={ink.dark} />
        <ellipse cy={3.5} rx={10.5} ry={8} fill={ink.snout} />
        <ellipse cy={-0.6} rx={3.4} ry={2.4} fill={ink.dark} />
        <g transform="translate(0 5.500) scale(0.9)">
          <Mouth mood={mood} />
        </g>
      </g>
      <Arm
        at={[20, -40]}
        turn={right}
        color={ink.bear}
        hand={ink.bear}
        held={inRight}
        delay={delay}
      />
    </>
  )
}

// Reads what isn't meant for him. About 70 tall.
export function Fox({
  mood = "calm",
  eyes = 0,
  left = 14,
  right = -14,
  inLeft,
  inRight,
  delay = 0,
}: Pose) {
  return (
    <>
      <path
        d="M10-8C34-4 40-22 34-40 48-28 48 4 12 2Z"
        fill={ink.fox}
        stroke={ink.dark}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path d="M34-40C41-34 42-28 41-22L32-27Q35-33 34-40Z" fill={ink.paper} />
      <Arm
        at={[-12, -32]}
        turn={left}
        color={ink.fox}
        hand={ink.dark}
        held={inLeft}
        delay={delay}
      />
      <path
        d="M-15 0V-28Q-15-40 0-40T15-28V0Z"
        fill={ink.fox}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <path d="M-7 0V-24Q0-34 7-24V0Z" fill={ink.paper} />
      <path
        d="M-20-68L-17-52Q-12-38 0-36 12-38 17-52L20-68 8-60H-8Z"
        fill={ink.fox}
        stroke={ink.dark}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path
        d="M-15-50Q-8-50 0-40 8-50 15-50 11-38 0-36-11-38-15-50Z"
        fill={ink.paper}
      />
      <g transform={`translate(${eyes * 2} -50)`}>
        <circle cx={-7} r={2} fill={ink.dark} />
        <circle cx={7} r={2} fill={ink.dark} />
      </g>
      <circle cy={-39} r={2.6} fill={ink.dark} />
      <g transform="translate(0 -35) scale(0.7)">
        <Mouth mood={mood} />
      </g>
      <Arm
        at={[12, -32]}
        turn={right}
        color={ink.fox}
        hand={ink.dark}
        held={inRight}
        delay={delay}
      />
    </>
  )
}

// Knows every number, and nothing else. About 62 tall.
export const Owl = ({ eyes = 0 }: { eyes?: number }) => (
  <>
    <path
      d="M-21-58L-19-42Q-24 0 0 0T19-42L21-58 9-52H-9Z"
      fill={ink.owl}
      stroke={ink.dark}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <path d="M-11-6Q0-30 11-6 0 0-11-6Z" fill={ink.soft} />
    {[-9, 9].map((x) => (
      <g key={x}>
        <circle
          cx={x}
          cy={-40}
          r={8.5}
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <circle cx={x + eyes * 3} cy={-40} r={3.4} fill={ink.dark} />
      </g>
    ))}
    <path d="M-4-34H4L0-27Z" fill={ink.yellow} stroke={ink.dark} />
  </>
)

// The server's place: a hut that's open in front, 128 wide. Who works there is drawn
// behind the counter.
export function Hut({
  name,
  number,
  roof = ink.red,
  open = true,
  delay = 0,
  back,
  children,
}: {
  name: string
  // The IP address, on a plate on the counter.
  number?: string
  roof?: string
  open?: boolean
  delay?: number
  // On the wall, behind whoever works there.
  back?: ReactNode
  children?: ReactNode
}) {
  return (
    <>
      <rect
        x={-60}
        y={-112}
        width={120}
        height={112}
        fill={ink.cream}
        stroke={ink.dark}
        strokeWidth={2}
      />
      {back}
      {children}
      {/* A shutter, down when nobody works there. */}
      <g transform={at0([0, -112])}>
        <g
          style={{
            transform: `scaleY(${open ? 0 : 1})`,
            transition: `transform 500ms ease ${delay}ms`,
          }}
        >
          <rect
            x={-60}
            width={120}
            height={112}
            fill={ink.night}
            stroke={ink.dark}
            strokeWidth={2}
          />
          <path
            d="M-60 38H60M-60 56H60M-60 74H60M-60 92H60"
            stroke={ink.dark}
            strokeWidth={1.8}
          />
        </g>
      </g>
      <rect
        x={-66}
        y={-30}
        width={132}
        height={30}
        fill={ink.wood}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <path
        d="M-74-106L-58-134H58L74-106Z"
        fill={roof}
        stroke={ink.dark}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <Sign w={Math.max(76, name.length * 7.25 + 8)} at={[0, -119]}>
        {name}
      </Sign>
      {number && (
        <Label at={[0, -10.5]} size={13} fill={ink.paper} mono>
          {number}
        </Label>
      )}
    </>
  )
}

export const Sign = ({
  at,
  w,
  children,
}: {
  at: Point
  w: number
  children: ReactNode
}) => (
  <g transform={at0(at)}>
    <rect x={-w / 2} y={-11} width={w} height={22} rx={4} fill={ink.dark} />
    <Label at={[0, 4.3]} size={12} fill={ink.paper} mono>
      {children}
    </Label>
  </g>
)

// What someone says, with a tail that points down at them.
export const Says = ({
  w,
  tail = 0,
  mono = true,
  color = ink.dark,
  children,
}: {
  w: number
  tail?: number
  mono?: boolean
  color?: string
  children: ReactNode
}) => (
  <>
    <path d={`M${tail - 7} 8L${tail} 19L${tail + 7} 8Z`} fill={color} />
    <rect x={-w / 2} y={-14} width={w} height={26} rx={13} fill={color} />
    <Label at={[0, 4]} size={12.5} fill={ink.paper} mono={mono}>
      {children}
    </Label>
  </>
)

// Two mountains with a gap between them. `left` and `right` are where the snow ends,
// at the gap.
export const Valley = ({
  w,
  h,
  left: [lx, ly],
  right: [rx, ry],
  sun = 0.5,
}: {
  w: number
  h: number
  left: Point
  right: Point
  sun?: number
}) => (
  <>
    <rect width={w} height={h} fill={ink.sky} />
    <circle cx={w * sun} cy={40} r={17} fill={ink.sun} />
    <path
      d={`M0 ${h}V${h * 0.5}L${w * 0.16} ${h * 0.28}L${w * 0.34} ${h * 0.6}L${w * 0.52} ${h * 0.22}L${w * 0.72} ${h * 0.58}L${w * 0.88} ${h * 0.3}L${w} ${h * 0.46}V${h}Z`}
      fill={ink.far}
    />
    <path
      d={`M${w * 0.52} ${h * 0.22}L${w * 0.468} ${h * 0.328}L${w * 0.5} ${h * 0.31}L${w * 0.525} ${h * 0.34}L${w * 0.55} ${h * 0.305}L${w * 0.576} ${h * 0.324}ZM${w * 0.16} ${h * 0.28}L${w * 0.118} ${h * 0.338}L${w * 0.15} ${h * 0.33}L${w * 0.175} ${h * 0.35}L${w * 0.198} ${h * 0.348}Z`}
      fill={ink.snow}
    />
    <path
      d={`M0 ${h * 0.8}Q${w * 0.25} ${h * 0.62} ${w * 0.5} ${h * 0.78}T${w} ${h * 0.7}V${h}H0Z`}
      fill={ink.mid}
    />
    <rect y={h - 16} width={w} height={16} fill={ink.river} />
    <path
      d={`M${w} ${ry}H${rx + 10}Q${rx} ${ry} ${rx - 2} ${ry + 12}L${rx - 22} ${h}H${w}Z`}
      fill={ink.rock}
    />
    <path
      d={`M${w} ${ry}H${rx + 10}Q${rx} ${ry} ${rx - 2} ${ry + 11}Q${rx + 14} ${ry + 19} ${rx + 30} ${ry + 11}T${rx + 66} ${ry + 12}T${rx + 110} ${ry + 11}T${w} ${ry + 12}Z`}
      fill={ink.snow}
    />
    <path
      d={`M0 ${ly}H${lx - 10}Q${lx} ${ly} ${lx + 2} ${ly + 12}L${lx + 22} ${h}H0Z`}
      fill={ink.rock}
    />
    <path
      d={`M0 ${ly}H${lx - 10}Q${lx} ${ly} ${lx + 2} ${ly + 11}Q${lx - 14} ${ly + 19} ${lx - 30} ${ly + 11}T${lx - 66} ${ly + 12}T${lx - 110} ${ly + 11}T${lx - 160} ${ly + 12}T0 ${ly + 12}Z`}
      fill={ink.snow}
    />
  </>
)

// A cable hangs a little. Gives points on it, for the line and for who rides along.
export const along = (
  [ax, ay]: Point,
  [bx, by]: Point,
  sag: number,
  n = 10
): Point[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n
    return [ax + (bx - ax) * t, ay + (by - ay) * t + sag * 4 * t * (1 - t)]
  })

export const Cable = ({
  from,
  to,
  sag,
}: {
  from: Point
  to: Point
  sag: number
}) => (
  <path
    d={`M${from.join(" ")}Q${(from[0] + to[0]) / 2} ${(from[1] + to[1]) / 2 + sag * 2} ${to.join(" ")}`}
    fill="none"
    stroke={ink.dark}
    strokeWidth={2.4}
  />
)

// A mast that holds the cable at 0,0 and stands `tall` high.
export const Mast = ({ tall }: { tall: number }) => (
  <>
    <path
      d={`M0-4V${tall}M-9 ${tall}L0 ${tall * 0.4}L9 ${tall}`}
      fill="none"
      stroke={ink.plank}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <circle r={5} fill={ink.dark} />
  </>
)

// Hangs on the cable at 0,0. What it carries is drawn around 0,0 in a space 10 smaller
// than the car.
export const Car = ({
  color = ink.yellow,
  w = 44,
  h = 36,
  children,
}: {
  color?: string
  w?: number
  h?: number
  children?: ReactNode
}) => (
  <>
    <circle r={3.6} fill={ink.dark} />
    <path d="M0 0V13" stroke={ink.dark} strokeWidth={2.6} />
    <rect
      x={-w / 2}
      y={12}
      width={w}
      height={h}
      rx={8}
      fill={color}
      stroke={ink.dark}
      strokeWidth={2.2}
    />
    <rect
      x={4 - w / 2}
      y={17}
      width={w - 8}
      height={h - 11}
      rx={4}
      fill={ink.sky}
    />
    <g transform={at0([0, 11.5 + h / 2])}>{children}</g>
  </>
)

export const Envelope = ({ s = 1 }: { s?: number }) => (
  <g transform={`scale(${s})`}>
    <rect
      x={-13}
      y={-9}
      width={26}
      height={18}
      rx={2}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <path
      d="M-13-7L0 3L13-7"
      fill="none"
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </g>
)

// The page everyone wants: a title, a photo of a cake and a few lines. `have` is which
// parts arrived. A missing one leaves a gap.
export const Page = ({
  colors = true,
  photo = true,
  button = true,
  accent = ink.red,
  s = 1,
}: {
  colors?: boolean
  photo?: boolean | "broken"
  button?: boolean
  // Another color for a newer version of the page.
  accent?: string
  s?: number
}) => (
  <g transform={`scale(${s})`}>
    {colors && (
      <rect x={-27} y={-20} width={54} height={40} rx={2} fill={ink.cream} />
    )}
    <rect
      x={-23}
      y={-16}
      width={colors ? 46 : 28}
      height={colors ? 8 : 4}
      rx={colors ? 2 : 1}
      fill={colors ? accent : ink.dark}
    />
    {button && (
      <rect x={4} y={10} width={19} height={7} rx={3.5} fill={ink.blue} />
    )}
    {[0, 6].map((y) => (
      <rect
        key={y}
        x={colors ? 4 : -23}
        y={-4 + y}
        width={y ? 13 : 19}
        height={2.6}
        rx={1.3}
        fill={ink.dark}
        opacity={0.75}
      />
    ))}
    {photo === true ? (
      <g transform="translate(-11 5)">
        <rect x={-12} y={-10} width={22} height={21} rx={2} fill={ink.sky} />
        <g transform="translate(-1 8) scale(0.62)">
          <Cake color={accent === ink.red ? ink.yellow : accent} />
        </g>
      </g>
    ) : (
      <g transform={colors ? "translate(-12 5.500)" : "translate(13 5.500)"}>
        <rect
          x={-11}
          y={-10}
          width={22}
          height={20}
          rx={2}
          fill={ink.paper}
          stroke={ink.gap}
          strokeWidth={1.6}
          strokeDasharray={photo ? undefined : "3 2.500"}
        />
        {photo === "broken" && (
          <path
            d="M-4-4L4 4M4-4L-4 4"
            stroke={ink.red}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        )}
      </g>
    )}
  </g>
)

// Stands on 0,0, about 26 tall.
export const Cake = ({ color = ink.yellow }: { color?: string }) => (
  <>
    <path d="M-14 0V-13Q-14-17 0-17T14-13V0Z" fill={color} />
    <path
      d="M-14-11V-13Q-14-18 0-18T14-13V-11Q10-7 7-11 3-6 0-11-4-6-7-11-11-7-14-11Z"
      fill={ink.paper}
    />
    <path
      d="M-14 0V-13Q-14-18 0-18T14-13V0Z"
      fill="none"
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <circle cy={-21} r={3.8} fill={ink.red} stroke={ink.dark} />
  </>
)

export const Lock = ({ open }: { open?: boolean }) => (
  <>
    <path
      d={open ? "M-5-3V-9A5 5 0 0 1 5-10" : "M-5-3V-7A5 5 0 0 1 5-7V-3"}
      fill="none"
      stroke={ink.dark}
      strokeWidth={2.6}
      strokeLinecap="round"
    />
    <rect x={-8} y={-3} width={16} height={12} rx={2.5} fill={ink.dark} />
    <circle cy={2} r={1.8} fill={ink.yellow} />
  </>
)

// A board with a status code on it.
export const Board = ({
  color,
  children,
}: {
  color: string
  children: ReactNode
}) => (
  <>
    <path d="M0 0V-12" stroke={ink.plank} strokeWidth={4} />
    <rect
      x={-25}
      y={-38}
      width={50}
      height={27}
      rx={5}
      fill={color}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <Label at={[0, -18.5]} size={17} fill={ink.paper} mono>
      {children}
    </Label>
  </>
)

// A strip of paper with a number on it.
export const Slip = ({
  children,
  w = 90,
}: {
  children: string
  w?: number
}) => (
  <g transform="translate(0 -10)">
    <rect
      x={-w / 2}
      y={-11}
      width={w}
      height={21}
      rx={2.5}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <Label at={[0, 4]} size={12} fill={ink.dark} mono>
      {children}
    </Label>
  </g>
)

// Snow all the way, for scenes where everyone stands on the same side.
export const Field = ({
  w,
  h,
  floor,
  sun = 0.5,
}: {
  w: number
  h: number
  floor: number
  sun?: number
}) => (
  <>
    <rect width={w} height={h} fill={ink.sky} />
    <circle cx={w * sun} cy={34} r={16} fill={ink.sun} />
    <path
      d={`M0 ${floor}V${floor * 0.62}L${w * 0.14} ${floor * 0.3}L${w * 0.32} ${floor * 0.72}L${w * 0.5} ${floor * 0.36}L${w * 0.7} ${floor * 0.74}L${w * 0.86} ${floor * 0.34}L${w} ${floor * 0.6}V${floor}Z`}
      fill={ink.far}
    />
    <path
      d={`M0 ${floor}V${floor * 0.86}Q${w * 0.2} ${floor * 0.72} ${w * 0.45} ${floor * 0.88}T${w} ${floor * 0.82}V${floor}Z`}
      fill={ink.mid}
    />
    <rect y={floor} width={w} height={h - floor} fill={ink.snow} />
    <path d={`M0 ${floor}H${w}`} stroke={ink.gap} strokeWidth={2} />
  </>
)

export const Trail = ({ d }: { d: string }) => (
  <>
    <path
      d={d}
      fill="none"
      stroke={ink.paper}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <path
      d={d}
      fill="none"
      stroke={ink.dark}
      strokeWidth={3}
      strokeLinecap="round"
      strokeDasharray="0.1 8"
    />
  </>
)

// A label on a string, with until when something is good.
export const Tag = ({
  children,
  over,
}: {
  children: string
  over?: boolean
}) => (
  <>
    <path d="M0-14V-4" stroke={ink.dark} strokeWidth={1.8} />
    <path
      d="M-24-4H24L31 7L24 18H-24Q-28 18-28 14V0Q-28-4-24-4Z"
      fill={over ? ink.gap : ink.yellow}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <Label at={[0, 11.5]} size={13} fill={ink.dark} mono>
      {children}
    </Label>
    {over && <path d="M-22 7H22" stroke={ink.red} strokeWidth={2.6} />}
  </>
)

// A small stand of a CDN, 84 wide, with a young bear. What it keeps is drawn on the
// shelf next to it.
export const Stand = ({
  left = 14,
  right = -14,
  eyes = 0,
  delay = 0,
  children,
}: {
  left?: number
  right?: number
  eyes?: number
  delay?: number
  children?: ReactNode
}) => (
  <>
    <rect
      x={-36}
      y={-82}
      width={72}
      height={82}
      fill={ink.cream}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <g transform="translate(-13 -4) scale(0.72)">
      <Bear left={left} right={right} eyes={eyes} mood="happy" delay={delay} />
    </g>
    <g transform="translate(19 -42)">
      <path d="M-15 14H15" stroke={ink.plank} strokeWidth={3.5} />
      {children}
    </g>
    <rect
      x={-41}
      y={-24}
      width={82}
      height={24}
      fill={ink.wood}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path
      d="M-47-78L-36-100H36L47-78Z"
      fill={ink.green}
      stroke={ink.dark}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <Sign at={[0, -89]} w={42}>
      CDN
    </Sign>
  </>
)

export const Coin = () => (
  <>
    <circle r={9.5} fill={ink.yellow} stroke={ink.dark} strokeWidth={2} />
    <circle r={5.5} fill="none" stroke={ink.dark} strokeWidth={1.4} />
  </>
)

// Proof that something was paid.
export const Receipt = ({ s = 1 }: { s?: number }) => (
  <g transform={`scale(${s})`}>
    <path
      d="M-9-12H9V12L6 9 3 12 0 9-3 12-6 9-9 12Z"
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <path
      d="M-5-6H5M-5-1.500H2"
      stroke={ink.dark}
      strokeWidth={1.6}
      strokeLinecap="round"
    />
    <path
      d="M-1 4L1.500 6.500L6 1"
      fill="none"
      stroke={ink.green}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
)
