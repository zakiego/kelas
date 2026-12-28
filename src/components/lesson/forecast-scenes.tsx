import { useWords } from "@/i18n"
import { words } from "./figures/words/forecast"
import { ink, Robot, Town } from "./learning-world"
import {
  Badge,
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// Six more scenes in the robot's town, for Machine learning Intermediate: a block of
// flats at night, a forest, a letter that stays shut, neighbors on a hill, a path around
// every single dot, and a letter from tomorrow.
const more = {
  night: "oklch(0.36 0.07 300)",
  block: "oklch(0.44 0.06 300)",
  pane: "oklch(0.8 0.08 88)",
  ill: "oklch(0.68 0.19 25)",
  cap: "oklch(0.66 0.13 55)",
  capBad: "oklch(0.6 0.2 27)",
  stem: "oklch(0.94 0.03 90)",
  spot: "oklch(0.98 0.01 90)",
  trunk: "oklch(0.4 0.06 45)",
  leaf: "oklch(0.46 0.08 165)",
  leafDark: "oklch(0.4 0.075 168)",
  basket: "oklch(0.72 0.1 70)",
  basketDark: "oklch(0.55 0.1 60)",
  paper: "oklch(0.96 0.02 90)",
  fold: "oklch(0.88 0.04 85)",
  wax: "oklch(0.56 0.18 25)",
  coat: "oklch(0.72 0.1 240)",
  skin: "oklch(0.82 0.06 60)",
  other: "oklch(0.7 0.13 40)",
  path: "oklch(0.9 0.13 95)",
  meadow: "oklch(0.6 0.09 150)",
  grass: "oklch(0.54 0.09 152)",
  yes: "oklch(0.86 0.11 155)",
  no: "oklch(0.8 0.12 25)",
}

// --- A block of flats with ten lit faces ---

// One of the hundred windows has somebody ill in it.
const ILL = 67
function WindowsScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 282] : [320, 392]
  const [cols, rows] = wide ? [20, 5] : [10, 10]
  const size = 22
  const left = wide ? 30 : 48
  const top = wide ? 34 : 24
  const floor = wide ? 196 : 296
  const cell = (i: number): Point => [
    left + 11 + (i % cols) * (wide ? 21.5 : size + 0.5),
    top + 11 + Math.floor(i / cols) * (wide ? 27 : 26),
  ]
  const wallW = wide ? 450 : 244
  const robot: Point = wide ? [548, 238] : [56, 366]
  const [x, y] = cell(ILL)

  return (
    <>
      <Town w={w} h={h} floor={floor} />
      <rect
        x={left - 12}
        y={top - 12}
        width={wallW}
        height={floor - top + 14}
        rx={4}
        fill={more.block}
      />
      {Array.from({ length: cols * rows }, (_, i) => (
        <g key={i} transform={`translate(${cell(i).join(" ")})`}>
          <rect
            x={-7.5}
            y={-9}
            width={15}
            height={18}
            rx={2}
            fill={i === ILL ? more.ill : more.pane}
          />
          {/* Somebody at every window. */}
          <circle cy={-0.5} r={3.6} fill={i === ILL ? ink.pale : more.block} />
          <path
            d="M-5.500 9a5.500 5.500 0 0 1 11 0Z"
            fill={i === ILL ? ink.pale : more.block}
          />
          <Move
            to={[0, 0]}
            show={at > 0}
            scale={at > 0 ? 1 : 0.4}
            delay={at === 1 ? (i % cols) * 40 + Math.floor(i / cols) * 25 : 0}
            ease="pop"
          >
            <circle cx={6} cy={-7} r={5.4} fill={more.yes} />
            <path
              d="M3.600-7 5.400-5 8.600-9"
              fill="none"
              stroke={ink.dark}
              strokeWidth={1.7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Move>
        </g>
      ))}
      <Move to={[x, y]} show={at > 2} scale={at > 2 ? 1 : 1.8}>
        <circle r={19} fill="none" stroke={ink.lamp} strokeWidth={3.5} />
      </Move>
      <g transform={`translate(${robot.join(" ")})`}>
        <Robot mood={at === 2 ? "happy" : at === 3 ? "oh" : "calm"} look={-1} />
      </g>
      {/* Its score, and what it found. */}
      <Move
        to={wide ? [548, 142] : [206, 330]}
        show={at === 2}
        scale={at === 2 ? 1 : 0.6}
        ease="pop"
      >
        <Bubble w={92} wide={wide}>
          <Label at={[0, 8]} size={23} fill={ink.dark}>
            99%
          </Label>
        </Bubble>
      </Move>
      <Move
        to={wide ? [548, 142] : [206, 330]}
        show={at === 3}
        scale={at === 3 ? 1 : 0.6}
        ease="pop"
      >
        <Bubble w={92} wide={wide}>
          <g transform="translate(-16 0)">
            <rect
              x={-8}
              y={-10}
              width={16}
              height={20}
              rx={2}
              fill={more.ill}
            />
            <circle cy={-1} r={4} fill={ink.pale} />
            <path d="M-6 10a6 6 0 0 1 12 0Z" fill={ink.pale} />
          </g>
          <Label at={[16, 8]} size={21} fill={ink.dark}>
            0/1
          </Label>
        </Bubble>
      </Move>
    </>
  )
}

