import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { Ant, at0, ink, Pot, Room, Sign, Soil, Turns } from "./ant-world"
import { words } from "./figures/words/plans"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The drawings of Algorithms Advanced, in the same ant hill. Every number and every
// route is worked out by the algorithm it's about.

const SOLD = [3, 1, 4, 2, 6, 5, 1, 2]
const WIDTH = 3
const totalAt = (from: number) =>
  SOLD.slice(from, from + WIDTH).reduce((a, b) => a + b, 0)

// Window: a frame over three days moves one day at a time. One pile comes in, one goes
// out.
function WindowScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 270] : [320, 270]
  const gap = wide ? 74 : 36.5
  const first = wide ? 62 : 33
  const x = (i: number) => first + i * gap
  const floor = 222
  const leaf = wide ? 17 : 15

  return (
    <>
      <Soil w={w} h={h} />
      <Room x={8} y={64} w={w - 16} h={h - 76} floor={34} />
      {SOLD.map((n, i) => {
        const inside = i >= at && i < at + WIDTH
        const gone = at > 0 && i === at - 1
        return (
          <g key={i} transform={at0([x(i), floor])}>
            {Array.from({ length: n }, (_, k) => (
              <rect
                key={k}
                x={wide ? -19 : -11}
                y={-12 - k * leaf}
                width={wide ? 38 : 22}
                height={leaf - 3}
                rx={4}
                fill={inside ? ink.amber : gone ? ink.clay : ink.back}
                stroke={ink.dark}
                strokeWidth={1.2}
                style={{ transition: "fill 300ms ease 300ms" }}
              />
            ))}
            <Label at={[0, 21]} size={15} fill={ink.dark}>
              {n}
            </Label>
          </g>
        )
      })}
      <Move to={[x(at) - gap / 2, 104]} ms={700}>
        <rect
          width={gap * WIDTH}
          height={floor - 98}
          rx={10}
          fill="none"
          stroke={ink.red}
          strokeWidth={4}
        />
      </Move>
      <g transform={at0([w / 2, 16])}>
        <Sign w={wide ? 236 : 204}>
          <Turns
            at={at}
            of={[0, 1, 2, 3].map((from) =>
              from
                ? `${totalAt(from - 1)} + ${SOLD[from + WIDTH - 1]} - ${SOLD[from - 1]} = ${totalAt(from)}`
                : `${SOLD.slice(0, WIDTH).join(" + ")} = ${totalAt(0)}`
            )}
            delay={600}
          />
        </Sign>
      </g>
    </>
  )
}

// How many pots there are, and how many fit, after each step.
const STAGES = [
  { pots: 4, room: 4 },
  { pots: 5, room: 8 },
  { pots: 8, room: 8 },
  { pots: 9, room: 16 },
]

// Moving: a full room means a bigger one, and everything gets carried. Then it's quiet
// for a long time.
function MovingScene({ at, wide }: SceneProps) {
  const t = useWords(words).moving
  const [w, h] = wide ? [640, 290] : [320, 290]
  const { pots, room } = STAGES[at]
  const cell = wide ? 36 : 17.5
  const left = wide ? 34 : 20
  // The three rooms, each twice as big as the one above it.
  const rooms = [
    { size: 4, y: 58 },
    { size: 8, y: 132 },
    { size: 16, y: 206 },
  ]
  const now = rooms.findIndex((r) => r.size === room)
  const spot = (i: number, r: number): Point => [
    left + (i + 0.5) * cell,
    rooms[r].y + 53,
  ]
  const isNew = (i: number) => at > 0 && i >= STAGES[at - 1].pots
  const moves = at === 1 || at === 3

  return (
    <>
      <Soil w={w} h={h} />
      {rooms.map(({ size, y }, r) => (
        <Move key={size} to={[left - 6, y]} show={r <= now} delay={0}>
          <g
            opacity={r < now ? 0.35 : 1}
            style={{ transition: "opacity 300ms" }}
          >
            <Room x={0} y={0} w={size * cell + 12} h={62} floor={10} />
          </g>
          {r === now &&
            Array.from({ length: size }, (_, i) => (
              <path
                key={i}
                d={`M${6 + i * cell + 3} 55h${cell - 6}`}
                stroke={ink.rim}
                strokeWidth={2.4}
                strokeLinecap="round"
              />
            ))}
        </Move>
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const here = i < pots
        const to = spot(i, now)
        return (
          <Move
            key={i}
            to={here ? to : [to[0], to[1] - 40]}
            show={here}
            ms={600}
            delay={
              !here
                ? 0
                : isNew(i)
                  ? moves
                    ? 1100
                    : 150 + (i - 4) * 180
                  : moves
                    ? 150 + i * 90
                    : 0
            }
          >
            <g transform={`scale(${wide ? 0.82 : 0.5})`}>
              <Pot open={false} />
            </g>
            <Move to={[0, wide ? -34 : -22]} show={isNew(i)} delay={1100}>
              <circle r={3.5} fill={ink.amber} stroke={ink.dark} />
            </Move>
          </Move>
        )
      })}
      <g transform={at0([w - (wide ? 126 : 94), 12])}>
        <Sign w={wide ? 220 : 166}>
          <Turns at={at} of={t.counts} delay={600} />
        </Sign>
      </g>
    </>
  )
}

