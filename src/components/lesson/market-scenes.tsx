import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/market"
import {
  Badge,
  Label,
  Mouth,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The world the Docker scenes play in: a market by the sea, where a penguin sells cake.
// The cake is the app, a kitchen in a box is a container, and customers are visitors.
// Everything stands on 0,0.

const tone = {
  sky: "oklch(0.93 0.04 75)",
  sun: "oklch(0.98 0.05 90)",
  far: "oklch(0.87 0.06 70)",
  sea: "oklch(0.78 0.07 215)",
  sand: "oklch(0.84 0.07 78)",
  edge: "oklch(0.76 0.08 70)",
  wood: "oklch(0.62 0.09 55)",
  deep: "oklch(0.45 0.07 50)",
  dark: "oklch(0.27 0.03 60)",
  paper: "oklch(0.99 0.01 85)",
  blue: "oklch(0.55 0.13 250)",
  red: "oklch(0.6 0.19 28)",
  green: "oklch(0.62 0.14 155)",
  gold: "oklch(0.82 0.15 85)",
  cake: "oklch(0.8 0.1 70)",
  burnt: "oklch(0.32 0.04 50)",
  cream: "oklch(0.96 0.03 90)",
  pink: "oklch(0.8 0.1 5)",
  steel: "oklch(0.76 0.02 240)",
  fire: "oklch(0.75 0.17 60)",
  bird: "oklch(0.33 0.035 260)",
}

const WIDE = [640, 262] as const
const NARROW = [320, 280] as const
const sizeOf = (wide: boolean) => (wide ? WIDE : NARROW)
const at0 = ([x, y]: Point) => `translate(${x} ${y})`

const Beach = ({ w, h, floor }: { w: number; h: number; floor: number }) => (
  <>
    <rect width={w} height={h} fill={tone.sky} />
    <circle cx={w * 0.84} cy={42} r={20} fill={tone.sun} />
    <path
      d={`M0 ${floor - 34}Q${w * 0.2} ${floor - 62} ${w * 0.42} ${floor - 36}T${w} ${floor - 48}V${floor}H0Z`}
      fill={tone.far}
    />
    <rect y={floor - 24} width={w} height={24} fill={tone.sea} />
    <rect y={floor} width={w} height={h - floor} fill={tone.sand} />
    <rect y={floor} width={w} height={4} fill={tone.edge} />
  </>
)

type Mood = "calm" | "happy" | "oh" | "sad"
const MOUTHS: Record<Mood, string> = {
  calm: "M-3 0Q0 1.500 3 0",
  happy: "M-4-1Q0 4 4-1Z",
  oh: "M-2 1A2 2.200 0 1 0 2 1A2 2.200 0 1 0-2 1Z",
  sad: "M-3 1.500Q0-1 3 1.500",
}

// A penguin of 74 high. The cook wears a hat, and a customer has a scarf.
const Penguin = ({
  mood = "calm",
  arm = 12,
  cook,
  scarf,
  held,
}: {
  mood?: Mood
  arm?: number
  cook?: boolean
  scarf?: string
  held?: ReactNode
}) => (
  <>
    <ellipse rx={19} ry={4} fill={tone.dark} opacity={0.16} />
    <path
      d="M-11 0H-2M3 0H12"
      stroke={tone.fire}
      strokeWidth={6}
      strokeLinecap="round"
    />
    <path d="M-19-6C-22-34-20-66 0-66S22-34 19-6Q0 2-19-6Z" fill={tone.bird} />
    <path d="M-12-6C-14-28-12-44 1-44S14-28 13-6Q0-1-12-6Z" fill={tone.paper} />
    <ellipse cx={4} cy={-53} rx={11} ry={8.5} fill={tone.paper} />
    <circle cx={0} cy={-55} r={2} fill={tone.dark} />
    <circle cx={9} cy={-55} r={2} fill={tone.dark} />
    <path
      d="M1-51H9L5-45Z"
      fill={tone.fire}
      stroke={tone.fire}
      strokeWidth={1.5}
      strokeLinejoin="round"
    />
    <g transform="translate(5 -41)">
      <Mouth
        shapes={MOUTHS}
        filled={["happy", "oh"]}
        mood={mood}
        line={tone.dark}
        width={1.5}
      />
    </g>
    {scarf && (
      <path
        d="M-14-37Q0-30 15-37L14-31Q0-25-14-31Z"
        fill={scarf}
        stroke={tone.dark}
        strokeWidth={1.2}
      />
    )}
    {cook && (
      <path
        d="M-10-63V-71Q-19-73-15-81-10-87-3-83 2-90 9-83 17-84 16-76 15-71 11-71V-63Z"
        fill={tone.paper}
        stroke={tone.dark}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    )}
    <Move to={[13, -36]} turn={-arm}>
      <path d="M-4 0Q8 8 4 24-4 18-4 0Z" fill={tone.bird} />
      <Move to={[4, 25]} turn={arm}>
        {held}
      </Move>
    </Move>
  </>
)

const Cake = ({ burnt }: { burnt?: boolean }) => (
  <>
    <rect
      x={-19}
      y={-17}
      width={38}
      height={17}
      rx={3}
      fill={burnt ? tone.burnt : tone.cake}
      stroke={tone.dark}
      strokeWidth={1.8}
    />
    <path
      d="M-19-12q4 7 8 0t8 0 8 0 8 0 6 0V-19H-19Z"
      fill={burnt ? tone.bird : tone.pink}
      stroke={tone.dark}
      strokeWidth={1.4}
    />
    <circle
      cy={-22}
      r={4}
      fill={burnt ? tone.bird : tone.red}
      stroke={burnt ? tone.dark : "none"}
    />
    {burnt && (
      <path
        d="M-12-26q5-5 0-10t0-10M12-26q5-5 0-10t0-10"
        fill="none"
        stroke={tone.steel}
        strokeWidth={3}
        strokeLinecap="round"
      />
    )}
  </>
)

// The big oven at home, or the small one at the market.
const Oven = ({ small }: { small?: boolean }) =>
  small ? (
    <>
      <path
        d="M-18 0L-13-12H13L18 0Z"
        fill={tone.deep}
        stroke={tone.dark}
        strokeWidth={2}
      />
      <path
        d="M-8-12Q-15-24-5-32-5-24 0-22 1-32 8-36 5-26 11-20 11-14 7-12Z"
        fill={tone.fire}
      />
    </>
  ) : (
    <>
      <rect
        x={-25}
        y={-48}
        width={50}
        height={48}
        rx={4}
        fill={tone.steel}
        stroke={tone.dark}
        strokeWidth={2.2}
      />
      <rect
        x={-18}
        y={-32}
        width={36}
        height={24}
        rx={3}
        fill={tone.gold}
        stroke={tone.dark}
        strokeWidth={2}
      />
      <path
        d="M-16-40H-12M-6-40H-2M6-40H16"
        stroke={tone.dark}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </>
  )
const Spice = () => (
  <>
    <rect
      x={-7}
      y={-19}
      width={14}
      height={19}
      rx={2.5}
      fill={tone.red}
      stroke={tone.dark}
      strokeWidth={1.8}
    />
    <rect x={-6} y={-24} width={12} height={6} rx={2} fill={tone.dark} />
    <path d="M-7-13H7V-7H-7Z" fill={tone.paper} />
  </>
)
// The recipe on a piece of paper.
const Recipe = () => (
  <>
    <rect
      x={-11}
      y={-29}
      width={22}
      height={29}
      rx={2}
      fill={tone.paper}
      stroke={tone.dark}
      strokeWidth={1.8}
    />
    <path
      d="M-6-22H6M-6-16H6M-6-10H2"
      stroke={tone.blue}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </>
)

// --- A kitchen in a box: the recipe alone isn't enough ---

function KitchenScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 30
  const home = at === 0 || at === 2
  const packed = at > 1
  const box: Point = wide ? [352, floor] : [208, floor]
  const size = wide ? 1.35 : 1.05
  // On top of what baked it, and the burnt one next to the fire.
  const cake: Point =
    at === 1
      ? [wide ? 286 : 128, floor]
      : [box[0] - (packed ? 0 : 6 * size), floor - (packed ? 70 : 49) * size]
  const things: { key: string; to: Point; in: Point; what: ReactNode }[] = [
    { key: "oven", to: [-6, 0], in: [-28, -6], what: <Oven /> },
    { key: "spice", to: [44, 0], in: [10, -6], what: <Spice /> },
    { key: "recipe", to: [70, 0], in: [32, -6], what: <Recipe /> },
  ]
  return (
    <>
      {home ? (
        <>
          <rect width={w} height={h} fill={tone.cream} />
          <rect
            x={w * 0.05}
            y={34}
            width={wide ? 92 : 58}
            height={wide ? 66 : 56}
            rx={4}
            fill={tone.sea}
            stroke={tone.wood}
            strokeWidth={6}
          />
          <rect y={floor} width={w} height={h - floor} fill={tone.wood} />
          <rect y={floor} width={w} height={4} fill={tone.deep} />
        </>
      ) : (
        <>
          <Beach w={w} h={h} floor={floor} />
          {/* The market's own stall. */}
          <g transform={at0([box[0], floor])}>
            <path
              d={`M${-92 * (wide ? 1.2 : 1)} 0V-138M${92 * (wide ? 1.2 : 1)} 0V-138`}
              stroke={tone.deep}
              strokeWidth={6}
            />
            {Array.from({ length: 6 }, (_, i) => {
              const step = (wide ? 236 : 198) / 6
              const x = -step * 3 + i * step
              return (
                <path
                  key={i}
                  d={`M${x}-152H${x + step}V-134A${step / 2} 12 0 0 1 ${x}-134Z`}
                  fill={i % 2 ? tone.paper : tone.blue}
                />
              )
            })}
          </g>
        </>
      )}
      {/* The box. */}
      <Move to={box} scale={size} show={packed}>
        <rect
          x={-62}
          y={-70}
          width={124}
          height={70}
          rx={5}
          fill={tone.gold}
          stroke={tone.dark}
          strokeWidth={2.6}
        />
        <rect
          x={-54}
          y={-62}
          width={108}
          height={56}
          rx={3}
          fill={tone.cream}
        />
      </Move>
      {things.map(({ key, to, in: inside, what }) => {
        const only = at === 1 && key !== "recipe"
        const p = packed ? inside : to
        return (
          <Move
            key={key}
            to={[box[0] + p[0] * size, box[1] + p[1] * size]}
            scale={size * (packed ? 0.9 : 1)}
            show={!only}
            ms={600}
          >
            {what}
          </Move>
        )
      })}
      <Move to={[box[0] - 6 * size, box[1]]} scale={size} show={at === 1}>
        <Oven small />
      </Move>
      {/* What comes out of it. */}
      <Move
        to={cake}
        scale={wide ? (packed ? 1.05 : 1.5) : 1.15}
        show={at !== 2}
        delay={at === 2 ? 0 : 400}
        ease="pop"
      >
        <g opacity={at === 1 ? 0 : 1}>
          <Cake />
        </g>
        <g opacity={at === 1 ? 1 : 0}>
          <Cake burnt />
        </g>
      </Move>
      <Move to={[wide ? 168 : 52, floor]} scale={wide ? 1.5 : 1.2}>
        <Penguin
          cook
          mood={at === 1 ? "sad" : at === 3 || at === 0 ? "happy" : "calm"}
          arm={at === 2 ? 82 : at === 1 ? 100 : 30}
        />
      </Move>
    </>
  )
}

