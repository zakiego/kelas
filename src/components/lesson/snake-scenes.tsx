import { useWords } from "@/i18n"
import { words } from "./figures/words/snakes"
import { ink, Snake } from "./python-scenes"
import {
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// Three more scenes in the snake's house, all seen from above like the hallway: nests
// with eggs, a kitchen with a cake mold, and a table with a juice press.
const more = {
  twig: "oklch(0.62 0.09 65)",
  twigDark: "oklch(0.48 0.09 60)",
  straw: "oklch(0.84 0.09 85)",
  hollow: "oklch(0.72 0.08 75)",
  egg: "oklch(0.97 0.025 95)",
  eggNew: "oklch(0.88 0.11 95)",
  shade: "oklch(0.28 0.05 275 / 0.14)",
  string: "oklch(0.45 0.06 60)",
  tagA: "oklch(0.78 0.13 30)",
  tagB: "oklch(0.8 0.1 230)",
  tagC: "oklch(0.85 0.13 130)",
  counter: "oklch(0.93 0.035 80)",
  board: "oklch(0.8 0.07 70)",
  tin: "oklch(0.8 0.015 260)",
  tinDark: "oklch(0.6 0.025 260)",
  tinDeep: "oklch(0.7 0.02 260)",
  cake: "oklch(0.76 0.1 65)",
  cream: "oklch(0.97 0.02 90)",
  lemon: "oklch(0.89 0.16 100)",
  lemonDeep: "oklch(0.72 0.15 95)",
  cherry: "oklch(0.56 0.2 22)",
  stem: "oklch(0.45 0.1 140)",
  plate: "oklch(1 0 0)",
  cloth: "oklch(0.9 0.05 155)",
  lime: "oklch(0.8 0.17 128)",
  limeDeep: "oklch(0.62 0.15 133)",
  orange: "oklch(0.78 0.16 62)",
  orangeDeep: "oklch(0.64 0.16 52)",
  mix: "oklch(0.79 0.17 95)",
  mixDeep: "oklch(0.63 0.15 90)",
  glass: "oklch(0.93 0.02 230 / 0.75)",
  rim: "oklch(0.66 0.04 240)",
}

// A luggage tag. Its string is tied at 0,0 and it hangs down from there.
const Tag = ({ name, fill }: { name: string; fill: string }) => (
  <g>
    <path
      d="M0 0Q-5 12 0 22"
      fill="none"
      stroke={more.string}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    <path
      d="M-13 27-6 19H6L13 27V52a4 4 0 0 1-4 4H-9a4 4 0 0 1-4-4Z"
      fill={fill}
      stroke={ink.line}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
    <circle cy={25} r={2.4} fill={ink.white} stroke={ink.line} />
    <Label at={[0, 46]} size={18} fill={ink.line} mono>
      {name}
    </Label>
  </g>
)

// --- Two tags on one nest ---

// Twigs around a hollow. The same ring every time, so a copy looks like its first one.
const Nest = () => (
  <g>
    <ellipse cy={6} rx={70} ry={50} fill={more.shade} />
    <ellipse rx={68} ry={48} fill={more.twig} />
    {Array.from({ length: 26 }, (_, i) => {
      const a = (i / 26) * Math.PI * 2
      const r = 0.9 + (i % 3) * 0.05
      return (
        <path
          key={i}
          d="M-13-2Q0-6 13 2"
          fill="none"
          stroke={i % 2 ? more.twigDark : more.straw}
          strokeWidth={2.6}
          strokeLinecap="round"
          transform={`translate(${(60 * r * Math.cos(a)).toFixed(1)} ${(42 * r * Math.sin(a)).toFixed(1)}) rotate(${((a * 180) / Math.PI + 80 + (i % 4) * 9).toFixed(0)})`}
        />
      )
    })}
    <ellipse rx={50} ry={33} fill={more.hollow} />
  </g>
)

const Egg = ({ n, fresh }: { n: number; fresh?: boolean }) => (
  <g>
    <ellipse cx={1} cy={3} rx={11} ry={13.5} fill={more.shade} />
    <ellipse
      rx={11}
      ry={13.5}
      fill={fresh ? more.eggNew : more.egg}
      stroke={ink.line}
      strokeWidth={1.4}
    />
    <Label at={[0, 5]} size={14} fill={ink.line} mono>
      {n}
    </Label>
  </g>
)

const SLOTS: Point[] = [
  [-34, 0],
  [-11.5, 0],
  [11.5, 0],
  [34, 0],
]

function TwoTagsScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 290] : [320, 452]
  const one: Point = wide ? [180, 104] : [178, 92]
  const two: Point = wide ? [470, 104] : [178, 296]
  const copied = at > 2
  const slot = (nest: Point, i: number): Point => [
    nest[0] + SLOTS[i][0],
    nest[1] + SLOTS[i][1],
  ]
  const rest: Point = wide ? [40, 236] : [34, 206]
  const beside = (nest: Point): Point => [
    nest[0] - (wide ? 98 : 122),
    nest[1] - (wide ? 34 : 24),
  ]
  const snake = [rest, rest, beside(one), rest, beside(two)][at]
  const tag = (nest: Point, i: number): Point => [
    nest[0] - 26 + i * 52,
    nest[1] + 38,
  ]

  return (
    <>
      <rect width={w} height={h} fill={ink.ground} />
      <rect
        x={12}
        y={12}
        width={w - 24}
        height={h - 24}
        rx={14}
        fill={ink.hall}
      />
      <g transform={`translate(${one.join(" ")})`}>
        <Nest />
      </g>
      <Move to={two} show={copied} scale={copied ? 1 : 0.7} ease="pop">
        <Nest />
      </Move>
      {/* The eggs of the first nest, and the ones the copy gets. */}
      {[1, 2].map((n, i) => (
        <g key={n} transform={`translate(${slot(one, i).join(" ")})`}>
          <Egg n={n} />
        </g>
      ))}
      <Move
        to={at < 2 ? [rest[0] + 6, rest[1]] : slot(one, 2)}
        via={at === 2 ? hop(beside(one), slot(one, 2), 34) : undefined}
        delay={at === 2 ? 500 : 0}
        show={at > 1}
      >
        <Egg n={3} fresh={at === 2} />
      </Move>
      {[1, 2, 3].map((n, i) => (
        <Move
          key={n}
          to={slot(two, i)}
          show={copied}
          delay={at === 3 ? 350 + i * 120 : 0}
        >
          <Egg n={n} />
        </Move>
      ))}
      <Move
        to={at < 4 ? slot(two, 2) : slot(two, 3)}
        via={at === 4 ? hop(beside(two), slot(two, 3), 34) : undefined}
        delay={at === 4 ? 500 : 0}
        show={at > 3}
      >
        <Egg n={4} fresh />
      </Move>
      <g transform={`translate(${tag(one, 0).join(" ")})`}>
        <Tag name="a" fill={more.tagA} />
      </g>
      <Move
        to={at < 1 ? [rest[0] + 30, rest[1] - 40] : tag(one, 1)}
        via={
          at === 1
            ? hop([rest[0] + 30, rest[1] - 40], tag(one, 1), 40)
            : undefined
        }
        show={at > 0}
        ms={700}
      >
        <Tag name="b" fill={more.tagB} />
      </Move>
      <Move
        to={[two[0], two[1] + 42]}
        show={copied}
        delay={at === 3 ? 800 : 0}
        ease="pop"
      >
        <Tag name="c" fill={more.tagC} />
      </Move>
      <Move to={snake} ms={500}>
        <Snake happy={at === 2 || at === 4} />
      </Move>
      <Code
        at={wide ? [320, 262] : [160, 426]}
        lines={[
          "a = [1, 2]",
          "b = a",
          "b.append(3)",
          "c = a.copy()",
          "c.append(4)",
        ]}
        now={at}
      />
    </>
  )
}

