import type { ReactNode } from "react"
import { useLang, useWords } from "@/i18n"
import { words } from "./figures/words/network"
import { Dial, ink, Robot, Town } from "./learning-world"
import {
  Badge,
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// Six scenes in the robot's town for Machine learning Advanced: a cloth that gets
// folded, three cogs, a note that walks back, a cake for three, a second ice cream cart,
// and an old book. The numbers in them are the ones from the lessons.
const more = {
  cloth: "oklch(0.93 0.03 85)",
  check: "oklch(0.8 0.09 30)",
  under: "oklch(0.82 0.05 80)",
  off: "oklch(0.42 0.03 300)",
  wood: "oklch(0.56 0.08 60)",
  woodDark: "oklch(0.42 0.07 55)",
  brass: "oklch(0.8 0.11 85)",
  steel: "oklch(0.78 0.03 250)",
  copper: "oklch(0.68 0.12 45)",
  yes: "oklch(0.86 0.11 155)",
  no: "oklch(0.68 0.19 25)",
  note: "oklch(0.82 0.13 55)",
  cream: "oklch(0.96 0.02 90)",
  skin: "oklch(0.82 0.06 60)",
  coats: [
    "oklch(0.72 0.1 240)",
    "oklch(0.7 0.13 40)",
    "oklch(0.76 0.1 150)",
    "oklch(0.72 0.11 330)",
  ],
  water: "oklch(0.58 0.08 235)",
  shine: "oklch(0.72 0.07 230)",
  pink: "oklch(0.8 0.1 0)",
  button: "oklch(0.86 0.045 75)",
  icing: "oklch(0.74 0.12 355)",
}
const at0 = ([x, y]: Point) => `translate(${x} ${y})`

// What the robot shows or says, with its middle at 0,0.
const Card = ({
  w,
  h = 32,
  children,
  fill = ink.pale,
  line = ink.dark,
}: {
  w: number
  h?: number
  children: ReactNode
  fill?: string
  line?: string
}) => (
  <>
    <rect
      x={-w / 2}
      y={-h / 2}
      width={w}
      height={h}
      rx={9}
      fill={fill}
      stroke={line}
      strokeWidth={1.8}
    />
    {children}
  </>
)

// --- Fold ---

const Lamp = ({ on }: { on: boolean }) => (
  <>
    {on && <circle cy={-14} r={24} fill={ink.lamp} opacity={0.3} />}
    <path
      d="M-6-26Q0-36 6-26"
      fill="none"
      stroke={ink.dark}
      strokeWidth={2.4}
    />
    <rect
      x={-9}
      y={-26}
      width={18}
      height={22}
      rx={4}
      fill={on ? ink.lamp : more.off}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <rect x={-11} y={-5} width={22} height={6} rx={2} fill={ink.dark} />
  </>
)

function FoldScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 300] : [320, 400]
  const mid: Point = wide ? [286, 164] : [160, 176]
  const [a, b] = wide ? [170, 104] : [122, 100]
  const folded = at > 1
  // Stripes along both edges, for the upper half (-1) or the lower one.
  const weave = (half: number) =>
    [0.2, 0.4, 0.6, 0.8]
      .flatMap((t) =>
        [-1, 1].map(
          (side) =>
            `M${side * a * (1 - t)} ${half * b * t}L${side * a * (1 - 2 * t)} 0`
        )
      )
      .join("")
  const robot: Point = wide ? [566, 276] : [48, 384]
  // A straight rope: first where it can't work, then where it can.
  const rope = (d: string, show: boolean, delay = 0) => (
    <Move to={[0, 0]} show={show} delay={delay}>
      <path d={d} stroke={ink.dark} strokeWidth={8} strokeLinecap="round" />
      <path
        d={d}
        stroke={ink.mint}
        strokeWidth={4.5}
        strokeLinecap="round"
        strokeDasharray="9 7"
      />
    </Move>
  )
  return (
    <>
      <Town w={w} h={h} floor={wide ? 54 : 48} />
      <g transform={at0(mid)}>
        <path d={`M${-a} 0L0 ${-b}L${a} 0Z`} fill={more.cloth} />
        <path
          d={weave(-1)}
          stroke={more.check}
          strokeWidth={3}
          opacity={0.55}
        />
        {/* The lower half turns over the middle and lands on the upper one. */}
        <g
          className="motion-reduce:transition-none"
          style={{
            scale: folded ? "1 -0.96" : "1 1",
            transformOrigin: "0px 0px",
            transition: "scale 800ms",
          }}
        >
          <path
            d={`M${-a} 0L0 ${b}L${a} 0Z`}
            fill={folded ? more.under : more.cloth}
            className="motion-reduce:transition-none"
            style={{ transition: "fill 200ms 300ms" }}
          />
          <path
            d={weave(1)}
            stroke={more.check}
            strokeWidth={3}
            opacity={0.55}
          />
        </g>
        <path
          d={`M${-a} 0H${a}`}
          stroke={ink.dark}
          strokeWidth={folded ? 3 : 1.6}
          strokeDasharray={folded ? undefined : "3 6"}
          opacity={0.6}
        />
        {rope(`M${-a * 0.62} ${-b * 1.08}L${-a * 0.38} ${b * 1.08}`, at === 1)}
        {rope(`M${-a * 1.02} ${-b * 0.45}H${a * 1.02}`, at === 3, 200)}
        <Move to={[-a, 4]}>
          <Lamp on />
        </Move>
        <Move to={[a, 4]}>
          <Lamp on />
        </Move>
        <Move to={[folded ? -9 : 0, -b + 8]}>
          <Lamp on={false} />
        </Move>
        <Move to={folded ? [11, -b + 12] : [0, b + 4]} ms={800}>
          <Lamp on={false} />
        </Move>
        {/* The lit one that ends up with the dark ones. */}
        <Move to={[a, -46]} show={at === 1} delay={350} ease="pop">
          <Badge kind="no" fill={more.no} line={ink.pale} />
        </Move>
        <Move
          to={wide ? [a + 46, -b * 0.45] : [a - 14, -b * 0.45 - 34]}
          show={at === 3}
          delay={600}
          ease="pop"
        >
          <Badge kind="yes" fill={more.yes} line={ink.dark} />
        </Move>
      </g>
      <g transform={at0(robot)}>
        <Robot
          look={wide ? -1 : 1}
          mood={at === 1 ? "oh" : at === 3 ? "happy" : "calm"}
        />
      </g>
    </>
  )
}

