import { Fragment, type ReactNode } from "react"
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
  type Inside,
} from "./ant-world"
import { words } from "./figures/words/steps"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The drawings of Algorithms Basic. Every number in them is counted, not made up.

const IN_POTS: Inside[] = [
  "leaf",
  "seed",
  "stone",
  "leaf",
  "honey",
  "seed",
  "leaf",
  "stone",
]
const HONEY = IN_POTS.indexOf("honey")

// Pots: an ant opens pot after pot until she has the honey. Another day there is none.
function PotsScene({ at, wide }: SceneProps) {
  const t = useWords(words).pots
  const [w, h] = wide ? [640, 250] : [320, 250]
  const gap = wide ? 72 : 36
  const first = wide ? 78 : 34
  const potX = (i: number) => first + i * gap
  const shelf = wide ? 148 : 144
  const looks = [0, 1, HONEY + 1, IN_POTS.length][at]
  const before = [0, 0, 1, 0][at]
  const size = wide ? 1.22 : 0.92
  const ant: Point = [
    Math.min(Math.max(potX(Math.max(looks - 1, 0)) + 2, 48), w - 42),
    226,
  ]

  return (
    <>
      <Soil w={w} h={h} />
      <Room x={8} y={62} w={w - 16} h={h - 74} floor={26} />
      <path d={`M14 ${shelf}H${w - 14}V${shelf + 9}H14Z`} fill={ink.floor} />
      <path
        d={`M14 ${shelf + 9}H${w - 14}V${shelf + 26}H14Z`}
        fill={ink.back}
      />
      {IN_POTS.map((is, i) => {
        const open = i < looks
        const delay = i >= before ? (i - before) * 160 : 0
        return (
          <g
            key={i}
            transform={`translate(${potX(i)} ${shelf}) scale(${size})`}
          >
            <Pot open={open} delay={delay}>
              <Thing is={at === 3 && is === "honey" ? "stone" : is} />
            </Pot>
            <Move to={[0, wide ? 19 : 23]} show={open} delay={delay}>
              <Label at={[0, 0]} size={wide ? 12 : 13} fill={ink.dark}>
                {i + 1}
              </Label>
            </Move>
          </g>
        )
      })}
      <Move
        to={ant}
        ms={at === 3 ? 1300 : 700}
        via={
          at === 3
            ? Array.from({ length: 9 }, (_, i) => [
                potX(0) + ((ant[0] - potX(0)) * i) / 8,
                ant[1] - (i % 2) * 2,
              ])
            : undefined
        }
      >
        <Ant helmet mood={at === 2 ? "happy" : at === 3 ? "sad" : "calm"} />
      </Move>
      <g transform={at0(wide ? [78, 54] : [44, 54])}>
        <Bubble w={wide ? 112 : 76} h={34} tail={wide ? 10 : 6}>
          <g transform={at0(wide ? [-32, 2] : [-18, 2])}>
            <Thing is="honey" />
          </g>
          <Label at={wide ? [14, 6] : [14, 6]} size={18} fill={ink.dark}>
            {wide ? t.where : "?"}
          </Label>
        </Bubble>
      </g>
      <g transform={at0([w - (wide ? 78 : 62), 14])}>
        <Sign w={104}>
          <Turns at={at} of={t.counts} delay={at > 1 ? 700 : 300} />
        </Sign>
      </g>
    </>
  )
}

// Eight photos. The same one always has the same picture.
const PHOTOS = [
  { sky: ink.sky, art: <circle r={5} fill={ink.amber} /> },
  { sky: ink.leaf, art: <path d="M-8 7 0-6 8 7Z" fill={ink.dark} /> },
  {
    sky: ink.pink,
    art: <path d="M-6 6V-6L-2-2H2L6-6V6Z" fill={ink.dark} />,
  },
  {
    sky: ink.pale,
    art: <path d="M-7 2H7L4 7H-4ZM-1 1V-7L6 0Z" fill={ink.red} />,
  },
  {
    sky: ink.stone,
    art: <path d="M2-7A7 7 0 1 0 7 3 6 6 0 0 1 2-7Z" fill={ink.amber} />,
  },
  {
    sky: ink.sky,
    art: <path d="M-8 0Q0-8 5 0L9-5V5L5 0Q0 8-8 0Z" fill={ink.red} />,
  },
  {
    sky: ink.amber,
    art: <path d="M-7 7V-1L0-7 7-1V7Z" fill={ink.shell} />,
  },
  {
    sky: ink.pale,
    art: <path d="M0-7 2-2H7L3 1 5 7 0 3-5 7-3 1-7-2H-2Z" fill={ink.leaf} />,
  },
]
const Photo = ({ i }: { i: number }) => (
  <>
    <rect
      x={-11}
      y={-11}
      width={22}
      height={22}
      rx={2.5}
      fill={ink.white}
      stroke={ink.dark}
      strokeWidth={1.2}
    />
    <rect x={-8.5} y={-8.5} width={17} height={17} fill={PHOTOS[i].sky} />
    <g transform="scale(.86)">{PHOTOS[i].art}</g>
  </>
)

