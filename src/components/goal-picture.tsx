import type { CSSProperties, ReactNode } from "react"
import type { tracks } from "@/lessons/tracks"
import { cn } from "@/lib/utils"

// Every goal on the roadmap is a place you walk to, drawn from what you can do once
// you're there. The same drawing stands alone in the list and at the end of the road,
// so it has no background of its own. Plain shapes, no words, both languages share it.

export type GoalSlug = (typeof tracks)[number]["slug"]
type Goal = { hue: number; pop: number; art: ReactNode }

const sky = "fill-(--g-sky)"
const far = "fill-(--g-far)"
const land = "fill-(--g-land)"
const mid = "fill-(--g-mid)"
const strong = "fill-(--g-strong)"
const ink = "fill-(--g-ink)"
const paper = "fill-(--g-paper)"
const pop = "fill-(--g-pop)"
const popInk = "fill-(--g-pop-ink)"
const skin = "fill-[oklch(0.8_0.07_60)]"
const hair = "fill-[oklch(0.32_0.04_50)]"

const stroke = {
  ink: "fill-none stroke-(--g-ink)",
  strong: "fill-none stroke-(--g-strong)",
  mid: "fill-none stroke-(--g-mid)",
  land: "fill-none stroke-(--g-land)",
  paper: "fill-none stroke-(--g-paper)",
  pop: "fill-none stroke-(--g-pop)",
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

// The patch of ground a place stands on.
const Ground = ({ w = 290 }: { w?: number }) => (
  <>
    <ellipse cx={160} cy={214} rx={w / 2} ry={15} className={far} />
    <ellipse cx={160} cy={211} rx={w / 2 - 14} ry={9} className={land} />
  </>
)

// Somebody about 46 high, with their feet at 0, 0.
export function Person({
  x,
  y,
  flip,
  shirt = pop,
  children,
}: {
  x: number
  y: number
  flip?: boolean
  shirt?: string
  children?: ReactNode
}) {
  return (
    <g transform={`translate(${x} ${y})${flip ? " scale(-1 1)" : ""}`}>
      <path
        d="M-4-16V-2M4-16V-2"
        strokeWidth={5}
        strokeLinecap="round"
        className={stroke.ink}
      />
      <path
        d="M-8-15V-24a8 8 0 0 1 16 0V-15a2 2 0 0 1-2 2H-6a2 2 0 0 1-2-2Z"
        className={shirt}
      />
      <circle cx={1} cy={-39} r={7} className={skin} />
      <path d="M-6.5-38a7.5 7.5 0 0 1 13-5.5Q1-41-1-37Z" className={hair} />
      {children}
    </g>
  )
}

const Arm = ({ d }: { d: string }) => (
  <path
    d={d}
    strokeWidth={4.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="fill-none stroke-[oklch(0.8_0.07_60)]"
  />
)

const Cloud = ({ x, y }: { x: number; y: number }) => (
  <path
    d={`M${x} ${y}a9 9 0 0 1 8-9 13 13 0 0 1 24-1 10 10 0 0 1 9 10Z`}
    className={paper}
  />
)

// The numbers in the tree, smaller ones to the left at every fork.
const TREE = [
  { x: 160, y: 142, n: 50 },
  { x: 98, y: 100, n: 30 },
  { x: 222, y: 100, n: 70 },
  { x: 62, y: 54, n: 20 },
  { x: 130, y: 50, n: 40 },
  { x: 192, y: 50, n: 60 },
  { x: 258, y: 54, n: 80 },
]
// The way to 60: right at 50, left at 70.
const FOUND = [50, 70, 60]

const ART: Record<GoalSlug, Goal> = {
  // A house that is a web page, still being built: the last part hangs on the crane.
  web: {
    hue: 58,
    pop: 235,
    art: (
      <>
        <Ground />
        {/* The crane. */}
        <path
          d="M262 208V26M274 208V26M262 192l12-16-12-16 12-16-12-16 12-16-12-16 12-16-12-16 12-16-12-10"
          strokeWidth={3}
          strokeLinejoin="round"
          className={stroke.strong}
        />
        <path
          d="M150 24H304M268 6 160 24M268 6l34 18M268 6V26"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={stroke.strong}
        />
        <rect x={288} y={24} width={18} height={18} rx={3} className={ink} />
        <rect x={258} y={26} width={20} height={18} rx={4} className={popInk} />
        <path d="M184 24V46" strokeWidth={2} className={stroke.ink} />

        {/* The house, with the bar of a browser as its roof. */}
        <path
          d="M67 78H235V211H67Z"
          strokeWidth={2}
          className="fill-(--g-paper) stroke-(--g-land)"
        />
        <path d="M56 80V64a12 12 0 0 1 12-12H142V80Z" className={strong} />
        <path
          d="M160 80V64H236a10 10 0 0 1 10 10V80Z"
          className={strong}
          opacity={0.28}
        />
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={98 + i * 14}
            cy={66}
            r={4}
            className={i ? sky : pop}
          />
        ))}
        {/* The part on the hook, on its way to the gap in the roof. */}
        <path
          d="M184 38 164 48M184 38l20 10"
          strokeWidth={2}
          className={stroke.ink}
        />
        <rect x={156} y={46} width={56} height={15} rx={5} className={pop} />
        <rect x={163} y={51} width={30} height={5} rx={2.5} className={paper} />

        {/* A picture for a window. */}
        <rect x={80} y={94} width={76} height={58} rx={6} className={pop} />
        <circle cx={138} cy={110} r={7} className={paper} />
        <path
          d="M80 146V136L100 116l18 20 10-9 28 23a6 6 0 0 1-6 2H86a6 6 0 0 1-6-6Z"
          className={popInk}
        />
        {[60, 44, 52].map((w, i) => (
          <rect
            key={i}
            x={168}
            y={97 + i * 15}
            width={w}
            height={7}
            rx={3.5}
            className={i ? far : ink}
          />
        ))}
        {/* A button for a door. */}
        <path
          d="M176 211V168a8 8 0 0 1 8-8H212a8 8 0 0 1 8 8V211Z"
          className={ink}
        />
        <circle cx={212} cy={188} r={3} className={pop} />

        {/* The scaffold and who works on it. */}
        <path
          d="M22 211V118M52 211V118M22 211 52 164M22 164h30"
          strokeWidth={3}
          strokeLinecap="round"
          className={stroke.mid}
        />
        <rect x={14} y={114} width={46} height={6} rx={3} className={mid} />
        <Person x={36} y={114}>
          <path d="M-7.5-41a8.5 8.5 0 0 1 17 0Z" className={strong} />
          <rect
            x={-9}
            y={-42}
            width={21}
            height={3}
            rx={1.5}
            className={strong}
          />
          <Arm d="M5-23 16-30" />
          <path
            d="M14-25 20-37"
            strokeWidth={3}
            strokeLinecap="round"
            className={stroke.ink}
          />
          <rect
            x={13}
            y={-43}
            width={14}
            height={8}
            rx={2}
            transform="rotate(26 20 -39)"
            className={ink}
          />
        </Person>
        <rect x={96} y={184} width={26} height={27} rx={3} className={mid} />
        <rect x={122} y={196} width={20} height={15} rx={3} className={land} />
        <path d="M96 197.5H122" strokeWidth={2.5} className={stroke.strong} />
      </>
    ),
  },

  // A tree that splits in two at every fork. Three looks and the fruit is found.
  cs: {
    hue: 150,
    pop: 45,
    art: (
      <>
        <Ground w={250} />
        {[
          [62, 62, 40],
          [106, 42, 38],
          [160, 40, 36],
          [214, 42, 38],
          [258, 62, 40],
          [98, 88, 40],
          [222, 88, 40],
          [160, 74, 46],
        ].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} className={land} />
        ))}
        {[
          [84, 30, 16],
          [204, 26, 15],
          [250, 38, 18],
          [146, 34, 20],
          [52, 50, 16],
        ].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} className={far} />
        ))}
        <path
          d="M146 212Q152 180 150 150H170Q168 180 176 212Z"
          className={ink}
        />
        <path
          d="M160 152Q124 132 98 100M98 100Q74 84 62 54M98 100Q124 82 130 50M160 152Q196 132 222 100M222 100Q246 84 258 54M222 100Q196 82 192 50"
          strokeWidth={9}
          strokeLinecap="round"
          className={stroke.ink}
        />
        <path
          d="M160 206V152Q196 132 222 100Q196 82 192 50"
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="0.1 9"
          className={stroke.pop}
        />
        {TREE.map(({ x, y, n }) => {
          const hit = n === FOUND.at(-1)
          return (
            <g key={n}>
              <circle
                cx={x}
                cy={y}
                r={hit ? 18 : 14}
                strokeWidth={3}
                className={cn(
                  hit ? pop : paper,
                  FOUND.includes(n)
                    ? "stroke-(--g-pop-ink)"
                    : "stroke-(--g-strong)"
                )}
              />
              <text
                x={x}
                y={y + 0.5}
                fontSize={hit ? 16 : 13}
                textAnchor="middle"
                dominantBaseline="central"
                className={cn("font-mono font-semibold", ink)}
              >
                {n}
              </text>
            </g>
          )
        })}
        <Person x={118} y={212}>
          <Arm d="M5-23 17-33" />
        </Person>
        <path d="M196 200h26l-4 13H200Z" className={popInk} />
        <path
          d="M199 200a10 10 0 0 1 20 0"
          strokeWidth={2.5}
          className="fill-none stroke-(--g-pop-ink)"
        />
      </>
    ),
  },

  // A castle whose gate is a lock, and a thief whose ladder is too short.
  security: {
    hue: 262,
    pop: 88,
    art: (
      <>
        <Ground />
        {/* Towers, then the wall between them. */}
        {[84, 204].map((x) => (
          <g key={x}>
            <path
              d={`M${x} 66V54h10v7h10v-7h12v7h10v-7h10v12l-4 8V211H${x + 4}V74Z`}
              className={strong}
            />
            <rect
              x={x + 20}
              y={88}
              width={12}
              height={22}
              rx={6}
              className={x > 100 ? pop : ink}
            />
          </g>
        ))}
        <path
          d="M130 112V100h12v7h12v-7h12v7h12v-7h12v7h12v-7h6V211H130Z"
          className={mid}
        />
        {[
          [140, 124],
          [184, 120],
          [96, 132],
          [232, 140],
          [102, 176],
          [224, 184],
        ].map(([x, y]) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={14}
            height={6}
            rx={2}
            className={ink}
            opacity={0.22}
          />
        ))}
        {/* The gate. */}
        <path
          d="M142 211V166a27 27 0 0 1 54 0V211Z"
          strokeWidth={5}
          className="fill-(--g-ink) stroke-(--g-paper)"
        />
        <circle cx={169} cy={170} r={9} className={pop} />
        <path d="M165.5 174h7l5 21H160.5Z" className={pop} />
        {/* Its flags. */}
        {[107, 227].map((x) => (
          <g key={x}>
            <path
              d={`M${x} 56V22`}
              strokeWidth={3}
              strokeLinecap="round"
              className={stroke.ink}
            />
            <path
              d={`M${x + 1} 22 ${x + 25} 30 ${x + 1} 38Z`}
              className={pop}
            />
          </g>
        ))}
        {/* The one who doesn't get in. */}
        <path
          d="M56 211 74 138M68 214 86 141M61.5 196l12 3M66 177l12 3M70.5 158l12 3"
          strokeWidth={3.5}
          strokeLinecap="round"
          className={stroke.land}
        />
        <Person x={40} y={212} shirt={ink}>
          <path
            d="M-8-18H8M-8-24H8"
            strokeWidth={2.5}
            className={stroke.paper}
          />
          <path d="M-7-40a8 8 0 0 1 16 0Z" className={ink} />
          <rect x={-3} y={-41} width={12} height={4.5} rx={2} className={ink} />
          <Arm d="M-5-23-12-32-6-41" />
        </Person>
        <Person x={252} y={212} flip>
          <Arm d="M5-23 12-18" />
          <path
            d="M13-1V-46"
            strokeWidth={3}
            strokeLinecap="round"
            className={stroke.ink}
          />
          <path d="M13-56l5 10H8Z" className={strong} />
        </Person>
      </>
    ),
  },

  // A small shop above the ground, and everything that makes it work below.
  backend: {
    hue: 200,
    pop: 40,
    art: (
      <>
        {/* The ground, cut open. */}
        <path
          d="M14 96Q60 86 160 88T306 96V196a26 26 0 0 1-26 26H40a26 26 0 0 1-26-26Z"
          className={strong}
        />
        <path
          d="M14 96Q60 86 160 88T306 96V104Q220 94 160 96T14 104Z"
          className={land}
        />
        <rect x={34} y={116} width={252} height={90} rx={16} className={sky} />

        {/* The shop. */}
        <rect
          x={120}
          y={40}
          width={76}
          height={50}
          strokeWidth={2}
          className="fill-(--g-paper) stroke-(--g-land)"
        />
        <rect x={132} y={56} width={52} height={20} rx={3} className={ink} />
        {range(7).map((i) => (
          <path
            key={i}
            d={`M${(114 + (i * 88) / 7).toFixed(1)} 22h${(88 / 7).toFixed(1)}L${(106 + ((i + 1) * 104) / 7).toFixed(1)} 42a7.4 5 0 0 1-${(104 / 7).toFixed(1)} 0Z`}
            className={i % 2 ? paper : pop}
          />
        ))}
        <rect x={114} y={74} width={88} height={7} rx={3} className={mid} />
        <Person x={228} y={91} shirt={strong} flip>
          <Arm d="M5-23 18-22" />
        </Person>

        {/* What goes down and comes back up. */}
        <path
          d="M146 90V134M170 134V90"
          strokeWidth={9}
          className={stroke.mid}
        />
        <path
          d="M146 98v16m-4-5 4 5 4-5M170 114V98m-4 5 4-5 4 5"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={stroke.paper}
        />

        {/* The data, in drums. */}
        {[0, 1].map((col) =>
          range(3 - col).map((i) => (
            <g
              key={`${col}-${i}`}
              transform={`translate(${66 + col * 40} ${194 - i * 21})`}
            >
              <path
                d="M-17-14V0a17 6 0 0 0 34 0V-14Z"
                className={i === 1 ? strong : mid}
              />
              <ellipse cx={0} cy={-14} rx={17} ry={6} className={far} />
            </g>
          ))
        )}

        {/* The machine in the middle. */}
        <rect x={130} y={130} width={58} height={70} rx={8} className={ink} />
        <circle cx={159} cy={153} r={13} className={paper} />
        <path
          d="M159 153l6-7"
          strokeWidth={3}
          strokeLinecap="round"
          className={stroke.pop}
        />
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={145 + i * 14}
            cy={179}
            r={4}
            className={i ? mid : pop}
          />
        ))}
        <rect x={140} y={189} width={38} height={4} rx={2} className={strong} />

        {/* A belt with orders, and who looks after it. */}
        <rect x={188} y={178} width={86} height={8} rx={4} className={ink} />
        <path
          d="M200 186v16M262 186v16"
          strokeWidth={4}
          strokeLinecap="round"
          className={stroke.ink}
        />
        {[202, 230].map((x) => (
          <g key={x}>
            <rect
              x={x}
              y={162}
              width={18}
              height={16}
              rx={2.5}
              className={pop}
            />
            <path
              d={`M${x + 9} 162v7`}
              strokeWidth={3}
              className={stroke.paper}
            />
          </g>
        ))}
        <Person x={264} y={178} flip shirt={strong}>
          <Arm d="M5-23 14-14" />
          <path d="M-7-40a8 8 0 0 1 16 0h6Z" className={popInk} />
        </Person>
        <path d="M212 116v8" strokeWidth={2} className={stroke.ink} />
        <circle cx={212} cy={129} r={6} className={pop} />
      </>
    ),
  },

  // A robot at school: it has seen the cats and the dogs, and now names a new one.
  ai: {
    hue: 12,
    pop: 170,
    art: (
      <>
        <Ground />
        {/* The board with the examples. */}
        <path
          d="M40 208 54 150M170 208 156 150"
          strokeWidth={6}
          strokeLinecap="round"
          className={stroke.strong}
        />
        <rect
          x={20}
          y={22}
          width={176}
          height={132}
          rx={12}
          className={strong}
        />
        <rect x={29} y={31} width={158} height={114} rx={6} className={sky} />
        {[
          [40, 40, 1],
          [90, 40, 0],
          [140, 40, 1],
          [40, 94, 0],
          [90, 94, 1],
        ].map(([x, y, cat]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width={40} height={42} rx={5} className={paper} />
            <Animal x={x + 20} y={y + 19} cat={!!cat} />
            <circle
              cx={x + 20}
              cy={y + 37}
              r={2.5}
              className={cat ? pop : ink}
            />
          </g>
        ))}
        <rect
          x={140}
          y={94}
          width={40}
          height={42}
          rx={5}
          strokeWidth={2.5}
          strokeDasharray="5 5"
          className={stroke.mid}
        />

        {/* The robot, on a pile of books. */}
        <rect x={212} y={196} width={70} height={14} rx={3} className={ink} />
        <rect x={218} y={183} width={60} height={13} rx={3} className={mid} />
        <path
          d="M218 189.5H278M212 203H282"
          strokeWidth={2}
          className={stroke.paper}
        />
        <path
          d="M236 180v22M260 180v22"
          strokeWidth={8}
          strokeLinecap="round"
          className="fill-none stroke-(--g-pop-ink)"
        />
        <rect x={222} y={128} width={52} height={56} rx={14} className={pop} />
        <circle cx={248} cy={156} r={10} className={paper} />
        <path
          d="M248 156l5-5"
          strokeWidth={3}
          strokeLinecap="round"
          className={stroke.ink}
        />
        <path
          d="M248 76V62"
          strokeWidth={4}
          strokeLinecap="round"
          className="fill-none stroke-(--g-pop-ink)"
        />
        <circle cx={248} cy={58} r={6} className={strong} />
        <rect x={214} y={76} width={68} height={48} rx={16} className={pop} />
        <rect x={222} y={86} width={52} height={28} rx={12} className={ink} />
        <circle cx={236} cy={100} r={4.5} className={paper} />
        <circle cx={258} cy={100} r={4.5} className={paper} />
        <path
          d="M272 142q20 6 18 26"
          strokeWidth={8}
          strokeLinecap="round"
          className="fill-none stroke-(--g-pop-ink)"
        />
        {/* The new card goes to the empty place. */}
        <path
          d="M226 142Q208 150 192 138"
          strokeWidth={8}
          strokeLinecap="round"
          className="fill-none stroke-(--g-pop-ink)"
        />
        <g transform="rotate(-10 176 118)">
          <rect
            x={156}
            y={98}
            width={40}
            height={42}
            rx={5}
            className={paper}
          />
          <rect
            x={156}
            y={98}
            width={40}
            height={42}
            rx={5}
            strokeWidth={2.5}
            className={stroke.ink}
          />
          <Animal x={176} y={117} cat />
          <circle cx={176} cy={135} r={2.5} className={pop} />
        </g>
      </>
    ),
  },
}

