import { Fragment, useId } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/learning"
import {
  Dial,
  heightOf,
  House,
  ink,
  Robot,
  spotOf,
  Tag,
  Thought,
  Town,
} from "./learning-world"
import {
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// What a room is worth in these pictures. It's the best knob for the prices below
// and for the ones that are learned from in `CoversScene`.
const PER_ROOM = 200
const SOLD = [
  { rooms: 1, price: 210 },
  { rooms: 2, price: 380 },
  { rooms: 3, price: 610 },
]

// Examples: the robot sees three prices, finds what they have in common, and can say
// something about a house nobody told it about.
function ExamplesScene({ at, wide }: SceneProps) {
  const floor = wide ? 186 : 200
  const spots = wide ? [80, 160, 240] : [34, 88, 142]
  const [robot, fresh] = wide ? [400, 560] : [214, 286]
  const thought: Point = wide ? [354, 84] : [160, 78]

  return (
    <>
      <Town w={wide ? 640 : 320} h={wide ? 240 : 252} floor={floor} />
      {SOLD.map(({ rooms, price }, i) => (
        <Fragment key={rooms}>
          <g transform={`translate(${spots[i]} ${floor + 4})`}>
            <House rooms={rooms} />
          </g>
          <Move to={[spots[i], floor + 26]} show={at === 0}>
            <Tag text="?" />
          </Move>
          <Move
            to={[spots[i], floor + 26]}
            show={at > 0}
            delay={at === 1 ? i * 260 : 0}
          >
            <Tag text={String(price)} />
          </Move>
        </Fragment>
      ))}
      <Move to={[fresh + (at === 3 ? 0 : 60), floor + 4]} show={at === 3}>
        <House rooms={4} />
      </Move>
      <g transform={`translate(${robot} ${floor + 34})`}>
        <Robot
          look={at === 3 ? 1 : -1}
          mood={at === 3 ? "happy" : "calm"}
          knob={at > 1 ? 0 : -60}
        />
      </g>
      {[
        [robot + 6, floor - 40, 3.5],
        [robot + 2, floor - 54, 5.5],
      ].map(([x, y, r]) => (
        <circle key={r} cx={x} cy={y} r={r} fill={ink.pale} />
      ))}
      <g transform={`translate(${thought.join(" ")})`}>
        <Thought
          dots={[]}
          line={at > 1}
          delay={at === 2 ? 100 : 0}
          next={at === 3 ? spotOf(4, 4 * PER_ROOM) : undefined}
        />
      </g>
      <Move to={[thought[0] + 47, thought[1] - 18]} show={at === 0}>
        <Label at={[0, 0]} size={30} fill={ink.sky}>
          ?
        </Label>
      </Move>
      {SOLD.map(({ rooms, price }, i) => {
        const [x, y] = spotOf(rooms, price)
        const from: Point = [spots[i], floor + 26]
        const to: Point = [thought[0] + x, thought[1] + y]
        return (
          <Move
            key={rooms}
            to={at > 0 ? to : from}
            via={at === 1 ? hop(from, to, 30) : undefined}
            ms={650}
            delay={at === 1 ? 180 + i * 260 : 0}
            show={at > 0}
          >
            <circle r={4.5} fill={ink.dark} />
          </Move>
        )
      })}
      <Move
        to={at === 3 ? [fresh, floor + 26] : [robot, floor]}
        show={at === 3}
        delay={at === 3 ? 450 : 0}
      >
        <Tag guess text={String(4 * PER_ROOM)} />
      </Move>
    </>
  )
}

const STREET = [
  { rooms: 1, price: 220 },
  { rooms: 2, price: 380 },
  { rooms: 3, price: 620 },
  { rooms: 4, price: 790 },
]
const TILTS = [100, 280, 200]

// One knob: a rope from a peg over the roofs. A roof is as high as its price, so the
// best knob is where the rope touches all four.
function OneKnobScene({ at, wide }: SceneProps) {
  const t = useWords(words).oneKnob
  const floor = 200
  const [peg, step] = wide ? [250, 82] : [22, 64]
  const tall = 0.15
  const knob = TILTS[at]
  const long = step * 4.55
  const [dial, robot] = wide ? [126, 52] : [120, 52]
  const base = wide ? floor + 4 : floor + 78

  return (
    <>
      <Town w={wide ? 640 : 320} h={wide ? 240 : 292} floor={floor} />
      {STREET.map(({ rooms, price }) => (
        <g key={rooms} transform={`translate(${peg + rooms * step} ${floor})`}>
          <House rooms={rooms} tall={price * tall} />
        </g>
      ))}
      <Move
        to={[peg, floor]}
        turn={(-Math.atan((knob * tall) / step) * 180) / Math.PI}
        ms={700}
      >
        <path
          d={`M0 0H${long}`}
          stroke={ink.dark}
          strokeWidth={7}
          strokeLinecap="round"
        />
        <path
          d={`M0 0H${long}`}
          stroke={ink.mint}
          strokeWidth={3.6}
          strokeLinecap="round"
        />
      </Move>
      <circle cx={peg} cy={floor} r={6} fill={ink.brick} />
      <g transform={`translate(${robot} ${base})`}>
        <Robot
          look={1}
          mood={at === 2 ? "happy" : at === 1 ? "oh" : "calm"}
          knob={knob - 200}
        />
      </g>
      <path
        d={`M${robot + 19} ${base - 26}Q${robot + 32} ${base - 20} ${dial - 22} ${base - 34}`}
        fill="none"
        stroke={ink.teal}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <g transform={`translate(${dial} ${base - 36})`}>
        <Dial r={25} turn={(knob - 200) * 1.1} />
      </g>
      {TILTS.map((k, i) => (
        <Move
          key={k}
          to={wide ? [dial, base + 20] : [dial + 40, base - 40]}
          show={at === i}
        >
          <Label
            at={[0, 0]}
            size={wide ? 14 : 22}
            fill={ink.pale}
            anchor={wide ? "middle" : "start"}
          >
            {wide ? `${k} ${t.unit}` : k}
          </Label>
          {!wide && (
            <Label at={[0, 18]} size={12.5} fill={ink.pale} anchor="start">
              {t.unit}
            </Label>
          )}
        </Move>
      ))}
    </>
  )
}

// How far off each house is, in tiles. The second one is too low.
const MISSES = [1, -2, 4]
const CELL = 11
const TILES = MISSES.flatMap((m, house) =>
  Array.from({ length: m * m }, (_, i) => ({
    house,
    col: i % Math.abs(m),
    row: Math.floor(i / Math.abs(m)),
  }))
)
const EACH = TILES.length / MISSES.length

// Squares: every miss is a stick, the stick becomes a square of tiles, and the tiles
// get shared out evenly.
function SquaresScene({ at, wide }: SceneProps) {
  const t = useWords(words).squares
  const floor = 150
  const spots = wide ? [130, 320, 510] : [58, 158, 258]
  const yard = floor + 62
  // Where the line is above each house, so the roofs are off by whole tiles.
  const lines = [-52, -78, -104]
  const slope = (lines[2] - lines[0]) / (spots[2] - spots[0])
  const lineAt = (x: number) => floor + lines[0] + (x - spots[0]) * slope
  const ends = [spots[0] - 46, spots[2] + 46]

  return (
    <>
      <Town w={wide ? 640 : 320} h={250} floor={floor} />
      {spots.map((x, i) => (
        <g key={x} transform={`translate(${x} ${floor + 2})`}>
          <House rooms={[1, 3, 2][i]} tall={-lines[i] + 2 - MISSES[i] * CELL} />
        </g>
      ))}
      <path
        d={ends.map((x, i) => `${i ? "L" : "M"}${x} ${lineAt(x)}`).join("")}
        stroke={ink.mint}
        strokeWidth={3.6}
        strokeLinecap="round"
      />
      {spots.map((x, i) => (
        <g key={x} transform={`translate(${x} ${floor + lines[i]})`}>
          <path
            d={`M0 0V${MISSES[i] * CELL}`}
            stroke={ink.dark}
            strokeWidth={9}
          />
          <path
            d={`M0 0V${MISSES[i] * CELL}`}
            stroke={ink.lamp}
            strokeWidth={5}
          />
          <g transform={`translate(22 ${(MISSES[i] * CELL) / 2 - 4})`}>
            <circle cy={0} r={9} fill={ink.dark} />
            <Label at={[0, 4.5]} size={12.5} fill={ink.lamp} mono>
              {Math.abs(MISSES[i])}
            </Label>
          </g>
        </g>
      ))}
      {TILES.map(({ house, col, row }, i) => {
        const m = Math.abs(MISSES[house])
        const square: Point = [
          spots[house] - (m * CELL) / 2 + col * CELL,
          yard - (row + 1) * CELL,
        ]
        const pile: Point = [
          spots[Math.floor(i / EACH)] - (EACH * CELL) / 2 + (i % EACH) * CELL,
          yard - CELL,
        ]
        // At first only the bottom row is there: the miss itself, lying down.
        const laid = at > 0 || row === 0
        return (
          <Move
            key={i}
            to={at === 2 ? pile : laid ? square : [square[0], yard - CELL]}
            show={laid}
            ms={600}
            delay={at === 1 ? row * 130 : at === 2 ? i * 18 : 0}
          >
            <rect
              width={CELL - 1}
              height={CELL - 1}
              rx={1.5}
              fill={ink.lamp}
              stroke={ink.brick}
              strokeWidth={1}
            />
          </Move>
        )
      })}
      {spots.map((x, i) => (
        <Fragment key={x}>
          <Move to={[x, yard + 20]} show={at === 0}>
            <Label at={[0, 0]} size={13} fill={ink.pale}>
              {t.tiles(Math.abs(MISSES[i]))}
            </Label>
          </Move>
          <Move to={[x, yard + 20]} show={at === 1} delay={at === 1 ? 420 : 0}>
            <Label at={[0, 0]} size={13} fill={ink.pale}>
              {t.tiles(MISSES[i] ** 2)}
            </Label>
          </Move>
          <Move to={[x, yard + 20]} show={at === 2} delay={at === 2 ? 600 : 0}>
            <Label at={[0, 0]} size={13} fill={ink.pale}>
              {t.tiles(EACH)}
            </Label>
          </Move>
        </Fragment>
      ))}
    </>
  )
}

type Valley = { bottom: number; wide: number; deep: number; low: number }
const groundOf =
  ({ bottom, wide, deep, low }: Valley) =>
  (x: number) =>
    low - ((x - bottom) / wide) ** 2 * deep
const groundPath = (ground: (x: number) => number, w: number, h: number) =>
  `M0 ${h}L${Array.from({ length: 41 }, (_, i) => {
    const x = (w * i) / 40
    return `${x} ${ground(x).toFixed(1)}`
  }).join("L")}L${w} ${h}Z`

// Fog: the robot only sees the ground around its own feet, and still gets down.
function FogScene({ at, wide }: SceneProps) {
  const t = useWords(words).fog
  const fog = useId()
  const [w, h] = wide ? [640, 250] : [320, 262]
  const ground = groundOf({
    bottom: w * 0.64,
    wide: w * 0.64,
    deep: 150,
    low: h - 32,
  })
  const stops = [0.3, 0.3, 0.46, 0.64, 0.64].map((n) => n * w)
  const x = stops[at]
  const from = stops[at - 1] ?? x
  const feel = wide ? 58 : 40
  const route = (a: number, b: number) =>
    Array.from({ length: 9 }, (_, i): Point => {
      const k = a + ((b - a) * i) / 8
      return [k, ground(k)]
    })
  const steps = [0.3, 0.36, 0.41, 0.46, 0.51, 0.55, 0.59, 0.62]
  const wordy = Math.max(t.lower.length, t.higher.length) * 7 + 12

  return (
    <>
      <rect width={w} height={h} fill={ink.sky} />
      <path
        d={`M0 ${h}V80Q${w * 0.2} 20 ${w * 0.42} 96T${w * 0.8} 90T${w} 70V${h}Z`}
        fill={ink.far}
      />
      <path d={groundPath(ground, w, h)} fill={ink.hill} />
      {steps.map((n) => (
        <Move
          key={n}
          to={[n * w, ground(n * w) + 7]}
          show={at > 1 && n * w <= x && n * w < x - 4}
          delay={at === 2 || at === 3 ? 300 : 0}
        >
          <ellipse rx={5} ry={2.4} fill={ink.fog} />
        </Move>
      ))}
      <Move
        to={[x, ground(x) + 2]}
        via={from === x ? undefined : route(from, x)}
        ms={1100}
      >
        <Robot
          mood={at === 4 ? "happy" : "calm"}
          look={at === 0 || at === 3 ? 0 : 1}
        />
      </Move>
      <Move
        to={[x, ground(x) - 24]}
        via={
          from === x ? undefined : route(from, x).map(([a, b]) => [a, b - 24])
        }
        ms={1100}
        show={at < 4}
      >
        <radialGradient
          id={fog}
          gradientUnits="userSpaceOnUse"
          cx={0}
          cy={0}
          r={wide ? 120 : 92}
        >
          <stop offset="0.5" stopColor={ink.fog} stopOpacity={0} />
          <stop offset="1" stopColor={ink.fog} />
        </radialGradient>
        <rect
          x={-700}
          y={-400}
          width={1400}
          height={800}
          fill={`url(#${fog})`}
        />
        {[
          [-150, -62, 60],
          [120, -78, 74],
          [170, 30, 66],
          [-190, 52, 70],
          [260, -20, 80],
        ].map(([cx, cy, rx]) => (
          <ellipse
            key={cx}
            cx={cx}
            cy={cy}
            rx={rx}
            ry={11}
            fill={ink.mist}
            opacity={0.9}
          />
        ))}
      </Move>
      {/* What its feet feel on both sides. */}
      {[1, 3].map((step) =>
        [-1, 1].map((side) => {
          const lower = step === 1 && side === 1
          const spot = stops[step] + side * feel
          return (
            <Move
              key={`${step}${side}`}
              to={[spot, ground(spot)]}
              show={at === step}
              scale={at === step ? 1 : 0.5}
              delay={at === step ? (step === 3 ? 1100 : 0) + 150 : 0}
              ease="pop"
            >
              <circle
                r={8.5}
                fill={lower ? ink.mint : ink.roof}
                stroke={ink.dark}
                strokeWidth={2}
              />
              <path
                d={
                  lower
                    ? "M0-4V4M-3.500 1 0 4.500 3.500 1"
                    : "M0 4V-4M-3.500-1 0-4.500 3.500-1"
                }
                fill="none"
                stroke={ink.dark}
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Never past the left edge. */}
              <g
                transform={`translate(${Math.max(side * 14, wordy / 2 + 4 - spot)} 25)`}
              >
                <rect
                  x={-wordy / 2}
                  y={-13}
                  width={wordy}
                  height={19}
                  rx={6}
                  fill={ink.dark}
                />
                <Label at={[0, 1]} size={12.5} fill={ink.pale}>
                  {lower ? t.lower : t.higher}
                </Label>
              </g>
            </Move>
          )
        })
      )}
    </>
  )
}

