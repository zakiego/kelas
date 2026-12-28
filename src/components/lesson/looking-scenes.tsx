import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/looking"
import { blockWidth, ink, Printer, Shop, TokenBlock } from "./llm-world"
import {
  Badge,
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// Five scenes in the print shop for How LLMs work Advanced: a cabinet with labels, a
// cloth over what comes next, two bags of blocks, a sheet that collects notes, and a
// press that reads at once and writes one by one.
const more = {
  yes: "oklch(0.86 0.11 155)",
  no: "oklch(0.62 0.18 28)",
  paint: "oklch(0.63 0.2 27)",
  sky: "oklch(0.7 0.11 240)",
  note: "oklch(0.88 0.12 95)",
  other: "oklch(0.84 0.08 235)",
  sack: "oklch(0.78 0.07 80)",
  sackDark: "oklch(0.6 0.075 68)",
  cloth: "oklch(0.52 0.12 300)",
  fold: "oklch(0.44 0.11 300)",
}
const at0 = ([x, y]: Point) => `translate(${x} ${y})`

const thin = {
  fill: "none",
  stroke: ink.dark,
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const

// A palette says color, and a hat says thing. About 26 wide, around 0,0.
const Palette = () => (
  <>
    <path
      d="M-13 1Q-13-11 1-11 14-10 13 0 12 5 6 4 1 3 2 8 1 12-4 11-13 9-13 1Z"
      fill={ink.wood}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <circle cx={-7} cy={-3} r={2.9} fill={more.paint} />
    <circle cx={0} cy={-7} r={2.9} fill={more.sky} />
    <circle cx={7} cy={-4} r={2.9} fill={more.note} />
  </>
)
// A drop of paint, when it's one color.
const Drop = ({ fill = more.paint }: { fill?: string }) => (
  <path
    d="M0-12Q9-1 9 4A9 9 0 0 1-9 4Q-9-1 0-12Z"
    fill={fill}
    stroke={ink.dark}
    strokeWidth={1.8}
    strokeLinejoin="round"
  />
)
const Hat = ({ fill = ink.crease }: { fill?: string }) => (
  <>
    <path
      d="M-9 5V-7Q0-12 9-7V5Z"
      fill={fill}
      stroke={ink.dark}
      strokeWidth={1.8}
      className="motion-reduce:transition-none"
      style={{ transition: "fill 300ms 500ms" }}
    />
    <path d="M-15 5H15" {...thin} strokeWidth={4} />
  </>
)

// --- Cabinet ---

function CabinetScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 300] : [320, 410]
  const bench = wide ? 214 : 264
  const xs = wide ? [180, 310, 440] : [58, 160, 262]
  const drawer = wide ? 116 : 124
  const mole: Point = wide ? [570, 280] : [160, 398]
  const text = ["the", "red", "hat"]
  const slip: Point =
    at === 0
      ? [xs[2], bench - 24]
      : at === 1
        ? [xs[2], bench - 58]
        : [xs[1], drawer - 44]
  return (
    <>
      <Shop w={w} h={h} bench={bench} drawers={false} drying={false} />
      {xs.map((x, i) => {
        const open = i === 1 && at === 3
        return (
          <g key={x} transform={at0([x, drawer])}>
            <rect
              x={-44}
              y={-22}
              width={88}
              height={62}
              rx={6}
              fill={ink.deep}
            />
            {/* What's inside, until it gets taken along. */}
            <Move to={open ? [0, 10] : [0, 24]} show={open}>
              <rect x={-36} y={-8} width={72} height={30} fill={ink.plank} />
            </Move>
            <Move to={open ? [0, 34] : [0, 0]} ms={400}>
              <rect
                x={-41}
                y={-19}
                width={82}
                height={56}
                rx={4}
                fill={ink.wood}
                stroke={ink.dark}
                strokeWidth={2}
              />
              <rect
                x={-22}
                y={-14}
                width={44}
                height={32}
                rx={3}
                fill={ink.paper}
                stroke={ink.dark}
                strokeWidth={1.6}
              />
              <g transform="translate(0 2)">
                {i === 1 ? (
                  <Palette />
                ) : i === 2 ? (
                  <g transform="scale(.9)">
                    <Hat />
                  </g>
                ) : (
                  <path d="M-8 0H8" {...thin} />
                )}
              </g>
              <circle cy={27} r={4} fill={ink.dark} />
            </Move>
          </g>
        )
      })}
      {xs.map((x, i) => (
        <g key={x} transform={at0([x, bench + 14])}>
          <TokenBlock text={text[i]} w={wide ? 66 : 62} />
        </g>
      ))}
      {/* What the hat took home. */}
      <Move
        to={
          at === 3
            ? [xs[2] + (wide ? 44 : 32), bench - 26]
            : [xs[1], drawer + 12]
        }
        via={
          at === 3
            ? hop(
                [xs[1], drawer + 12],
                [xs[2] + (wide ? 44 : 32), bench - 26],
                40
              )
            : undefined
        }
        show={at === 3}
        delay={at === 3 ? 500 : 0}
        ms={900}
      >
        <Drop />
      </Move>
      <Move
        to={[xs[2] - (wide ? 0 : 6), bench - 34]}
        show={at === 3}
        delay={at === 3 ? 1300 : 0}
      >
        <Hat fill={at === 3 ? more.paint : ink.crease} />
      </Move>
      <Move to={slip} show={at > 0 && at < 3} ms={700}>
        <rect
          x={-27}
          y={-19}
          width={54}
          height={36}
          rx={4}
          fill={more.note}
          stroke={ink.dark}
          strokeWidth={1.8}
        />
        <g transform="translate(-9 -1) scale(.95)">
          <Palette />
        </g>
        <Label at={[15, 7]} size={20} fill={ink.dark}>
          ?
        </Label>
      </Move>
      {xs.map((x, i) => (
        <Move
          key={x}
          to={[x + 36, drawer - 22]}
          show={at === 2}
          delay={at === 2 ? 700 + i * 120 : 0}
          ease="pop"
        >
          <g transform="scale(.8)">
            <Badge
              kind={i === 1 ? "yes" : "no"}
              fill={i === 1 ? more.yes : ink.crease}
              line={ink.dark}
            />
          </g>
        </Move>
      ))}
      <g transform={at0(mole)}>
        <Printer look={wide ? -1 : 0} mood={at === 3 ? "happy" : "calm"} />
      </g>
    </>
  )
}