// A cat has pointed ears, a dog has hanging ones.
function Animal({ x, y, cat }: { x: number; y: number; cat: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {cat ? (
        <path d="M-11-3-10-13-3-9H3L10-13 11-3Z" className={mid} />
      ) : (
        <path
          d="M-9-7Q-16-6-14 6-10 6-8 0M9-7Q16-6 14 6 10 6 8 0"
          className={ink}
        />
      )}
      <ellipse cx={0} cy={0} rx={11} ry={10} className={cat ? mid : land} />
      <circle cx={-4} cy={-1} r={1.6} className={ink} />
      <circle cx={4} cy={-1} r={1.6} className={ink} />
      <path d="M-2 3H2L0 5.5Z" className={ink} />
    </g>
  )
}

export const goalArt = (slug: string) => ART[slug as GoalSlug].art

// The colors of a goal, for everything inside an element with `goal-art`.
export const goalHue = (slug: string) => {
  const goal = ART[slug as GoalSlug]
  return {
    "--g-hue": goal.hue,
    "--g-hue-pop": goal.pop,
  } as CSSProperties
}

// --- The road ---

type Point = { x: number; y: number }

// Points at even distances along a chain of cubic curves, so stops can sit on it.
function along(start: Point, curves: number[][]) {
  const points = [start]
  let from = start
  for (const [ax, ay, bx, by, x, y] of curves) {
    for (const i of range(40)) {
      const t = (i + 1) / 40
      const u = 1 - t
      const [a, b, c, d] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]
      points.push({
        x: a * from.x + b * ax + c * bx + d * x,
        y: a * from.y + b * ay + c * by + d * y,
      })
    }
    from = { x, y }
  }
  const length = [0]
  for (const [i, p] of points.slice(1).entries())
    length.push(length[i] + Math.hypot(p.x - points[i].x, p.y - points[i].y))
  return (share: number): Point => {
    const at = share * length.at(-1)!
    const i = Math.max(
      1,
      length.findIndex((n) => n >= at)
    )
    const t = (at - length[i - 1]) / (length[i] - length[i - 1])
    const [p, q] = [points[i - 1], points[i]]
    return {
      x: Math.round((p.x + (q.x - p.x) * t) * 10) / 10,
      y: Math.round((p.y + (q.y - p.y) * t) * 10) / 10,
    }
  }
}