// Floors: every ant holds one photo next to all of them, on a floor of her own. A lamp
// lights up for each step, so the steps make a square.
function FloorsScene({ at, wide }: SceneProps) {
  const t = useWords(words).floors
  const [w, h] = wide ? [640, 292] : [320, 300]
  const [cw, ch] = wide ? [44, 27] : [25, 26]
  const left = wide ? 214 : 84
  const top = wide ? 62 : 78
  const n = at === 3 ? 8 : 4
  const done = [0, 1, 4, 8][at]
  const lampX = (c: number) => left + c * cw + cw / 2
  const floorY = (r: number) => top + r * ch

  return (
    <>
      <Soil w={w} h={h} />
      {PHOTOS.map((_, r) => (
        <Move
          key={r}
          to={[0, floorY(r)]}
          show={r < n}
          delay={at === 3 ? 60 * r : 0}
        >
          <rect
            x={left - 52}
            y={1}
            width={cw * n + 84}
            height={ch - 4}
            rx={9}
            fill={ink.back}
          />
          <rect
            x={left - 46}
            y={ch - 6}
            width={cw * n + 72}
            height={3}
            rx={1.5}
            fill={ink.floor}
          />
        </Move>
      ))}
      {PHOTOS.map((_, c) => (
        <Move
          key={c}
          to={[lampX(c), top - 15]}
          show={c < n}
          delay={at === 3 ? 60 * c : 0}
        >
          <Photo i={c} />
        </Move>
      ))}
      {PHOTOS.map((_, r) => (
        <Fragment key={r}>
          {PHOTOS.map((__, c) => {
            const on = r < done && c < n
            const old = r < 4 && c < 4
            const late =
              at === 3
                ? (r + c) * 50 + 200
                : (r - (at === 2 ? 1 : 0)) * 180 + c * 110
            return (
              <Move
                key={c}
                to={[lampX(c), floorY(r) + ch / 2 - 1]}
                show={r < n && c < n}
              >
                <circle r={5} fill={ink.floor} opacity={0.8} />
                <Move to={[0, 0]} show={on} delay={at === 3 && old ? 0 : late}>
                  <circle r={9} fill={ink.amber} opacity={0.4} />
                  <circle
                    r={6}
                    fill={ink.amber}
                    stroke={ink.dark}
                    strokeWidth={1.4}
                  />
                </Move>
              </Move>
            )
          })}
          <Move
            to={[r < done ? left + cw * n + 15 : left - 28, floorY(r) + ch - 5]}
            show={r < n}
            scale={0.46}
            ms={r < done ? 700 : 500}
            delay={at === 3 ? 60 * r : at === 2 ? (r - 1) * 180 : 0}
          >
            <Ant color={r % 2 ? ink.shell : ink.ant} />
          </Move>
          <Move
            to={[left - 65, floorY(r) + ch / 2 - 1]}
            show={r < n}
            delay={at === 3 ? 60 * r : 0}
          >
            <g transform="scale(.95)">
              <Photo i={r} />
            </g>
          </Move>
        </Fragment>
      ))}
      <Move to={[left - 1, top - 1]} show={at === 3} delay={900}>
        <rect
          width={cw * 4 + 2}
          height={ch * 4}
          rx={6}
          fill="none"
          stroke={ink.red}
          strokeWidth={3}
        />
      </Move>
      <g transform={at0(wide ? [80, 16] : [160, 12])}>
        <Sign w={wide ? 112 : 180}>
          <Turns at={at} of={t.counts} delay={at === 3 ? 900 : 500} />
        </Sign>
      </g>
    </>
  )
}

const GUESTS = ["ana", "cici", "eka", "budi"]

