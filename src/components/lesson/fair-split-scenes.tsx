import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import {
  at0,
  Awning,
  Counter,
  ink,
  Name,
  Night,
  Penguin,
  Rabbit,
  Room,
  Sign,
  Trail,
  Turns,
  Turtle,
} from "./fair-world"
import { words } from "./figures/words/fair-split"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The drawings of System design Advanced, still at the same fair.

// Who wants what: the show and the first letter of the buyer, for twelve sales. Most of
// them are for one show.
const SALES = [
  [0, 0],
  [0, 2],
  [0, 1],
  [1, 3],
  [0, 3],
  [0, 1],
  [2, 0],
  [0, 2],
  [0, 0],
  [3, 1],
  [0, 3],
  [0, 2],
] as const
const HUES = [ink.red, ink.blue, ink.lamp, ink.violet]

// Four books: the same twelve slips, sorted by two rules.
function FourBooksScene({ at, wide }: SceneProps) {
  const t = useWords(words)["four-books"]
  const [w, h] = wide ? [640, 330] : [320, 380]
  const books = wide ? [92, 244, 396, 548] : [44, 121, 198, 275]
  const top = wide ? 100 : 104
  const floor = wide ? 172 : 172
  // In which book a slip lands. In the first picture there's only one.
  const bookOf = ([show, letter]: readonly [number, number]) =>
    at === 0 ? 0 : at === 1 ? show : letter
  const slot = (i: number): Point => {
    const book = bookOf(SALES[i])
    const nth = SALES.slice(0, i).filter((s) => bookOf(s) === book).length
    const cols = at === 0 ? (wide ? 4 : 3) : wide ? 4 : 2
    const gap = wide ? 27 : 25
    return [
      books[book] - ((cols - 1) * gap) / 2 + (nth % cols) * gap,
      floor + (wide ? 40 : 46) + Math.floor(nth / cols) * (wide ? 32 : 31),
    ]
  }
  const names = at === 2 || at === 3 ? t.letters : t.shows

  return (
    <>
      <Night w={w} h={h} floor={floor} lamps={false} />
      {books.map((x, i) => {
        const here = i === 0 || at > 0
        const full = (at === 0 && i === 0) || (at === 1 && i === 0)
        return (
          <Move key={x} to={[x, 0]} show={here} delay={at === 1 ? i * 120 : 0}>
            <path
              d={`M0 ${top}V${floor}M-14 ${floor}H14`}
              stroke={ink.plank}
              strokeWidth={6}
              strokeLinecap="round"
            />
            <rect
              x={wide ? -52 : -35}
              y={top - 32}
              width={wide ? 104 : 70}
              height={58}
              rx={5}
              fill={ink.red}
            />
            <rect
              x={wide ? -46 : -30}
              y={top - 27}
              width={wide ? 92 : 60}
              height={48}
              rx={2}
              fill={ink.white}
            />
            <Turns
              at={at === 0 ? 0 : at === 1 ? 1 : 2}
              of={[t.all, names[i], t.letters[i]]}
              y={top + 3}
              size={wide ? 16 : 13}
            />
            <g
              transform={`translate(${wide ? -38 : 0} ${floor + (wide ? 4 : 10)}) scale(${wide ? 0.62 : 0.5})`}
            >
              <Turtle
                right
                tired={full}
                mood={full ? "sad" : at === 2 ? "happy" : "calm"}
              />
            </g>
          </Move>
        )
      })}
      {SALES.map(([show], i) => (
        <Move key={i} to={slot(i)} ms={700} delay={at ? i * 35 : 0}>
          {/* She only wants the red ones, and they're everywhere. */}
          <g
            opacity={at === 3 && show ? 0.3 : 1}
            style={{ transition: "opacity 300ms ease" }}
          >
            <rect
              x={-10}
              y={-13}
              width={20}
              height={26}
              rx={2}
              fill={ink.white}
              stroke={ink.dark}
              strokeWidth={1.4}
            />
            <circle cy={-3} r={5.5} fill={HUES[show]} />
            <path
              d="M-5 7H5"
              stroke={ink.gray}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </g>
        </Move>
      ))}
      {/* One question that no single book can answer. */}
      <Move to={[w / 2, wide ? 320 : 370]} show={at === 3}>
        <Penguin mood="sad" tired />
      </Move>
      {books.map((x, i) => (
        <Move key={x} to={[0, 0]} show={at === 3} delay={200 + i * 150}>
          <Trail
            from={[w / 2 + (i - 1.5) * 14, wide ? 262 : 308]}
            to={[x, floor + (wide ? 62 : 102)]}
            bend={wide ? 2 : 0}
          />
        </Move>
      ))}
      <g transform={at0([w / 2, wide ? 14 : 16])}>
        <Sign w={wide ? 400 : 300} h={29}>
          <Turns at={at} of={t.signs} y={20} size={wide ? 15 : 13.5} />
        </Sign>
      </g>
    </>
  )
}