// The line of code this step is about, on a strip of paper.
function Code({
  at: [x, y],
  lines,
  now,
}: {
  at: Point
  lines: string[]
  now: number
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-98} y={-15} width={196} height={29} rx={8} fill={ink.wall} />
      {lines.map((line, i) => (
        <g
          key={line + i}
          style={{ opacity: i === now ? 1 : 0, transition: "opacity 160ms" }}
        >
          <Label at={[0, 5]} size={14} fill={ink.white} mono>
            {line}
          </Label>
        </g>
      ))}
    </g>
  )
}

// --- One mold, two cakes ---

// Both the mold and the cakes have this wavy edge, so it's clear what made what.
const WAVES = Array.from({ length: 10 }, (_, i) => {
  const at = (n: number, r: number) => {
    const a = (n / 10) * Math.PI * 2 - Math.PI / 2
    return `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`
  }
  return `${i ? "" : `M${at(0, 1)}`}Q${at(i + 0.5, 1.3)} ${at(i + 1, 1)}`
}).join("")

const Wavy = ({
  size,
  fill,
  stroke,
}: {
  size: number
  fill: string
  stroke?: string
}) => (
  <path
    d={WAVES}
    transform={`scale(${size})`}
    fill={fill}
    stroke={stroke}
    strokeWidth={2.2}
    vectorEffect="non-scaling-stroke"
  />
)