// --- Cogs ---

// A cog with its middle at 0,0. Two of them grip when they have the same size of teeth,
// so the radius is two for every tooth.
const cogPath = (teeth: number) => {
  const r = teeth * 2
  const points = Array.from({ length: teeth }, (_, i) =>
    [
      [-0.27, -2.6],
      [-0.15, 2.4],
      [0.15, 2.4],
      [0.27, -2.6],
    ].map(([turn, out]) => {
      const t = ((i + turn) / teeth) * Math.PI * 2
      return `${(Math.sin(t) * (r + out)).toFixed(2)} ${(-Math.cos(t) * (r + out)).toFixed(2)}`
    })
  ).flat()
  return `M${points.join("L")}Z`
}
const Cog = ({ teeth, fill }: { teeth: number; fill: string }) => {
  const r = teeth * 2
  return (
    <>
      <path
        d={cogPath(teeth)}
        fill={fill}
        stroke={ink.dark}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      {teeth > 20 && (
        <circle
          r={r * 0.66}
          fill="none"
          stroke={ink.dark}
          strokeWidth={2}
          opacity={0.35}
        />
      )}
      {/* The mark that shows how far around it is. */}
      <path
        d={`M0 ${-r * 0.3}V${-r + 4}`}
        stroke={ink.brick}
        strokeWidth={teeth > 20 ? 7 : 5}
        strokeLinecap="round"
      />
      <circle r={teeth > 20 ? 8 : 4} fill={ink.dark} />
    </>
  )
}