// The carousel, with places 0 to 99 and twelve keys on it.
const SPOTS = [3, 9, 17, 26, 31, 38, 49, 55, 63, 71, 82, 94]
const STANDS = [
  { at: 12, name: 0 },
  { at: 44, name: 1 },
  { at: 76, name: 2 },
]
const NEW = { at: 60, name: 3 }
const RINGS = [
  STANDS,
  [...STANDS, NEW].sort((a, b) => a.at - b.at),
  [...STANDS, NEW].sort((a, b) => a.at - b.at),
  // Blue has left.
  [...STANDS, NEW].filter((s) => s.name !== 1).sort((a, b) => a.at - b.at),
]
const ownerOf = (spot: number, ring: typeof STANDS) =>
  (ring.find((s) => s.at >= spot) ?? ring[0]).name
// The new one is there in the second picture, and gets its keys in the third.
const OWNERS = [RINGS[0], RINGS[0], RINGS[2], RINGS[3]].map((ring) =>
  SPOTS.map((spot) => ownerOf(spot, ring))
)
const PADS = [ink.red, ink.blue, ink.lamp, ink.green]

function CarouselScene({ at, wide }: SceneProps) {
  const t = useWords(words).carousel
  const [w, h] = wide ? [640, 330] : [320, 372]
  const [cx, cy, r] = wide ? [210, 172, 122] : [160, 200, 116]
  const spin = (spot: number, far: number): Point => {
    const a = (spot / 100) * Math.PI * 2 - Math.PI / 2
    return [cx + Math.cos(a) * far, cy + Math.sin(a) * far]
  }
  const owners = OWNERS[at]
  const before = at ? OWNERS[at - 1] : owners

  return (
    <>
      <rect width={w} height={h} fill={ink.ground} />
      {Array.from({ length: wide ? 30 : 18 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 173 + 19) % w}
          cy={(i * 97 + 31) % h}
          r={2.4}
          fill={ink.path}
        />
      ))}
      {/* Seen from above: the floor, and the striped roof in the middle. */}
      <circle cx={cx} cy={cy} r={r + 24} fill={ink.wood} />
      <circle cx={cx} cy={cy} r={r + 17} fill={ink.wall} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2
        const b = ((i + 1) / 12) * Math.PI * 2
        const R = r * 0.5
        return (
          <path
            key={i}
            d={`M${cx} ${cy}L${(cx + Math.cos(a) * R).toFixed(1)} ${(cy + Math.sin(a) * R).toFixed(1)}A${R} ${R} 0 0 1 ${(cx + Math.cos(b) * R).toFixed(1)} ${(cy + Math.sin(b) * R).toFixed(1)}Z`}
            fill={i % 2 ? ink.cream : ink.red}
          />
        )
      })}
      <circle cx={cx} cy={cy} r={7} fill={ink.lamp} stroke={ink.dark} />
      {/* Which way the keys walk. */}
      <path
        d={`M${spin(-7, r * 0.66).join(" ")}A${r * 0.66} ${r * 0.66} 0 0 1 ${spin(9, r * 0.66).join(" ")}`}
        fill="none"
        stroke={ink.dark}
        strokeWidth={3.4}
        strokeLinecap="round"
      />
      <path
        d="M-9-6 1 0-7 8"
        transform={`translate(${spin(9, r * 0.66).join(" ")}) rotate(38)`}
        fill="none"
        stroke={ink.dark}
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {SPOTS.map((spot, i) => {
        const moved = owners[i] !== before[i]
        return (
          <g key={spot} transform={at0(spin(spot, r - 6))}>
            {moved && (
              <circle
                r={14}
                fill="none"
                stroke={ink.dark}
                strokeWidth={2.4}
                strokeDasharray="4 3"
              />
            )}
            <circle
              r={8.5}
              fill={PADS[owners[i]]}
              stroke={ink.dark}
              strokeWidth={2}
              style={{ transition: "fill 300ms ease 400ms" }}
            />
          </g>
        )
      })}
      {/* Where blue was. */}
      <Move to={spin(STANDS[1].at, r + 6)} show={at === 3}>
        <rect
          x={-19}
          y={-17}
          width={38}
          height={34}
          rx={7}
          fill={PADS[1]}
          fillOpacity={0.18}
          stroke={PADS[1]}
          strokeWidth={2.6}
          strokeDasharray="5 4"
        />
      </Move>
      {[...STANDS, NEW].map(({ at: spot, name }) => {
        const here = RINGS[at].some((s) => s.name === name)
        const [x, y] = spin(spot, r + 6)
        return (
          <Move key={name} to={here ? [x, y] : spin(spot, r + 90)} show={here}>
            <rect
              x={-19}
              y={-17}
              width={38}
              height={34}
              rx={7}
              fill={PADS[name]}
              stroke={ink.dark}
              strokeWidth={2.4}
            />
            {/* A database: three rings on top of each other. */}
            <path
              d="M-9-7V7Q0 12 9 7V-7M-9 0Q0 5 9 0"
              fill={ink.white}
              stroke={ink.dark}
              strokeWidth={1.8}
            />
            <ellipse
              cy={-7}
              rx={9}
              ry={3.6}
              fill={ink.white}
              stroke={ink.dark}
              strokeWidth={1.8}
            />
          </Move>
        )
      })}
      <g transform={at0(wide ? [500, 78] : [160, 10])}>
        <Sign w={wide ? 236 : 300} h={wide ? 34 : 30}>
          <Turns at={at} of={t.signs} y={wide ? 23 : 20.5} size={15} />
        </Sign>
      </g>
      {/* How many each of them has now. */}
      {[0, 1, 2, 3].map((name) => {
        const n = owners.filter((o) => o === name).length
        const here = RINGS[at].some((s) => s.name === name)
        return (
          <Move
            key={name}
            to={wide ? [404, 142 + name * 40] : [30 + name * 72, 354]}
            show={here}
          >
            <rect
              x={-11}
              y={-11}
              width={22}
              height={22}
              rx={5}
              fill={PADS[name]}
              stroke={ink.dark}
              strokeWidth={2}
            />
            {wide ? (
              Array.from({ length: 8 }, (_, i) => (
                <Move
                  key={i}
                  to={[28 + i * 22, 0]}
                  show={i < n}
                  delay={500 + i * 40}
                >
                  <circle
                    r={8.5}
                    fill={PADS[name]}
                    stroke={ink.dark}
                    strokeWidth={2}
                  />
                </Move>
              ))
            ) : (
              <Label at={[25, 6]} size={18} fill={ink.white}>
                {n}
              </Label>
            )}
          </Move>
        )
      })}
    </>
  )
}