// What the robot says. It hangs over its head, or next to it on a phone.
const Bubble = ({
  w,
  wide,
  children,
}: {
  w: number
  wide: boolean
  children: React.ReactNode
}) => (
  <g>
    <rect x={-w / 2} y={-22} width={w} height={44} rx={16} fill={ink.pale} />
    <path
      d={
        wide
          ? "M-8 20 0 33 10 20Z"
          : `M${-w / 2 + 4}-8 ${-w / 2 - 14} 2 ${-w / 2 + 4} 8Z`
      }
      fill={ink.pale}
    />
    {children}
  </g>
)

// --- Mushrooms ---

const Mushroom = ({ bad }: { bad?: boolean }) => (
  <g>
    <path d="M-5 0Q-4-9-4.500-14H4.500Q4-9 5 0Z" fill={more.stem} />
    <path
      d="M-14-12Q-13-27 0-27T14-12Q0-8-14-12Z"
      fill={bad ? more.capBad : more.cap}
    />
    {bad &&
      [
        [-6, -18, 2.4],
        [2, -22, 2.2],
        [7, -16, 2.2],
      ].map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill={more.spot} />
      ))}
  </g>
)

const Tree = ({ tall = 1 }: { tall?: number }) => (
  <g transform={`scale(${tall})`}>
    <rect x={-5} y={-26} width={10} height={28} fill={more.trunk} />
    <path d="M-30-20 0-72 30-20Z" fill={more.leafDark} />
    <path d="M-24-44 0-92 24-44Z" fill={more.leaf} />
  </g>
)

// Six good ones and four bad ones. The robot takes the first four of these at once, and
// everything once it's told not to miss any.
const FOREST = [
  { good: true, wide: [70, 150], narrow: [38, 142] },
  { good: true, wide: [196, 176], narrow: [128, 158] },
  { good: true, wide: [322, 148], narrow: [214, 140] },
  { good: false, wide: [262, 186], narrow: [172, 186] },
  { good: true, wide: [130, 190], narrow: [80, 194] },
  { good: true, wide: [388, 184], narrow: [262, 184] },
  { good: true, wide: [452, 152], narrow: [292, 142] },
  { good: false, wide: [34, 196], narrow: [28, 196] },
  { good: false, wide: [426, 206], narrow: [222, 206] },
  { good: false, wide: [352, 208], narrow: [126, 212] },
] as const

function MushroomsScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 292] : [320, 402]
  const floor = wide ? 128 : 118
  const robot: Point = wide ? [596, 262] : [36, 380]
  const basket: Point = wide ? [514, 262] : [170, 380]
  const taken = at === 0 ? 0 : at < 3 ? 4 : 10
  const inBasket = (i: number): Point => [
    basket[0] - 42 + (i % 5) * 21,
    basket[1] - 24 - Math.floor(i / 5) * 19 - (i % 2) * 4,
  ]
  return (
    <>
      <Town w={w} h={h} floor={floor} />
      {(wide
        ? [40, 118, 176, 246, 300, 362, 428, 500, 566, 618]
        : [18, 74, 120, 180, 246, 300]
      ).map((x, i) => (
        <g key={x} transform={`translate(${x} ${floor + 6 + (i % 3) * 4})`}>
          <Tree tall={0.8 + ((i * 7) % 4) * 0.1} />
        </g>
      ))}
      {FOREST.map((m, i) => {
        const home = m[wide ? "wide" : "narrow"]
        const gone = i < taken
        return (
          <g key={i} transform={`translate(${home.join(" ")})`}>
            <ellipse rx={13} ry={3.5} cy={1} fill={ink.deep} opacity={0.5} />
            {/* The good ones that were walked past. */}
            <Move
              to={[0, -13]}
              show={at === 2 && !gone && m.good}
              scale={at === 2 ? 1 : 1.5}
            >
              <circle
                r={21}
                fill="none"
                stroke={ink.lamp}
                strokeWidth={3}
                strokeDasharray="5 4"
              />
            </Move>
          </g>
        )
      })}
      {/* The back of the basket, what's in it, and the front. */}
      <g transform={`translate(${basket.join(" ")})`}>
        <path
          d="M-46-36Q0-104 46-36"
          fill="none"
          stroke={more.basketDark}
          strokeWidth={5}
        />
      </g>
      {FOREST.map((m, i) => {
        const home = m[wide ? "wide" : "narrow"]
        const gone = i < taken
        const now = (at === 1 && i < 4) || (at === 3 && i >= 4)
        return (
          <Move
            key={i}
            to={gone ? inBasket(i) : home}
            via={now ? hop(home, inBasket(i), 60) : undefined}
            delay={now ? (i % 6) * 130 : 0}
            ms={700}
          >
            <Mushroom bad={!m.good} />
          </Move>
        )
      })}
      <g transform={`translate(${basket.join(" ")})`}>
        <path d="M-54-26H54L45 6H-45Z" fill={more.basket} />
        <path
          d="M-51-15H51M-48-5H48M-36-26-30 6M-18-26-15 6M0-26V6M18-26 15 6M36-26 30 6"
          stroke={more.basketDark}
          strokeWidth={2}
          fill="none"
        />
      </g>
      <g transform={`translate(${robot.join(" ")})`}>
        <Robot
          look={wide ? -1 : 1}
          mood={at === 1 ? "happy" : at === 2 ? "oh" : "calm"}
          knob={at === 3 ? 60 : -40}
        />
      </g>
      {/* The score so far: good ones in the basket, and good ones that came home. */}
      <g transform={wide ? "translate(18 232)" : "translate(14 222)"}>
        {[0, 1].map((row) => (
          <g
            key={row}
            transform={
              wide ? `translate(${row * 206} 0)` : `translate(${row * 150} 0)`
            }
          >
            <rect
              width={wide ? 192 : 142}
              height={44}
              rx={12}
              fill={ink.pale}
            />
            <g transform="translate(24 36) scale(.92)">
              {row ? (
                <g transform="scale(.36)">
                  <Tree />
                </g>
              ) : (
                <g transform="translate(0 -2) scale(.34)">
                  <path
                    d="M-46-36Q0-104 46-36"
                    fill="none"
                    stroke={more.basketDark}
                    strokeWidth={9}
                  />
                  <path d="M-54-30H54L45 6H-45Z" fill={more.basket} />
                </g>
              )}
            </g>
            {[
              "",
              ...(row
                ? ["3 / 6", "3 / 6", "6 / 6"]
                : ["3 / 4", "3 / 4", "6 / 10"]),
            ].map((said, i) => (
              <Move key={i} to={[0, 0]} show={at === i && at > 0} ms={0}>
                <Label
                  at={[wide ? 104 : 86, 29]}
                  size={19}
                  fill={ink.dark}
                  mono
                >
                  {said}
                </Label>
              </Move>
            ))}
          </g>
        ))}
      </g>
    </>
  )
}

// --- The envelope ---

const Envelope = ({ open }: { open: boolean }) => (
  <g>
    <rect
      x={-44}
      y={-28}
      width={88}
      height={58}
      rx={4}
      fill={more.paper}
      stroke={more.fold}
      strokeWidth={2}
    />
    <path
      d="M-44 30-8-2M44 30 8-2"
      stroke={more.fold}
      strokeWidth={2.4}
      fill="none"
    />
    <g
      style={{
        scale: open ? "1 -1" : "1 1",
        transformOrigin: "0px -28px",
        transition: "scale 500ms",
      }}
      className="motion-reduce:transition-none"
    >
      <path
        d="M-44-28 0 12 44-28Z"
        fill={more.fold}
        stroke={more.fold}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </g>
    <Move to={[0, 8]} show={!open}>
      <circle r={10} fill={more.wax} />
      <path
        d="M-3.500-1V-3a3.500 3.500 0 0 1 7 0v2M-5-1H5V5H-5Z"
        fill="none"
        stroke={more.paper}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
    </Move>
  </g>
)

// A person on a card, front side up.
const Card = ({ tone }: { tone: number }) => (
  <g>
    <rect
      x={-13}
      y={-17}
      width={26}
      height={34}
      rx={3}
      fill={ink.pale}
      stroke={ink.sky}
      strokeWidth={1.4}
    />
    <circle cy={-5} r={5} fill={[more.skin, more.other, more.coat][tone % 3]} />
    <path
      d="M-8 11a8 8 0 0 1 16 0Z"
      fill={[more.coat, ink.teal, more.other][tone % 3]}
    />
  </g>
)

function EnvelopeScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 276] : [320, 430]
  const floor = wide ? 150 : 138
  const table = wide ? 196 : 176
  // Where the three piles lie.
  const spots: Point[] = wide
    ? [
        [118, table],
        [336, table],
        [548, table],
      ]
    : [
        [92, table],
        [92, table + 104],
        [92, table + 206],
      ]
  const robot: Point =
    at < 2
      ? [spots[0][0] + 78, spots[0][1] + 34]
      : at < 4
        ? [spots[1][0] + 78, spots[1][1] + 34]
        : [spots[2][0] + (wide ? -86 : 84), spots[2][1] + 34]
  const start: Point = wide ? [350, 196] : [244, 184]
  const inPile = (i: number): Point => {
    if (i < 6) return [spots[0][0] - 40 + i * 13, spots[0][1] + (i % 2) * 3]
    if (i < 8) return [spots[1][0] - 26 + (i - 6) * 20, spots[1][1]]
    return [spots[2][0] - 8 + (i - 8) * 14, spots[2][1] + 4]
  }
  return (
    <>
      <Town w={w} h={h} floor={floor} />
      <rect
        x={12}
        y={table - 40}
        width={w - 24}
        height={h - table + 26}
        rx={16}
        fill={more.basketDark}
      />
      <rect
        x={12}
        y={table - 40}
        width={w - 24}
        height={h - table + 14}
        rx={16}
        fill={more.basket}
      />
      <Move to={spots[2]} show={at > 0} delay={at === 1 ? 300 : 0} ease="pop">
        <Envelope open={at === 4} />
      </Move>
      {Array.from({ length: 10 }, (_, i) => {
        const deck: Point = [start[0] - 34 + i * 7.5, start[1] - i * 0.8]
        const dealt = at > 0
        // The last two go into the envelope, and come out only at the end.
        const out: Point = [spots[2][0] - 17 + (i - 8) * 34, spots[2][1] - 66]
        const to = !dealt ? deck : i > 7 && at === 4 ? out : inPile(i)
        return (
          <Move
            key={i}
            to={to}
            via={at === 1 ? hop(deck, inPile(i), 40) : undefined}
            delay={at === 1 ? i * 90 : 0}
            show={!dealt || i < 8 || at === 4}
            ms={600}
          >
            <Card tone={i * 2 + (i > 4 ? 1 : 0)} />
          </Move>
        )
      })}
      {/* Three models, and the one that did best on the second pile. */}
      {[-1, 0, 1].map((n) => {
        const y = spots[1][1] - (wide ? 86 : 0)
        const x = wide ? spots[1][0] + n * 46 : 240 + n * 38
        return (
          <Move
            key={n}
            to={
              at === 4 && n === 0
                ? [robot[0] - (wide ? 84 : -46), wide ? y : spots[2][1] - 8]
                : [x, wide ? y : spots[1][1] - 26]
            }
            show={
              (at === 2 || at === 3 || (at === 4 && n === 0)) &&
              !(wide && at === 4)
            }
            scale={at === 3 && n === 0 ? 1.15 : 1}
            delay={at === 2 ? (n + 1) * 160 : 0}
            ease="pop"
          >
            <circle
              r={17}
              fill={at > 2 && n === 0 ? ink.mint : ink.pale}
              stroke={ink.dark}
              strokeWidth={2}
            />
            <g style={{ rotate: `${n * 55}deg` }}>
              <path
                d="M0-3V-11"
                stroke={ink.brick}
                strokeWidth={3.4}
                strokeLinecap="round"
              />
            </g>
            <Move to={[13, -13]} show={at === 3 && n === 0} ease="pop">
              <g transform="scale(.7)">
                <Badge kind="yes" fill={ink.lamp} line={ink.dark} />
              </g>
            </Move>
          </Move>
        )
      })}
      <Move to={robot} ms={700}>
        <Robot look={-1} mood={at === 4 ? "happy" : "calm"} knob={0} />
      </Move>
    </>
  )
}

// --- Neighbors ---