// --- Layers: change one, and everything on top is made again ---

const LAYERS = {
  node: { name: "node", fill: tone.steel },
  libs: { name: "npm ci", fill: tone.gold },
  code: { name: "server.js", fill: tone.pink },
}
type LayerName = keyof typeof LAYERS

const Clock = ({ long }: { long: boolean }) => (
  <>
    <circle r={21} fill={tone.paper} stroke={tone.dark} strokeWidth={3} />
    <path
      d={
        long
          ? "M0 0V-15A15 15 0 1 1-13-7.500Z"
          : "M0 0V-15A15 15 0 0 1 10.600-10.600Z"
      }
      fill={long ? tone.red : tone.green}
    />
    <path
      d="M0-19V-16M19 0H16M0 19V16M-19 0H-16"
      stroke={tone.dark}
      strokeWidth={2}
    />
  </>
)

function LayersScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 30
  const good = at > 2
  const order: LayerName[] = good
    ? ["node", "libs", "code"]
    : ["node", "code", "libs"]
  const x = wide ? 372 : 204
  const width = wide ? 190 : 156
  const high = wide ? 40 : 38
  const ground = floor - 14
  // What's off while it's made again.
  const again = at === 1 ? ["code", "libs"] : at === 4 ? ["code"] : []
  return (
    <>
      <Beach w={w} h={h} floor={floor} />
      <rect
        x={x - width / 2 - 26}
        y={ground}
        width={width + 52}
        height={10}
        rx={4}
        fill={tone.wood}
        stroke={tone.dark}
        strokeWidth={2}
      />
      {order.map((name, i) => {
        const { name: text, fill } = LAYERS[name]
        const off = again.includes(name)
        const y = ground - high * i - (off ? (wide ? 30 : 28) : 0)
        return (
          <Move
            key={name}
            to={[
              x + (off ? (wide ? 22 : 14) * (name === "libs" ? -1 : 1) : 0),
              y,
            ]}
            turn={off ? (name === "libs" ? -5 : 4) : 0}
            ms={600}
          >
            <rect
              x={-width / 2}
              y={-high}
              width={width}
              height={high}
              rx={7}
              fill={fill}
              stroke={tone.dark}
              strokeWidth={2.4}
              strokeDasharray={off ? "7 5" : undefined}
            />
            {name === "code" && (
              <Move
                to={[width / 2 - 14, -high + 6]}
                show={at === 1 || at === 4}
                delay={200}
                ease="pop"
              >
                <g
                  transform="rotate(38)"
                  stroke={tone.dark}
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                >
                  <path d="M-5-34H5V-8L0 3L-5-8Z" fill={tone.gold} />
                  <path d="M-5-34H5V-27H-5Z" fill={tone.red} />
                  <path d="M-2-3L0 3L2-3Z" fill={tone.dark} />
                </g>
              </Move>
            )}
            <Label at={[0, -high / 2 + 5]} size={15} fill={tone.dark} mono>
              {text}
            </Label>
          </Move>
        )
      })}
      <Move
        to={[x - width / 2 - (wide ? 24 : 12), ground - high * 1.5]}
        show={at === 3}
        delay={500}
        ease="pop"
      >
        <path
          d="M4-22Q-16 0 4 22M-5-19L5-23L6-12M-5 19L5 23L6 12"
          fill="none"
          stroke={tone.dark}
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Move>
      <Move
        to={wide ? [x + width / 2 + 74, floor - 118] : [204, 42]}
        show={at === 1 || at === 2 || at === 4}
        scale={wide ? 1.3 : 1.1}
        delay={300}
        ease="pop"
      >
        <Clock long={at < 3} />
      </Move>
      <Move to={[wide ? 146 : 52, floor]} scale={wide ? 1.45 : 1.15}>
        <Penguin
          cook
          mood={at === 1 ? "oh" : at === 2 ? "sad" : at > 2 ? "happy" : "calm"}
          arm={again.length ? 96 : 30}
        />
      </Move>
    </>
  )
}