// --- Cover ---

function CoverScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 276] : [320, 388]
  const bench = wide ? 176 : 170
  const text = ["the", "red", "hat", "is", "red"]
  // On a phone the text takes two rows.
  const spots: Point[] = wide
    ? [150, 240, 326, 404, 480].map((x) => [x, bench + 16])
    : [
        [66, bench + 16],
        [160, bench + 16],
        [254, bench + 16],
        [66, bench + 84],
        [160, bench + 84],
      ]
  // The word that's guessing, and the one that comes next.
  const asks = at < 3 ? 2 : 3
  const mole: Point = wide ? [588, 252] : [262, 372]
  const cover = (i: number) => at > 1 && i > asks
  const [from, to] = [spots[asks], spots[asks + 1]]
  return (
    <>
      <Shop w={w} h={h} bench={bench} drying={wide} />
      {spots.map((p, i) => (
        <g key={i} transform={at0(p)}>
          <TokenBlock
            text={text[i]}
            w={62}
            fill={i === asks ? ink.lime : ink.block}
          />
        </g>
      ))}
      {spots.map((p, i) => (
        <Move
          key={i}
          to={cover(i) ? p : [p[0], p[1] - 46]}
          show={cover(i)}
          delay={at === 2 ? (i - 3) * 140 : 0}
        >
          <path
            d="M-38 3Q-42-34-30-38H30Q42-34 38 3Q28-4 19 3T0 3T-19 3T-38 3Z"
            fill={more.cloth}
            stroke={ink.dark}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path
            d="M-22-30Q-26-14-24-4M4-32Q2-16 5-6M26-28Q29-14 27-4"
            fill="none"
            stroke={more.fold}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </Move>
      ))}
      {/* Peeking: the answer is simply the next block. */}
      <Move to={[0, 0]} show={at === 1}>
        <path
          d={
            wide
              ? `M${from[0]} ${from[1] - 38}Q${(from[0] + to[0]) / 2} ${from[1] - 84} ${to[0] - 2} ${to[1] - 42}`
              : `M${from[0] - 10} ${from[1] + 6}Q${from[0] - 60} ${from[1] + 30} ${to[0] + 40} ${to[1] - 24}`
          }
          fill="none"
          stroke={more.no}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray="2 9"
        />
        <g
          transform={at0(wide ? [to[0], to[1] - 40] : [to[0] + 38, to[1] - 20])}
        >
          <circle r={7} fill={more.no} />
        </g>
      </Move>
      <Move
        to={wide ? [to[0], to[1] - 62] : [to[0], to[1] + 18]}
        show={at === 1}
        delay={at === 1 ? 900 : 0}
        ease="pop"
      >
        <g transform="scale(.85)">
          <Badge kind="no" fill={more.no} line={ink.paper} />
        </g>
      </Move>
      {/* Looking back is fine. */}
      <Move to={[0, 0]} show={at > 1} delay={at === 2 ? 500 : 0}>
        {spots.slice(0, asks).map((p, i) => (
          <path
            key={`${asks}-${i}`}
            d={
              wide
                ? `M${from[0]} ${from[1] - 36}Q${(from[0] + p[0]) / 2} ${from[1] - 62 - (asks - i) * 14} ${p[0]} ${p[1] - 38}`
                : from[1] === p[1]
                  ? `M${from[0]} ${from[1] - 36}Q${(from[0] + p[0]) / 2} ${from[1] - 50 - (asks - i) * 14} ${p[0]} ${p[1] - 38}`
                  : `M${from[0]} ${from[1] - 34}L${p[0]} ${p[1] + 4}`
            }
            fill="none"
            stroke={ink.lime}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
        ))}
      </Move>
      <g transform={at0(mole)}>
        <Printer
          look={-1}
          mood={at === 1 ? "happy" : at > 1 ? "puzzled" : "calm"}
        />
      </g>
      <Move
        to={wide ? [588, 142] : [96, 352]}
        show={at === 1}
        ease="pop"
        scale={at === 1 ? 1 : 0.6}
        delay={at === 1 ? 500 : 0}
      >
        <rect x={-38} y={-20} width={76} height={36} rx={12} fill={ink.paper} />
        <Label at={[0, 5]} size={18} fill={ink.dark} mono>
          100%
        </Label>
      </Move>
    </>
  )
}