// A real heap, step by step. Every state is what the lesson's own code makes of it.
const BEFORE = [3, 5, 4, 9, 6, 7]
const CLIMB = (() => {
  const heap = [...BEFORE, 2]
  const states = [[...heap]]
  let i = heap.length - 1
  while (i > 0) {
    const above = Math.floor((i - 1) / 2)
    if (heap[above] <= heap[i]) break
    ;[heap[above], heap[i]] = [heap[i], heap[above]]
    i = above
    states.push([...heap])
  }
  // Now the top leaves, and the last one takes its place.
  const last = heap.pop()!
  heap[0] = last
  states.push([...heap])
  i = 0
  for (;;) {
    const below = [2 * i + 1, 2 * i + 2].filter((k) => k < heap.length)
    const least = below.reduce((a, b) => (heap[b] < heap[a] ? b : a), i)
    if (least === i) break
    ;[heap[least], heap[i]] = [heap[i], heap[least]]
    i = least
  }
  states.push([...heap])
  return states
})()

// Climb: the smallest number is always on top. A new one climbs from the bottom, one
// level a step.
function ClimbScene({ at, wide }: SceneProps) {
  const t = useWords(words).climb
  const [w, h] = wide ? [640, 300] : [320, 300]
  const heap = CLIMB[at]
  const middle = wide ? 330 : 164
  const spread = wide ? 236 : 145
  const place = (i: number): Point => {
    const level = i === 0 ? 0 : i < 3 ? 1 : 2
    const nth = i - (2 ** level - 1)
    const step = spread / 2 ** (level - 1)
    return [
      middle + (nth - (2 ** level - 1) / 2) * step * (level ? 1 : 0),
      98 + level * 78,
    ]
  }
  const size = (n: number) => (wide ? 0.44 : 0.34) + n * (wide ? 0.028 : 0.018)
  const all = [...BEFORE, 2]

  return (
    <>
      <Soil w={w} h={h} />
      {[1, 2, 3, 4, 5, 6].map((i) => {
        const above = place(Math.floor((i - 1) / 2))
        const here = place(i)
        return (
          <path
            key={i}
            d={`M${above[0]} ${above[1] - 12}L${here[0]} ${here[1] - 12}`}
            stroke={ink.back}
            strokeWidth={wide ? 13 : 10}
          />
        )
      })}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i} transform={at0(place(i))}>
          <ellipse
            cy={-14}
            rx={wide ? 42 : 30}
            ry={wide ? 30 : 27}
            fill={ink.room}
            stroke={ink.deep}
            strokeWidth={3}
          />
          <path
            d={`M${wide ? -29 : -20} 6Q0 ${wide ? 20 : 17} ${wide ? 29 : 20} 6Z`}
            fill={ink.floor}
          />
        </g>
      ))}
      {all.map((n) => {
        const slot = heap.indexOf(n)
        const here = slot >= 0
        const to = here ? place(slot) : ([place(0)[0], 30] as const)
        return (
          <Move
            key={n}
            to={to}
            show={here}
            ms={700}
            delay={here && at === 3 ? 350 : 0}
          >
            <g transform={`translate(${wide ? 6 : 4} 8) scale(${size(n)})`}>
              <Ant helmet={n === 2} color={n % 2 ? ink.ant : ink.shell} />
            </g>
            <g transform={at0([wide ? -24 : -16, wide ? -30 : -29])}>
              <circle
                r={wide ? 12 : 10.5}
                fill={n === 2 || (at > 2 && n === 4) ? ink.amber : ink.white}
                stroke={ink.dark}
                strokeWidth={1.6}
              />
              <Label at={[0, 5]} size={14} fill={ink.dark}>
                {n}
              </Label>
            </g>
          </Move>
        )
      })}
      <g transform={at0([w - (wide ? 104 : 84), 10])}>
        <Sign w={wide ? 180 : 150}>
          <Turns at={at} of={t.counts} delay={350} />
        </Sign>
      </g>
    </>
  )
}

