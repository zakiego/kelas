import type { CSSProperties, ReactNode } from "react"
import { EASE } from "@/lib/motion"
import { Label, Mouth, Move } from "./scene-kit"

// The world the hash table scenes play in: a green coat check with five lockers and an
// octopus behind the counter. A key is a bag with its name on it.

export const ink = {
  wall: "oklch(0.45 0.075 152)",
  deep: "oklch(0.31 0.055 155)",
  steel: "oklch(0.62 0.085 152)",
  steelDark: "oklch(0.53 0.085 152)",
  cream: "oklch(0.94 0.035 95)",
  edge: "oklch(0.85 0.05 95)",
  paper: "oklch(0.985 0.012 95)",
  dark: "oklch(0.26 0.04 160)",
  coral: "oklch(0.72 0.15 32)",
  rust: "oklch(0.57 0.16 32)",
  sun: "oklch(0.85 0.14 88)",
  sand: "oklch(0.76 0.09 62)",
  brown: "oklch(0.55 0.09 52)",
  sky: "oklch(0.82 0.08 230)",
  rose: "oklch(0.8 0.11 0)",
  light: "oklch(0.88 0.05 150)",
  shade: "oklch(0.4 0.068 154)",
  green: "oklch(0.5 0.12 155)",
}

type Mood = "calm" | "happy" | "oh"
const MOUTHS: Record<Mood, string> = {
  calm: "M-3.500 5Q0 7.500 3.500 5",
  happy: "M-4.500 4Q0 10 4.500 4Z",
  oh: "M-2.200 6.500A2.200 2.600 0 1 0 2.200 6.500A2.200 2.600 0 1 0-2.200 6.500Z",
}

const Face = ({ mood, delay }: { mood: Mood; delay?: number }) => (
  <>
    <circle cx={-6.5} r={2.3} fill={ink.dark} />
    <circle cx={6.5} r={2.3} fill={ink.dark} />
    <Mouth
      shapes={MOUTHS}
      filled={["happy", "oh"]}
      mood={mood}
      line={ink.dark}
      delay={delay}
    />
  </>
)

// Bags without ears, for whoever isn't in this list.
const PLAIN = [ink.light, ink.sand, ink.sun]
export const bagFill = (name: string) =>
  EARS[name]?.fill ?? PLAIN[name.charCodeAt(0) % PLAIN.length]
const EARS: Partial<Record<string, { fill: string; ears: ReactNode }>> = {
  cat: {
    fill: ink.sun,
    ears: <path d="M-23-26V-49L-8-38M23-26V-49L8-38" />,
  },
  dog: {
    fill: ink.sand,
    // They hang down over the bag, darker than it.
    ears: null,
  },
  act: {
    fill: ink.sky,
    ears: <path d="M-11-37 0-58 11-37Z" />,
  },
  // With a bow, so it's easy to find again.
  ana: {
    fill: ink.rose,
    ears: (
      <path
        d="M12-37 3-45V-30ZM12-37 21-45V-30Z"
        fill={ink.rust}
        stroke={ink.rust}
      />
    ),
  },
}

// A bag that stands on 0,0. 46 wide and 38 tall, without what sticks out on top.
export function Bag({
  name,
  mood = "calm",
  moodDelay,
}: {
  name: string
  mood?: Mood
  moodDelay?: number
}) {
  const fill = bagFill(name)
  return (
    <>
      <path
        d="M-8-37V-41Q-8-46 0-46T8-41V-37"
        fill="none"
        stroke={ink.edge}
        strokeWidth={3.5}
      />
      <g fill={fill} stroke={fill} strokeWidth={2} strokeLinejoin="round">
        {EARS[name]?.ears}
        <rect x={-22} y={-37} width={44} height={35} rx={8} />
      </g>
      {name === "dog" && (
        <path
          d="M-15-40Q-27-40-25-19-22-12-17-19-14-30-11-38ZM15-40Q27-40 25-19 22-12 17-19 14-30 11-38Z"
          fill={ink.brown}
        />
      )}
      <g transform="translate(0 -29)">
        <Face mood={mood} delay={moodDelay} />
      </g>
      <Label at={[0, -6.5]} size={13.5} fill={ink.dark} mono>
        {name}
      </Label>
    </>
  )
}

// The clerk, from the counter at 0,0 up. About 80 wide and 74 tall.
export const Octopus = ({
  mood = "calm",
  moodDelay,
  look = [0, 0],
  delay = 0,
}: {
  mood?: Mood
  moodDelay?: number
  look?: readonly [number, number]
  delay?: number
}) => (
  <>
    <path
      d="M-34 0C-34-12-30-16-29-28-40-74 40-74 29-28 30-16 34-12 34 0Z"
      fill={ink.coral}
    />
    {/* Arms that rest on the counter. */}
    <path
      d="M-27-5Q-42-4-44 6-43 14-36 11M-12-4Q-20 6-14 15-7 18-5 11M12-4Q20 6 14 15 7 18 5 11M27-5Q42-4 44 6 43 14 36 11"
      fill="none"
      stroke={ink.coral}
      strokeWidth={9.5}
      strokeLinecap="round"
    />
    <path d="M-18-61H18L15-73Q0-80-15-73Z" fill={ink.dark} />
    <rect x={-22} y={-63} width={44} height={6} rx={3} fill={ink.sun} />
    {[-11, 11].map((x) => (
      <circle key={x} cx={x} cy={-37} r={8.5} fill={ink.paper} />
    ))}
    <Move to={[look[0] * 3.5, look[1] * 3.5]} delay={delay} ms={300}>
      {[-11, 11].map((x) => (
        <circle key={x} cx={x} cy={-37} r={4} fill={ink.dark} />
      ))}
    </Move>
    <g transform="translate(0 -26)">
      <Mouth
        shapes={MOUTHS}
        filled={["happy", "oh"]}
        mood={mood}
        line={ink.dark}
        delay={moodDelay}
        width={2}
      />
    </g>
  </>
)