// --- Bag ---

const Sack = ({ children }: { children?: ReactNode }) => (
  <>
    <path
      d="M-54-74Q-64-20-48 0H48Q64-20 54-74Q28-66 0-74T-54-74Z"
      fill={more.sack}
      stroke={ink.dark}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    <path
      d="M-50-62Q-24-54 0-61T50-62"
      fill="none"
      stroke={more.sackDark}
      strokeWidth={4}
    />
    {children}
  </>
)
const NEWS = [
  ["dog", "bites", "man"],
  ["man", "bites", "dog"],
]
// Where a word lies in the bag, whatever place it had in the text.
const HEAP: Record<string, Point> = {
  dog: [-25, 2],
  man: [22, 2],
  bites: [-2, -34],
}

function BagScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 316] : [320, 436]
  const bench = wide ? 220 : 330
  const bags: Point[] = wide
    ? [
        [172, 278],
        [446, 278],
      ]
    : [
        [84, 402],
        [236, 402],
      ]
  const marked = at > 1
  const poured = at === 1 || at === 3
  const mole: Point = wide ? [309, 300] : [-90, 400]
  return (
    <>
      <Shop w={w} h={h} bench={bench} drawers={false} drying={false} />
      {bags.map((bag, b) => (
        <g key={b}>
          <g transform={at0(bag)}>
            <Sack />
          </g>
          {NEWS[b].map((word, i) => {
            const size = wide ? 1 : 0.94
            const row: Point = wide
              ? [bag[0] - 78 + i * 78, 96]
              : [66 + i * 94, 74 + b * 92]
            const [dx, dy] = HEAP[word]
            const inside: Point = [
              bag[0] + dx * (wide ? 1 : 1),
              bag[1] - 14 + dy,
            ]
            return (
              <Move
                key={`${b}-${word}`}
                to={poured ? inside : row}
                via={poured ? hop(row, inside, 20) : undefined}
                delay={poured ? i * 130 : 0}
                scale={poured ? 0.8 : size}
                ms={700}
              >
                <TokenBlock text={word} w={word === "bites" ? 62 : 48} />
                {/* The number of the seat it had. */}
                <Move
                  to={[word === "bites" ? 29 : 22, -32]}
                  show={marked}
                  scale={marked ? 1 : 1.8}
                  delay={at === 2 ? i * 140 : 0}
                >
                  <circle
                    r={11}
                    fill={[more.note, more.other, more.yes][i]}
                    stroke={ink.dark}
                    strokeWidth={1.8}
                  />
                  <Label at={[0, 5]} size={14} fill={ink.dark} mono>
                    {i}
                  </Label>
                </Move>
              </Move>
            )
          })}
        </g>
      ))}
      <Move
        to={wide ? [309, 150] : [160, 288]}
        show={poured}
        scale={poured ? 1.5 : 0.7}
        delay={poured ? 1000 : 0}
        ease="pop"
      >
        <Badge
          kind={at === 3 ? "different" : "same"}
          fill={at === 3 ? more.yes : ink.crease}
          line={ink.dark}
        />
      </Move>
      {wide && (
        <g transform={at0(mole)}>
          <Printer
            look={0}
            mood={at === 1 ? "puzzled" : at === 3 ? "happy" : "calm"}
          />
        </g>
      )}
    </>
  )
}