// How high it jumps on each of the walks.
const HOPS = [0, 6, 62, 22]

// Strides: three walks from the same spot, with small, huge and fitting steps.
function StridesScene({ at, wide }: SceneProps) {
  const t = useWords(words).strides
  const [w, h] = wide ? [640, 250] : [320, 262]
  const ground = groundOf({
    bottom: w / 2,
    wide: w / 2,
    deep: 142,
    low: h - 30,
  })
  const start = 0.24
  // Each stop is how far from the middle it is, times a factor: what a learning
  // rate does on a hill like this one.
  const trip = (factor: number, steps: number) =>
    Array.from(
      { length: steps + 1 },
      (_, i) => (0.5 + (start - 0.5) * factor ** i) * w
    )
  const trips = [trip(1, 0), trip(0.9, 5), trip(-1.15, 3), trip(0.4, 5)]
  const stops = trips[at]
  const x = stops[stops.length - 1]
  const high = HOPS[at]
  const arcs = stops.slice(1).map((to, i) => {
    const a: Point = [stops[i], ground(stops[i])]
    return hop(a, [to, ground(to)], high)
  })

  return (
    <>
      <rect width={w} height={h} fill={ink.sky} />
      {[
        [0.12, 26],
        [0.33, 44],
        [0.58, 20],
        [0.76, 52],
        [0.93, 30],
      ].map(([n, y]) => (
        <circle key={n} cx={n * w} cy={y} r={1.8} fill={ink.pale} />
      ))}
      <path
        d={`M0 ${h}V120Q${w * 0.25} 70 ${w * 0.5} 130T${w} 110V${h}Z`}
        fill={ink.far}
      />
      <path d={groundPath(ground, w, h)} fill={ink.hill} />
      {/* Where every walk starts. */}
      <g transform={`translate(${start * w} ${ground(start * w)})`}>
        <path d="M0 4V46" stroke={ink.pale} strokeWidth={2.5} />
        <path d="M0 26H-17L-12.500 31.500-17 37H0Z" fill={ink.roof} />
        <Label at={[-21, 36]} size={12.5} fill={ink.pale} anchor="end">
          {t.start}
        </Label>
      </g>
      {trips.map((spots, i) =>
        spots.slice(1).map((to, j) => {
          const a: Point = [spots[j], ground(spots[j])]
          const high2 = HOPS[i]
          return (
            <Move
              key={`${i}${j}`}
              to={[0, 0]}
              show={at === i}
              delay={at === i ? j * 300 : 0}
            >
              {i > 1 && (
                <path
                  d={`M${hop(a, [to, ground(to)], high2)
                    .map((p) => p.map((n) => n.toFixed(1)).join(" "))
                    .join("L")}`}
                  fill="none"
                  stroke={ink.lamp}
                  strokeWidth={2.6}
                  strokeLinecap="round"
                  strokeDasharray="1 6"
                />
              )}
              {/* Under its feet, so the robot never stands in front of them. */}
              <circle cx={to} cy={ground(to) + 9} r={3.6} fill={ink.lamp} />
            </Move>
          )
        })
      )}
      <Move
        to={[x, ground(x) + 2]}
        via={at > 0 ? arcs.flat() : undefined}
        ms={Math.max(1, arcs.length) * 300}
      >
        <g transform="scale(.8)">
          <Robot
            mood={at === 3 ? "happy" : at === 2 ? "oh" : "calm"}
            look={at === 2 ? -1 : 1}
          />
        </g>
      </Move>
    </>
  )
}

