import { useWords } from "@/i18n"
import { words } from "./figures/words/shelves"
import {
  Critter,
  Jar,
  jar,
  NameTag,
  Room,
  Shelf,
  Table,
  type Things,
} from "./jar-world"
import {
  Badge,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The Git scenes for working together, in the same workshop. The server is a shelf in a
// tower on the hill, and Budi is a hedgehog with a shelf of his own.

const WIDE = [640, 270] as const
const NARROW = [320, 300] as const
const sizeOf = (wide: boolean) => (wide ? WIDE : NARROW)
const at0 = ([x, y]: Point) => `translate(${x} ${y})`

const Dots = ({ from, to }: { from: Point; to: Point }) => (
  <path
    d={`M${from.join(" ")}L${to.join(" ")}`}
    stroke={jar.deep}
    strokeWidth={3}
    strokeDasharray="2 7"
    strokeLinecap="round"
  />
)

// --- Two shelves: origin/main is a note about the last time you looked ---

// How far the second shelf is under the first on a phone.
const DROP = 84
const OLD: Things = { roof: jar.blue }
const NEW: Things = { roof: jar.blue, tree: true }

const Tower = ({ h }: { h: number }) => (
  <>
    <rect
      x={-70}
      y={-h}
      width={140}
      height={h}
      fill={jar.light}
      stroke={jar.deep}
      strokeWidth={3}
    />
    <path
      d={`M-82 ${-h}L0 ${-h - 34}L82 ${-h}Z`}
      fill={jar.gray}
      stroke={jar.deep}
      strokeWidth={3}
      strokeLinejoin="round"
    />
  </>
)

function ShelvesScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 22
  const s = wide ? 0.72 : 0.6
  // Budi on the left, the server in the middle, you on the right.
  const budi: Point = wide ? [104, 112] : [52, 76]
  const server: Point = wide ? [320, 152] : [160, 186]
  const mine: Point = wide ? [536, 112] : [266, 76]
  const place = ([x, y]: Point, n: 0 | 1): Point =>
    wide ? [x + (n ? 38 : -38), y] : [x, y + (n ? DROP : 0)]
  const pushed = at > 0
  const fetched = at > 1
  const merged = at > 2
  const shelfW = wide ? 158 : 84
  const shelves = (p: Point) => (wide ? [p] : [p, [p[0], p[1] + DROP] as const])
  const tag = place(mine, merged ? 1 : 0)
  const note = place(mine, fetched ? 1 : 0)
  return (
    <>
      <Room w={w} h={h} floor={floor} />
      <g transform={at0([server[0], floor])}>
        <g transform={`scale(${wide ? 1.2 : 0.74} ${wide ? 1.2 : 1})`}>
          <Tower h={wide ? 150 : 236} />
        </g>
      </g>
      {[
        budi,
        wide ? server : ([server[0], server[1] - DROP] as const),
        mine,
      ].map((p, i) =>
        shelves(p).map((q, j) => (
          <g key={`${i}${j}`} transform={at0(q)}>
            <Shelf w={shelfW} />
          </g>
        ))
      )}
      {/* Everybody has the first two. */}
      {[
        budi,
        wide ? server : ([server[0], server[1] - DROP] as Point),
        mine,
      ].map((p, i) => (
        <g key={i} transform={at0(place(p, 0))}>
          <g transform={`scale(${s})`}>
            <Jar n={1} {...OLD} />
          </g>
        </g>
      ))}
      <g transform={at0(place(budi, 1))}>
        <g transform={`scale(${s})`}>
          <Jar n={2} {...NEW} />
        </g>
      </g>
      <Move
        to={
          pushed
            ? place(wide ? server : [server[0], server[1] - DROP], 1)
            : place(budi, 1)
        }
        scale={s}
        show={pushed}
        ms={900}
      >
        <Jar n={2} {...NEW} />
      </Move>
      <Move
        to={
          fetched
            ? place(mine, 1)
            : place(wide ? server : [server[0], server[1] - DROP], 1)
        }
        scale={s}
        show={fetched}
        ms={900}
      >
        <Jar n={2} {...NEW} />
      </Move>
      <Move to={[tag[0], tag[1] + 7]} ms={500}>
        <g transform={`scale(${wide ? 0.92 : 0.8})`}>
          <NameTag name="main" here />
        </g>
      </Move>
      <Move
        to={[
          note[0] + (wide && fetched && !merged ? 10 : 0),
          note[1] + (fetched && !merged ? 7 : wide ? 36 : 30),
        ]}
        ms={500}
      >
        <g transform={`scale(${wide ? 0.86 : 0.66})`}>
          <NameTag name="origin/main" color={jar.glass} />
        </g>
      </Move>
      <Move to={[wide ? 60 : 34, floor]} scale={wide ? 0.95 : 0.78}>
        <Critter who="hedgehog" mood="happy" arm={at === 1 ? -110 : -30} />
      </Move>
      <Move to={[wide ? 584 : 286, floor]} scale={wide ? 0.95 : 0.78}>
        <Critter
          flip
          mood={merged ? "happy" : "calm"}
          arm={at > 1 ? -110 : -30}
        />
      </Move>
    </>
  )
}