// --- Stations ---

const Glass = () => (
  <g>
    <path
      d="M9 9 24 24"
      stroke={ink.dark}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <circle r={13} fill={more.other} stroke={ink.dark} strokeWidth={4} />
  </g>
)
const Wheels = () => (
  <g>
    {[
      [-9, 3, 11],
      [10, -5, 9],
    ].map(([x, y, r]) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <circle
          r={r}
          fill={more.note}
          stroke={ink.dark}
          strokeWidth={4}
          strokeDasharray="4.500 3"
        />
        <circle
          r={r - 2}
          fill={more.note}
          stroke={ink.dark}
          strokeWidth={1.6}
        />
        <circle r={3} fill={ink.dark} />
      </g>
    ))}
  </g>
)
const STICKERS: readonly { fill: string; at: Point }[] = [
  { fill: more.other, at: [-13, 4] },
  { fill: more.note, at: [14, 6] },
  { fill: more.other, at: [-12, 24] },
  { fill: more.note, at: [15, 26] },
]

function StationsScene({ at, wide }: SceneProps) {
  const t = useWords(words).stations
  const [w, h] = wide ? [640, 300] : [320, 436]
  const bench = wide ? 232 : 392
  // Two blocks of two stations: next to each other, or below each other on a phone.
  const stations: Point[] = wide
    ? [
        [118, 128],
        [236, 128],
        [390, 128],
        [508, 128],
      ]
    : [
        [106, 84],
        [226, 84],
        [106, 272],
        [226, 272],
      ]
  const under = (i: number): Point => [
    stations[i][0],
    stations[i][1] + (wide ? 78 : 62),
  ]
  const sheet: Point = at === 0 ? [33, under(0)[1]] : under(at - 1)
  const boxes: [Point, Point][] = wide
    ? [
        [
          [58, 62],
          [238, 190],
        ],
        [
          [330, 62],
          [238, 190],
        ],
      ]
    : [
        [
          [48, 28],
          [236, 152],
        ],
        [
          [48, 216],
          [236, 152],
        ],
      ]
  return (
    <>
      <Shop w={w} h={h} bench={bench} drawers={false} drying={false} />
      {boxes.map(([[x, y], [bw, bh]], i) => (
        <g key={i}>
          <rect
            x={x}
            y={y}
            width={bw}
            height={bh}
            rx={14}
            fill={ink.panel}
            stroke={ink.lime}
            strokeWidth={2.4}
            strokeDasharray="7 6"
          />
          <Label at={[x + bw / 2, y - 7]} size={14} fill={ink.paper}>
            {t.block(i + 1)}
          </Label>
        </g>
      ))}
      {stations.map((p, i) => (
        <g key={i} transform={at0([p[0], p[1] - (wide ? 6 : 14)])}>
          <Move to={[0, 0]} scale={at === i + 1 ? 1.2 : 1}>
            <circle
              r={29}
              fill={at === i + 1 ? ink.lime : ink.wood}
              stroke={ink.dark}
              strokeWidth={2.2}
            />
            {i % 2 ? (
              <Wheels />
            ) : (
              <g transform="translate(-4 -4)">
                <Glass />
              </g>
            )}
          </Move>
        </g>
      ))}
      {/* Other words' sheets, that only the first kind of station looks at. */}
      {[0, 1].map((k) => (
        <Move
          key={k}
          to={[sheet[0] - 33 - k * 7, sheet[1] - 6 + k * 18]}
          show={at === 1 || at === 3}
          delay={at === 1 || at === 3 ? 500 : 0}
        >
          <rect
            x={-22}
            y={-22}
            width={44}
            height={40}
            rx={2}
            fill={ink.crease}
            stroke={ink.dark}
            strokeWidth={1.6}
          />
          <Label at={[-19, -9]} size={12} fill={ink.dark} anchor="start" mono>
            {k ? "red" : "hat"}
          </Label>
        </Move>
      ))}
      <Move to={sheet} ms={700}>
        <rect
          x={-36}
          y={-34}
          width={72}
          height={76}
          rx={4}
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2}
          transform="scale(.86)"
        />
        <Label at={[0, -11]} size={18} fill={ink.dark} mono>
          cup
        </Label>
        {STICKERS.map((s, i) => (
          <Move
            key={i}
            to={at > i ? s.at : [s.at[0], s.at[1] - 46]}
            show={at > i}
            delay={at === i + 1 ? 800 : 0}
            ease="pop"
          >
            <rect
              x={-10}
              y={-8}
              width={20}
              height={15}
              rx={2}
              fill={s.fill}
              stroke={ink.dark}
              strokeWidth={1.4}
            />
            <path d="M-6-3H6M-6 2H2" stroke={ink.dark} strokeWidth={1.4} />
          </Move>
        ))}
      </Move>
      {wide && (
        <g transform={at0([606, 288])}>
          <Printer look={-1} mood={at === 4 ? "happy" : "calm"} />
        </g>
      )}
    </>
  )
}

