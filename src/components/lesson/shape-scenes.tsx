import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import {
  Ant,
  at0,
  Bubble,
  ink,
  Pot,
  Room,
  Sign,
  Soil,
  Tag,
  Thing,
  Turns,
} from "./ant-world"
import { words } from "./figures/words/shapes"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The drawings of Algorithms Intermediate, in the same ant hill as Basic.

// A round mark next to something that's right or wrong.
const Mark = ({ ok }: { ok: boolean }) => (
  <>
    <circle r={11} fill={ok ? ink.leaf : ink.red} />
    <path
      d={ok ? "M-5 0-1 4 5-4" : "M-4-4 4 4M4-4-4 4"}
      fill="none"
      stroke={ink.white}
      strokeWidth={2.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
)

const GOOD = ["[", "(", "a", ")", "]"]
const BAD = ["[", "(", "a", "]", ")"]
// How far she has read, and which plates lie on the pile then.
const READ = [0, 2, 4, 5, 4]
const PILE = [[], ["[", "("], ["["], [], ["[", "("]]

// Brackets: every opening one is a plate on the pile. A closing one has to match the
// plate on top.
function BracketsScene({ at, wide }: SceneProps) {
  const t = useWords(words).brackets
  const [w, h] = wide ? [640, 252] : [320, 262]
  const code = at === 4 ? BAD : GOOD
  const read = READ[at]
  const gap = wide ? 66 : 37
  const first = wide ? 84 : 34
  const stone = (i: number) => first + i * gap
  const pile: Point = wide ? [520, 206] : [264, 212]
  const size = wide ? 1 : 0.78

  return (
    <>
      <Soil w={w} h={h} />
      <Room x={8} y={28} w={w - 16} h={h - 40} floor={24} />
      <Label
        at={[first - (wide ? 25 : 16), 56]}
        size={14}
        fill={ink.dark}
        anchor="start"
      >
        {t.which[at === 4 ? 1 : 0]}
      </Label>
      {code.map((sign, i) => (
        <g key={`${at === 4}-${i}`} transform={at0([stone(i), 92])}>
          <rect
            x={wide ? -25 : -16}
            y={-24}
            width={wide ? 50 : 32}
            height={44}
            rx={8}
            fill={i < read ? ink.amber : ink.back}
            stroke={ink.dark}
            strokeWidth={i === read - 1 ? 3 : 1.4}
            style={{ transition: "fill 250ms ease" }}
          />
          <Label at={[0, 6]} size={wide ? 25 : 21} fill={ink.dark} mono>
            {sign}
          </Label>
        </g>
      ))}
      <path
        d={`M${stone(0) - (wide ? 36 : 20)} 118H${stone(4) + (wide ? 36 : 20)}`}
        stroke={ink.floor}
        strokeWidth={7}
        strokeLinecap="round"
      />
      {/* The pile stands on a stool. */}
      <g transform={at0(pile)}>
        <path
          d="M-30 0H30M-20 2-24 26M20 2 24 26"
          stroke={ink.rim}
          strokeWidth={6}
          strokeLinecap="round"
        />
        {["[", "("].map((sign, k) => {
          const on = PILE[at].includes(sign)
          // The top plate meets the closing bracket when it leaves.
          return (
            <Move
              key={sign}
              to={on ? [0, -8 - k * 24] : [0, -86]}
              show={on}
              delay={on && at === 1 ? 250 + k * 350 : on ? 0 : 250}
            >
              <ellipse rx={38} ry={11} cy={3} fill={ink.rim} />
              <ellipse
                rx={38}
                ry={11}
                fill={ink.white}
                stroke={ink.dark}
                strokeWidth={1.6}
              />
              <Label at={[0, 6]} size={18} fill={ink.dark} mono>
                {sign}
              </Label>
            </Move>
          )
        })}
        <Move
          to={[wide ? 62 : 0, wide ? -30 : -84]}
          show={at === 3}
          delay={650}
        >
          <Mark ok />
        </Move>
        <Move
          to={[wide ? 62 : 0, wide ? -30 : -74]}
          show={at === 4}
          delay={350}
        >
          <Mark ok={false} />
        </Move>
      </g>
      <Move
        to={[stone(Math.max(read - 1, 0)) + (wide ? 0 : 8), h - 26]}
        ms={700}
      >
        <g transform={`scale(${size})`}>
          <Ant helmet mood={at === 3 ? "happy" : at === 4 ? "sad" : "calm"} />
        </g>
      </Move>
    </>
  )
}

const EATERS = ["ana", "budi", "eka", "cici", "dodi"]

// Line: when the first one leaves, everyone behind her moves up. Or they all stay, and a
// flag says whose turn it is.
function LineScene({ at, wide }: SceneProps) {
  const t = useWords(words).line
  const [w, h] = wide ? [640, 244] : [320, 252]
  const floor = h - 34
  const slot = (i: number) => (wide ? 214 + i * 88 : 104 + i * 45)
  const size = wide ? 0.95 : 0.6
  const flagged = at > 2
  const gone = at === 1 ? 1 : at === 2 ? 2 : 0
  const served = at === 4 ? 1 : 0

  return (
    <>
      <Soil w={w} h={h} />
      <Room x={8} y={48} w={w - 16} h={h - 60} floor={24} />
      {/* The kitchen counter, with the cook behind it. */}
      <g transform={at0(wide ? [74, floor] : [36, floor])}>
        <g
          transform={`translate(${wide ? -20 : -8} -26) scale(${wide ? 0.9 : 0.6})`}
        >
          <Ant color={ink.shell} />
        </g>
        <rect
          x={wide ? -46 : -26}
          y={-30}
          width={wide ? 96 : 56}
          height={34}
          rx={4}
          fill={ink.clay}
        />
        <rect
          x={wide ? -50 : -28}
          y={-34}
          width={wide ? 104 : 60}
          height={8}
          rx={4}
          fill={ink.rim}
        />
        <g
          transform={`translate(${wide ? 32 : 18} -34) scale(${wide ? 0.8 : 0.55})`}
        >
          <Pot open={false} />
        </g>
      </g>
      {EATERS.map((name, i) => {
        const left = i < gone
        return (
          <Move
            key={`${name}-${flagged}`}
            to={[slot(Math.max(i - gone, 0)) - (left ? 30 : 0), floor + 8]}
            show={!left}
            delay={left ? 0 : gone ? 150 + i * 130 : 0}
          >
            <g transform={`scale(${size})`}>
              <Ant
                left
                color={i % 2 ? ink.shell : ink.ant}
                mood={
                  i < served || (flagged && i === served) ? "happy" : "calm"
                }
              />
            </g>
            <g transform={at0([-3, wide ? -72 : -52])}>
              <Tag name={name} on={flagged && i === served} />
            </g>
            {/* Whoever had to move up. */}
            <Move
              to={[0, wide ? -84 : -62]}
              show={!left && gone > 0}
              delay={500}
            >
              <path
                d="M12 0H-10M-4-6-11 0-4 6"
                fill="none"
                stroke={ink.red}
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Move>
            <Move
              to={[wide ? 14 : 9, wide ? -84 : -64]}
              show={i < served}
              delay={250}
            >
              <g transform="scale(.75)">
                <Mark ok />
              </g>
            </Move>
          </Move>
        )
      })}
      <Move
        to={[slot(served) - (wide ? 3 : 3), floor - (wide ? 98 : 82)]}
        show={flagged}
      >
        <path
          d="M-24-20H24V0H6L0 9-6 0H-24Z"
          fill={ink.dark}
          strokeLinejoin="round"
        />
        <Label at={[0, -5.5]} size={13} fill={ink.amber} mono>
          turn
        </Label>
      </Move>
      <g transform={at0([w - (wide ? 96 : 84), 12])}>
        <Sign w={wide ? 168 : 152}>
          <Turns at={at} of={t.counts} delay={450} />
        </Sign>
      </g>
    </>
  )
}

// The rooms of a small hill, each with its own leaves. `up` is the room that asks.
const ROOMS = [
  { leaves: 3, up: -1, level: 0 },
  { leaves: 1, up: 0, level: 1 },
  { leaves: 4, up: 0, level: 1 },
  { leaves: 2, up: 1, level: 2 },
]
const below = (i: number): number =>
  ROOMS.reduce(
    (sum, room, k) => (room.up === i ? sum + below(k) : sum),
    ROOMS[i].leaves
  )

// Rooms: every ant asks the rooms behind hers, and the answers come back up.
function RoomsScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 318] : [320, 336]
  const [rw, rh] = wide ? [164, 74] : [138, 78]
  const spots: Point[] = wide
    ? [
        [238, 16],
        [84, 122],
        [404, 122],
        [84, 230],
      ]
    : [
        [91, 14],
        [12, 126],
        [170, 126],
        [12, 240],
      ]
  const middle = (i: number): Point => [
    spots[i][0] + rw / 2,
    spots[i][1] + rh / 2,
  ]
  // Whoever has nobody behind her answers first.
  const answers = (i: number) =>
    ROOMS.some((room) => room.up === i) ? 4 - ROOMS[i].level : 2
  const answered = (i: number) => at >= answers(i)

  return (
    <>
      <Soil w={w} h={h} />
      {ROOMS.map(({ up }, i) =>
        up < 0 ? null : (
          <path
            key={i}
            d={`M${middle(up).join(" ")}Q${middle(i)[0]} ${middle(up)[1] + 20} ${middle(i).join(" ")}`}
            fill="none"
            stroke={ink.back}
            strokeWidth={26}
          />
        )
      )}
      {ROOMS.map(({ leaves, up, level }, i) => (
        <g key={i} transform={at0(spots[i])}>
          <Room x={0} y={0} w={rw} h={rh} floor={14} />
          <g transform={`translate(${wide ? 40 : 34} ${rh - 8}) scale(.74)`}>
            <Ant
              helmet={i === 0}
              color={i % 2 ? ink.shell : ink.ant}
              mood={answered(i) ? "happy" : "calm"}
            />
          </g>
          {Array.from({ length: leaves }, (_, k) => (
            <g
              key={k}
              transform={`translate(${rw - 20 - (k % 2) * 21} ${rh - 24 - Math.floor(k / 2) * 19}) scale(.95)`}
            >
              <Thing is="leaf" />
            </g>
          ))}
          {/* The question on its way down, and the answer on its way up. */}
          <Move
            to={[wide ? 54 : 48, 26]}
            show={at >= 1 && !answered(i) && up >= 0}
            delay={at === 1 ? level * 380 - 250 : 0}
          >
            <Bubble w={26} h={20}>
              <Label at={[0, 5.5]} size={15} fill={ink.dark}>
                ?
              </Label>
            </Bubble>
          </Move>
          <Move
            to={[wide ? 58 : 52, 6]}
            show={answered(i)}
            delay={at === answers(i) ? 300 : 0}
            scale={answered(i) ? 1 : 0.5}
            ease="pop"
          >
            <circle
              r={15}
              fill={ink.amber}
              stroke={ink.dark}
              strokeWidth={1.8}
            />
            <Label at={[0, 6]} size={17} fill={ink.dark}>
              {below(i)}
            </Label>
          </Move>
        </g>
      ))}
    </>
  )
}