function CogsScene({ at, wide }: SceneProps) {
  const t = useWords(words).cogs
  const [w, h] = wide ? [640, 292] : [320, 404]
  const first: Point = wide ? [240, 146] : [98, 142]
  const second: Point = [first[0] + 96, first[1]]
  const third: Point = [second[0] + 36, second[1]]
  const loose = at === 3
  // How far each has turned since the start, in turns of the first one.
  const turns = [0, 1, 1 + 1 / 6, 2 + 1 / 6][at]
  const driven = loose ? 1 + 1 / 6 : turns
  const ms = at === 1 ? 2600 : 900
  const robot: Point = wide ? [112, 266] : [40, 384]
  const tags = [
    { at: first, says: ["", "1", "1/6", "1"], y: wide ? 104 : 106 },
    {
      at: second,
      says: ["", "3", "1/2", "0"],
      y: loose ? 70 : 62,
    },
    { at: third, says: ["", "6", "1", "0"], y: loose ? 62 : 54 },
  ]
  return (
    <>
      <Town w={w} h={h} floor={wide ? 236 : 262} />
      <rect
        x={first[0] - 92}
        y={first[1] - 92}
        width={wide ? 300 : 280}
        height={184}
        rx={12}
        fill={more.wood}
        stroke={more.woodDark}
        strokeWidth={4}
      />
      <path
        d={`M${first[0] - 88} ${first[1] - 32}h${wide ? 292 : 272}M${first[0] - 88} ${first[1] + 32}h${wide ? 292 : 272}`}
        stroke={more.woodDark}
        strokeWidth={2}
        opacity={0.5}
      />
      <Move to={first} turn={turns * 360} ms={ms}>
        <Cog teeth={36} fill={more.brass} />
      </Move>
      <Move
        to={loose ? [second[0] + 6, second[1] - 46] : second}
        turn={-driven * 1080 + 15}
        ms={ms}
      >
        <Cog teeth={12} fill={more.steel} />
      </Move>
      <Move to={third} turn={driven * 2160} ms={ms}>
        <Cog teeth={6} fill={more.copper} />
      </Move>
      {tags.map(({ at: [x, y], says, y: down }, i) =>
        says.map(
          (said, k) =>
            said && (
              <Move
                key={`${i}-${k}`}
                to={[
                  x + (i === 1 ? -6 : i === 2 ? 26 : 0),
                  i === 0 ? y + down - 46 : y + (i === 1 ? 46 : 46),
                ]}
                show={at === k}
                scale={at === k ? 1 : 0.6}
                delay={at === k ? (k === 1 ? 700 + i * 700 : 500) : 0}
                ease="pop"
              >
                <Card
                  w={i ? 36 : 44}
                  h={26}
                  fill={i === 2 && k < 3 ? ink.mint : ink.pale}
                >
                  <Label at={[0, 5.5]} size={16} fill={ink.dark} mono>
                    {said}
                  </Label>
                </Card>
              </Move>
            )
        )
      )}
      <g transform={at0(robot)}>
        <Robot
          look={1}
          mood={at === 3 ? "oh" : at === 1 ? "happy" : "calm"}
          knob={turns * 90 - 40}
        />
      </g>
      <Move
        to={wide ? [400, 266] : [196, 350]}
        show={at > 0}
        delay={at === 1 ? 2300 : 300}
      >
        {t.sums.map((sum, i) => (
          <Move key={sum} to={[0, 0]} show={at === i + 1} ms={0}>
            <Card w={wide ? 196 : 196} h={34}>
              <Label at={[0, 6]} size={17} fill={ink.dark} mono>
                {sum}
              </Label>
            </Card>
          </Move>
        ))}
      </Move>
    </>
  )
}

// --- Blame ---