// An arm that grows along `d` from the octopus to what it wants.
export function Reach({
  d,
  show,
  delay = 0,
}: {
  d: string
  show: boolean
  delay?: number
}) {
  const style: CSSProperties = {
    strokeDashoffset: show ? 0 : 1,
    opacity: show ? 1 : 0,
    transition: `stroke-dashoffset ${show ? 460 : 260}ms ${EASE} ${delay}ms, opacity 80ms linear ${show ? delay : 180}ms`,
  }
  return (
    <path
      d={d}
      pathLength={1}
      strokeDasharray="1 1.100"
      fill="none"
      stroke={ink.coral}
      strokeWidth={13}
      strokeLinecap="round"
      className="motion-reduce:transition-none!"
      style={style}
    />
  )
}

// One locker, its bottom at 0,0. Without a door it's a cubby everyone can look into.
export function Locker({
  n,
  w,
  h,
  hot,
  delay = 0,
  children,
}: {
  n: number
  w: number
  h: number
  hot?: boolean
  delay?: number
  children?: ReactNode
}) {
  return (
    <>
      <rect
        x={-w / 2 - 3}
        y={-h - 27}
        width={w + 6}
        height={h + 31}
        rx={5}
        fill={ink.steel}
      />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={3} fill={ink.deep} />
      {children}
      <rect
        x={-14}
        y={-h - 22}
        width={28}
        height={18}
        rx={5}
        fill={ink.paper}
      />
      <Move to={[0, 0]} show={!!hot} delay={delay}>
        <rect
          x={-14}
          y={-h - 22}
          width={28}
          height={18}
          rx={5}
          fill={ink.sun}
        />
      </Move>
      <Label at={[0, -h - 8]} size={14} fill={ink.dark} mono>
        {n}
      </Label>
    </>
  )
}

// A door that hangs on the left side and swings open.
export function Door({
  w,
  h,
  open,
  delay = 0,
}: {
  w: number
  h: number
  open: boolean
  delay?: number
}) {
  return (
    <g transform={`translate(${-w / 2} 0)`}>
      <g
        className="motion-reduce:transition-none!"
        style={{
          transform: `scaleX(${open ? 0.07 : 1})`,
          transition: `transform 380ms ${EASE} ${delay}ms`,
        }}
      >
        <rect y={-h} width={w} height={h + 1} rx={3} fill={ink.steelDark} />
        <path
          d={`M${w * 0.28} ${-h + 14}H${w * 0.72}M${w * 0.28} ${-h + 22}H${w * 0.72}M${w * 0.28} ${-h + 30}H${w * 0.72}`}
          stroke={ink.wall}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
        <circle cx={w - 10} cy={-h * 0.46} r={4} fill={ink.sun} />
      </g>
    </g>
  )
}

// What the hash gives for a key.
export const Ticket = ({
  word,
  number,
  known,
  delay = 0,
}: {
  word: string
  number: number
  known: boolean
  delay?: number
}) => (
  <>
    <path
      d="M-44-17H44V-6A6 6 0 0 0 44 6V17H-44V6A6 6 0 0 0-44-6Z"
      fill={ink.paper}
    />
    <Label at={[-20, 5]} size={14.5} fill={ink.dark} mono>
      {word}
    </Label>
    <path
      d="M2-13V13"
      stroke={ink.edge}
      strokeWidth={2.5}
      strokeDasharray="3 4"
    />
    <Move to={[23, 8]} show={!known}>
      <Label at={[0, 0]} size={21} fill={ink.steelDark}>
        ?
      </Label>
    </Move>
    <Move
      to={[23, 8]}
      show={known}
      scale={known ? 1 : 0.6}
      delay={delay}
      ease="pop"
    >
      <Label at={[0, 0]} size={22} fill={ink.rust} mono>
        {number}
      </Label>
    </Move>
  </>
)

// Where the number comes from: every letter over its own number, the same sum as in
// the hashing scenes.
export const Sum = ({ word, size }: { word: string; size: number }) => {
  const numbers = [...word].map((c) => c.charCodeAt(0))
  const sum = numbers.reduce((a, b) => a + b, 0)
  const line = `${numbers.join("+")} = ${sum}`
  // From the middle of the line to the middle of a number, 7.8 for a character.
  const over = (i: number) => {
    const before = numbers.slice(0, i).join("+").length + (i ? 1 : 0)
    return (before + `${numbers[i]}`.length / 2 - line.length / 2) * 7.8
  }
  return (
    <>
      {[...word].map((letter, i) => (
        <Label key={i} at={[over(i), -15]} size={13} fill={ink.rust} mono>
          {letter}
        </Label>
      ))}
      <Label at={[0, 0]} size={13} fill={ink.dark} mono>
        {line}
      </Label>
      <Label at={[0, 19]} size={13} fill={ink.dark} mono>
        {`${sum} % ${size} = `}
        <tspan fill={ink.rust}>{sum % size}</tspan>
      </Label>
    </>
  )
}

// The hall: a wall and the counter from `floor` down.
export const Hall = ({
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

// What someone at the counter asks for. The tip is at 0,0.
export const Ask = ({ children }: { children: string }) => {
  const w = children.length * 8.4 + 20
  return (
    <>
      <path d="M0 0-3-11H9Z" fill={ink.paper} />
      <rect x={-22} y={-34} width={w} height={25} rx={9} fill={ink.paper} />
      <Label at={[-22 + w / 2, -17]} size={14} fill={ink.dark} mono>
        {children}
      </Label>
    </>
  )
}