const Ticket = () => (
  <g transform="translate(9 -7)">
    <rect
      x={-15}
      y={-10}
      width={30}
      height={20}
      rx={3}
      fill={ink.lamp}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <Label at={[0, 5]} size={13} fill={ink.dark}>
      T7
    </Label>
  </g>
)

// A gate in a fence. Open, the bar is up.
const Gate = ({ open }: { open: boolean }) => (
  <>
    <rect x={-42} y={-78} width={9} height={78} rx={3} fill={ink.plank} />
    <rect x={33} y={-78} width={9} height={78} rx={3} fill={ink.plank} />
    <g transform="translate(-52 -92)">
      <Awning w={104} h={20} />
    </g>
    <Move to={[-34, -26]} turn={open ? -74 : 0} ms={450}>
      <rect y={-4} width={70} height={8} rx={4} fill={ink.cream} />
      <path d="M12-4v8M30-4v8M48-4v8" stroke={ink.red} strokeWidth={8} />
    </Move>
  </>
)

// Two gates: with a dead line, one ticket gets two in, or everybody waits.
function TwoGatesScene({ at, wide }: SceneProps) {
  const t = useWords(words)["two-gates"]
  const [w, h] = wide ? [640, 300] : [320, 380]
  const floor = wide ? 196 : 206
  const gates: Point[] = wide
    ? [
        [180, floor],
        [460, floor],
      ]
    : [
        [78, floor],
        [242, floor],
      ]
  const cut = at > 0
  const stops = at === 3
  const wire = wide ? 52 : 74
  const outside = wide ? 268 : 306

  return (
    <>
      <Night
        w={w}
        h={h}
        floor={floor - 24}
        wheel={wide ? 320 : 160}
        lamps={false}
      />
      <path
        d={Array.from(
          { length: Math.floor(w / 18) + 1 },
          (_, i) => `M${i * 18 + 4} ${floor}V${floor - 40}`
        ).join("")}
        stroke={ink.wood}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <path d={`M0 ${floor - 26}H${w}`} stroke={ink.wood} strokeWidth={5} />
      {/* The line between the two. */}
      {gates.map(([x], i) => (
        <path
          key={x}
          d={`M${x + (i ? -1 : 1) * (wide ? 62 : 0)} ${floor - (wide ? 0 : 92)}V${wire}`}
          stroke={ink.plank}
          strokeWidth={5}
        />
      ))}
      <Move to={[0, 0]} show={!cut}>
        <path
          d={`M${gates[0][0] + (wide ? 62 : 0)} ${wire}Q${w / 2} ${wire + 26} ${gates[1][0] - (wide ? 62 : 0)} ${wire}`}
          fill="none"
          stroke={ink.lamp}
          strokeWidth={4}
        />
      </Move>
      <Move to={[0, 0]} show={cut}>
        <path
          d={`M${gates[0][0] + (wide ? 62 : 0)} ${wire}Q${w / 2 - 50} ${wire + 14} ${w / 2 - 26} ${wire + 44}M${gates[1][0] - (wide ? 62 : 0)} ${wire}Q${w / 2 + 50} ${wire + 14} ${w / 2 + 26} ${wire + 44}`}
          fill="none"
          stroke={ink.gray}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <g transform={at0([w / 2, wire + 18])}>
          <circle r={14} fill={ink.red} stroke={ink.white} strokeWidth={2.4} />
          <path
            d="M-5-5 5 5M5-5-5 5"
            stroke={ink.white}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
      </Move>
      {/* Two visitors with the same ticket. */}
      {gates.map((gate, i) => {
        // The first one went in before the line broke.
        const inside = i === 0 || at === 2
        return (
          <Move
            key={i}
            to={
              inside
                ? [gate[0] + 6, floor - (wide ? 6 : 6)]
                : [gate[0] + 6, outside - (i ? 0 : 0)]
            }
            scale={inside ? 0.74 : 1}
            show={i === 0 || at > 0}
            ms={800}
          >
            <Rabbit
              scarf={i ? ink.violet : ink.blue}
              fur={i ? ink.cream : ink.fur}
              mood={inside ? "happy" : stops ? "sad" : "calm"}
            >
              <Ticket />
            </Rabbit>
          </Move>
        )
      })}
      {gates.map((gate, i) => (
        <g key={i} transform={at0(gate)}>
          <Gate open={at === 2 || (at === 0 && i === 0)} />
          <g
            transform={`translate(${i ? 58 : -58} 4) scale(${wide ? 1 : 0.78})`}
          >
            <Penguin
              left={i === 1}
              mood={at === 0 ? "happy" : stops ? "sad" : "calm"}
            >
              {/* The phone. */}
              <path
                d="M-7-12Q0-19 7-12L10-6 4-3 2-8H-2L-4-3-10-6Z"
                fill={at ? ink.gray : ink.red}
                stroke={ink.dark}
                strokeWidth={1.6}
                strokeLinejoin="round"
              />
            </Penguin>
          </g>
        </g>
      ))}
      {/* With both gates shut, honest people wait too. */}
      {[0, 1, 2, 3].map((i) => {
        const gate = gates[i % 2]
        const side = i < 2 ? -1 : 1
        return (
          <Move
            key={i}
            to={[
              gate[0] + side * (wide ? 58 : 46) + (wide ? 6 : 6),
              outside + (wide ? 8 : 8),
            ]}
            show={stops}
            delay={i * 100}
          >
            <g transform={wide ? undefined : "scale(.8)"}>
              <Rabbit
                scarf={[ink.green, ink.orange, ink.lamp, ink.red][i]}
                fur={i % 2 ? ink.cream : ink.fur}
                mood="sad"
              />
            </g>
          </Move>
        )
      })}
      <Move to={[w / 2, floor - (wide ? 62 : 118)]} show={at === 2} delay={600}>
        <g transform={wide ? undefined : "translate(0 176)"}>
          <Sign w={118} h={27}>
            <Label at={[0, 19]} size={14} fill={ink.red}>
              T7, T7
            </Label>
          </Sign>
        </g>
      </Move>
      <g transform={at0([w / 2, wide ? 8 : h - 38])}>
        <Sign w={wide ? 340 : 300} h={29} other={at === 3}>
          <Turns at={at} of={t.signs} y={20} size={14.5} />
        </Sign>
      </g>
    </>
  )
}

