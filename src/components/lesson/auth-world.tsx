import {
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react"
import { ArrowRightIcon, RotateCcwIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUi } from "@/i18n"
import { EASE } from "@/lib/motion"
import { cn } from "@/lib/utils"

// The world the auth scenes play in: Ana at her browser by day, and below it (or
// next to it on a wide screen) whoever is on the other end. A scene is a drawing of
// one step. Going to the next step only changes where things are, and every `Move`
// slides there on its own. Parts draw around their own 0,0.

export const ink = {
  day: "oklch(0.93 0.03 200)",
  mid: "oklch(0.8 0.045 200)",
  night: "oklch(0.31 0.035 225)",
  nightWindow: "oklch(0.39 0.035 225)",
  nightBar: "oklch(0.26 0.03 225)",
  nightLine: "oklch(0.55 0.04 225)",
  nightText: "oklch(0.93 0.02 210)",
  paper: "oklch(0.995 0.002 200)",
  soft: "oklch(0.95 0.015 200)",
  line: "oklch(0.8 0.03 205)",
  dark: "oklch(0.27 0.03 230)",
  teal: "oklch(0.52 0.1 190)",
  gold: "oklch(0.8 0.14 82)",
  goldDark: "oklch(0.45 0.09 70)",
  goldLight: "oklch(0.88 0.11 88)",
  hair: "oklch(0.33 0.05 45)",
  skin: "oklch(0.76 0.07 60)",
  shirt: "oklch(0.55 0.13 38)",
  pale: "oklch(0.88 0.03 75)",
  red: "oklch(0.54 0.19 27)",
  green: "oklch(0.5 0.12 155)",
  floor: "oklch(0.86 0.035 195)",
  nightFloor: "oklch(0.25 0.03 225)",
  light: "oklch(0.95 0.07 95)",
  wood: "oklch(0.62 0.08 60)",
  woodDark: "oklch(0.45 0.07 55)",
  woodLight: "oklch(0.72 0.08 65)",
  jeans: "oklch(0.45 0.07 250)",
  chair: "oklch(0.62 0.07 285)",
  suit: "oklch(0.4 0.07 280)",
  uniform: "oklch(0.43 0.09 190)",
  gray: "oklch(0.72 0.02 240)",
}

export type Point = readonly [x: number, y: number]

const IN_OUT = "cubic-bezier(.77,0,.175,1)"
// Overshoots a little, for things that pop up.
const POP = "cubic-bezier(.34,1.4,.64,1)"
const eases = { out: EASE, inOut: IN_OUT, pop: POP }

// Something that can be elsewhere in the next step. `delay` is only for entering
// the current step, so pass 0 (or nothing) in the others.
export function Move({
  to: [x, y],
  scale = 1,
  turn = 0,
  show = true,
  delay = 0,
  ms = 500,
  ease = "out",
  children,
}: {
  to: Point
  scale?: number
  turn?: number
  show?: boolean
  delay?: number
  ms?: number
  ease?: keyof typeof eases
  children: ReactNode
}) {
  const style: CSSProperties = {
    transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${scale})`,
    opacity: show ? 1 : 0,
    transition: `transform ${ms}ms ${eases[ease]} ${delay}ms, opacity 160ms ease ${delay}ms`,
  }
  return (
    // The important delay beats the inline one, so a still step is still at once.
    <g className="motion-reduce:delay-0!" style={style}>
      {children}
    </g>
  )
}

export function Label({
  at: [x, y],
  size = 12.5,
  fill = ink.dark,
  anchor = "middle",
  mono,
  recolorAfter = 0,
  children,
}: {
  at: Point
  size?: number
  fill?: string
  anchor?: "start" | "middle" | "end"
  mono?: boolean
  // Wait this long before a new `fill` shows, for a label that changes background.
  recolorAfter?: number
  children: ReactNode
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={600}
      textAnchor={anchor}
      style={{ fill, transition: `fill 160ms ease ${recolorAfter}ms` }}
      className={cn("motion-reduce:delay-0!", mono && "font-mono")}
    >
      {children}
    </text>
  )
}

export type Mood = "smile" | "flat" | "sad" | "oh"
const mouths: Record<Mood, string> = {
  smile: "M-6 0Q0 6 6 0",
  flat: "M-5 2H5",
  sad: "M-6 4Q0-2 6 4",
  oh: "M-3 2A3 3 0 1 0 3 2A3 3 0 1 0-3 2",
}
// `delay` holds a face back until the thing it reacts to has happened.
export const Mouth = ({
  mood,
  x = 0,
  y,
  delay = 0,
}: {
  mood: Mood
  x?: number
  y: number
  delay?: number
}) => (
  <g transform={`translate(${x} ${y})`}>
    {(Object.keys(mouths) as Mood[]).map((m) => (
      <path
        key={m}
        d={mouths[m]}
        fill="none"
        stroke={ink.dark}
        strokeWidth={2}
        strokeLinecap="round"
        className="motion-reduce:delay-0!"
        style={{
          opacity: m === mood ? 1 : 0,
          transition: `opacity 0s ${delay}ms`,
        }}
      />
    ))}
  </g>
)

export const Shadow = ({ rx, x = 0 }: { rx: number; x?: number }) => (
  <ellipse cx={x} rx={rx} ry={5} fill={ink.dark} opacity={0.22} />
)

// Light that falls through a shape and fades out on the way down.
export function Light({
  d,
  strength = 0.35,
}: {
  d: string
  strength?: number
}) {
  const id = useId()
  return (
    <>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor={ink.light} stopOpacity={strength} />
        <stop offset="1" stopColor={ink.light} stopOpacity="0" />
      </linearGradient>
      <path d={d} fill={`url(#${id})`} />
    </>
  )
}

export const AnaHead = ({
  mood = "smile",
  delay,
}: {
  mood?: Mood
  delay?: number
}) => (
  <>
    <circle cy={-26} r={9} fill={ink.hair} />
    <path
      d="M-21 2C-25-22-14-29 0-29S25-22 21 2C21 14 14 16 14 16H-14S-21 14-21 2Z"
      fill={ink.hair}
    />
    <ellipse rx={16} ry={18} fill={ink.skin} />
    <path
      d="M-17-2C-16-16-6-20 2-19 0-12-8-7-17-2ZM17-2C17-13 10-19 2-19 4-11 10-6 17-2Z"
      fill={ink.hair}
    />
    <circle cx={-4} cy={1} r={2} fill={ink.dark} />
    <circle cx={8} cy={1} r={2} fill={ink.dark} />
    <Mouth mood={mood} x={2} y={8} delay={delay} />
  </>
)

export const Ana = ({ name }: { name: string }) => (
  <>
    <path d="M-36 0C-36-24-22-30 0-30S36-24 36 0Z" fill={ink.shirt} />
    <path d="M-7-40H7V-29Q0-22-7-29Z" fill={ink.skin} />
    <g transform="translate(0 -56)">
      <AnaHead />
    </g>
    <Label at={[0, -7]} fill={ink.paper}>
      {name}
    </Label>
  </>
)

// Ana from top to toe in her armchair, facing right. The floor is at 0,0.
export const AnaSitting = ({ sips = false }: { sips?: boolean }) => (
  <>
    <Shadow rx={44} x={6} />
    <path
      d="M-26-2V-14M20-2V-14"
      stroke={ink.woodDark}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path
      d="M-40-84Q-40-97-28-97T-16-84V-36H28V-13H-31Q-40-13-40-22Z"
      fill={ink.chair}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <path
      d="M-4-39H24Q34-39 34-29V-8"
      fill="none"
      stroke={ink.jeans}
      strokeWidth={15}
      strokeLinejoin="round"
    />
    <path d="M26 0V-9H39Q48-8 48 0Z" fill={ink.dark} />
    <path d="M-21-32V-70Q-20-89 0-89T20-70V-32Z" fill={ink.shirt} />
    <path d="M-6-99H8V-87Q1-80-6-87Z" fill={ink.skin} />
    <g transform="translate(2 -113)">
      <AnaHead />
    </g>
    <Move to={[5, -73]} turn={sips ? -62 : 0} ms={600} ease="inOut">
      <path
        d="M0 0Q2 18 14 22L26 18"
        fill="none"
        stroke={ink.dark}
        strokeWidth={14.5}
        strokeLinecap="round"
      />
      <path
        d="M0 0Q2 18 14 22L26 18"
        fill="none"
        stroke={ink.shirt}
        strokeWidth={11.5}
        strokeLinecap="round"
      />
      <Move to={[33, 13]} turn={sips ? 40 : 0} ms={600} ease="inOut">
        <g stroke={ink.dark} strokeWidth={1.6} strokeLinejoin="round">
          <path d="M6-5q7 0 6 5t-6 4" fill="none" />
          <path d="M-7-9H7V5Q7 9 3 9H-3Q-7 9-7 5Z" fill={ink.paper} />
        </g>
        <circle cx={-6} cy={4} r={5.5} fill={ink.skin} />
      </Move>
    </Move>
  </>
)

// One of Ana's arms, hanging down from the shoulder at 0,0. Her hand is at 0,37.
const AnaArm = () => (
  <>
    {[
      [ink.dark, 14.5],
      [ink.shirt, 11.5],
    ].map(([stroke, width]) => (
      <path
        key={stroke}
        d="M0 0Q5 14 1 29"
        fill="none"
        stroke={stroke as string}
        strokeWidth={width}
        strokeLinecap="round"
      />
    ))}
    <circle
      cy={37}
      r={6.5}
      fill={ink.skin}
      stroke={ink.dark}
      strokeWidth={1.4}
    />
  </>
)

// Ana on her feet. The arms turn around the shoulders: 0 hangs down, 90 is level.
export const AnaStanding = ({
  left = 6,
  right = 6,
  mood,
  delay,
}: {
  left?: number
  right?: number
  mood?: Mood
  delay?: number
}) => (
  <>
    <Shadow rx={34} />
    <path
      d="M-9-6V-46M9-6V-46"
      stroke={ink.jeans}
      strokeWidth={15}
      strokeLinecap="round"
    />
    <path d="M-17 0V-8H-4Q-1-7-1 0ZM1 0V-8H14Q17-7 17 0Z" fill={ink.dark} />
    <path d="M-21-40V-82Q-20-101 0-101T21-82V-40Z" fill={ink.shirt} />
    <path d="M-6-111H8V-99Q1-92-6-99Z" fill={ink.skin} />
    <g transform="translate(1 -125)">
      <AnaHead mood={mood} delay={delay} />
    </g>
    <Move to={[-19, -90]} turn={left}>
      <AnaArm />
    </Move>
    <Move to={[19, -90]} turn={-right}>
      <g transform="scale(-1 1)">
        <AnaArm />
      </g>
    </Move>
  </>
)

// The browser as a helper at a desk. His head is a browser window.
export const Helper = ({
  mood = "smile",
  look = 0,
  strict = false,
  turn = 0,
  delay = 0,
}: {
  mood?: Mood
  look?: number
  strict?: boolean
  turn?: number
  delay?: number
}) => (
  <>
    <path
      d="M-27 54V18Q-27 0-10 0H10Q27 0 27 18V54Z"
      fill={ink.uniform}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <path d="M-9 0 0 11 9 0Z" fill={ink.paper} />
    <path d="M0 8-5 14 0 32 5 14Z" fill={ink.red} />
    <Move to={[0, -27]} turn={turn} delay={delay}>
      <rect
        x={-31}
        y={-26}
        width={62}
        height={52}
        rx={10}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <path
        d="M-30-12V-16A9 9 0 0 1-21-25H21A9 9 0 0 1 30-16V-12Z"
        fill={ink.teal}
      />
      {[-22, -15, -8].map((x) => (
        <circle key={x} cx={x} cy={-18.5} r={2.3} fill={ink.paper} />
      ))}
      <Move to={[look, 0]} delay={delay} ms={300}>
        <circle cx={-9} cy={1} r={3} fill={ink.dark} />
        <circle cx={9} cy={1} r={3} fill={ink.dark} />
        <Mouth mood={mood} y={11} delay={delay} />
        <Move to={[0, 0]} show={strict} delay={delay}>
          <path
            d="M-15-8-5-5M15-8 5-5"
            stroke={ink.dark}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
        </Move>
      </Move>
    </Move>
  </>
)

// One of the helper's arms, hanging down from the shoulder at 0,0.
export const HelperArm = () => (
  <>
    <path
      d="M0 0Q7 14 1 32"
      fill="none"
      stroke={ink.dark}
      strokeWidth={14.5}
      strokeLinecap="round"
    />
    <path
      d="M0 0Q7 14 1 32"
      fill="none"
      stroke={ink.uniform}
      strokeWidth={11}
      strokeLinecap="round"
    />
    <g fill={ink.paper} stroke={ink.dark} strokeWidth={1.6}>
      <circle cy={39} r={7.5} />
      <circle cx={-6} cy={35} r={3.5} />
    </g>
  </>
)

// Whoever works at the counter on the server's side. The counter hides the rest.
export const Clerk = ({ mood, delay }: { mood: Mood; delay?: number }) => (
  <>
    <path
      d="M-28 40V14Q-28-4-8-4H8Q28-4 28 14V40Z"
      fill={ink.suit}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <path d="M-10-4 0 12 10-4Z" fill={ink.paper} />
    <path d="M-9 2 0 6 9 2V11L0 7-9 11Z" fill={ink.red} />
    <g transform="translate(0 -22)">
      <ellipse rx={16} ry={18} fill={ink.pale} />
      <path
        d="M-17 0C-20-22-6-22 0-20 8-24 20-18 17 0 13-10 8-11 0-11S-13-10-17 0Z"
        fill={ink.gray}
      />
      <g fill={ink.paper} stroke={ink.dark} strokeWidth={1.6}>
        <circle cx={-7} r={5.5} />
        <circle cx={7} r={5.5} />
      </g>
      <circle cx={-8.5} r={1.8} fill={ink.dark} />
      <circle cx={5.5} r={1.8} fill={ink.dark} />
      <Mouth mood={mood} y={9} delay={delay} />
    </g>
  </>
)

const EyeMask = ({ look }: { look: number }) => (
  <>
    <path d="M-16-6H16V3C16 8 5 8 0 4-5 8-16 8-16 3Z" fill={ink.dark} />
    {[-7, 7].map((x) => (
      <g key={x}>
        <circle cx={x} cy={-1} r={3.6} fill={ink.paper} />
        <circle cx={x + look} cy={-1} r={1.7} fill={ink.dark} />
      </g>
    ))}
  </>
)

// The burglar's hat and mask, also his sign in small.
export const BurglarMask = () => (
  <>
    <path d="M-17-5C-18-28 18-28 17-5Z" fill={ink.dark} />
    <rect x={-19} y={-10} width={38} height={7} rx={3.5} fill={ink.red} />
    <EyeMask look={2} />
  </>
)

// The bad script, as a burglar. Same eye mask as the attacker who sent it.
export function Burglar({
  name,
  mood = "smile",
}: {
  name: string
  mood?: Mood
}) {
  const clip = useId()
  return (
    <>
      <clipPath id={clip}>
        <path d="M-24 70V22C-24 6-14 2 0 2S24 6 24 22V70Z" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect x={-24} width={48} height={70} fill={ink.paper} />
        {[0, 12, 24, 36, 48, 60].map((y) => (
          <rect key={y} x={-24} y={y} width={48} height={6} fill={ink.dark} />
        ))}
        <rect x={-24} y={14} width={48} height={18} fill={ink.red} />
        <Label at={[0, 26.5]} size={11.5} fill={ink.paper} mono>
          {name}
        </Label>
      </g>
      <path
        d="M-24 70V22C-24 6-14 2 0 2S24 6 24 22V70"
        fill="none"
        stroke={ink.dark}
        strokeWidth={1.5}
      />
      <g transform="translate(0 -12)">
        <ellipse rx={16} ry={17} fill={ink.pale} />
        <BurglarMask />
        <Mouth mood={mood} x={2} y={10} />
      </g>
    </>
  )
}

// The burglar on his feet, with the floor at 0,0.
export const BurglarStanding = (props: { name: string; mood?: Mood }) => (
  <>
    <Shadow rx={30} />
    <path
      d="M-10-6V-34M10-6V-34"
      stroke={ink.dark}
      strokeWidth={14}
      strokeLinecap="round"
    />
    <path d="M-19 0V-7H-4V0ZM4 0V-7H19V0Z" fill={ink.nightLine} />
    <g transform="translate(0 -96)">
      <Burglar {...props} />
    </g>
  </>
)

// The burglar's sleeve, with a glove whose fingertips end at 0,0.
export const Arm = () => (
  <>
    <path d="M-90 0H-22" stroke={ink.paper} strokeWidth={13} />
    <path
      d="M-90 0H-22"
      stroke={ink.dark}
      strokeWidth={13}
      strokeDasharray="6 6"
    />
    <g fill={ink.dark}>
      <circle cx={-15} r={8.5} />
      <rect x={-15} y={-8.5} width={15} height={7} rx={3.5} />
      <rect x={-15} y={1.5} width={15} height={7} rx={3.5} />
    </g>
  </>
)

// The attacker's arm, from the shoulder at 0,0 to a glove on the right.
export const AttackerArm = () => (
  <>
    <path
      d="M0 0Q22 12 44 2"
      fill="none"
      stroke={ink.nightLine}
      strokeWidth={16}
      strokeLinecap="round"
    />
    <path
      d="M0 0Q22 12 44 2"
      fill="none"
      stroke={ink.dark}
      strokeWidth={13}
      strokeLinecap="round"
    />
    <circle
      cx={52}
      cy={-1}
      r={7.5}
      fill={ink.nightBar}
      stroke={ink.nightLine}
      strokeWidth={1.5}
    />
  </>
)

export const Attacker = ({
  name,
  mood,
  delay,
}: {
  name: string
  mood: Mood
  delay?: number
}) => (
  <>
    <g fill={ink.dark} stroke={ink.nightLine} strokeWidth={1.5}>
      <path d="M-38 1C-38-26-22-34 0-34S38-26 38 1Z" />
      <path d="M-25-46C-27-76-14-88 0-88S27-76 25-46C23-32 12-28 0-28S-23-32-25-46Z" />
    </g>
    <ellipse cy={-55} rx={16} ry={19} fill={ink.pale} />
    <g transform="translate(0 -57)">
      <EyeMask look={-2} />
    </g>
    <Mouth mood={mood} x={-1} y={-45} delay={delay} />
    <Label at={[0, -7]} size={12} fill={ink.nightText}>
      {name}
    </Label>
  </>
)

// Ana's face on a stick, for whoever pretends to be her.
export const AnaMask = () => (
  <>
    <path
      d="M4 14 19 37"
      stroke={ink.goldLight}
      strokeWidth={4}
      strokeLinecap="round"
    />
    <g stroke={ink.paper} strokeWidth={5} strokeLinejoin="round">
      <circle cy={-26} r={9} />
      <path d="M-21 2C-25-22-14-29 0-29S25-22 21 2C21 14 14 16 14 16Q0 22-14 16S-21 14-21 2Z" />
    </g>
    <AnaHead />
  </>
)

const keyShape = "M0 16V38M0 36H7M0 28H6"
// The token is a key, always the same gold one. It hangs from its ring at 0,0.
export const TokenKey = () => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <g stroke={ink.goldDark} strokeWidth={8}>
      <circle cy={9} r={7} />
      <path d={keyShape} />
    </g>
    <g stroke={ink.gold} strokeWidth={4.5}>
      <circle cy={9} r={7} />
      <path d={keyShape} />
    </g>
  </g>
)