const FIRST = [2, 5, 7]
const SECOND = [3, 4]
// The order they really go in, and from which line.
const IN = (() => {
  const out: { n: number; from: 0 | 1; k: number }[] = []
  let [i, j] = [0, 0]
  while (i < FIRST.length || j < SECOND.length)
    if (j === SECOND.length || (i < FIRST.length && FIRST[i] <= SECOND[j]))
      out.push({ n: FIRST[i], from: 0, k: i++ })
    else out.push({ n: SECOND[j], from: 1, k: j++ })
  return out
})()
// How many are inside at each step. The last two go in together.
const INSIDE = [0, 1, 2, 3, 5]

// Door: two lines, small to big. Only the two at the front are looked at.
function DoorScene({ at, wide }: SceneProps) {
  const t = useWords(words).door
  const [w, h] = wide ? [640, 262] : [320, 296]
  const inside = INSIDE[at]
  const moved = [0, 1].map(
    (line) => IN.slice(0, inside).filter((x) => x.from === line).length
  )
  const wall = wide ? 318 : 160
  const upper = wide ? 126 : 124
  const lower = h - 30
  // Everyone's size goes with their number.
  const size = (n: number) => (wide ? 0.5 : 0.36) + n * (wide ? 0.06 : 0.036)
  const outside = (line: number, place: number): Point => [
    wall + (wide ? 62 : 36) + place * (wide ? 92 : 45),
    line ? lower : upper,
  ]
  const done = (place: number): Point =>
    wide
      ? [44 + place * 58, lower]
      : [28 + (place % 3) * 46, place < 3 ? upper : lower]
  const fronts = [0, 1].map(
    (line) => (line ? SECOND : FIRST)[moved[line]] as number | undefined
  )

  return (
    <>
      <Soil w={w} h={h} />
      <Room
        x={6}
        y={wide ? 96 : 60}
        w={wall - 14}
        h={h - (wide ? 108 : 72)}
        floor={18}
      />
      {!wide && (
        <rect x={12} y={upper} width={wall - 26} height={9} fill={ink.floor} />
      )}
      <Room x={wall + 8} y={48} w={w - wall - 14} h={h - 60} floor={18} />
      <rect
        x={wall + 14}
        y={upper}
        width={w - wall - 26}
        height={9}
        fill={ink.floor}
      />
      {/* The way through. */}
      <rect
        x={wall - 14}
        y={lower - 66}
        width={30}
        height={68}
        fill={ink.back}
      />
      <rect
        x={wall - 14}
        y={lower - 6}
        width={30}
        height={12}
        fill={ink.floor}
      />
      {IN.map(({ n, from, k }, place) => {
        const isIn = place < inside
        const to = isIn ? done(place) : outside(from, k - moved[from])
        const walking = isIn && place >= INSIDE[Math.max(at - 1, 0)]
        const start = outside(
          from,
          k -
            (at
              ? IN.slice(0, INSIDE[at - 1]).filter((x) => x.from === from)
                  .length
              : 0)
        )
        return (
          <Move
            key={n}
            to={to}
            ms={walking ? 1000 : 500}
            delay={walking ? (place - INSIDE[at - 1]) * 350 : at ? 500 : 0}
            via={
              walking
                ? [
                    start,
                    [wall + 26, start[1]],
                    [wall, lower],
                    [wall - 30, lower],
                  ]
                : undefined
            }
          >
            <g transform={`scale(${size(n)})`}>
              <Ant left color={from ? ink.shell : ink.ant} />
            </g>
            <g transform={at0([0, -52 * size(n) - 17])}>
              <Tag
                name={String(n)}
                on={!isIn && fronts.every(Boolean) && fronts[from] === n}
              />
            </g>
          </Move>
        )
      })}
      <g transform={at0([w - (wide ? 96 : 76), 12])}>
        <Sign w={wide ? 150 : 132}>
          <Turns at={at} of={t.counts} delay={500} />
        </Sign>
      </g>
      <Move to={wide ? [150, 60] : [78, 40]}>
        <Label at={[0, 0]} size={14} fill={ink.pale}>
          {t.sorted}
        </Label>
      </Move>
    </>
  )
}