const TOWN: Record<
  string,
  { x: number; y: number; roads: [string, number][] }
> = {
  home: {
    x: 84,
    y: 128,
    roads: [
      ["park", 5],
      ["bridge", 2],
    ],
  },
  park: { x: 344, y: 98, roads: [["school", 3]] },
  bridge: {
    x: 226,
    y: 212,
    roads: [
      ["park", 2],
      ["school", 8],
    ],
  },
  school: { x: 556, y: 186, roads: [] },
}
// Dijkstra over the town: what's known after each place got its turn.
const TRIP = (() => {
  const far: Record<string, number> = { home: 0 }
  const from: Record<string, string> = {}
  const done: string[] = []
  const states: { far: Record<string, number>; done: string[] }[] = [
    { far: { ...far }, done: [] },
  ]
  for (;;) {
    const here = Object.keys(far)
      .filter((place) => !done.includes(place))
      .sort((a, b) => far[a] - far[b])
      .at(0)
    if (!here) break
    done.push(here)
    for (const [to, km] of TOWN[here].roads)
      if (!(to in far) || far[here] + km < far[to]) {
        far[to] = far[here] + km
        from[to] = here
      }
    states.push({ far: { ...far }, done: [...done] })
  }
  const way = ["school"]
  while (way[0] !== "home") way.unshift(from[way[0]])
  return { states, way }
})()