// Where a key would be, if there was one.
export const NoKey = ({ stroke = ink.nightText }: { stroke?: string }) => (
  <path
    d="M-10 9A10 10 0 1 1 5 17.6V24H10V31H11V41H-5V17.6A10 10 0 0 1-10 9Z"
    fill="none"
    stroke={stroke}
    strokeWidth={1.8}
    strokeDasharray="3 3.5"
  />
)

export const Padlock = ({ fill }: { fill: string }) => (
  <>
    <path
      d="M-6-2V-8A6 6 0 0 1 6-8V-2"
      fill="none"
      stroke={fill}
      strokeWidth={3}
    />
    <rect x={-10} y={-2} width={20} height={15} rx={4} fill={fill} />
  </>
)

// A strongbox with the key's shape on it and a padlock, 60 wide and 40 tall.
export const LockedBox = () => (
  <>
    <rect
      x={-30}
      y={-20}
      width={60}
      height={40}
      rx={6}
      fill={ink.teal}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path d="M-30-7H30" stroke={ink.dark} strokeWidth={2} />
    <g transform="translate(-20 7) rotate(-90) scale(.62)">
      <TokenKey />
    </g>
    <g transform="translate(17 -5) scale(.95)">
      <rect x={-13} y={-5} width={26} height={21} rx={6} fill={ink.dark} />
      <Padlock fill={ink.goldLight} />
    </g>
  </>
)