const Knock = ({ s = 1 }: { s?: number }) => (
  <g transform={`scale(${s})`}>
    <rect
      x={-12}
      y={-10}
      width={24}
      height={20}
      rx={3}
      fill={ink.white}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <Label at={[0, 6]} size={16} fill={ink.red}>
      !
    </Label>
  </g>
)

// How many knocks lie on her counter, from the same three visitors.
const KNOCKS = [3, 9, 18, 1]

// Knocking: nothing is broken anymore, and still nobody gets help.
function KnockingScene({ at, wide }: SceneProps) {
  const t = useWords(words).knocking
  const [w, h] = wide ? [640, 292] : [320, 372]
  const floor = wide ? 222 : 212
  const room: Point = wide ? [330, 62] : [60, 58]
  const [rw, rh] = wide ? [250, 160] : [200, 154]
  const desk: Point = [room[0] + rw / 2, floor]
  const down = at === 1
  const n = KNOCKS[at]
  // Piles of six on the counter.
  const slot = (i: number): Point => [
    desk[0] - rw / 2 + (wide ? 40 : 28) + Math.floor(i / 6) * (wide ? 30 : 28),
    desk[1] - 42 - (i % 6) * 15,
  ]
  const spots: Point[] = wide
    ? [
        [72, 262],
        [148, 262],
        [224, 262],
      ]
    : [
        [66, 318],
        [160, 318],
        [254, 318],
      ]

  return (
    <>
      <Night w={w} h={h} floor={floor - 8} wheel={wide ? 100 : undefined} />
      <g transform={at0(room)}>
        <Room w={rw} h={rh} />
      </g>
      <g transform={at0([room[0] - 8, room[1] - 4])}>
        <Awning w={rw + 16} />
      </g>
      <Move
        to={
          down
            ? [desk[0] + (wide ? 44 : 30), floor - 36]
            : [desk[0] + (wide ? 66 : 56), floor - 14]
        }
        turn={down ? 78 : 0}
        ms={450}
      >
        <Penguin
          left
          tired={at === 2}
          mood={at === 2 || down ? "sad" : "happy"}
        />
      </Move>
      <g transform={at0(desk)}>
        <Counter w={rw - 10} h={28} />
      </g>
      {Array.from({ length: 18 }, (_, i) => (
        <Move
          key={i}
          to={i < n ? slot(i) : [desk[0], room[1] + rh + 90]}
          show={i < n}
          delay={i < n && at && at < 3 ? (i % 9) * 60 : 0}
        >
          <Knock />
        </Move>
      ))}
      {spots.map((spot, i) => {
        // One goes past the barrier, the others wait for their turn.
        const goes = at === 3 && i === (wide ? 2 : 1)
        return (
          <Move
            key={i}
            to={goes ? (wide ? [336, 262] : [160, 250]) : spot}
            ms={700}
          >
            <Rabbit
              scarf={[ink.blue, ink.green, ink.violet][i]}
              fur={i % 2 ? ink.cream : ink.fur}
              mood={at === 0 || goes ? "happy" : at === 2 ? "sad" : "calm"}
            />
            {/* How often each of them knocks. */}
            {[0, 1, 2].map((k) => (
              <Move
                key={k}
                to={[24 + k * 5, -42 - k * 9]}
                show={at === 1 || at === 2}
                delay={k * 120}
              >
                <path
                  d="M0 4 8-4"
                  stroke={ink.lamp}
                  strokeWidth={3.4}
                  strokeLinecap="round"
                />
              </Move>
            ))}
          </Move>
        )
      })}
      {/* Somebody at the door who lets in a few. */}
      <Move to={wide ? [268, 262] : [160, 262]} show={at === 3} delay={0}>
        {wide ? (
          <>
            <path
              d="M0 6V-66"
              stroke={ink.plank}
              strokeWidth={7}
              strokeLinecap="round"
            />
            <path
              d="M-2-34H34"
              stroke={ink.red}
              strokeWidth={7}
              strokeLinecap="round"
            />
          </>
        ) : (
          <path
            d="M-130 0H-40M40 0H130M-130-10V12M-40-10V12M40-10V12M130-10V12"
            stroke={ink.red}
            strokeWidth={6}
            strokeLinecap="round"
          />
        )}
      </Move>
      <g transform={at0([wide ? 160 : 160, wide ? 46 : h - 44])}>
        <Sign w={wide ? 270 : 300} h={wide ? 32 : 30}>
          <Turns at={at} of={t.signs} y={21.5} size={14.5} />
        </Sign>
      </g>
    </>
  )
}