const Mold = () => (
  <g>
    <g transform="translate(2 7)">
      <Wavy size={50} fill={more.shade} />
    </g>
    <path
      d="M52-9H78a9 9 0 0 1 0 18H52Z"
      fill={more.tin}
      stroke={more.tinDark}
      strokeWidth={2}
    />
    <circle cx={77} r={3.6} fill={more.tinDark} />
    <Wavy size={50} fill={more.tin} stroke={more.tinDark} />
    <Wavy size={39} fill={more.tinDeep} stroke={more.tinDark} />
    <path
      d="M-24-14Q-12-27 6-26"
      fill="none"
      stroke={ink.white}
      strokeWidth={3}
      strokeLinecap="round"
      opacity={0.7}
    />
  </g>
)

const Cake = () => (
  <g>
    <circle cy={4} r={57} fill={more.shade} />
    <circle r={56} fill={more.plate} stroke={ink.quiet} strokeWidth={1.2} />
    <Wavy size={39} fill={more.cake} stroke={more.twigDark} />
    <Wavy size={29} fill={more.cream} />
    {[-90, 30, 150].map((turn) => (
      <g key={turn} transform={`rotate(${turn}) translate(23 0)`}>
        <path
          d="M0-8A8 8 0 0 1 0 8Z"
          fill={more.lemon}
          stroke={more.lemonDeep}
        />
        <path d="M0 0H6M0 0 4-5M0 0 4 5" stroke={ink.white} strokeWidth={1.2} />
      </g>
    ))}
  </g>
)

const Cherry = () => (
  <g>
    <path
      d="M0-4Q2-13 9-15"
      fill="none"
      stroke={more.stem}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    <circle r={7.5} fill={more.cherry} stroke={ink.line} strokeWidth={1.2} />
    <circle cx={-2.4} cy={-2.6} r={1.8} fill={ink.white} opacity={0.85} />
  </g>
)

function MoldScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 300] : [320, 448]
  const mold: Point = wide ? [112, 118] : [122, 86]
  const a: Point = wide ? [320, 112] : [86, 238]
  const b: Point = wide ? [520, 112] : [234, 238]
  const dish: Point = wide ? [222, 236] : [40, 372]
  const cherries: Point[] = [
    [-12, 4],
    [12, 4],
  ]
  const snake: Point =
    at < 1
      ? wide
        ? [44, 216]
        : [262, 88]
      : at < 3
        ? wide
          ? [62, 216]
          : [262, 88]
        : wide
          ? [420, 214]
          : [160, 356]

  return (
    <>
      <rect width={w} height={h} fill={more.counter} />
      <rect
        x={14}
        y={14}
        width={wide ? 204 : w - 28}
        height={wide ? h - 68 : 146}
        rx={14}
        fill={more.board}
      />
      <g transform={`translate(${mold.join(" ")})`}>
        <Mold />
        <Label at={[0, 6]} size={14} fill={ink.line} mono>
          Cake
        </Label>
      </g>
      {[a, b].map((to, i) => (
        <Move
          key={i}
          to={at > i ? to : mold}
          via={at === i + 1 ? hop(mold, to, wide ? 60 : 10) : undefined}
          show={at > i}
          ms={800}
        >
          <Cake />
        </Move>
      ))}
      {[a, b].map((to, i) => (
        <Move
          key={i}
          to={[to[0] + 46, to[1] - 62]}
          show={at > i}
          delay={at === i + 1 ? 750 : 0}
          ease="pop"
        >
          <Tag name={"ab"[i]} fill={[more.tagA, more.tagB][i]} />
        </Move>
      ))}
      {cherries.map((c, i) => {
        const on: Point = [a[0] + c[0], a[1] + c[1]]
        const from: Point = [dish[0] + i * 6, dish[1]]
        return (
          <Move
            key={i}
            to={at > i + 2 ? on : from}
            via={at === i + 3 ? hop(from, on, 50) : undefined}
            show={at > i + 2}
            ms={700}
          >
            <Cherry />
          </Move>
        )
      })}
      {/* The bowl they come from. */}
      <g transform={`translate(${dish.join(" ")})`}>
        <circle cy={3} r={25} fill={more.shade} />
        <circle r={24} fill={ink.snake} />
        <circle r={19} fill={more.stem} />
        {[
          [-7, -4],
          [7, -6],
          [0, 7],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <Cherry />
          </g>
        ))}
      </g>
      {[a, b].map((to, i) => (
        <Move
          key={i}
          to={[to[0], to[1] + (wide ? 76 : 74)]}
          show={at > i}
          delay={at === i + 1 ? 750 : 0}
        >
          <Label at={[0, 0]} size={13} fill={ink.line} mono>
            kind: lemon
          </Label>
          <Label at={[0, 17]} size={13} fill={ink.line} mono>
            {`cherries: ${i ? 0 : Math.max(0, at - 2)}`}
          </Label>
        </Move>
      ))}
      <Move to={snake}>
        <Snake happy={at > 0} />
      </Move>
      <Code
        at={wide ? [420, 270] : [160, 422]}
        lines={[
          "class Cake:",
          'a = Cake("lemon")',
          'b = Cake("lemon")',
          "a.add()",
          "a.add()",
        ]}
        now={at}
      />
    </>
  )
}

// --- The juice press ---

const FRUIT = [
  [3, 10],
  [5, 20],
  [4, 30],
]

const Fruit = ({ n, lime }: { n: number; lime: boolean }) => (
  <g>
    <circle cx={1} cy={3} r={19} fill={more.shade} />
    <circle
      r={18.5}
      fill={lime ? more.lime : more.orange}
      stroke={lime ? more.limeDeep : more.orangeDeep}
      strokeWidth={2}
    />
    <Label at={[0, 5.5]} size={16} fill={ink.line} mono>
      {n}
    </Label>
  </g>
)

// A glass from above, full of juice.
const Juice = ({
  n,
  fill,
  deep,
}: {
  n: number
  fill: string
  deep: string
}) => (
  <g>
    <circle cx={1} cy={4} r={24} fill={more.shade} />
    <circle r={23} fill={more.glass} stroke={more.rim} strokeWidth={2.4} />
    <circle r={18.5} fill={fill} stroke={deep} strokeWidth={1.4} />
    <Label at={[0, 6]} size={17} fill={ink.line} mono>
      {n}
    </Label>
  </g>
)

// A heavy plank with two handles, as long as it needs to be.
const Plank = ({ long }: { long: number }) => (
  <g>
    <rect
      x={-long / 2}
      y={-6}
      width={long}
      height={18}
      rx={6}
      fill={more.shade}
    />
    <rect
      x={-long / 2}
      y={-9}
      width={long}
      height={18}
      rx={6}
      fill={ink.door}
      stroke={more.twigDark}
      strokeWidth={2}
    />
    {[-1, 1].map((s) => (
      <circle key={s} cx={s * (long / 2 - 14)} r={4} fill={more.twigDark} />
    ))}
  </g>
)

function SqueezeScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 372] : [320, 374]
  const left = wide ? 286 : 108
  const top = 106
  const [dx, dy] = [68, 52]
  const down = at === 1
  const across = at === 3
  const bottom = top + dy * 3 + 16
  const right = left + dx * 2 + 12
  const place = (r: number, c: number): Point => [left + c * dx, top + r * dy]
  const crate = {
    x: left - 34,
    y: top - 30,
    width: dx + 68,
    height: dy * 2 + 60,
  }
  const plank: Point = down
    ? [left + dx / 2, top + dy * 2 + 16]
    : across
      ? [left + dx + 18, top + dy]
      : at === 0
        ? [left + dx / 2, top - 44]
        : [left - 48, top + dy]

  return (
    <>
      <rect width={w} height={h} fill={more.cloth} />
      {/* The checks of the tablecloth. */}
      {Array.from({ length: Math.ceil(w / 80) }, (_, i) => (
        <rect
          key={i}
          x={i * 80 + 20}
          width={40}
          height={h}
          fill={ink.white}
          opacity={0.28}
        />
      ))}
      {Array.from({ length: Math.ceil(h / 80) }, (_, i) => (
        <rect
          key={i}
          y={i * 80 + 20}
          width={w}
          height={40}
          fill={ink.white}
          opacity={0.28}
        />
      ))}
      <rect
        {...crate}
        rx={10}
        fill={more.counter}
        stroke={more.twig}
        strokeWidth={4}
      />
      {FRUIT.map((row, r) =>
        row.map((n, c) => {
          const gone = down || across
          const to: Point = down
            ? [left + c * dx, bottom]
            : across
              ? [right + 26, top + r * dy]
              : place(r, c)
          return (
            <Move
              key={`${r}${c}`}
              to={to}
              show={!gone}
              scale={gone ? 0.7 : 1}
              ms={gone ? 900 : 0}
              delay={gone ? (down ? r : c) * 160 : 0}
            >
              <Fruit n={n} lime={c === 0} />
            </Move>
          )
        })
      )}
      {[12, 60].map((n, c) => (
        <Move
          key={n}
          to={[left + c * dx, bottom + (wide ? 18 : 14)]}
          show={down}
          scale={down ? 1 : 0.6}
          delay={down ? 800 : 0}
          ease="pop"
        >
          <Juice
            n={n}
            fill={c ? more.orange : more.lime}
            deep={c ? more.orangeDeep : more.limeDeep}
          />
        </Move>
      ))}
      {[13, 25, 34].map((n, r) => (
        <Move
          key={n}
          to={[right + (wide ? 40 : 24), top + r * dy]}
          show={across}
          scale={across ? 1 : 0.6}
          delay={across ? 700 : 0}
          ease="pop"
        >
          <Juice n={n} fill={more.mix} deep={more.mixDeep} />
        </Move>
      ))}
      <Move to={plank} turn={at > 1 ? 90 : 0} ms={down || across ? 1000 : 400}>
        <Plank long={at > 1 ? 156 : 128} />
      </Move>
      <Move
        to={at < 2 ? [plank[0], plank[1] - 26] : [plank[0] - 26, plank[1]]}
        turn={at < 2 ? 0 : -90}
        ms={down || across ? 1000 : 400}
      >
        <Snake happy={down || across} />
      </Move>
      <Code
        at={wide ? [w / 2, h - 26] : [160, h - 24]}
        lines={["t", "t.sum(axis=0)", "t", "t.sum(axis=1)"]}
        now={at}
      />
    </>
  )
}

export function TwoTagsFigure() {
  return (
    <SceneFigure
      scene={TwoTagsScene}
      narrow={[320, 452]}
      wide={[640, 290]}
      text={useWords(words).twoTags}
    />
  )
}
export function MoldFigure() {
  return (
    <SceneFigure
      scene={MoldScene}
      narrow={[320, 448]}
      wide={[640, 300]}
      text={useWords(words).mold}
    />
  )
}
export function SqueezeFigure() {
  return (
    <SceneFigure
      scene={SqueezeScene}
      narrow={[320, 374]}
      wide={[640, 372]}
      text={useWords(words).squeeze}
    />
  )
}