// --- Undo: a step back on your own shelf, or one more jar for everybody ---

function UndoScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 22
  const s = wide ? 0.86 : 0.68
  const xs = wide ? [196, 306, 416, 526] : [54, 126, 198, 270]
  const top = wide ? 92 : 100
  const low = wide ? 220 : 236
  const good: Things = { roof: jar.blue }
  const bad: Things = { roof: jar.blue, fallen: true }
  const names: Point = [wide ? 66 : 276, 0]
  const rows = [
    { y: top, who: "squirrel" as const },
    { y: low, who: "hedgehog" as const },
  ]
  const reverted = at > 2
  return (
    <>
      <Room w={w} h={h} floor={floor} />
      {rows.map(({ y, who }, i) => (
        <g key={who}>
          <g transform={at0([wide ? 374 : 162, y])}>
            <Shelf w={wide ? 460 : 306} />
          </g>
          <g
            transform={`translate(${names[0]} ${y + (wide ? 14 : -4)}) scale(${wide ? 0.86 : 0.7})`}
          >
            <Critter
              who={who}
              flip={!wide}
              mood={
                at === 1 && i === 1
                  ? "oh"
                  : at === 0
                    ? "sad"
                    : at > 2
                      ? "happy"
                      : "calm"
              }
              arm={at === i + 1 ? -100 : -30}
            />
          </g>
          {[good, bad].map((things, n) => (
            <Move
              key={n}
              to={[xs[n], y]}
              scale={s}
              show={!(at === 1 && i === 0 && n === 1)}
            >
              <Jar n={n + 1} {...things} />
            </Move>
          ))}
        </g>
      ))}
      {/* After a reset the two shelves say different things. */}
      <Move
        to={[xs[1], (top + low) / 2 - (wide ? 32 : 26)]}
        show={at === 1}
        delay={400}
        ease="pop"
      >
        <Badge kind="different" fill={jar.red} line={jar.paper} />
      </Move>
      {rows.map(({ y }, i) => (
        <Move
          key={i}
          to={at > i + 1 || (at === 2 && i === 0) ? [xs[2], y] : [xs[2], top]}
          scale={s}
          show={i ? reverted : at > 1}
          ms={800}
        >
          <Jar n={3} {...good} />
        </Move>
      ))}
      <Move
        to={[xs[2] + (wide ? 74 : 56), (top + low) / 2 - (wide ? 24 : 26)]}
        show={reverted}
        delay={600}
        ease="pop"
      >
        <Badge kind="yes" fill={jar.green} line={jar.paper} />
      </Move>
      {at === 2 && (
        <g
          fill="none"
          stroke={jar.dark}
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d={`M${xs[0] + 6} ${top - 88 * s}Q${(xs[0] + xs[2]) / 2} ${top - 88 * s - (wide ? 18 : 22)} ${xs[2] - 14} ${top - 88 * s}`}
            strokeDasharray="2 6"
          />
          <path
            d={`M${xs[2] - 24} ${top - 88 * s - 9}L${xs[2] - 13} ${top - 88 * s}L${xs[2] - 26} ${top - 88 * s + 4}`}
          />
        </g>
      )}
    </>
  )
}