const Person = ({ kind, big }: { kind?: 0 | 1; big?: boolean }) => (
  <g transform={big ? "scale(1.25)" : undefined}>
    <path
      d="M-9 0V-11a9 9 0 0 1 18 0V0Z"
      fill={kind === undefined ? ink.pale : kind ? more.coat : more.other}
    />
    <circle cy={-25} r={7} fill={more.skin} />
    {kind === undefined && (
      <Label at={[0, -4]} size={13} fill={ink.dark}>
        ?
      </Label>
    )}
  </g>
)
const Bike = () => (
  <g fill="none" stroke={ink.pale} strokeWidth={2.2} strokeLinecap="round">
    <circle cx={-10} cy={-7} r={7} />
    <circle cx={12} cy={-7} r={7} />
    <path d="M-10-7-4-18H7L12-7M-4-18 1-7H-10M1-7 7-18M7-18 6-23H11M-7-21H-1" />
  </g>
)

const FOLKS = [
  { at: [0.06, 0.2], kind: 0 },
  { at: [0.2, 0.62], kind: 0 },
  { at: [0.28, 0.1], kind: 0 },
  { at: [0.4, 0.72], kind: 1 },
  { at: [0.5, 0.2], kind: 0 },
  { at: [0.76, 0.72], kind: 1 },
  { at: [0.78, 0.08], kind: 1 },
  { at: [0.95, 0.26], kind: 1 },
  { at: [0.93, 1], kind: 0 },
] as const
// Where the new one stands, and the others from near to far.
const NEW = [0.58, 0.55] as const

function NeighborsScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 300] : [320, 402]
  const [x0, y0, dx, dy] = wide ? [40, 96, 470, 160] : [26, 84, 268, 200]
  const place = ([x, y]: readonly [number, number]): Point => [
    x0 + x * dx,
    y0 + y * dy,
  ]
  const me = place(NEW)
  const near = FOLKS.map((f, i) => {
    const [x, y] = place(f.at)
    return { i, far: Math.hypot(x - me[0], y - me[1]) }
  })
    .sort((a, b) => a.far - b.far)
    .slice(0, 3)
  const robot: Point = wide ? [590, 268] : [42, 384]
  const chosen = (i: number) => near.some((n) => n.i === i)
  return (
    <>
      <Town w={w} h={h} floor={wide ? 66 : 54} />
      {/* A ring that grows until three people are in it. */}
      <Move to={me} show={at > 0} scale={at > 1 ? 1 : 0.35} ms={900}>
        <circle
          r={near[2].far + 16}
          fill={ink.mint}
          fillOpacity={0.22}
          stroke={ink.mint}
          strokeWidth={3}
          strokeDasharray="7 5"
          transform="translate(0 -12)"
        />
      </Move>
      {near.map(({ i }) => {
        const [x, y] = place(FOLKS[i].at)
        return (
          <Move key={i} to={[0, 0]} show={at > 1} delay={at === 2 ? 700 : 0}>
            <path
              d={`M${me[0]} ${me[1] - 12}L${x} ${y - 12}`}
              stroke={ink.lamp}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </Move>
        )
      })}
      {FOLKS.map((f, i) => (
        <g
          key={i}
          transform={`translate(${place(f.at).join(" ")})`}
          style={{
            opacity: at > 1 && !chosen(i) ? 0.45 : 1,
            transition: "opacity 300ms",
          }}
        >
          <ellipse rx={14} ry={4} cy={1} fill={ink.deep} opacity={0.6} />
          <Person kind={f.kind} />
          {f.kind === 1 && (
            <g
              // The one at the edge has it on the other side.
              transform={`translate(${f.at[0] > 0.85 ? -27 : 25} 1) scale(.95)`}
            >
              <Bike />
            </g>
          )}
        </g>
      ))}
      <Move to={at > 0 ? me : [me[0], h + 60]} show={at > 0} ms={700}>
        <Person big />
        <Move
          to={[-2, 30]}
          show={at === 3}
          scale={at === 3 ? 1.1 : 0.5}
          ease="pop"
        >
          <g strokeDasharray="3 2.5" opacity={0.95}>
            <Bike />
          </g>
        </Move>
      </Move>
      <g transform={`translate(${robot.join(" ")})`}>
        <Robot look={wide ? -1 : 1} mood={at === 3 ? "happy" : "calm"} />
      </g>
      {/* What the three did: two bikes and one without. */}
      <Move
        to={wide ? [566, 162] : [196, 350]}
        show={at === 3}
        scale={at === 3 ? 1 : 0.6}
        ease="pop"
      >
        <Bubble w={wide ? 112 : 130} wide={wide}>
          <Label at={[0, 7]} size={20} fill={ink.dark} mono>
            {`${near.filter((n) => FOLKS[n.i].kind).length} / 3`}
          </Label>
        </Bubble>
      </Move>
    </>
  )
}