const road = (start: Point, curves: number[][]) => ({
  d: `M${start.x} ${start.y}${curves.map((c) => `C${c.join(" ")}`).join("")}`,
  at: along(start, curves),
})

// Wide, the road goes from left to right. On a phone it turns around once.
const WIDE = {
  box: "0 0 1000 300",
  place: "translate(656 32)",
  hills: [
    "M0 150Q120 96 280 128T560 122 1000 96V300H0Z",
    "M0 208Q200 146 430 186T1000 168V300H0Z",
  ],
  clouds: [
    { x: 96, y: 74 },
    { x: 404, y: 52 },
    { x: 580, y: 88 },
  ],
  stop: 13,
  size: 1.15,
  from: 0.09,
  to: 0.86,
  road: road({ x: -30, y: 262 }, [
    [90, 262, 120, 196, 240, 196],
    [350, 196, 370, 262, 490, 262],
    [590, 262, 640, 236, 760, 248],
  ]),
}
const NARROW: typeof WIDE = {
  box: "0 0 360 268",
  place: "translate(0 10) scale(.74)",
  hills: [
    "M0 118Q70 84 180 104T360 78V268H0Z",
    "M0 158Q110 128 210 146T360 130V268H0Z",
  ],
  clouds: [
    { x: 262, y: 36 },
    { x: 304, y: 66 },
  ],
  stop: 7.5,
  size: 0.85,
  from: 0.07,
  to: 0.83,
  road: road({ x: -16, y: 240 }, [
    [80, 254, 190, 228, 280, 240],
    [368, 250, 362, 190, 290, 190],
    [230, 190, 180, 188, 130, 172],
  ]),
}