const SHUFFLED = [6, 2, 8, 5, 1, 7, 4, 3]
// What the row looks like after each round of merging: ones, twos, fours, all.
const ROUNDS = [1, 2, 4, 8].map((n) =>
  SHUFFLED.map((_, i) => Math.floor(i / n))
    .map((group) => SHUFFLED.slice(group * n, group * n + n))
    .filter((_, i) => i % n === 0)
    .flatMap((group) => [...group].sort((a, b) => a - b))
)

// Rounds: merging pairs, then fours, then all. Every round moves every pot once.
function RoundsScene({ at, wide }: SceneProps) {
  const t = useWords(words).rounds
  const [w, h] = wide ? [640, 330] : [320, 330]
  const floorY = (r: number) => 100 + r * 70
  const inner = wide ? 470 : 300
  const left = wide ? 24 : 10
  const potX = (r: number, i: number) => {
    // Pots of one group stand a bit closer together.
    const group = 2 ** r
    const cell = inner / 8
    const mid = (Math.floor(i / group) + 0.5) * group * cell
    return left + mid + ((i % group) - (group - 1) / 2) * cell * 0.88
  }

  return (
    <>
      <Soil w={w} h={h} />
      {ROUNDS.map((row, r) => {
        const group = 2 ** r
        const cell = inner / 8
        return (
          <Move key={r} to={[0, floorY(r)]} show={at >= r} delay={0}>
            {Array.from({ length: 8 / group }, (_, g) => (
              <Room
                key={g}
                x={left + g * group * cell + 1.5}
                y={-46}
                w={group * cell - 3}
                h={54}
                floor={9}
              />
            ))}
            {wide && (
              <Label
                at={[left + inner + 74, -12]}
                size={14}
                fill={r ? ink.amber : ink.pale}
              >
                {t.rows[r]}
              </Label>
            )}
            {row.map((n, i) => {
              const from = r ? ROUNDS[r - 1].indexOf(n) : i
              return (
                <Move
                  key={n}
                  to={at < r ? [potX(r - 1, from), -70] : [potX(r, i), 0]}
                  ms={700}
                  delay={at === r && r ? 150 + i * 90 : 0}
                >
                  <g transform={`scale(${(wide ? 0.68 : 0.58) + n * 0.03})`}>
                    <Pot open={false} />
                  </g>
                  <Label
                    at={[0, wide ? -7 : -6]}
                    size={wide ? 14 : 13}
                    fill={ink.white}
                  >
                    {n}
                  </Label>
                </Move>
              )
            })}
          </Move>
        )
      })}
      <g transform={at0([wide ? 100 : 92, 10])}>
        <Sign w={wide ? 168 : 160}>
          <Turns at={at} of={t.counts} delay={600} />
        </Sign>
      </g>
    </>
  )
}