const Value = ({ children, late }: { children: string; late?: boolean }) => (
  <>
    <circle
      r={17}
      fill={late ? ink.mint : ink.lamp}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <Label
      at={[0, 5.5]}
      size={children.length > 2 ? 14 : 17}
      fill={ink.dark}
      mono
    >
      {children}
    </Label>
  </>
)
const Note = ({ children }: { children: string }) => (
  <>
    <path
      d="M-19-15H12L19-8V15H-19Z"
      fill={more.note}
      stroke={ink.dark}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <path d="M12-15V-8H19" fill="none" stroke={ink.dark} strokeWidth={2} />
    <Label at={[-1, 6]} size={16} fill={ink.dark} mono>
      {children}
    </Label>
  </>
)
// How much a knob turned, as an arc with an arrow.
const Turn = ({ big, on }: { big: boolean; on: boolean }) => (
  <>
    <Dial r={17} turn={on ? (big ? 70 : -22) : -40} />
    <path
      d={
        big
          ? "M-17.500-20.900A27 27 0 0 1 25.900 7.600M18.500 4 25 9 30 2"
          : "M-17.500-20.900A27 27 0 0 1-9-25.500M-15-30-7.500-26-12-19"
      }
      fill="none"
      stroke={more.note}
      strokeWidth={4.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
)

function BlameScene({ at, wide }: SceneProps) {
  const lang = useLang()
  const local = (n: string) => (lang === "id" ? n.replace(".", ",") : n)
  const [w, h] = wide ? [640, 296] : [320, 428]
  const floor = wide ? 244 : 236
  const one: Point = wide ? [190, floor + 14] : [92, floor + 14]
  const two: Point = wide ? [360, floor + 14] : [192, floor + 14]
  const start: Point = wide ? [70, floor - 6] : [28, floor - 6]
  // The post where the guess lands: 26 up for every 1.
  const post = wide ? 540 : 288
  const high = (n: number) => floor + 12 - n * (wide ? 34 : 34)
  const over = (p: Point): Point => [p[0], p[1] - 96]
  const forward = at === 1 || at === 4
  const guess = at === 4 ? 4.5 : 3
  const ball: Point = at === 0 ? start : [post - 30, high(guess)]
  const trip = [
    ...hop(start, over(one), 24),
    over(one),
    ...hop(over(one), over(two), 24),
    over(two),
    ...hop(over(two), [post - 30, high(guess)], 24),
  ]
  const between: Point = [(one[0] + two[0]) / 2, one[1] - 24]
  const before: Point = [(start[0] + one[0]) / 2 - 4, one[1] - 24]
  const after: Point = [two[0] + (wide ? 74 : 42), one[1] - 24]
  return (
    <>
      <Town w={w} h={h} floor={floor} />
      {/* The post with its marks from 0 to 5. */}
      <path
        d={`M${post} ${floor + 14}V${high(5) - 22}`}
        stroke={ink.pale}
        strokeWidth={5}
        strokeLinecap="round"
      />
      {[1, 2, 3, 4, 5].map((n) => (
        <path
          key={n}
          d={`M${post - 7} ${high(n)}H${post + 7}`}
          stroke={ink.pale}
          strokeWidth={3}
        />
      ))}
      <path
        d={`M${post} ${high(5) - 24}l26 9-26 9Z`}
        fill={ink.roof}
        stroke={ink.dark}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <Label at={[post + 16, high(5) + 13]} size={17} fill={ink.pale} mono>
        5
      </Label>
      {[one, two].map((p, i) => (
        <g key={i} transform={at0(p)}>
          <Robot
            look={at === 0 || forward ? 1 : at === 2 ? 1 : -1}
            mood={
              at === 4
                ? "happy"
                : (at === 2 && i) || (at === 3 && !i)
                  ? "oh"
                  : "calm"
            }
            knob={i ? (at > 1 ? 70 : -40) : at > 2 ? -22 : -40}
          />
          {/* Its knob from close by, while the note is there. */}
          <Move
            to={[0, wide ? -166 : i ? -112 : -152]}
            show={i ? at === 2 || at === 3 : at === 3}
            scale={i || at === 3 ? 1 : 0.6}
            delay={at === (i ? 2 : 3) ? 700 : 0}
            ease="pop"
          >
            <Turn big={i === 1} on={i ? at > 1 : at > 2} />
          </Move>
        </g>
      ))}
      {/* What every robot does, before and after its knob turned. */}
      {[one, two].map((p, i) =>
        ["× 3", "× 0.5", "× 3.04", "× 0.74"].map(
          (rule, k) =>
            k % 2 === i && (
              <Move
                key={rule}
                to={[p[0], p[1] + 21]}
                show={k > 1 === at > (i ? 1 : 2)}
              >
                <Label at={[0, 0]} size={15} fill={ink.pale} mono>
                  {local(rule)}
                </Label>
              </Move>
            )
        )
      )}
      {/* What every robot makes of it. */}
      {[
        ["6", over(one), 1],
        ["3", [post - 30, high(3)] as Point, 1],
      ].map(([said, p, from]) => (
        <Move
          key={said as string}
          to={p as Point}
          show={at >= (from as number) && at < 4}
          delay={at === 1 ? (said === "6" ? 700 : 1900) : 0}
        >
          <Value>{said as string}</Value>
        </Move>
      ))}
      <Move to={start} show={at < 4}>
        <Value>2</Value>
      </Move>
      <Move to={ball} show={false} via={forward ? trip : undefined} ms={2000}>
        <circle r={9} fill={ink.lamp} stroke={ink.dark} strokeWidth={2} />
      </Move>
      <Move to={start} show={at === 4}>
        <Value>2</Value>
      </Move>
      <Move to={[post - 30, high(4.5)]} show={at === 4} delay={1900}>
        <Value late>{local("4.5")}</Value>
      </Move>
      <Move
        to={at < 3 ? after : between}
        show={at === 2 || at === 3}
        via={at === 2 ? hop([post - 24, high(3) + 20], after, 20) : undefined}
        ms={700}
      >
        <Move to={[0, 0]} show={at < 3} ms={0}>
          <Note>-4</Note>
        </Move>
        <Move to={[0, 0]} show={at > 2} ms={0} delay={at === 3 ? 250 : 0}>
          <Note>-2</Note>
        </Move>
      </Move>
      <Move to={before} show={false}>
        <Note>-2</Note>
      </Move>
      {/* On a phone there's room below for what each knob got. */}
      <Move
        to={wide ? [two[0], 28] : [two[0] - 10, h - 104]}
        show={at === 2 || at === 3}
        delay={at === 2 ? 900 : 0}
      >
        <Card w={wide ? 132 : 136} h={34} fill={more.note}>
          <Label at={[0, 6]} size={16} fill={ink.dark} mono>
            -4 × 6 = -24
          </Label>
        </Card>
      </Move>
      <Move
        to={wide ? [one[0], 28] : [one[0] + 14, h - 52]}
        show={at === 3}
        delay={at === 3 ? 900 : 0}
      >
        <Card w={wide ? 124 : 128} h={34} fill={more.note}>
          <Label at={[0, 6]} size={16} fill={ink.dark} mono>
            -2 × 2 = -4
          </Label>
        </Card>
      </Move>
    </>
  )
}

// --- Cake ---

const Button = () => (
  <>
    <path
      d="M-6 0Q-5-9-5-13H5Q5-9 6 0Z"
      fill={more.cream}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <path
      d="M-15-11Q-14-29 0-29T15-11Q0-7-15-11Z"
      fill={more.button}
      stroke={ink.dark}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  </>
)
const Parasol = () => (
  <>
    <path d="M-3.500 0V-22H3.500V0Z" fill={more.cream} />
    <path d="M-24-20Q-14-34 0-35T24-20Q0-15-24-20Z" fill={more.copper} />
    <path
      d="M-10-26h5M2-30h5M10-24h5"
      stroke={more.cream}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
  </>
)
const Trumpet = () => (
  <path
    d="M-3 0Q-4-20-15-38Q0-32 15-38Q4-20 3 0Z"
    fill={more.brass}
    stroke={more.wood}
    strokeWidth={1.6}
    strokeLinejoin="round"
  />
)
const Shoe = () => (
  <g transform="scale(1.35)">
    <path
      d="M-18-24H-4Q-2-14 8-11 21-9 21-2H-18Z"
      fill={more.coats[0]}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <path
      d="M-19-2H22V2H-19Z"
      fill={ink.pale}
      stroke={ink.dark}
      strokeWidth={1.4}
    />
    <path
      d="M-3-18 4-20M1-13 8-16"
      stroke={ink.pale}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </g>
)
const KINDS = [Button, Parasol, Trumpet]
const SLICES = [more.button, more.copper, more.brass]
// How the cake is shared for each thing on the table. The first one is worked out from
// the scores 2, 1 and 0, and the shoe is what the model in the lesson says.
const SHARES = [
  [67, 24, 9],
  [67, 24, 9],
  [1, 4, 95],
  [0, 100, 0],
]
const GUESTS = [Button, Button, Trumpet, Shoe]

function CakeScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 296] : [320, 420]
  const table = wide ? 196 : 176
  const cake: Point = wide ? [322, 148] : [226, 138]
  const R = wide ? 98 : 68
  const tall = 40
  const round = Math.PI * R
  const cut = at > 0
  const shares = SHARES[at]
  const total = shares.reduce((a, b) => a + b, 0)
  const robot: Point = wide ? [76, 226] : [38, 220]
  const guest: Point = wide ? [158, 236] : [102, 240]
  const plates: Point[] = wide
    ? [0, 1, 2].map((i) => [456 + i * 68, 236])
    : [0, 1, 2].map((i) => [62 + i * 98, 340])
  let before = 0
  return (
    <>
      <Town w={w} h={h} floor={wide ? 150 : 132} />
      <rect
        x={10}
        y={table}
        width={w - 20}
        height={h - table - 8}
        rx={14}
        fill={more.wood}
        stroke={more.woodDark}
        strokeWidth={3}
      />
      <g transform={at0(cake)}>
        <ellipse
          cy={tall + 8}
          rx={R + (wide ? 20 : 14)}
          ry={R * 0.56}
          fill={ink.pale}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <path
          d={`M${-R} 0V${tall}A${R} ${R / 2} 0 0 0 ${R} ${tall}V0Z`}
          fill={more.icing}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <path
          d={`M${-R} ${tall / 2}A${R} ${R / 2} 0 0 0 ${R} ${tall / 2}`}
          fill="none"
          stroke={more.cream}
          strokeWidth={6}
        />
        {/* The top, seen from an angle, so a round cake is an oval. */}
        <g transform="scale(1 .5)">
          <circle r={R} fill={more.pink} />
          {/* Three thick rings, each as long as its share. */}
          <g
            style={{ opacity: cut ? 1 : 0, transition: "opacity 250ms" }}
            transform="rotate(-90)"
          >
            {shares.map((share, i) => {
              const part = (share / total) * round
              const from = before
              before += part
              return (
                <circle
                  key={i}
                  r={R / 2}
                  fill="none"
                  stroke={SLICES[i]}
                  strokeWidth={R}
                  strokeDasharray={`${part} ${round - part}`}
                  strokeDashoffset={-from}
                  className="motion-reduce:transition-none"
                  style={{
                    transition:
                      "stroke-dasharray 600ms, stroke-dashoffset 600ms",
                  }}
                />
              )
            })}
          </g>
          <circle
            r={R}
            fill="none"
            stroke={ink.dark}
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
          />
        </g>
        {/* A berry in the middle. */}
        <path
          d="M-9-6Q-9 9 0 11 9 9 9-6 0-11-9-6Z"
          fill={more.no}
          stroke={ink.dark}
          strokeWidth={1.6}
        />
        <path
          d="M-6-7 0-2 6-7M0-9V-14"
          fill="none"
          stroke={more.yes}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      </g>
      {GUESTS.map((Guest, i) => (
        <Move
          key={i}
          to={at === i || (i < 2 && at < 2) ? guest : [guest[0], guest[1] - 50]}
          show={i === at}
          delay={i === at && i > 1 ? 150 : 0}
          ms={i < 2 ? 0 : 500}
        >
          <ellipse rx={30} ry={7} fill={more.woodDark} opacity={0.6} />
          <g transform="scale(1.25)">
            <Guest />
          </g>
        </Move>
      ))}
      <g transform={at0(robot)}>
        <Robot
          look={1}
          mood={at === 3 ? "oh" : at ? "happy" : "calm"}
          knob={0}
        />
      </g>
      {plates.map((p, i) => {
        const Kind = KINDS[i]
        return (
          <g key={i} transform={at0(p)}>
            <ellipse
              rx={wide ? 31 : 42}
              ry={9}
              fill={ink.pale}
              stroke={SLICES[i]}
              strokeWidth={3.5}
            />
            <g transform="translate(0 2)">
              <Kind />
            </g>
            {[1, 2, 3].map((n) => (
              <Move
                key={n}
                to={[0, 32]}
                show={at === n}
                delay={at === n ? 450 : 0}
              >
                <Label at={[0, 0]} size={19} fill={ink.pale} mono>
                  {`${SHARES[n][i]}%`}
                </Label>
              </Move>
            ))}
          </g>
        )
      })}
    </>
  )
}