// Roads: always go on from the nearest place that isn't done.
function RoadsScene({ at, wide }: SceneProps) {
  const t = useWords(words).roads
  const [w, h] = wide ? [640, 296] : [320, 296]
  const place = (name: string): Point => [
    wide ? TOWN[name].x : TOWN[name].x / 2 + 2,
    TOWN[name].y + 14,
  ]
  const { far, done } = TRIP.states[at]
  const here = done.at(-1) ?? "home"
  const r = wide ? 31 : 24
  const over = at === TRIP.states.length - 1

  return (
    <>
      <Soil w={w} h={h} />
      {Object.entries(TOWN).flatMap(([from, { roads }]) =>
        roads.map(([to, km]) => {
          const [a, b] = [place(from), place(to)]
          const best =
            over &&
            TRIP.way.indexOf(to) === TRIP.way.indexOf(from) + 1 &&
            TRIP.way.includes(from)
          // Nearer to the start, so two lengths never lie on top of each other.
          const mid: Point = [
            a[0] + (b[0] - a[0]) * 0.5,
            a[1] + (b[1] - a[1]) * 0.5,
          ]
          return (
            <g key={from + to}>
              <path
                d={`M${a.join(" ")}L${b.join(" ")}`}
                stroke={ink.back}
                strokeWidth={wide ? 19 : 15}
              />
              <Move to={[0, 0]} show={best} delay={250}>
                <path
                  d={`M${a.join(" ")}L${b.join(" ")}`}
                  stroke={ink.red}
                  strokeWidth={wide ? 7 : 5}
                />
              </Move>
              <g transform={at0(mid)}>
                <rect
                  x={wide ? -23 : -19}
                  y={-11}
                  width={wide ? 46 : 38}
                  height={22}
                  rx={6}
                  fill={ink.dark}
                />
                <Label at={[0, 5]} size={wide ? 13.5 : 12} fill={ink.white}>
                  {km} km
                </Label>
              </g>
            </g>
          )
        })
      )}
      {Object.keys(TOWN).map((name) => {
        const known = name in far
        const final = done.includes(name)
        const was = at ? TRIP.states[at - 1].far[name] : undefined
        const changed = at > 0 && known && was !== far[name]
        return (
          <g key={name} transform={at0(place(name))}>
            <circle
              r={r}
              fill={final ? ink.floor : ink.room}
              stroke={final ? ink.white : ink.deep}
              strokeWidth={final ? 4 : 3}
              style={{ transition: "fill 250ms ease, stroke 250ms ease" }}
            />
            {/* An edge in the color of the soil, for where it crosses a road. */}
            <g
              stroke={ink.soil}
              strokeWidth={5}
              strokeLinejoin="round"
              style={{ paintOrder: "stroke" }}
            >
              <Label at={[0, r + 17]} size={wide ? 15 : 13} fill={ink.pale}>
                {t.places[name as keyof typeof t.places]}
              </Label>
            </g>
            <Move to={[0, 0]} show={known} delay={changed ? 500 : 0}>
              {changed && <circle r={r - 6} fill={ink.amber} />}
              <Label
                at={[0, wide ? 8 : 7]}
                size={wide ? 23 : 19}
                fill={ink.dark}
              >
                {far[name]}
              </Label>
            </Move>
            {/* The old number, when a shorter way turned up. */}
            {changed && was !== undefined && (
              <Move
                to={
                  name === "school"
                    ? [0, r + 33]
                    : [r + (wide ? 12 : 9), -r + 4]
                }
                show
                delay={500}
              >
                <Label at={[0, 5]} size={wide ? 17 : 15} fill={ink.pale}>
                  {was}
                </Label>
                <path
                  d={`M${was > 9 ? -11 : -7} 5L${was > 9 ? 11 : 7}-6`}
                  stroke={ink.red}
                  strokeWidth={2.6}
                  strokeLinecap="round"
                />
              </Move>
            )}
          </g>
        )
      })}
      <Move to={[place(here)[0], place(here)[1] - r - 1]} ms={800}>
        <g transform={`scale(${wide ? 0.76 : 0.6})`}>
          <Ant helmet mood={over ? "happy" : "calm"} />
        </g>
      </Move>
      <g transform={at0([w / 2, 12])}>
        <Sign w={wide ? 260 : 226}>
          <Turns at={at} of={t.counts} delay={300} />
        </Sign>
      </g>
    </>
  )
}

const COINS = [1, 3, 4]
const AMOUNT = 6
const GREEDY = (() => {
  const out: number[] = []
  let left = AMOUNT
  while (left > 0) {
    const coin = COINS.filter((c) => c <= left).at(-1)!
    out.push(coin)
    left -= coin
  }
  return out
})()
// The fewest coins for every amount, and the last coin of that way.
const FEWEST = (() => {
  const best = [0]
  const last = [0]
  for (let a = 1; a <= AMOUNT; a++) {
    best[a] = Infinity
    for (const coin of COINS)
      if (coin <= a && best[a - coin] + 1 < best[a]) {
        best[a] = best[a - coin] + 1
        last[a] = coin
      }
  }
  const coins: number[] = []
  for (let left = AMOUNT; left > 0; left -= last[left]) coins.push(last[left])
  return { best, coins }
})()

const Coin = ({ n }: { n: number }) => {
  const r = 11 + n * 2
  return (
    <>
      <circle r={r} cy={2} fill={ink.rim} />
      <circle r={r} fill={ink.amber} stroke={ink.dark} strokeWidth={1.8} />
      <Label at={[0, 6]} size={17} fill={ink.dark}>
        {n}
      </Label>
    </>
  )
}