// A hill where rooms connect any way they like, seen from the side. `x` is for the wide
// picture, the narrow one is half as wide.
const HILL: Record<string, { x: number; y: number; next: string[] }> = {
  start: { x: 62, y: 146, next: ["a", "b"] },
  a: { x: 176, y: 88, next: ["start", "c", "d"] },
  b: { x: 176, y: 214, next: ["start", "e"] },
  c: { x: 304, y: 72, next: ["a", "f"] },
  d: { x: 316, y: 152, next: ["a", "out"] },
  e: { x: 304, y: 230, next: ["b", "g"] },
  f: { x: 440, y: 78, next: ["c", "out"] },
  g: { x: 440, y: 232, next: ["e", "h"] },
  h: { x: 556, y: 214, next: ["g", "out"] },
  out: { x: 566, y: 118, next: ["d", "f", "h"] },
}
// A real breadth-first search, so the numbers in the picture are right.
const FOUND = (() => {
  const steps = new Map([["start", 0]])
  const from = new Map<string, string>()
  const line = ["start"]
  for (const room of line)
    for (const next of HILL[room].next)
      if (!steps.has(next)) {
        steps.set(next, steps.get(room)! + 1)
        from.set(next, room)
        line.push(next)
      }
  const way = ["out"]
  while (way[0] !== "start") way.unshift(from.get(way[0])!)
  return { steps, way }
})()