const Pad = ({ children, name }: { children: ReactNode; name: string }) => (
  <>
    <rect
      x={-62}
      y={-104}
      width={124}
      height={110}
      rx={10}
      fill={ink.wall}
      stroke={ink.plank}
      strokeWidth={4}
    />
    {children}
    <Label at={[0, -84]} size={14} fill={ink.dark}>
      {name}
    </Label>
  </>
)

// Way back: three stops. When the last one fails, the others are turned around, from the
// back to the front.
function WayBackScene({ at, wide }: SceneProps) {
  const t = useWords(words)["way-back"]
  const [w, h] = wide ? [640, 300] : [320, 456]
  const stops: Point[] = wide
    ? [
        [170, 188],
        [340, 188],
        [510, 188],
      ]
    : [
        [226, 174],
        [226, 290],
        [226, 406],
      ]
  const ana: Point = wide
    ? [
        [52, 266] as const,
        [170, 266] as const,
        [340, 266] as const,
        [510, 266] as const,
        [52, 266] as const,
      ][at]
    : [
        [92, 118] as const,
        [92, 180] as const,
        [92, 296] as const,
        [92, 412] as const,
        [92, 118] as const,
      ][at]
  const held = at > 0 && at < 4
  const paid = at > 1 && at < 4
  const failed = at > 2

  return (
    <>
      <Night w={w} h={h} floor={wide ? 176 : 60} lamps={wide} />
      <path
        d={wide ? `M40 268H${w - 30}` : `M92 116V${h - 40}`}
        stroke={ink.path}
        strokeWidth={wide ? 26 : 34}
        strokeLinecap="round"
      />
      <g transform={at0(stops[0])}>
        <Pad name={t.stops[0]}>
          <path
            d="M-16-2V-22H16V-2M-16-22V-58"
            fill="none"
            stroke={ink.wood}
            strokeWidth={8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Move to={[6, -40]} show={held}>
            <rect
              x={-18}
              y={-11}
              width={40}
              height={21}
              rx={3}
              fill={ink.lamp}
              stroke={ink.dark}
              strokeWidth={1.6}
            />
            <Label at={[2, 5]} size={14} fill={ink.dark}>
              Ana
            </Label>
          </Move>
        </Pad>
      </g>
      <g transform={at0(stops[1])}>
        <Pad name={t.stops[1]}>
          <rect
            x={-24}
            y={-58}
            width={48}
            height={54}
            rx={9}
            fill={ink.cream}
            stroke={ink.dark}
            strokeWidth={2.4}
          />
          <rect x={-19} y={-65} width={38} height={9} rx={3} fill={ink.plank} />
          <Move to={[0, -18]} show={paid}>
            <ellipse
              rx={16}
              ry={7}
              fill={ink.lamp}
              stroke={ink.dark}
              strokeWidth={1.8}
            />
          </Move>
        </Pad>
      </g>
      <g transform={at0(stops[2])}>
        <Pad name={t.stops[2]}>
          <rect x={-32} y={-42} width={64} height={36} rx={6} fill={ink.gray} />
          <rect x={-22} y={-60} width={44} height={20} rx={3} fill={ink.dark} />
          <circle cx={22} cy={-32} r={4} fill={failed ? ink.red : ink.shell} />
          <Move to={[0, -34]} show={failed}>
            <circle r={18} fill={ink.red} stroke={ink.white} strokeWidth={3} />
            <path
              d="M-7-7 7 7M7-7-7 7"
              stroke={ink.white}
              strokeWidth={4}
              strokeLinecap="round"
            />
          </Move>
        </Pad>
      </g>
      {[1, 0].map((i, k) => (
        <Move key={i} to={[0, 0]} show={at === 4} delay={300 + k * 400}>
          {wide ? (
            <Trail
              from={[stops[i + 1][0] - 40, stops[i + 1][1] - 110]}
              to={[stops[i][0] + 40, stops[i][1] - 110]}
              bend={14}
            />
          ) : (
            <Trail
              from={[stops[i + 1][0] + 70, stops[i + 1][1] - 60]}
              to={[stops[i][0] + 70, stops[i][1] - 40]}
              bend={0}
            />
          )}
        </Move>
      ))}
      <Move to={ana} ms={800}>
        <Rabbit
          scarf={ink.blue}
          mood={at === 3 ? "sad" : at === 0 || at === 4 ? "calm" : "happy"}
          left={at === 4}
        >
          {/* Her money, when she has it. */}
          <Move to={[4, -2]} show={!paid}>
            <circle r={9} fill={ink.lamp} stroke={ink.dark} strokeWidth={1.8} />
          </Move>
        </Rabbit>
      </Move>
      <g transform={at0(wide ? [w / 2 + 20, 32] : [w / 2, 8])}>
        <Sign w={wide ? 360 : 300} h={29}>
          <Turns at={at} of={t.signs} y={20} size={14.5} />
        </Sign>
      </g>
    </>
  )
}

export const scenes = {
  "four-books": {
    scene: FourBooksScene,
    narrow: [320, 380],
    wide: [640, 330],
  },
  carousel: { scene: CarouselScene, narrow: [320, 372], wide: [640, 330] },
  "two-gates": { scene: TwoGatesScene, narrow: [320, 380], wide: [640, 300] },
  knocking: { scene: KnockingScene, narrow: [320, 372], wide: [640, 292] },
  "way-back": { scene: WayBackScene, narrow: [320, 456], wide: [640, 300] },
} as const

const figure = (name: keyof typeof scenes) => () => (
  <SceneFigure {...scenes[name]} text={useWords(words)[name]} />
)

export const FourBooks = figure("four-books")
export const Carousel = figure("carousel")
export const TwoGates = figure("two-gates")
export const Knocking = figure("knocking")
export const WayBack = figure("way-back")