// Guard: a new one says a name. First the guard walks past everybody inside. Then she
// has a board with a hook for every letter, so she knows where to look, and one look is
// enough.
const LETTERS = ["a", "b", "c", "d", "e", "f"]
function GuardScene({ at, wide }: SceneProps) {
  const t = useWords(words).guard
  const [w, h] = wide ? [640, 262] : [320, 316]
  const floor = h - 34
  const guestX = (i: number) => (wide ? 330 + i * 78 : 148 + i * 45)
  const size = wide ? 0.86 : 0.62
  // They sit on a ledge, so the guard can walk past in front of them.
  const ledge = floor - (wide ? 26 : 24)
  const edge = guestX(0) - (wide ? 46 : 28)
  const board: Point = wide ? [214, 70] : [92, 66]
  const found = GUESTS.indexOf("budi")
  const home: Point = wide ? [196, floor + 8] : [92, floor + 8]
  // Where each hook is on the board.
  const hook = (i: number): Point =>
    wide ? [34 + i * 60, 22] : [38 + (i % 3) * 67, i < 3 ? 20 : 66]
  const walking = at === 1
  const known = at === 3

  return (
    <>
      <Soil w={w} h={h} />
      <Room x={8} y={56} w={w - 16} h={h - 68} floor={24} />
      {/* The wall with the door in it, between outside and in. */}
      <path
        d={`M${wide ? 122 : 58} 52h${wide ? 20 : 16}v${wide ? 92 : 140}q${wide ? -10 : -8} 8 ${wide ? -20 : -16} 0Z`}
        fill={ink.soil}
      />
      <Move to={board} show={at > 1} delay={at === 2 ? 150 : 0}>
        <rect
          width={wide ? 366 : 210}
          height={wide ? 64 : 104}
          rx={6}
          fill={ink.clay}
          stroke={ink.dark}
          strokeWidth={2}
        />
        {LETTERS.map((letter, i) => {
          const name = GUESTS.find((g) => g.startsWith(letter))
          return (
            <g key={letter} transform={at0(hook(i))}>
              <Label at={[0, 0]} size={14} fill={ink.dark} mono>
                {letter}
              </Label>
              <circle cy={8} r={2.4} fill={ink.dark} />
              {name && (
                <Move
                  to={[0, at > 1 ? 14 : 4]}
                  show={at > 1}
                  delay={at === 2 ? 350 + GUESTS.indexOf(name) * 140 : 0}
                >
                  <path
                    d="M0-6-6 0M0-6 6 0"
                    stroke={ink.dark}
                    strokeWidth={1.6}
                  />
                  <Tag name={name} on={known && name === "budi"} />
                </Move>
              )}
            </g>
          )
        })}
      </Move>
      <path
        d={`M${edge} ${ledge}H${w - 10}V${floor + 2}H${edge}Z`}
        fill={ink.back}
      />
      <path
        d={`M${edge} ${ledge}H${w - 10}`}
        stroke={ink.floor}
        strokeWidth={5}
      />
      {GUESTS.map((name, i) => (
        <g key={name} transform={at0([guestX(i), ledge])}>
          <g transform={`scale(${size})`}>
            <Ant left color={i % 2 ? ink.shell : ink.ant} />
          </g>
          <g transform={at0([-3, -(wide ? 66 : 54)])}>
            <Tag name={name} on={walking && i === found} />
          </g>
          <Move
            to={[-3, -(wide ? 72 : 60)]}
            show={walking && i <= found}
            delay={i * 260 + 100}
          >
            <Label at={[0, 0]} size={14} fill={ink.dark}>
              {i + 1}
            </Label>
          </Move>
        </g>
      ))}
      {/* Where she looks. */}
      <Move to={[0, 0]} show={known} delay={200}>
        <path
          d={`M${home[0] - (wide ? 16 : 12)} ${home[1] - (wide ? 32 : 26)}L${board[0] + hook(1)[0] - (wide ? 6 : 22)} ${board[1] + hook(1)[1] + (wide ? 36 : 25)}`}
          stroke={ink.dark}
          strokeWidth={2.4}
          strokeDasharray="1 6"
          strokeLinecap="round"
        />
      </Move>
      <Move
        to={walking ? [guestX(found) - (wide ? 6 : 4), floor + 8] : home}
        ms={walking ? 1100 : 600}
      >
        <g transform={`scale(${wide ? 1 : 0.8})`}>
          <Ant helmet left={at !== 1} mood={known ? "happy" : "calm"} />
        </g>
      </Move>
      <g transform={at0(wide ? [58, floor + 8] : [36, floor + 8])}>
        <g transform={`scale(${wide ? 1 : 0.78})`}>
          <Ant color={ink.shell} />
        </g>
        <g transform={at0(wide ? [8, -58] : [2, -46])}>
          <Bubble w={wide ? 76 : 54} h={26} tail={wide ? 4 : 2}>
            <Label at={[0, 5]} size={14} fill={ink.dark} mono>
              budi?
            </Label>
          </Bubble>
        </g>
      </g>
      <g transform={at0(wide ? [w - 84, 14] : [w - 66, 14])}>
        <Sign w={108}>
          <Turns at={at} of={t.counts} delay={at === 1 ? 1100 : 250} />
        </Sign>
      </g>
    </>
  )
}