// Coins: the biggest first takes three. Built up from small amounts, two are enough.
function CoinsScene({ at, wide }: SceneProps) {
  const t = useWords(words).coins
  const [w, h] = wide ? [640, 290] : [320, 316]
  const floor = wide ? 150 : 148
  const taken = [0, 1, GREEDY.length, GREEDY.length, GREEDY.length][at]
  const cell = wide ? 72 : 41
  const left = wide ? 90 : 16
  const row = wide ? 236 : 246
  const known = [0, 0, 0, AMOUNT - 1, AMOUNT][at]

  return (
    <>
      <Soil w={w} h={h} />
      <Room x={8} y={50} w={w - 16} h={floor - 34} floor={22} />
      <g transform={at0(wide ? [62, floor + 4] : [36, floor + 4])}>
        <g transform={`scale(${wide ? 1 : 0.72})`}>
          <Ant helmet mood={at === 4 ? "happy" : at === 2 ? "sad" : "calm"} />
        </g>
      </g>
      {GREEDY.map((n, i) => (
        <Move
          key={i}
          to={[(wide ? 170 : 92) + i * (wide ? 60 : 44), floor - 22]}
          show={at < 4 && i < taken}
          delay={at === 2 ? i * 250 - 100 : 150}
        >
          <Coin n={n} />
        </Move>
      ))}
      {FEWEST.coins.map((n, i) => (
        <Move
          key={i}
          to={[(wide ? 170 : 92) + i * (wide ? 60 : 44), floor - 22]}
          show={at === 4}
          delay={600 + i * 250}
        >
          <Coin n={n} />
        </Move>
      ))}
      <Move to={[w - (wide ? 110 : 60), floor - 22]} show={at === 1}>
        <Label at={[0, 6]} size={wide ? 17 : 14} fill={ink.dark}>
          {t.left}
        </Label>
      </Move>
      {/* The best for every amount, from small to big. */}
      <Label at={[left, row - 40]} size={14} fill={ink.pale} anchor="start">
        {t.table}
      </Label>
      {FEWEST.best.map((best, a) => {
        const on = a <= known
        const asked = at === 4 && COINS.some((coin) => AMOUNT - coin === a)
        return (
          <g key={a} transform={at0([left + (a + 0.5) * cell, row])}>
            <rect
              x={-cell / 2 + 2}
              y={-24}
              width={cell - 4}
              height={48}
              rx={9}
              fill={a === AMOUNT && at === 4 ? ink.amber : ink.room}
              stroke={asked ? ink.amber : ink.deep}
              strokeWidth={asked ? 4 : 2}
              style={{ transition: "fill 300ms ease 300ms" }}
            />
            <Move
              to={[0, 0]}
              show={on}
              delay={at === 3 ? a * 160 : at === 4 ? 400 : 0}
            >
              <Label at={[0, 9]} size={25} fill={ink.dark}>
                {best}
              </Label>
            </Move>
            <Label at={[0, 41]} size={14} fill={ink.pale}>
              {a}
            </Label>
          </g>
        )
      })}
      <g transform={at0([w / 2, 10])}>
        <Sign w={wide ? 250 : 226}>
          <Turns at={at} of={t.counts} delay={500} />
        </Sign>
      </g>
    </>
  )
}

// Picked so that the three routes below differ, or it looks like small changes always
// end at the best one.
const STOPS: Point[] = [
  [143, 220],
  [189, 132],
  [359, 89],
  [184, 178],
  [290, 165],
  [212, 93],
  [252, 199],
]
const DEPOT: Point = [349, 155]
const gapOf = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1])
const lengthOf = (route: number[]) =>
  route.reduce(
    (sum, stop, i) => sum + gapOf(i ? STOPS[route[i - 1]] : DEPOT, STOPS[stop]),
    0
  )
const everyOrder = (list: number[]): number[][] =>
  list.length < 2
    ? [list]
    : list.flatMap((x) =>
        everyOrder(list.filter((y) => y !== x)).map((rest) => [x, ...rest])
      )