// The second and fourth house are kept apart. The others alone make 200 a room.
const ROW = [
  { rooms: 1, price: 210 },
  { rooms: 2, price: 390, kept: true },
  { rooms: 3, price: 610 },
  { rooms: 4, price: 790, kept: true },
  { rooms: 2, price: 380 },
]

// A cloth over a house. It ends above the ground, so you still see there's a house
// under it.
const Sheet = ({ rooms }: { rooms: number }) => {
  const top = heightOf(rooms) + 5
  const eave = 23 - top
  return (
    <>
      <path
        d={`M-26-4L-25 ${eave}L-3 ${-top + 1}Q0 ${-top - 1.5} 3 ${-top + 1}L25 ${eave}L26-4Q20-10 13-4T0-4T-13-4T-26-4Z`}
        fill={ink.pale}
        stroke={ink.fog}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path
        d={`M-25 ${eave}L-14 ${eave + 7}V-16M25 ${eave}L14 ${eave + 7}V-16`}
        fill="none"
        stroke={ink.fog}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Label at={[0, eave / 2 + 2]} size={17} fill={ink.sky}>
        ?
      </Label>
    </>
  )
}

// Covers: two houses are hidden under a sheet while the robot learns, and only those
// two show how good it is.
function CoversScene({ at, wide }: SceneProps) {
  const t = useWords(words).covers
  const w = wide ? 640 : 320
  const floor = wide ? 128 : 130
  const spots = ROW.map((_, i) => (wide ? 80 + i * 120 : 34 + i * 63))
  const base = floor + 124
  const robot = w / 2

  return (
    <>
      <Town w={w} h={floor + 130} floor={floor} />
      {ROW.map(({ rooms, price, kept }, i) => {
        const x = spots[i]
        const covered = kept && at > 0 && at < 4
        return (
          <Fragment key={i}>
            <g transform={`translate(${x} ${floor + 3})`}>
              <House rooms={rooms} />
            </g>
            <Move
              to={[x, floor + 22]}
              show={!covered}
              delay={kept && at === 4 ? 350 : 0}
            >
              <Tag text={String(price)} />
            </Move>
            {kept && (
              <>
                <Move
                  to={[x, floor + 3 + (covered ? 0 : at === 4 ? -40 : -150)]}
                  show={!!covered}
                  ms={650}
                  delay={at === 1 ? i * 90 : 0}
                >
                  <Sheet rooms={rooms} />
                </Move>
                <Move
                  to={at > 2 ? [x, floor + 48] : [robot, base - 50]}
                  show={at > 2}
                  ms={650}
                >
                  <Tag guess text={String(rooms * PER_ROOM)} />
                </Move>
              </>
            )}
            {!kept && (
              <Move to={[0, 0]} show={at === 2} delay={at === 2 ? i * 130 : 0}>
                <path
                  d={`M${x} ${floor + 37}Q${x} ${floor + 62} ${robot + Math.sign(x - robot) * 27} ${base - 58 + (x === robot ? -12 : 14)}`}
                  fill="none"
                  stroke={ink.lamp}
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeDasharray="0.1 7"
                />
                <path
                  d="M-6-5.500 3 0-6 5.500Z"
                  transform={`translate(${robot - Math.sign(robot - x) * 24} ${base - (x === robot ? 66 : 44)}) rotate(${x < robot ? 0 : x > robot ? 180 : 90})`}
                  fill={ink.lamp}
                />
              </Move>
            )}
          </Fragment>
        )
      })}
      <g transform={`translate(${robot} ${base})`}>
        <g transform="scale(.86)">
          <Robot mood={at === 4 ? "happy" : "calm"} knob={at > 1 ? 0 : -70} />
        </g>
      </g>
      <Move to={[spots[0], floor + 52]} show={at > 2}>
        <Label at={[0, 0]} size={12.5} fill={ink.mint}>
          {t.guess}
        </Label>
      </Move>
    </>
  )
}