// --- By heart ---

// Two kinds of sheep dots on a meadow, with one odd one on each side. `old` are the ones
// it learns from, `fresh` come later.
const OLD: [x: number, y: number, kind: 0 | 1][] = [
  [0.08, 0.3, 0],
  [0.16, 0.72, 0],
  [0.27, 0.16, 0],
  [0.3, 0.52, 0],
  [0.36, 0.86, 0],
  [0.25, 0.36, 1],
  [0.6, 0.2, 1],
  [0.66, 0.78, 1],
  [0.74, 0.5, 1],
  [0.84, 0.18, 1],
  [0.92, 0.68, 1],
  [0.8, 0.86, 0],
]
const FRESH: [x: number, y: number, kind: 0 | 1][] = [
  [0.21, 0.28, 0],
  [0.12, 0.52, 0],
  [0.25, 0.44, 0],
  [0.84, 0.84, 1],
  [0.76, 0.8, 1],
  [0.86, 0.42, 1],
]
const Animal = ({ kind, fresh }: { kind: 0 | 1; fresh?: boolean }) => (
  <g transform="scale(1.2)">
    <ellipse cy={9} rx={11} ry={3} fill={ink.deep} opacity={0.5} />
    <path
      d="M-6 4V9M6 4V9"
      stroke={ink.dark}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
    <ellipse
      rx={11}
      ry={8}
      fill={kind ? ink.dark : ink.pale}
      stroke={fresh ? ink.lamp : kind ? ink.sky : ink.dark}
      strokeWidth={fresh ? 3 : 1.4}
    />
    <circle cx={9} cy={-4} r={4.6} fill={kind ? ink.sky : ink.dark} />
  </g>
)

function ByHeartScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 296] : [320, 392]
  const [x0, y0, dx, dy] = wide ? [40, 70, 470, 196] : [20, 66, 280, 220]
  const place = ([x, y]: readonly [number, number, 0 | 1]): Point => [
    x0 + x * dx,
    y0 + y * dy,
  ]
  const p = (x: number, y: number) =>
    `${(x0 + x * dx).toFixed(1)} ${(y0 + y * dy).toFixed(1)}`
  const simple = `M${p(0.5, -0.06)}Q${p(0.42, 0.5)} ${p(0.52, 1.08)}`
  // A loop around every odd one.
  const loop = (x: number, y: number) => {
    const [cx, cy] = [x0 + x * dx, y0 + y * dy]
    return `M${cx - 27} ${cy}a27 22 0 1 0 54 0a27 22 0 1 0-54 0Z`
  }
  const wild = `M${p(0.45, -0.06)}Q${p(0.52, 0.06)} ${p(0.46, 0.2)}T${p(0.46, 0.43)}T${p(0.47, 0.66)}T${p(0.46, 0.88)}T${p(0.47, 1.08)}`
  const heart = at === 1 || at === 2
  const robot: Point = wide ? [584, 268] : [44, 376]
  return (
    <>
      <Town w={w} h={h} floor={wide ? 46 : 42} />
      <rect y={wide ? 46 : 42} width={w} height={h} fill={more.meadow} />
      {Array.from({ length: 26 }, (_, i) => (
        <path
          key={i}
          d="M-4 0-6-7M0 0V-9M4 0 6-7"
          stroke={more.grass}
          strokeWidth={2.2}
          strokeLinecap="round"
          transform={`translate(${((i * 137) % (w - 30)) + 15} ${62 + ((i * 83) % (h - 80))})`}
        />
      ))}
      <g
        fill="none"
        stroke={more.path}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray="1 9"
      >
        <g style={{ opacity: heart ? 1 : 0, transition: "opacity 300ms" }}>
          <path d={wild} />
          <path d={loop(0.25, 0.36)} />
          <path d={loop(0.8, 0.86)} />
        </g>
        <g style={{ opacity: at > 2 ? 1 : 0, transition: "opacity 300ms" }}>
          <path d={simple} />
        </g>
      </g>
      {OLD.map((o, i) => (
        <g
          key={i}
          transform={`translate(${place(o).join(" ")})`}
          style={{
            opacity: at === 2 || at === 4 ? 0.4 : 1,
            transition: "opacity 300ms",
          }}
        >
          <Animal kind={o[2]} />
        </g>
      ))}
      {FRESH.map((o, i) => {
        const [x, y] = place(o)
        // The ones that stand inside the loop of an odd one.
        const miss = heart && [0, 2, 3, 4].includes(i)
        const shown = at === 2 || at === 4
        return (
          <Move
            key={i}
            to={shown ? [x, y] : [x, y - 30]}
            show={shown}
            delay={shown ? i * 110 : 0}
          >
            <Animal kind={o[2]} fresh />
            <Move
              to={[0, -18]}
              show={shown && miss}
              delay={shown ? 700 : 0}
              ease="pop"
            >
              <g transform="scale(.62)">
                <Badge kind="no" fill={more.ill} line={ink.pale} />
              </g>
            </Move>
          </Move>
        )
      })}
      <g transform={`translate(${robot.join(" ")})`}>
        <Robot
          look={wide ? -1 : 1}
          mood={at === 1 || at === 4 ? "happy" : at === 2 ? "oh" : "calm"}
          knob={heart ? 80 : 0}
        />
      </g>
      {[1, 2, 3, 4].map((n) => (
        <Move
          key={n}
          to={wide ? [566, 162] : [196, 342]}
          show={at === n}
          scale={at === n ? 1 : 0.6}
          delay={at === n && (n === 2 || n === 4) ? 700 : 0}
          ease="pop"
        >
          <Bubble w={112} wide={wide}>
            <Label at={[0, 7]} size={20} fill={ink.dark} mono>
              {["", "12 / 12", "2 / 6", "10 / 12", "6 / 6"][n]}
            </Label>
          </Bubble>
        </Move>
      ))}
    </>
  )
}