// What someone says, with the tip of the tail at 0,0.
export const Bubble = ({ w, children }: { w: number; children: ReactNode }) => (
  <>
    <path
      d={`M${9 - w / 2}-40H${w / 2 - 9}a9 9 0 0 1 9 9V-17a9 9 0 0 1-9 9H7L0 0-7-8H${9 - w / 2}a9 9 0 0 1-9-9V-31a9 9 0 0 1 9-9Z`}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    {children}
  </>
)

// Yes, no or in between, as a mark and not only a color.
export const Mark = ({ ok }: { ok: boolean | "partly" }) => (
  <>
    <circle
      r={10}
      fill={ok === "partly" ? ink.goldDark : ok ? ink.green : ink.red}
    />
    <path
      d={
        ok === "partly"
          ? "M-5 1Q-2.5-3 0 0T5-1"
          : ok
            ? "M-4.5 0-1.5 3.5 4.5-3.5"
            : "M-4-4 4 4M4-4-4 4"
      }
      fill="none"
      stroke={ink.paper}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
)

// Says who does something, on the way it goes.
export const Tag = ({ fill, children }: { fill: string; children: string }) => (
  <>
    <rect x={-28} y={-9} width={56} height={18} rx={5} fill={fill} />
    <Label at={[0, 4]} size={11.5} fill={ink.paper} mono>
      {children}
    </Label>
  </>
)