// The three routes in the picture: nearest first, that one with pieces turned around,
// and the best of all 5,040.
const ROUTES = (() => {
  let left = STOPS.map((_, i) => i)
  const near: number[] = []
  while (left.length) {
    const here = near.length ? STOPS[near.at(-1)!] : DEPOT
    const next = left.reduce((a, b) =>
      gapOf(here, STOPS[b]) < gapOf(here, STOPS[a]) ? b : a
    )
    near.push(next)
    left = left.filter((i) => i !== next)
  }
  let turned = near
  for (let better = true; better;) {
    better = false
    for (let i = 0; i < turned.length; i++)
      for (let j = i + 1; j < turned.length; j++) {
        const other = [
          ...turned.slice(0, i),
          ...turned.slice(i, j + 1).reverse(),
          ...turned.slice(j + 1),
        ]
        if (lengthOf(other) < lengthOf(turned) - 1e-9) {
          turned = other
          better = true
        }
      }
  }
  const best = everyOrder(STOPS.map((_, i) => i)).reduce((a, b) =>
    lengthOf(b) < lengthOf(a) ? b : a
  )
  return [near, turned, best]
})()
// One unit in the drawing is 0.02 km.
export const KM = ROUTES.map((route) => (lengthOf(route) / 50).toFixed(1))

// Route: the nearest stop next, then a bit better, next to the best of all.
function RouteScene({ at, wide }: SceneProps) {
  const t = useWords(words).route
  const [w, h] = wide ? [640, 290] : [320, 290]
  const place = ([x, y]: Point): Point => [wide ? x + 70 : x - 91, y + 18]
  const route = at ? ROUTES[at - 1] : []
  const line = (stops: number[]) =>
    `M${place(DEPOT).join(" ")}${stops.map((s) => `L${place(STOPS[s]).join(" ")}`).join("")}`

  return (
    <>
      <rect width={w} height={h} fill={ink.leaf} />
      {Array.from({ length: wide ? 34 : 18 }, (_, i) => (
        <path
          key={i}
          d={`M${(i * 137 + 31) % w} ${64 + ((i * 71) % (h - 70))}l3-8 3 8`}
          fill="none"
          stroke={ink.deep}
          strokeWidth={1.6}
          opacity={0.35}
        />
      ))}
      <rect width={w} height={48} fill={ink.soil} />
      {ROUTES.map((stops, i) => (
        <Move key={i} to={[0, 0]} show={at === i + 1} delay={150}>
          <path
            d={line(stops)}
            fill="none"
            stroke={ink.dark}
            strokeWidth={8}
            strokeLinejoin="round"
            strokeLinecap="round"
            opacity={0.25}
          />
          <path
            d={line(stops)}
            fill="none"
            stroke={ink.white}
            strokeWidth={4.5}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </Move>
      ))}
      {STOPS.map((stop, i) => {
        const nth = route.indexOf(i)
        return (
          <g key={i} transform={at0(place(stop))}>
            <circle
              r={13}
              fill={ink.white}
              stroke={ink.dark}
              strokeWidth={2.4}
            />
            <Move to={[0, 0]} show={nth >= 0} delay={200 + nth * 90}>
              <Label at={[0, 5.5]} size={15.5} fill={ink.dark}>
                {nth + 1}
              </Label>
            </Move>
          </g>
        )
      })}
      <g transform={at0(place(DEPOT))}>
        <circle r={19} fill={ink.red} stroke={ink.dark} strokeWidth={2.4} />
        <g transform="translate(3 13) scale(.56)">
          <Ant helmet mood={at > 1 ? "happy" : "calm"} />
        </g>
      </g>
      <g transform={at0([w / 2, 10])}>
        <Sign w={wide ? 300 : 260}>
          <Turns
            at={at}
            of={[t.start, ...KM.map((km, i) => t.km[i](km))]}
            delay={350}
          />
        </Sign>
      </g>
    </>
  )
}

const figure =
  (
    scene: (props: SceneProps) => ReactNode,
    narrow: Point,
    wide: Point,
    name: keyof (typeof words)["en"]
  ) =>
  () => (
    <SceneFigure
      scene={scene}
      narrow={narrow}
      wide={wide}
      text={useWords(words)[name]}
    />
  )

export const Window = figure(WindowScene, [320, 270], [640, 270], "window")
export const Moving = figure(MovingScene, [320, 290], [640, 290], "moving")
export const Climb = figure(ClimbScene, [320, 300], [640, 300], "climb")
export const Roads = figure(RoadsScene, [320, 296], [640, 296], "roads")
export const Coins = figure(CoinsScene, [320, 316], [640, 290], "coins")
export const Route = figure(RouteScene, [320, 290], [640, 290], "route")