// --- A letter from tomorrow ---

const Rays = () =>
  Array.from({ length: 8 }, (_, i) => (
    <path
      key={i}
      d="M0-20V-26"
      stroke={ink.lamp}
      strokeWidth={3.4}
      strokeLinecap="round"
      transform={`rotate(${i * 45})`}
    />
  ))

// Three columns of a patient's form. The last one is filled in by tomorrow.
const Form = ({ pills }: { pills: boolean }) => (
  <g>
    <rect
      x={-62}
      y={-46}
      width={124}
      height={92}
      rx={6}
      fill={more.paper}
      stroke={more.fold}
      strokeWidth={2}
    />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${-40 + i * 40} 0)`}>
        <rect
          x={-15}
          y={-34}
          width={30}
          height={30}
          rx={5}
          fill={i === 2 ? more.fold : ink.mist}
        />
        <rect
          x={-11}
          y={8}
          width={22}
          height={22}
          rx={3}
          fill={ink.pale}
          stroke={ink.dark}
          strokeWidth={1.8}
          strokeDasharray={i === 2 && !pills ? "3 2.5" : undefined}
        />
      </g>
    ))}
    {/* A thermometer, a cough and a pill. */}
    <path
      d="M-40-30V-17"
      stroke={ink.dark}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <circle cx={-40} cy={-12} r={5} fill={more.ill} />
    <path d="M-40-24V-13" stroke={more.ill} strokeWidth={2.4} />
    <circle cx={-4} cy={-19} r={7} fill={more.skin} />
    <path
      d="M5-20h6M5-16l5 3M5-24l5-3"
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
    <g transform="translate(40 -19) rotate(-35)">
      <rect x={-10} y={-4.5} width={20} height={9} rx={4.5} fill={ink.pale} />
      <path d="M0-4.500H5.500a4.500 4.500 0 0 1 0 9H0Z" fill={more.ill} />
    </g>
    {[-40, 0].map((x) => (
      <path
        key={x}
        d={`M${x - 5} 19 ${x - 1} 23 ${x + 6} 14`}
        fill="none"
        stroke={ink.dark}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ))}
    <Move to={[40, 19]} show={pills} ease="pop" scale={pills ? 1 : 0.3}>
      <g transform="scale(.82)">
        <Rays />
        <circle r={15} fill={ink.lamp} />
      </g>
      <path
        d="M-5 0-1 4 6-5"
        fill="none"
        stroke={more.wax}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Move>
  </g>
)

function TomorrowScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 292] : [320, 424]
  const floor = wide ? 196 : 176
  // Today is on the left (or on top), tomorrow on the right (or below).
  const half: Point = wide ? [320, 0] : [0, 212]
  const doctor: Point = wide ? [560, 262] : [278, 398]
  const form: Point =
    at === 0
      ? wide
        ? [150, 128]
        : [158, 84]
      : at === 1
        ? wide
          ? [452, 128]
          : [158, 296]
        : wide
          ? [150, 128]
          : [158, 84]
  const robot: Point = wide ? [48, 262] : [44, 196]
  return (
    <>
      <Town w={w} h={h} floor={floor} />
      {/* Tomorrow has another light. */}
      <rect
        x={half[0]}
        y={half[1]}
        width={320}
        height={h}
        fill={ink.fog}
        opacity={0.28}
      />
      <path
        d={wide ? `M320 14V${h - 14}` : `M14 212H306`}
        stroke={ink.pale}
        strokeWidth={3}
        strokeDasharray="4 8"
        strokeLinecap="round"
      />
      {/* The moon of tonight and the sun of tomorrow say which half is which. */}
      <g transform={wide ? "translate(270 42)" : "translate(288 38)"}>
        <path d="M5-14A15 15 0 1 0 14 7 12 12 0 0 1 5-14Z" fill={ink.pale} />
      </g>
      <g transform={wide ? "translate(376 46)" : "translate(288 250)"}>
        <Rays />
        <circle r={15} fill={ink.lamp} />
      </g>
      <Move to={[0, 0]} show={at === 2} delay={at === 2 ? 600 : 0}>
        <path
          d={wide ? "M446 108Q330 40 226 104" : "M226 296Q258 210 236 122"}
          fill="none"
          stroke={ink.lamp}
          strokeWidth={3.5}
          strokeDasharray="2 8"
          strokeLinecap="round"
        />
        <path
          d={wide ? "M238 88 224 105 244 109" : "M240 138 235 118 254 126"}
          fill="none"
          stroke={ink.lamp}
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Move>
      <g transform={`translate(${doctor.join(" ")})`}>
        <path d="M-17 0V-26a17 17 0 0 1 34 0V0Z" fill={ink.pale} />
        <path
          d="M-7-42V-30a7 7 0 0 0 14 0V-42"
          fill="none"
          stroke={ink.dark}
          strokeWidth={2.4}
        />
        <circle cy={-54} r={12} fill={more.skin} />
        <path d="M-12-57a12 12 0 0 1 24 0Z" fill={ink.dark} />
        <circle cx={-5} cy={-53} r={1.7} fill={ink.dark} />
        <circle cx={3} cy={-53} r={1.7} fill={ink.dark} />
      </g>
      <Move
        to={form}
        via={
          at === 2
            ? hop(
                wide ? [452, 128] : [158, 296],
                wide ? [150, 128] : [158, 84],
                30
              )
            : undefined
        }
        ms={800}
        show={at < 3}
      >
        <Form pills={at === 1 || at === 2} />
      </Move>
      <Move
        to={wide ? [150, 128] : [158, 84]}
        show={at === 3}
        scale={at === 3 ? 1 : 0.8}
        delay={at === 3 ? 200 : 0}
      >
        <Form pills={false} />
      </Move>
      <g transform={`translate(${robot.join(" ")})`}>
        <Robot look={1} mood={at === 2 ? "happy" : at === 3 ? "oh" : "calm"} />
      </g>
      {/* What the robot says about this patient. */}
      <Move
        to={wide ? [150, 232] : [158, 164]}
        show={at === 2}
        scale={at === 2 ? 1 : 0.5}
        delay={at === 2 ? 700 : 0}
        ease="pop"
      >
        <Badge kind="yes" fill={more.yes} line={ink.dark} />
      </Move>
      <Move
        to={wide ? [150, 232] : [158, 164]}
        show={at === 3}
        scale={at === 3 ? 1 : 0.5}
        delay={at === 3 ? 500 : 0}
        ease="pop"
      >
        <circle r={13} fill={more.no} />
        <Label at={[0, 6]} size={18} fill={ink.dark}>
          ?
        </Label>
      </Move>
    </>
  )
}

const PHONE = 320
const WIDE = 640
type Text = Parameters<typeof SceneFigure>[0]["text"]
const figure = (
  scene: (props: SceneProps) => React.ReactNode,
  narrow: number,
  wide: number,
  pick: (all: (typeof words)["en"]) => Text
) =>
  function Figure() {
    return (
      <SceneFigure
        scene={scene}
        narrow={[PHONE, narrow]}
        wide={[WIDE, wide]}
        text={pick(useWords(words))}
      />
    )
  }

export const Windows = figure(WindowsScene, 392, 282, (t) => t.windows)
export const Mushrooms = figure(MushroomsScene, 402, 292, (t) => t.mushrooms)
export const SealedPile = figure(EnvelopeScene, 430, 276, (t) => t.envelope)
export const Neighbors = figure(NeighborsScene, 402, 300, (t) => t.neighbors)
export const ByHeart = figure(ByHeartScene, 392, 296, (t) => t.byHeart)
export const Tomorrow = figure(TomorrowScene, 424, 292, (t) => t.tomorrow)