export function Envelope() {
  return (
    <g strokeWidth={2} stroke={ink.dark} strokeLinejoin="round">
      <rect x={-24} y={-15} width={48} height={30} rx={4} fill={ink.paper} />
      <path d="M-23-12 0 4 23-12" fill="none" />
    </g>
  )
}

export function BrowserWindow({
  w,
  h,
  night,
  children,
}: {
  w: number
  h: number
  night?: boolean
  children?: ReactNode
}) {
  const edge = night ? ink.nightLine : ink.line
  return (
    <>
      <rect
        width={w}
        height={h}
        rx={11}
        fill={night ? ink.nightWindow : ink.paper}
        stroke={edge}
        strokeWidth={1.5}
      />
      <path
        d={`M.75 18V11A10.25 10.25 0 0 1 11 .75H${w - 11}A10.25 10.25 0 0 1 ${w - 0.75} 11V18Z`}
        fill={night ? ink.nightBar : ink.soft}
      />
      {[13, 22, 31].map((x) => (
        <circle key={x} cx={x} cy={9.5} r={2.7} fill={edge} />
      ))}
      {children}
    </>
  )
}

export const Cat = ({ fill = ink.teal }: { fill?: string }) => (
  <>
    <path
      d="M-14 11V-9L-7-4H7L14-9V11Z"
      fill={fill}
      stroke={fill}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <circle cx={-5} cy={3} r={1.8} fill={ink.paper} />
    <circle cx={5} cy={3} r={1.8} fill={ink.paper} />
  </>
)