const PHONE = 320
const WIDE = 640
const Learning = ({
  scene,
  tall: [narrow, wide],
  text,
}: {
  scene: (props: SceneProps) => React.ReactNode
  tall: readonly [narrow: number, wide: number]
  text: Parameters<typeof SceneFigure>[0]["text"]
}) => (
  <SceneFigure
    scene={scene}
    narrow={[PHONE, narrow]}
    wide={[WIDE, wide]}
    text={text}
  />
)

export const Examples = () => (
  <Learning
    scene={ExamplesScene}
    tall={[252, 240]}
    text={useWords(words).examples}
  />
)
export const OneKnob = () => (
  <Learning
    scene={OneKnobScene}
    tall={[292, 240]}
    text={useWords(words).oneKnob}
  />
)
export const Squares = () => (
  <Learning
    scene={SquaresScene}
    tall={[250, 250]}
    text={useWords(words).squares}
  />
)
export const Fog = () => (
  <Learning scene={FogScene} tall={[262, 250]} text={useWords(words).fog} />
)
export const Strides = () => (
  <Learning
    scene={StridesScene}
    tall={[262, 250]}
    text={useWords(words).strides}
  />
)
export const Covers = () => (
  <Learning
    scene={CoversScene}
    tall={[260, 258]}
    text={useWords(words).covers}
  />
)