const WEIGHTS = [2, 5, 9, 12, 17, 21, 26, 30, 34, 41, 47, 52, 58, 63, 70]
const WANTED = 47
// The real walk: which slots a binary search looks at, and what's still in the game
// after each look.
const LOOKS = (() => {
  const out: { mid: number; low: number; high: number }[] = []
  let [low, high] = [0, WEIGHTS.length - 1]
  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    if (WEIGHTS[mid] < WANTED) low = mid + 1
    else if (WEIGHTS[mid] > WANTED) high = mid - 1
    else low = high = mid
    out.push({ mid, low, high })
    if (WEIGHTS[mid] === WANTED) return out
  }
  return out
})()

// Halves: pots from light to heavy. Each look says which side is out, and the soil
// comes down on it.
function HalvesScene({ at, wide }: SceneProps) {
  const t = useWords(words).halves
  const [w, h] = wide ? [640, 262] : [320, 262]
  const gap = wide ? 40 : 20
  const left = wide ? 40 : 20
  const x = (i: number) => left + i * gap
  const floor = 196
  const now = at ? LOOKS[at - 1] : { mid: -1, low: 0, high: WEIGHTS.length - 1 }
  const size = (i: number) => (wide ? 0.62 : 0.4) + i * (wide ? 0.036 : 0.015)
  const seen = LOOKS.slice(0, at).map((l) => l.mid)
  const over = LOOKS.length === at
  // From here to there is out.
  const dirt = (side: "low" | "high") => {
    const edge = side === "low" ? x(now.low) - gap / 2 : x(now.high) + gap / 2
    return (
      <Move to={[edge, 0]} delay={at ? 750 : 0} ms={600}>
        <path
          d={
            side === "low"
              ? `M-${w} 58H1L-2 84 2 112-1 142 2 168 0 ${floor}H-${w}Z`
              : `M${w} 58H-1L2 84-2 112 1 142-2 168 0 ${floor}H${w}Z`
          }
          fill={ink.soil}
        />
      </Move>
    )
  }

  return (
    <>
      <Soil w={w} h={h} />
      {/* She walks in a tunnel under the row. */}
      <Room x={6} y={floor + 4} w={w - 12} h={50} floor={8} />
      <Room x={6} y={68} w={w - 12} h={floor - 58} floor={11} />
      {WEIGHTS.map((_, i) => (
        <g
          key={i}
          transform={`translate(${x(i)} ${floor - 1}) scale(${size(i)})`}
        >
          <Pot open={seen.includes(i)} delay={400} />
        </g>
      ))}
      {dirt("low")}
      {dirt("high")}
      <rect
        x={12}
        y={floor}
        width={w - 24}
        height={10}
        rx={3}
        fill={ink.floor}
      />
      {/* The ones she opened stay in view, so you see where she looked. */}
      {LOOKS.map(({ mid }, k) => (
        <Move
          key={mid}
          to={[x(mid), k === LOOKS.length - 1 ? 142 : 100]}
          show={at > k}
          delay={at === k + 1 ? 450 : 0}
        >
          <circle
            r={wide ? 15 : 13}
            fill={k === LOOKS.length - 1 ? ink.amber : ink.white}
            stroke={ink.dark}
            strokeWidth={1.6}
          />
          <Label at={[0, 5]} size={14} fill={ink.dark}>
            {WEIGHTS[mid]}
          </Label>
        </Move>
      ))}
      <Move to={[at ? x(now.mid) : wide ? 44 : 36, floor + 48]} ms={600}>
        <g transform={`scale(${wide ? 0.84 : 0.78})`}>
          <Ant helmet mood={over ? "happy" : "calm"} />
        </g>
      </Move>
      <g transform={at0(wide ? [104, 12] : [82, 12])}>
        <Sign w={wide ? 168 : 146}>{t.wanted}</Sign>
      </g>
      <g transform={at0([w - (wide ? 78 : 62), 12])}>
        <Sign w={wide ? 104 : 96}>
          <Turns at={at} of={t.counts} delay={450} />
        </Sign>
      </g>
    </>
  )
}