export const Desk = ({
  w = 144,
  children,
}: {
  w?: number
  children?: ReactNode
}) => (
  <>
    <g stroke={ink.dark} strokeWidth={1.8}>
      <rect x={-w / 2} y={-64} width={w} height={64} rx={4} fill={ink.wood} />
      <rect
        x={-w / 2 - 8}
        y={-70}
        width={w + 16}
        height={11}
        rx={3}
        fill={ink.woodLight}
      />
    </g>
    {children}
  </>
)

export const NamePlate = ({ children }: { children: string }) => (
  <>
    <rect x={-56} y={-17} width={112} height={24} rx={4} fill={ink.paper} />
    <Label at={[0, 0]} size={14}>
      {children}
    </Label>
  </>
)

export const Window = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect
      width={62}
      height={58}
      rx={3}
      fill={ink.paper}
      stroke={ink.line}
      strokeWidth={5}
    />
    <circle cx={44} cy={18} r={8} fill={ink.goldLight} />
    <path d="M2 56V44Q16 28 30 42T60 38V56Z" fill={ink.mid} />
    <path d="M31 2V56M2 29H60" stroke={ink.line} strokeWidth={3} />
  </g>
)

export const at0 = ([x, y]: Point) => `translate(${x} ${y})`
export const add = ([x, y]: Point, dx: number, dy: number): Point => [
  x + dx,
  y + dy,
]