// --- Carts ---

const Buyer = ({ tone }: { tone: number }) => (
  <>
    <path
      d="M-8 0V-13a8 8 0 0 1 16 0V0Z"
      fill={more.coats[tone % more.coats.length]}
    />
    <circle cy={-26} r={6.5} fill={more.skin} />
    <path d="M-6.500-27a6.500 6.500 0 0 1 13 0Z" fill={ink.dark} />
  </>
)
const Cart = ({ stripe }: { stripe: string }) => (
  <>
    {[-20, 20].map((x) => (
      <path key={x} d={`M${x} -30V-66`} stroke={ink.dark} strokeWidth={3} />
    ))}
    <path d="M-38-64Q-34-84 0-84T38-64Z" fill={ink.pale} />
    <path
      d="M-26-64Q-24-80-12-83M0-64V-84M26-64Q24-80 12-83"
      stroke={stripe}
      strokeWidth={9}
      fill="none"
    />
    <rect
      x={-32}
      y={-38}
      width={64}
      height={28}
      rx={5}
      fill={stripe}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path d="M-6-20 0-10 6-20Z" fill={more.brass} />
    <circle cy={-24} r={6.5} fill={ink.pale} />
    {[-19, 19].map((x) => (
      <circle
        key={x}
        cx={x}
        cy={-7}
        r={8}
        fill={ink.pale}
        stroke={ink.dark}
        strokeWidth={3}
      />
    ))}
  </>
)