// The way to a goal, with a stop for each stage: the ones behind you, the one you're
// at, and the ones ahead.
export function GoalRoad({
  slug,
  stops,
  at,
  className,
}: {
  slug: string
  // Whether each stage is passed.
  stops: boolean[]
  // The stage to do now. None when all of them are passed.
  at?: number
  className?: string
}) {
  const scene = (v: typeof WIDE, when: string) => {
    const share = (i: number) =>
      v.from + ((v.to - v.from) * i) / Math.max(1, stops.length - 1)
    const me = v.road.at(at === undefined ? 0.95 : share(at))
    return (
      <svg viewBox={v.box} className={cn("block w-full", when)}>
        {v.clouds.map((c) => (
          <Cloud key={c.x} {...c} />
        ))}
        <path d={v.hills[0]} className={far} />
        <path d={v.hills[1]} className={land} />
        <path
          d={v.road.d}
          strokeWidth={v.stop * 2.6}
          strokeLinecap="round"
          className={stroke.paper}
        />
        <path
          d={v.road.d}
          strokeWidth={v.stop * 0.28}
          className={stroke.land}
        />
        {/* Green up to the first stop, then after every stage that's passed. */}
        {[true, ...stops].map((passed, i) => {
          if (!passed) return null
          const from = i ? share(i - 1) : 0
          const to = i < stops.length ? share(i) : 0.95
          return (
            <path
              key={i}
              d={v.road.d}
              pathLength={1}
              strokeDasharray={`0 ${from.toFixed(3)} ${(to - from).toFixed(3)} 1`}
              strokeWidth={v.stop * 0.36}
              className="fill-none stroke-ok"
            />
          )
        })}
        <g transform={v.place}>
          <ellipse cx={160} cy={215} rx={156} ry={23} className={paper} />
          {goalArt(slug)}
        </g>
        {stops.map((passed, i) => {
          const { x, y } = v.road.at(share(i))
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle
                r={v.stop}
                strokeWidth={v.stop * 0.24}
                className={cn(
                  "fill-(--g-paper) stroke-(--g-mid)",
                  passed && "fill-ok stroke-ok",
                  i === at && "fill-(--g-here) stroke-(--g-here)"
                )}
              />
              {passed && i !== at && (
                <path
                  transform={`scale(${v.stop / 13})`}
                  d="M-5 .5-1.5 4 5.5-4"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="fill-none stroke-white"
                />
              )}
            </g>
          )
        })}
        <g
          transform={`translate(${me.x} ${me.y - v.stop * 0.2}) scale(${v.size})`}
        >
          <Person x={0} y={0}>
            <rect
              x={-13}
              y={-31}
              width={8}
              height={16}
              rx={3}
              className={popInk}
            />
          </Person>
        </g>
      </svg>
    )
  }

  return (
    <div
      aria-hidden="true"
      style={goalHue(slug)}
      className={cn(
        "goal-art @container overflow-hidden bg-(--g-sky)",
        className
      )}
    >
      {scene(NARROW, "@2xl:hidden")}
      {scene(WIDE, "hidden @2xl:block")}
    </div>
  )
}

export function GoalPicture({
  slug,
  className,
}: {
  slug: string
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 320 232"
      aria-hidden="true"
      style={goalHue(slug)}
      className={cn("goal-art", className)}
    >
      {goalArt(slug)}
    </svg>
  )
}