// --- Two stalls: the new one opens before the old one closes ---

const Stand = ({
  n,
  color,
  open,
}: {
  n: number
  color: string
  open: boolean
}) => (
  <>
    <rect
      x={-52}
      y={-104}
      width={104}
      height={104}
      fill={tone.cream}
      stroke={tone.dark}
      strokeWidth={2.4}
    />
    <rect x={-42} y={-78} width={84} height={42} fill={tone.deep} />
    {open && (
      <>
        <g transform="translate(-18 -36) scale(0.8)">
          <Cake />
        </g>
        <g transform="translate(20 -36) scale(0.8)">
          <Cake />
        </g>
      </>
    )}
    {/* The shutter. */}
    <g
      style={{
        transformOrigin: "0 -78px",
        transform: `scaleY(${open ? 0.12 : 1})`,
        transition: "transform 500ms ease",
      }}
    >
      <rect
        x={-42}
        y={-78}
        width={84}
        height={42}
        fill={tone.steel}
        stroke={tone.dark}
        strokeWidth={1.6}
      />
      <path
        d="M-42-68H42M-42-58H42M-42-48H42"
        stroke={tone.dark}
        strokeWidth={1.2}
        opacity={0.5}
      />
    </g>
    <rect
      x={-58}
      y={-38}
      width={116}
      height={9}
      rx={3}
      fill={tone.wood}
      stroke={tone.dark}
      strokeWidth={2}
    />
    {[0, 1, 2, 3, 4].map((i) => (
      <path
        key={i}
        d={`M${-60 + i * 24}-118H${-36 + i * 24}V-100A12 9 0 0 1 ${-60 + i * 24}-100Z`}
        fill={i % 2 ? tone.paper : color}
      />
    ))}
    <circle
      cy={-126}
      r={15}
      fill={tone.paper}
      stroke={tone.dark}
      strokeWidth={2.4}
    />
    <Label at={[0, -120.5]} size={16} fill={tone.dark} mono>
      {n}
    </Label>
  </>
)

function StallsScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 40
  const s = wide ? 1.05 : 0.86
  const one: Point = wide ? [196, floor - 8] : [86, floor - 8]
  const two: Point = wide ? [444, floor - 8] : [234, floor - 8]
  const asked = at === 2
  const swapped = at > 2
  // Three customers. Two go to the new stall, and the last one is helped at the old one.
  const left = one[0] - (wide ? 84 : 60)
  const spots: Point[] = swapped
    ? [
        [at === 3 ? one[0] + 4 : two[0] - (wide ? 98 : 64), h - 12],
        [two[0] - (wide ? 34 : 24), h - 12],
        [two[0] + (wide ? 30 : 20), h - 12],
      ]
    : [
        [left, h - 12],
        [one[0] - (wide ? 22 : 16), h - 12],
        [one[0] + (wide ? 40 : 28), h - 12],
      ]
  return (
    <>
      <Beach w={w} h={h} floor={floor} />
      <Move to={one} scale={s} show={at < 4}>
        <Stand n={1} color={tone.blue} open={at < 4} />
      </Move>
      {/* Folded up, but not thrown away. */}
      <Move to={[one[0], h - 14]} show={at === 4} scale={s} delay={200}>
        {[0, 1].map((i) => (
          <rect
            key={i}
            x={-52 + i * 3}
            y={-9 - i * 9}
            width={104 - i * 6}
            height={9}
            rx={2}
            fill={i ? tone.cream : tone.wood}
            stroke={tone.dark}
            strokeWidth={2}
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={-40 + i * 16}
            y={-40}
            width={16}
            height={22}
            fill={i % 2 ? tone.paper : tone.blue}
          />
        ))}
        <rect
          x={-40}
          y={-40}
          width={80}
          height={22}
          rx={9}
          fill="none"
          stroke={tone.dark}
          strokeWidth={2.4}
        />
        <circle
          cy={-29}
          r={11}
          fill={tone.paper}
          stroke={tone.dark}
          strokeWidth={2}
        />
        <Label at={[0, -24.5]} size={13} fill={tone.dark} mono>
          1
        </Label>
      </Move>
      <Move to={two} scale={s} show={at > 0} ease="pop">
        <Stand n={2} color={tone.red} open={at > 1} />
      </Move>
      {/* Somebody asks first if it's ready. */}
      <Move
        to={[two[0] + (wide ? 74 : 46), two[1] - (wide ? 124 : 104)]}
        show={asked}
        delay={500}
        ease="pop"
      >
        <Badge kind="yes" fill={tone.green} line={tone.paper} />
      </Move>
      <Move
        to={
          at === 1 || asked
            ? [two[0] - (wide ? 86 : 0), h - 12]
            : [w + 60, h - 12]
        }
        scale={wide ? 1 : 0.8}
        show={at === 1 || asked}
      >
        <Penguin
          cook
          mood={asked ? "happy" : "calm"}
          arm={at === 1 ? 100 : 40}
        />
      </Move>
      {spots.map((p, i) => (
        <Move key={i} to={p} scale={wide ? 0.92 : 0.76} ms={900} delay={i * 80}>
          <Penguin
            scarf={[tone.gold, tone.green, tone.pink][i]}
            mood={at > 2 || at === 0 ? "happy" : "calm"}
          />
        </Move>
      ))}
    </>
  )
}

const sizes = { narrow: NARROW, wide: WIDE }

export function KitchenFigure() {
  return (
    <SceneFigure
      scene={KitchenScene}
      {...sizes}
      text={useWords(words).kitchen}
    />
  )
}
export function LayersFigure() {
  return (
    <SceneFigure scene={LayersScene} {...sizes} text={useWords(words).layers} />
  )
}
export function StallsFigure() {
  return (
    <SceneFigure scene={StallsScene} {...sizes} text={useWords(words).stalls} />
  )
}
