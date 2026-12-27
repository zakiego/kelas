import { Label, Move, type Point } from "./scene-kit"

// The world the machine learning scenes play in: a small town on violet hills in the
// evening. The model is always the same robot, with its knob on its belly, and every
// room of a house is one lit window.

export const ink = {
  sky: "oklch(0.5 0.085 300)",
  far: "oklch(0.44 0.08 300)",
  hill: "oklch(0.35 0.065 300)",
  deep: "oklch(0.27 0.05 300)",
  fog: "oklch(0.86 0.025 300)",
  mist: "oklch(0.92 0.018 300)",
  pale: "oklch(0.95 0.02 300)",
  wall: "oklch(0.94 0.035 85)",
  shade: "oklch(0.86 0.05 80)",
  roof: "oklch(0.68 0.15 35)",
  brick: "oklch(0.55 0.14 33)",
  lamp: "oklch(0.86 0.14 88)",
  dark: "oklch(0.25 0.045 300)",
  mint: "oklch(0.84 0.09 170)",
  teal: "oklch(0.62 0.1 175)",
}

// Houses are one room wide and get a floor for every room.
const FLOOR = 22
const ROOF = 18
export const heightOf = (rooms: number) => rooms * FLOOR + ROOF

// Stands on 0,0. `tall` is up to the tip of the roof, for when the height means a
// price.
export function House({
  rooms,
  tall = heightOf(rooms),
}: {
  rooms: number
  tall?: number
}) {
  const wall = tall - ROOF
  const floor = wall / rooms
  const pane = Math.min(13, floor - 6)
  return (
    <>
      <rect x={-17} y={-wall} width={34} height={wall} fill={ink.wall} />
      <rect x={9} y={-wall} width={8} height={wall} fill={ink.shade} />
      <path d={`M-22 ${-wall}L0 ${-tall}L22 ${-wall}Z`} fill={ink.roof} />
      <path d={`M0 ${-tall}L22 ${-wall}H9Z`} fill={ink.brick} />
      {Array.from({ length: rooms }, (_, i) => (
        <rect
          key={i}
          x={-11}
          y={-floor * (i + 0.5) - pane / 2}
          width={14}
          height={pane}
          rx={1.5}
          fill={ink.lamp}
          stroke={ink.brick}
          strokeWidth={1.6}
        />
      ))}
    </>
  )
}

// A price on a card, with its middle at 0,0.
export const Tag = ({
  text,
  guess,
}: {
  text: string
  // The robot's own, so it looks different from a real price.
  guess?: boolean
}) => (
  <>
    <rect
      x={-19}
      y={-10}
      width={38}
      height={20}
      rx={guess ? 10 : 4}
      fill={guess ? ink.mint : ink.pale}
      stroke={guess ? ink.teal : ink.dark}
      strokeWidth={1.6}
      strokeDasharray={guess ? "4 2.5" : undefined}
    />
    <Label at={[0, 4.5]} size={12.5} fill={ink.dark} mono>
      {text}
    </Label>
  </>
)

type Mood = "calm" | "happy" | "oh"

// The model. Its feet are on 0,0 and it's 62 tall.
export function Robot({
  mood = "calm",
  look = 0,
  knob = -40,
}: {
  mood?: Mood
  // Where the eyes go, from -1 to 1.
  look?: number
  // Which way its knob points, in degrees from straight up.
  knob?: number
}) {
  return (
    <>
      <path
        d="M-9-12V-2H-14M9-12V-2H14"
        fill="none"
        stroke={ink.dark}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M0-54V-62" stroke={ink.dark} strokeWidth={2.5} />
      <circle cy={-63} r={3.6} fill={ink.lamp} />
      <rect x={-20} y={-54} width={40} height={44} rx={13} fill={ink.mint} />
      <path
        d="M7-54A13 13 0 0 1 20-41V-23A13 13 0 0 1 7-10Z"
        fill={ink.teal}
        opacity={0.45}
      />
      <rect x={-15} y={-49} width={30} height={18} rx={8} fill={ink.dark} />
      {[-6, 6].map((x) =>
        mood === "happy" ? (
          <path
            key={x}
            d={`M${x - 3.5}-38.500q3.500-5 7 0`}
            fill="none"
            stroke={ink.mint}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        ) : (
          <circle
            key={x}
            cx={x + look * 3}
            cy={-40}
            r={mood === "oh" ? 4 : 2.9}
            fill={ink.mint}
          />
        )
      )}
      <g transform="translate(0 -20.500)">
        <Dial r={7.5} turn={knob} />
      </g>
    </>
  )
}

// A knob, seen from the front. The light line shows where it points.
export const Dial = ({ r, turn }: { r: number; turn: number }) => (
  <>
    <circle r={r} fill={ink.pale} stroke={ink.dark} strokeWidth={r * 0.22} />
    <Move to={[0, 0]} turn={turn} ms={700}>
      <path
        d={`M0 ${-r * 0.2}V${-r * 0.72}`}
        stroke={ink.brick}
        strokeWidth={r * 0.28}
        strokeLinecap="round"
      />
    </Move>
  </>
)

// A price chart as small as a thought. Dots and a line show up when asked. Its left
// bottom corner is 0,0, a room is 20 wide and 100 is 6 high.
export const spotOf = (rooms: number, price: number): Point => [
  rooms * 20,
  -price * 0.06,
]
export const Thought = ({
  dots,
  line,
  next,
  delay = 0,
}: {
  dots: readonly Point[]
  line: boolean
  // A dot that's only a guess.
  next?: Point
  delay?: number
}) => (
  <>
    <rect x={-12} y={-66} width={118} height={78} rx={18} fill={ink.pale} />
    <path
      d="M0-54V0H94"
      fill="none"
      stroke={ink.sky}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Move to={[0, 0]} show={line} delay={delay}>
      <path
        d="M0 0L88-52.800"
        stroke={ink.teal}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
    </Move>
    {dots.map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r={4.5} fill={ink.dark} />
    ))}
    {next && (
      <circle
        cx={next[0]}
        cy={next[1]}
        r={5}
        fill={ink.mint}
        stroke={ink.dark}
        strokeWidth={2}
        strokeDasharray="3 2"
      />
    )}
  </>
)

// The town at the end of the day: hills far away and the ground from `floor` down.
export const Town = ({
  w,
  h,
  floor,
}: {
  w: number
  h: number
  floor: number
}) => (
  <>
    <rect width={w} height={h} fill={ink.sky} />
    <path
      d={`M0 ${floor}V${floor - 34}Q${w * 0.18} ${floor - 78} ${w * 0.4} ${floor - 30}T${w * 0.78} ${floor - 44}T${w} ${floor - 30}V${floor}Z`}
      fill={ink.far}
    />
    <rect y={floor} width={w} height={h - floor} fill={ink.hill} />
  </>
)