const SIZES = [4, 8, 16]
const GROWS: { name: string; steps: (n: number) => number }[] = [
  { name: "O(1)", steps: () => 1 },
  { name: "O(log n)", steps: (n) => Math.log2(n) },
  { name: "O(n)", steps: (n) => n },
  { name: "O(n²)", steps: (n) => n * n },
]

// Shafts: four ants dig, one rung for every step. When the list doubles, one of them is
// gone out of the picture.
function ShaftsScene({ at, wide }: SceneProps) {
  const t = useWords(words).shafts
  const [w, h] = wide ? [640, 322] : [320, 322]
  const rung = 9
  const ground = 114
  const col = w / 4
  const wide1 = wide ? 58 : 44
  const n = SIZES[at]
  const deepest = h - ground

  return (
    <>
      <rect width={w} height={ground} fill={ink.sky} />
      <circle cx={w - 40} cy={26} r={13} fill={ink.amber} opacity={0.9} />
      <g transform={at0([0, ground])}>
        <Soil w={w} h={deepest} />
        <path
          d={`M0-5Q${w * 0.2}-10 ${w * 0.4}-5T${w * 0.8}-5T${w}-6V3H0Z`}
          fill={ink.leaf}
        />
      </g>
      {GROWS.map(({ name, steps }, i) => {
        const middle = col * i + col / 2
        const depth = steps(n) * rung
        const out = depth > deepest
        const shaft = `shaft-${wide ? "w" : "n"}-${i}`
        return (
          <g key={name} transform={at0([middle, ground])}>
            <clipPath id={shaft}>
              <rect x={-wide1 / 2 - 2} y={-60} width={wide1 + 4} height={h} />
            </clipPath>
            <rect
              x={-wide1 / 2}
              y={-6}
              width={wide1}
              height={deepest + 6}
              fill={ink.room}
            />
            {Array.from({ length: Math.ceil(deepest / rung) }, (_, k) => (
              <path
                key={k}
                d={`M${-wide1 / 2 + 3} ${k * rung + 6}h11`}
                stroke={ink.rim}
                strokeWidth={2.4}
                strokeLinecap="round"
              />
            ))}
            <g clipPath={`url(#${shaft})`}>
              {/* What isn't dug yet. It goes down as the shaft gets deeper. */}
              <Move
                to={[0, out ? deepest + 40 : depth]}
                ms={900}
                delay={at ? 200 : 0}
              >
                <rect
                  x={-wide1 / 2 - 1}
                  width={wide1 + 2}
                  height={deepest + 60}
                  fill={ink.soil}
                />
                <g transform={`translate(8 0) scale(${wide ? 0.62 : 0.5})`}>
                  <Ant color={i % 2 ? ink.shell : ink.ant} />
                </g>
              </Move>
            </g>
            {/* The count, under the floor, or at the edge when the floor is gone. */}
            <Move
              to={[0, out ? deepest - 34 : depth + 20]}
              ms={900}
              delay={at ? 200 : 0}
            >
              <Move to={[0, 0]} show={out}>
                <rect
                  x={-wide1 / 2 + 1}
                  y={-19}
                  width={wide1 - 2}
                  height={52}
                  fill={ink.room}
                />
              </Move>
              <Label at={[0, 0]} size={16} fill={out ? ink.dark : ink.amber}>
                <Turns
                  at={at}
                  of={SIZES.map((s) => String(steps(s)))}
                  delay={500}
                />
              </Label>
              <Move to={[0, 12]} show={out} delay={at === 1 ? 900 : 0}>
                <path
                  d="M0-4V10M-6 5 0 12 6 5"
                  fill="none"
                  stroke={ink.dark}
                  strokeWidth={2.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Move>
            </Move>
            <Label at={[0, -33]} size={wide ? 16 : 14.5} fill={ink.dark} mono>
              {name}
            </Label>
          </g>
        )
      })}
      <g transform={at0([wide ? 96 : 94, 10])}>
        <Sign w={160} small={t.unit}>
          <Turns at={at} of={t.counts} />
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

export const Pots = figure(PotsScene, [320, 250], [640, 250], "pots")
export const Floors = figure(FloorsScene, [320, 300], [640, 292], "floors")
export const Guard = figure(GuardScene, [320, 316], [640, 262], "guard")
export const Halves = figure(HalvesScene, [320, 262], [640, 262], "halves")
export const Shafts = figure(ShaftsScene, [320, 322], [640, 322], "shafts")