function CartsScene({ at, wide }: SceneProps) {
  const t = useWords(words).carts
  const [w, h] = wide ? [640, 296] : [320, 420]
  const floor = wide ? 172 : 160
  const cart: Point = wide ? [210, 236] : [70, 232]
  const other: Point = wide ? [584, 236] : [272, 328]
  const robot: Point = wide ? [68, 268] : [40, 398]
  const count = at === 0 ? 4 : 8
  const spot = (i: number): Point => {
    // From the third picture on, half of them stand at the other cart.
    if (at > 1 && i % 2)
      return wide
        ? [other[0] - 54 - ((i - 1) / 2) * 27, 238]
        : [other[0] - 50 - ((i - 1) / 2) * 25, 330]
    const place = at > 1 ? i / 2 : i
    return wide
      ? [cart[0] + 54 + place * 27, 238]
      : [cart[0] + 52 + place * 25, 234]
  }
  const warm = at === 0 ? 0.45 : 0.85
  const says = ["4", "8", "8", "4"][at]
  const real = ["4", "8", "4", "4"][at]
  return (
    <>
      <Town w={w} h={h} floor={floor} />
      <g transform={at0(wide ? [560, 52] : [272, 48])}>
        <Move to={[0, 0]} scale={at === 0 ? 0.75 : 1.1}>
          {Array.from({ length: 10 }, (_, i) => (
            <path
              key={i}
              d="M0-24V-32"
              stroke={ink.lamp}
              strokeWidth={4}
              strokeLinecap="round"
              transform={`rotate(${i * 36})`}
            />
          ))}
          <circle r={18} fill={ink.lamp} />
        </Move>
      </g>
      {/* The same heat in all but the first picture. */}
      <g transform={at0(wide ? [492, 78] : [212, 76])}>
        <rect
          x={-7}
          y={-58}
          width={14}
          height={58}
          rx={7}
          fill={ink.pale}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <circle
          cy={4}
          r={11}
          fill={more.no}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <rect
          x={-3}
          y={-52}
          width={6}
          height={54}
          fill={more.no}
          className="motion-reduce:transition-none"
          style={{
            scale: `1 ${warm}`,
            transformOrigin: "0px 2px",
            transition: "scale 500ms",
          }}
        />
      </g>
      <g transform={at0(cart)}>
        <Cart stripe={more.pink} />
      </g>
      <Move
        to={at > 1 ? other : [other[0] + 130, other[1]]}
        show={at > 1}
        ms={700}
      >
        <Cart stripe={more.coats[0]} />
      </Move>
      {Array.from({ length: 8 }, (_, i) => (
        <Move
          key={i}
          to={i < count ? spot(i) : [w + 30, spot(i)[1]]}
          show={i < count}
          ms={700}
          delay={at === 1 && i > 3 ? (i - 4) * 90 : at === 2 ? 350 + i * 40 : 0}
        >
          <Buyer tone={i + (i > 3 ? 1 : 0)} />
        </Move>
      ))}
      <g transform={at0(robot)}>
        <Robot
          look={1}
          mood={at === 2 ? "oh" : "happy"}
          knob={at === 0 ? -60 : at === 3 ? -20 : 40}
        />
      </g>
      {/* What it guessed for the pink cart, and what that one sold. */}
      <g transform={at0(wide ? [92, 62] : [86, 46])}>
        <Card w={148} h={68}>
          <Label at={[-62, -8]} size={14} fill={ink.dark} anchor="start">
            {t.guess}
          </Label>
          <Label at={[-62, 20]} size={14} fill={ink.dark} anchor="start">
            {t.sold}
          </Label>
          <Move to={[46, -4]} key={`g${at}`}>
            <Label
              at={[0, 0]}
              size={21}
              fill={at === 2 ? more.no : ink.dark}
              mono
            >
              {says}
            </Label>
          </Move>
          <Label at={[46, 24]} size={21} fill={ink.dark} mono>
            {real}
          </Label>
        </Card>
      </g>
    </>
  )
}