const Photo = ({ gone }: { gone: boolean }) => (
  <>
    <rect
      x={-22}
      y={-19}
      width={44}
      height={38}
      rx={5}
      fill={ink.soft}
      stroke={ink.line}
      strokeWidth={1.5}
      strokeDasharray={gone ? "4 4" : undefined}
    />
    <Move to={[0, 0]} show={!gone} delay={gone ? 800 : 0}>
      <Cat />
    </Move>
  </>
)

// What the site shows whoever is logged in as Ana, on any computer.
export const AnasPage = ({
  hello,
  photoGone = false,
}: {
  hello: string
  photoGone?: boolean
}) => (
  <>
    <g transform="translate(24 40) scale(.42)">
      <AnaHead />
    </g>
    <Label at={[38, 43]} size={13} anchor="start">
      {hello}
    </Label>
    <g transform="translate(38 78)">
      <Photo gone={photoGone} />
    </g>
  </>
)

// The spot in Ana's browser where the token is kept.
export const Storage = ({
  name,
  token,
  children,
}: {
  name: readonly string[]
  token: string
  children: ReactNode
}) => (
  <>
    <rect
      x={-45}
      y={-54}
      width={90}
      height={114}
      rx={9}
      fill={ink.soft}
      stroke={ink.line}
      strokeWidth={1.5}
    />
    {name.map((line, i) => (
      <Label key={line} at={[0, -38 + i * 13]} size={11.5} mono>
        {line}
      </Label>
    ))}
    {children}
    <Label at={[0, 52]} size={11.5} fill={ink.goldDark} mono>
      {token}
    </Label>
  </>
)