// --- Press line ---

const ASKED = ["the", "cup", "is", "what", "color", "?"]
const REPLY = ["it", "is", "blue"]

function PressLineScene({ at, wide }: SceneProps) {
  const t = useWords(words)["press-line"]
  const [w, h] = wide ? [640, 300] : [320, 440]
  const press: Point = wide ? [316, 150] : [160, 212]
  const [pw, ph] = wide ? [120, 150] : [292, 78]
  const bench = wide ? 236 : 384
  // Six words that wait, go through, and are kept behind the press.
  const waits = (i: number): Point =>
    wide
      ? [62 + (i % 3) * 66, 116 + Math.floor(i / 3) * 56]
      : [62 + (i % 3) * 98, 72 + Math.floor(i / 3) * 42]
  const kept = (i: number): Point =>
    wide
      ? [444 + (i % 3) * 62, 78 + Math.floor(i / 3) * 34]
      : [62 + (i % 3) * 98, 300 + Math.floor(i / 3) * 29]
  const out = (i: number): Point =>
    wide ? [420 + i * 66, bench + 20] : [76 + i * 84, bench + 34]
  const written = Math.max(0, at - 1)
  return (
    <>
      <Shop w={w} h={h} bench={bench} drawers={false} drying={false} />
      <rect
        x={wide ? 408 : 12}
        y={wide ? 40 : 270}
        width={wide ? 200 : 296}
        height={wide ? 116 : 98}
        rx={8}
        fill={ink.deep}
      />
      <Label at={wide ? [508, 32] : [66, 264]} size={13.5} fill={ink.paper}>
        {t.kept}
      </Label>
      <g transform={at0(press)}>
        <rect
          x={-pw / 2}
          y={-ph / 2}
          width={pw}
          height={ph}
          rx={10}
          fill={ink.wood}
          stroke={ink.dark}
          strokeWidth={2.4}
        />
        {/* The dark mouth the blocks go through, between two rollers. */}
        <rect
          x={-pw / 2 - 8}
          y={wide ? -32 : -18}
          width={pw + 16}
          height={wide ? 64 : 36}
          rx={8}
          fill={ink.deep}
          stroke={ink.dark}
          strokeWidth={2.4}
        />
        {(wide ? [-36, 0, 36] : [-108, -54, 0, 54, 108]).flatMap((x, i) =>
          [-1, 1].map((side) => (
            <Move
              key={`${x}-${side}`}
              to={[x, side * (wide ? 42 : 25)]}
              turn={at * 180 * side}
              ms={1200}
            >
              <circle
                r={wide ? 16 : 11}
                fill={
                  at === 1 || (at > 1 && i === (wide ? 1 : 2))
                    ? ink.lime
                    : ink.crease
                }
                stroke={ink.dark}
                strokeWidth={2.2}
              />
              <path d={wide ? "M0-10V10" : "M0-6V6"} {...thin} />
            </Move>
          ))
        )}
      </g>
      {ASKED.map((word, i) => (
        <Move
          key={i}
          to={at === 0 ? waits(i) : kept(i)}
          via={at === 1 ? [waits(i), press, kept(i)] : undefined}
          ms={1300}
          scale={at === 0 ? 1 : 0.78}
        >
          <TokenBlock text={word} w={Math.min(60, blockWidth(word))} />
        </Move>
      ))}
      {/* New words are kept too, once they went back in. */}
      {REPLY.slice(0, 2).map((word, i) => (
        <Move
          key={i}
          to={kept(6 + i)}
          show={at > i + 2}
          delay={at === i + 3 ? 1100 : 0}
          scale={0.78}
        >
          <TokenBlock text={word} fill={ink.lime} />
        </Move>
      ))}
      {/* The kept ones get used for every new word. */}
      <Move to={[0, 0]} show={at > 2}>
        <path
          d={wide ? "M424 104Q400 104 384 126" : "M160 268V246"}
          fill="none"
          stroke={ink.lime}
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray="1 8"
        />
        <path
          d={wide ? "M396 124 383 128 384 114" : "M152 253 160 244 168 253"}
          fill="none"
          stroke={ink.lime}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Move>
      {REPLY.map((word, i) => {
        const here = written > i
        const now = at === i + 2
        return (
          <g key={i}>
            <Move
              to={here ? out(i) : press}
              via={now ? hop(press, out(i), 10) : undefined}
              show={here}
              delay={now ? (i ? 900 : 200) : 0}
              ms={700}
            >
              <TokenBlock text={word} fill={ink.lime} />
            </Move>
            {/* The word before it is the only one that goes back in. */}
            <Move
              to={press}
              show={false}
              via={now && i ? hop(out(i - 1), press, 40) : undefined}
              ms={800}
            >
              <g transform="scale(.8)">
                <TokenBlock text={REPLY[Math.max(0, i - 1)]} fill={ink.lime} />
              </g>
            </Move>
          </g>
        )
      })}
      <Move
        to={wide ? [316, 34] : [160, 140]}
        show={at > 0}
        delay={at > 0 ? 200 : 0}
      >
        {t.goes.map((said, i) => (
          <Move key={i} to={[0, 0]} show={at === i + 1} ms={0}>
            <rect
              x={wide ? -72 : -104}
              y={-18}
              width={wide ? 144 : 208}
              height={30}
              rx={10}
              fill={ink.paper}
            />
            <Label at={[0, 3]} size={14.5} fill={ink.dark}>
              {said}
            </Label>
          </Move>
        ))}
      </Move>
      {wide && (
        <g transform={at0([92, 290])}>
          <Printer look={1} mood={at === 4 ? "happy" : "calm"} />
        </g>
      )}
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

export const Cabinet = figure(CabinetScene, 410, 300, (t) => t.cabinet)
export const Cover = figure(CoverScene, 388, 276, (t) => t.cover)
export const Bag = figure(BagScene, 436, 316, (t) => t.bag)
export const Stations = figure(StationsScene, 436, 300, (t) => t.stations)
export const PressLine = figure(
  PressLineScene,
  440,
  300,
  (t) => t["press-line"]
)