// --- Books ---

const Coins = () => (
  <>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(0 ${-i * 6})`}>
        <ellipse
          rx={10}
          ry={4.4}
          fill={more.brass}
          stroke={ink.dark}
          strokeWidth={1.6}
        />
      </g>
    ))}
  </>
)
const Home = ({ s = 1 }: { s?: number }) => (
  <g transform={`scale(${s})`}>
    <rect x={-15} y={-24} width={30} height={24} fill={ink.wall} />
    <path d="M-20-23 0-42 20-23Z" fill={ink.roof} />
    <rect x={-5} y={-15} width={10} height={15} fill={ink.brick} />
  </g>
)
// Old answers: one column for the hill side, one for the river side.
const Page = ({ covered }: { covered: boolean }) => (
  <>
    <path
      d="M-66-44Q-33-54 0-44Q33-54 66-44V44Q33 34 0 44Q-33 34-66 44Z"
      fill={more.cream}
      stroke={more.woodDark}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <path d="M0-44V44" stroke={more.woodDark} strokeWidth={2} />
    <g transform="translate(-33 -32) scale(.42)">
      <path d="M-34 16Q-16-24 0-6T34 16Z" fill={ink.far} />
    </g>
    <g transform="translate(33 -32)">
      <path
        d="M-14-3q4-5 8 0t8 0 8 0 4 0M-14 4q4-5 8 0t8 0 8 0 4 0"
        fill="none"
        stroke={more.water}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </g>
    {[0, 1, 2, 3].map((r) => (
      <g key={r}>
        {[-1, 1].map((side) => {
          const yes = side < 0 ? r !== 2 : r === 1
          return (
            <g key={side} transform={`translate(${side * 33} ${-14 + r * 14})`}>
              <g transform="translate(13 0) scale(.42)">
                <Badge
                  kind={yes ? "yes" : "no"}
                  fill={yes ? more.yes : more.no}
                  line={yes ? ink.dark : ink.pale}
                />
              </g>
              <rect
                x={-20}
                y={-5.5}
                width={20}
                height={11}
                rx={2.5}
                fill={ink.lamp}
              />
              <rect
                x={-17}
                y={-2.5}
                width={7}
                height={5}
                rx={1}
                fill={ink.dark}
              />
              <Label at={[-4.5, 3.8]} size={10} fill={ink.dark} mono>
                {side < 0 ? [2, 1, 4, 2][r] : [7, 5, 8, 7][r]}
              </Label>
            </g>
          )
        })}
      </g>
    ))}
    {/* A strip of paper over what says which side it is. */}
    <Move to={[0, -33]} show={covered}>
      <rect x={-58} y={-12} width={116} height={22} rx={2} fill={ink.dark} />
    </Move>
  </>
)
const Ticket = ({ n }: { n: string }) => (
  <>
    <rect
      x={-20}
      y={-12}
      width={40}
      height={24}
      rx={4}
      fill={ink.lamp}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <rect x={-14} y={-6} width={14} height={9} rx={2} fill={ink.dark} />
    <circle cx={-11} cy={5} r={2.2} fill={ink.dark} />
    <circle cx={-3} cy={5} r={2.2} fill={ink.dark} />
    <Label at={[10, 6]} size={15} fill={ink.dark} mono>
      {n}
    </Label>
  </>
)

function BooksScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 312] : [320, 430]
  const floor = wide ? 130 : 128
  const left: Point = wide ? [120, 266] : [54, 266]
  const right: Point = wide ? [534, 266] : [266, 266]
  const desk: Point = wide ? [326, 262] : [160, 398]
  const book: Point = wide ? [320, 92] : [160, 322]
  return (
    <>
      <Town w={w} h={h} floor={floor} />
      {/* The hill on one side, the water on the other. */}
      <path
        d={
          wide
            ? "M0 196Q90 92 196 150T308 312H0Z"
            : "M0 180Q50 84 104 134T132 430H0Z"
        }
        fill={ink.far}
      />
      <path
        d={
          wide
            ? "M356 312Q376 232 420 200T482 130H532Q494 186 470 220T446 312Z"
            : "M150 430Q132 330 160 270T186 128H214Q206 220 196 270T196 430Z"
        }
        fill={more.water}
      />
      <path
        d={
          wide
            ? "M384 288q8-6 16 0t16 0M424 226q8-6 16 0t16 0M476 168q8-6 16 0"
            : "M162 300q6-5 12 0t12 0M178 222q6-5 12 0t12 0M190 160q6-5 12 0"
        }
        fill="none"
        stroke={more.shine}
        strokeWidth={3}
        strokeLinecap="round"
      />
      {(wide
        ? [
            [54, 168],
            [186, 164],
          ]
        : [
            [26, 162],
            [92, 158],
          ]
      ).map((p, i) => (
        <g key={i} transform={at0([p[0], p[1]])}>
          <Home s={wide ? 1 : 0.8} />
        </g>
      ))}
      {(wide
        ? [
            [556, 176],
            [608, 186],
          ]
        : [
            [248, 170],
            [296, 176],
          ]
      ).map((p, i) => (
        <g key={i} transform={at0([p[0], p[1]])}>
          <Home s={wide ? 1 : 0.8} />
        </g>
      ))}
      {[left, right].map((p, i) => (
        <g key={i} transform={at0(p)}>
          <g transform="scale(1.5)">
            <Buyer tone={2} />
          </g>
          <g transform={`translate(${i ? -34 : 34} -4)`}>
            <Coins />
          </g>
          <Move
            to={wide ? [i ? 44 : -44, -30] : [0, 18]}
            show={at === 3}
            delay={300}
            ease="pop"
          >
            <Ticket n={i ? "7" : "2"} />
          </Move>
          <Move
            to={[0, -72]}
            show={at > 1}
            delay={at > 1 ? 500 : 0}
            scale={at > 1 ? 1.1 : 0.5}
            ease="pop"
          >
            <Badge
              kind={i ? "no" : "yes"}
              fill={i ? more.no : more.yes}
              line={i ? ink.pale : ink.dark}
            />
          </Move>
        </g>
      ))}
      <Move to={book} show={at > 0} scale={at > 0 ? (wide ? 1.15 : 1.2) : 0.7}>
        <Page covered={at === 3} />
      </Move>
      <g transform={at0(desk)}>
        <Move to={wide ? [0, 34] : [-108, 14]} show={at > 0}>
          <Robot look={at > 1 ? 0 : wide ? 0 : 1} mood="calm" />
        </Move>
      </g>
    </>
  )
}

const PHONE = 320
const WIDE = 640
type Text = Parameters<typeof SceneFigure>[0]["text"]
const figure = (
  scene: (props: SceneProps) => ReactNode,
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

export const Fold = figure(FoldScene, 400, 300, (t) => t.fold)
export const Cogs = figure(CogsScene, 404, 292, (t) => t.cogs)
export const Blame = figure(BlameScene, 428, 296, (t) => t.blame)
export const Cake = figure(CakeScene, 420, 296, (t) => t.cake)
export const Carts = figure(CartsScene, 420, 296, (t) => t.carts)
export const Books = figure(BooksScene, 430, 312, (t) => t.books)