// A visitor's comment. The burglar hides behind it: all the way, peeking or out.
export function Comment({
  text,
  script,
  burglar,
  mood,
  open,
  delay,
}: {
  text: string
  script: string
  burglar: "hidden" | "peek" | "out"
  mood?: Mood
  open: boolean
  delay?: number
}) {
  const clip = useId()
  const y = { hidden: 40, peek: -7, out: -58 }[burglar]
  return (
    <>
      <clipPath id={clip}>
        <rect x={-60} y={-110} width={140} height={112} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <Move to={[24, y]} ease="pop" ms={520} delay={delay}>
          <Burglar name={script} mood={mood} />
        </Move>
      </g>
      <Move to={[0, 0]} turn={open ? -4 : 0} ease="pop">
        <path
          d="M-50-15H50A8 8 0 0 1 58-7V9A8 8 0 0 1 50 17H-34L-44 26V17H-50A8 8 0 0 1-58 9V-7A8 8 0 0 1-50-15Z"
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={1.8}
        />
        <Label at={[0, 6]} size={13}>
          {text}
        </Label>
      </Move>
    </>
  )
}

// Dots that end in an arrow, so a still picture shows the way something went.
export function Trail({
  from,
  to,
  bend = 0,
  show,
  delay = 0,
  fill,
  edge = ink.paper,
}: {
  from: Point
  to: Point
  bend?: number
  show: boolean
  delay?: number
  fill: string
  edge?: string
}) {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]]
  const far = Math.hypot(dx, dy)
  const n = Math.max(2, Math.round(far / 11))
  const spot = (t: number): Point => {
    const side = (bend * 4 * t * (1 - t)) / far
    return [from[0] + dx * t - dy * side, from[1] + dy * t + dx * side]
  }
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1)
    const [x, y] = spot(t)
    const [backX, backY] = spot(t - 0.05)
    return (
      <Move
        key={i}
        to={[x, y]}
        turn={(Math.atan2(y - backY, x - backX) * 180) / Math.PI}
        show={show}
        delay={show ? delay + i * 35 : 0}
      >
        <path
          d={
            i === n - 1
              ? "M-5-6 6 0-5 6Z"
              : "M-2.6 0A2.6 2.6 0 0 1 2.6 0A2.6 2.6 0 0 1-2.6 0Z"
          }
          fill={fill}
          stroke={edge}
          strokeWidth={0.9}
          strokeLinejoin="round"
        />
      </Move>
    )
  })
}