// Rings: first the rooms next door, then the ones next to those. The way out is found
// the first time anyone gets there.
function RingsScene({ at, wide }: SceneProps) {
  const t = useWords(words).rings
  const [w, h] = wide ? [640, 282] : [320, 282]
  const place = (room: string): Point => [
    wide ? HILL[room].x : HILL[room].x / 2 + 3,
    HILL[room].y + 14,
  ]
  const r = wide ? 27 : 19
  const ring = Math.min(at, 3)
  const shown = at === 4
  const edges = Object.entries(HILL).flatMap(([from, { next }]) =>
    next.filter((to) => from < to).map((to) => [from, to] as const)
  )
  const onWay = (from: string, to: string) => {
    const [a, b] = [FOUND.way.indexOf(from), FOUND.way.indexOf(to)]
    return a >= 0 && b >= 0 && Math.abs(a - b) === 1
  }

  return (
    <>
      <Soil w={w} h={h} />
      {edges.map(([from, to]) => (
        <path
          key={from + to}
          d={`M${place(from).join(" ")}L${place(to).join(" ")}`}
          stroke={ink.back}
          strokeWidth={wide ? 17 : 12}
        />
      ))}
      {edges.map(([from, to]) => (
        <Move
          key={from + to}
          to={[0, 0]}
          show={shown && onWay(from, to)}
          delay={shown ? 200 : 0}
        >
          <path
            d={`M${place(from).join(" ")}L${place(to).join(" ")}`}
            stroke={ink.red}
            strokeWidth={wide ? 7 : 5}
          />
        </Move>
      ))}
      {Object.keys(HILL).map((room) => {
        const steps = FOUND.steps.get(room)!
        const on = steps <= ring
        const best = shown && FOUND.way.includes(room)
        return (
          <g key={room} transform={at0(place(room))}>
            <circle
              r={r}
              fill={ink.room}
              stroke={best ? ink.red : ink.deep}
              strokeWidth={best ? 4 : 3}
              style={{ transition: "stroke 250ms ease 250ms" }}
            />
            <Move
              to={[0, 0]}
              show={on}
              scale={on ? 1 : 0.4}
              delay={steps === at ? 250 : 0}
              ease="pop"
            >
              <circle
                r={r - 5}
                fill={steps === ring && !shown ? ink.amber : ink.floor}
              />
              <Label
                at={[0, wide ? 7 : 6]}
                size={wide ? 20 : 17}
                fill={ink.dark}
              >
                {steps}
              </Label>
            </Move>
          </g>
        )
      })}
      <g transform={at0([place("start")[0], place("start")[1] - r - 2])}>
        <g transform={`scale(${wide ? 0.72 : 0.56})`}>
          <Ant helmet mood={shown ? "happy" : "calm"} />
        </g>
      </g>
      {/* Daylight, where the way out is. */}
      <g
        transform={at0([
          place("out")[0],
          place("out")[1] - r - (wide ? 14 : 12),
        ])}
      >
        <Label at={[0, 0]} size={wide ? 15 : 13} fill={ink.amber}>
          {t.out}
        </Label>
      </g>
      <g transform={at0([wide ? 108 : 94, 12])}>
        <Sign w={wide ? 180 : 164}>
          <Turns at={at} of={t.counts} delay={300} />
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

export const Brackets = figure(
  BracketsScene,
  [320, 262],
  [640, 252],
  "brackets"
)
export const Line = figure(LineScene, [320, 252], [640, 244], "line")
export const Rooms = figure(RoomsScene, [320, 336], [640, 318], "rooms")
export const Door = figure(DoorScene, [320, 296], [640, 262], "door")
export const Rounds = figure(RoundsScene, [320, 330], [640, 330], "rounds")
export const Rings = figure(RingsScene, [320, 282], [640, 282], "rings")