// --- Rebuild: a rebase makes copies, and the old ones stay behind ---

function RebuildScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 20
  const s = wide ? 0.8 : 0.56
  const top = wide ? 84 : 92
  const low = wide ? 208 : 214
  const xs = wide ? [76, 192, 316, 440, 564] : [34, 97, 160, 223, 286]
  const main: Things = { roof: jar.blue }
  const done = at > 2
  const copy = (n: number): Point => [xs[2 + n], top]
  const old = (n: number): Point => [xs[1 + n], low]
  const own: Things[] = [{ cake: true }, { cake: true, bench: true }]
  return (
    <>
      <Room w={w} h={h} floor={floor} />
      <g transform={at0([w / 2, top])}>
        <Shelf w={wide ? 616 : 314} />
      </g>
      <g transform={at0([(xs[1] + xs[2]) / 2, low])}>
        <Shelf w={wide ? 250 : 142} />
      </g>
      <Dots from={[xs[0] + 40 * s, top - 30]} to={[xs[1] - 44 * s, top - 30]} />
      <Dots from={[xs[0] + 14, top + 14]} to={[xs[1] - 48 * s, low - 34]} />
      <Dots from={[xs[1] + 44 * s, low - 30]} to={[xs[2] - 44 * s, low - 30]} />
      {[1, 2].map((n) => (
        <Move key={n} to={[0, 0]} show={at >= n} delay={700}>
          <Dots
            from={[xs[n] + 44 * s, top - 30]}
            to={[xs[n + 1] - 44 * s, top - 30]}
          />
        </Move>
      ))}
      <g transform={at0([xs[0], top])}>
        <g transform={`scale(${s})`}>
          <Jar n={1} />
        </g>
      </g>
      <g transform={at0([xs[1], top])}>
        <g transform={`scale(${s})`}>
          <Jar n={2} {...main} />
        </g>
      </g>
      {own.map((things, n) => (
        <g key={n} transform={at0(old(n))} opacity={done ? 0.62 : 1}>
          <g transform={`scale(${s})`}>
            <Jar n={n ? "B" : "A"} {...things} dusty={done} />
          </g>
        </g>
      ))}
      {own.map((things, n) => (
        <Move
          key={n}
          to={at > n ? copy(n) : old(n)}
          scale={s}
          show={at > n}
          ms={900}
        >
          <Jar n={n ? "B'" : "A'"} {...main} {...things} />
        </Move>
      ))}
      <Move to={[xs[1], top + 7]}>
        <g transform={`scale(${wide ? 0.95 : 0.8})`}>
          <NameTag name="main" />
        </g>
      </Move>
      <Move to={done ? [copy(1)[0], top + 7] : [old(1)[0], low + 7]} ms={900}>
        <g transform={`scale(${wide ? 0.95 : 0.8})`}>
          <NameTag name="cakes" here />
        </g>
      </Move>
      <Move to={[wide ? 566 : 276, floor]} scale={wide ? 1 : 0.82}>
        <Critter
          flip
          mood={done ? "happy" : "calm"}
          arm={at === 1 || at === 2 ? -125 : -40}
        />
      </Move>
    </>
  )
}

// --- Diary: a jar without a tag is still on the shelf, and the diary knows where ---