export const PANEL = { w: 320, top: 200, low: 160 }

// Where a point of the lower half ends up: below Ana, or next to her when wide.
export const lower = (wide: boolean, [x, y]: Point): Point =>
  wide ? [x + PANEL.w, y + 40] : [x, y + PANEL.top]

export type SceneProps = { at: number; wide: boolean }

type Size = readonly [w: number, h: number]
type Sizes = { wide: Size; narrow: Size }
const halves: Sizes = {
  wide: [PANEL.w * 2, PANEL.top],
  narrow: [PANEL.w, PANEL.top + PANEL.low],
}

// The card around a scene: the drawing on top, a caption and one button below. It
// moves one step per tap and keeps its height, whatever the caption says.
export function SceneFigure({
  scene: Scene,
  size = halves,
  text,
}: {
  scene: (props: SceneProps) => ReactNode
  size?: Sizes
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
    // Start over with a fresh drawing. Sliding back would look like the key returns.
    setAt(0)
    setRun(run + 1)
  }

  return (
    <figure className="@container overflow-hidden rounded-xl bg-muted/50 ring-1 ring-foreground/5">
      <div ref={stage} aria-hidden="true">
        {[false, true].map((wide) => (
          <svg
            key={`${wide}-${run}`}
            viewBox={`0 0 ${size[wide ? "wide" : "narrow"].join(" ")}`}
            className={cn(
              "w-full select-none",
              wide ? "hidden @xl:block" : "block @xl:hidden",
              run > 0 && "animate-in duration-200 fade-in"
            )}
          >
            <Scene at={at} wide={wide} />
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
          {text.captions.map((caption) => (
            <span
              key={caption}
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