const PAGE = ["3", "2", "1"]
function DiaryScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 22
  const s = wide ? 0.95 : 0.78
  const y = wide ? 104 : 104
  const xs = wide ? [104, 240, 376] : [54, 150, 246]
  const book: Point = wide ? [540, 168] : [232, 242]
  const gone = at > 0
  const back = at > 2
  return (
    <>
      <Room w={w} h={h} floor={floor} />
      <g transform={at0([xs[1], y])}>
        <Shelf w={wide ? 400 : 300} />
      </g>
      <Dots from={[xs[0] + 48 * s, y - 34]} to={[xs[1] - 48 * s, y - 34]} />
      <Dots from={[xs[1] + 48 * s, y - 34]} to={[xs[2] - 48 * s, y - 34]} />
      {xs.map((x, i) => (
        <g key={i} transform={at0([x, y])}>
          <g
            transform={`scale(${s})`}
            opacity={i === 2 && gone && !back ? 0.62 : 1}
          >
            <Jar
              n={i + 1}
              roof={i ? jar.blue : undefined}
              cake={i === 2}
              dusty={i === 2 && gone && !back}
            />
          </g>
        </g>
      ))}
      <Move to={[xs[1], y + 7]}>
        <NameTag name="main" here />
      </Move>
      {/* The tag falls off, and later there's a new one. */}
      <Move
        to={gone && !back ? [wide ? 344 : 128, floor - 20] : [xs[2], y + 7]}
        turn={gone && !back ? 24 : 0}
        ms={700}
      >
        <NameTag name="cakes" />
      </Move>
      {wide && (
        <g transform={at0([book[0], floor - 40])}>
          <Table w={150} h={40} />
        </g>
      )}
      <Move to={book} scale={wide ? 1.12 : 1}>
        <path
          d="M0-34Q-26-44-56-36V34Q-26 26 0 36Q26 26 56 34V-36Q26-44 0-34Z"
          fill={jar.paper}
          stroke={jar.dark}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <path d="M0-34V36" stroke={jar.dark} strokeWidth={2} />
        {PAGE.map((n, i) => {
          const line = -20 + i * 19
          const hit = i === 0
          return (
            <g key={n}>
              <Move to={[28, line - 1]} show={at > 1 && hit}>
                <rect
                  x={-23}
                  y={-10}
                  width={46}
                  height={19}
                  rx={5}
                  fill={jar.gold}
                />
              </Move>
              <circle
                cx={15}
                cy={line}
                r={7.5}
                fill={jar.paper}
                stroke={jar.deep}
                strokeWidth={1.6}
              />
              <Label at={[15, line + 4]} size={10.5} fill={jar.dark} mono>
                {n}
              </Label>
              <path
                d={`M28 ${line}H${i === 1 ? 44 : 48}`}
                stroke={jar.gray}
                strokeWidth={3}
                strokeLinecap="round"
              />
              <path
                d={`M-46 ${line}H${-14 - i * 6}`}
                stroke={jar.gray}
                strokeWidth={3}
                strokeLinecap="round"
              />
            </g>
          )
        })}
      </Move>
      <Move to={[wide ? 432 : 56, floor]} scale={wide ? 1.05 : 0.9}>
        <Critter
          mood={at === 1 ? "oh" : back ? "happy" : "calm"}
          arm={at === 2 ? -88 : at === 3 ? -130 : -25}
        />
      </Move>
    </>
  )
}

const sizes = { narrow: NARROW, wide: WIDE }

export function ShelvesFigure() {
  return (
    <SceneFigure
      scene={ShelvesScene}
      {...sizes}
      text={useWords(words).shelves}
    />
  )
}
export function UndoFigure() {
  return (
    <SceneFigure scene={UndoScene} {...sizes} text={useWords(words).undo} />
  )
}
export function RebuildFigure() {
  return (
    <SceneFigure
      scene={RebuildScene}
      {...sizes}
      text={useWords(words).rebuild}
    />
  )
}
export function DiaryFigure() {
  return (
    <SceneFigure scene={DiaryScene} {...sizes} text={useWords(words).diary} />
  )
}
