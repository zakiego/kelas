import type { ReactNode } from "react"
import { useLang } from "@/i18n"
import { words } from "./figures/words/studio-speed"
import { Badge, Label, Move, SceneFigure, type SceneProps } from "./scene-kit"
import { Apple, at0, Attic, Duck, Framed, ink, Says } from "./studio-world"

// The scenes of React Advanced. The same attic as Basic, see studio-world.tsx.

const useWords = () => words[useLang()]

// --- A draw: a sketch first, and then only what's different ---

const Cup = () => (
  <>
    <path
      d="M9-6q10-2 9 6T7 7"
      fill="none"
      stroke={ink.leaf}
      strokeWidth={3.4}
    />
    <path d="M-10-10h20l-3 19q-7 3-14 0Z" fill={ink.leaf} />
  </>
)
const Flower = () => (
  <>
    <path d="M0 16V-6" stroke={ink.leaf} strokeWidth={3} />
    {[0, 72, 144, 216, 288].map((a) => (
      <circle
        key={a}
        cx={Math.round(Math.sin((a * Math.PI) / 180) * 70) / 10}
        cy={-12 - Math.round(Math.cos((a * Math.PI) / 180) * 70) / 10}
        r={5}
        fill={ink.beret}
      />
    ))}
    <circle cy={-12} r={4} fill={ink.gold} />
  </>
)

const Table = ({
  apples,
  sketch,
  delay = 0,
}: {
  apples: number
  sketch?: boolean
  delay?: number
}) => (
  <g opacity={sketch ? 0.85 : 1}>
    <rect width={96} height={74} fill={sketch ? ink.white : ink.paper} />
    <rect y={50} width={96} height={24} fill={sketch ? ink.rule : ink.cloth} />
    <g transform="translate(15 42)">
      <Cup />
    </g>
    <g transform="translate(36 42)">
      <Apple />
    </g>
    <Move to={[59, 42]} show={apples > 1} delay={delay} ease="pop">
      <Apple />
    </Move>
    <g transform="translate(84 36)">
      <Flower />
    </g>
  </g>
)

function CompareScene({ at, wide }: SceneProps) {
  const t = useWords().compare
  const w = wide ? 540 : 320
  const floor = wide ? 200 : 262
  const size = wide ? 1.35 : 1.15
  const [frame, sheet] = wide
    ? ([
        [346, 26],
        [150, 30],
      ] as const)
    : ([
        [172, 14],
        [16, 20],
      ] as const)
  const circle = (delay: number) => (
    <Move to={[59, 41]} show={at === 1} delay={delay} ease="pop">
      <circle r={21} fill="none" stroke={ink.balloon} strokeWidth={4} />
    </Move>
  )
  return (
    <>
      <Attic w={w} h={wide ? 240 : 298} floor={floor} />
      <g transform={`${at0(frame)} scale(${size})`}>
        <Framed>
          <Table apples={at === 2 ? 2 : 1} delay={at === 2 ? 700 : 0} />
          {circle(500)}
        </Framed>
      </g>
      {/* The new description, on paper. */}
      <Move to={sheet} show={at < 2} turn={-2}>
        <g transform={`scale(${size})`}>
          <rect
            x={-5}
            y={-5}
            width={106}
            height={84}
            fill={ink.white}
            stroke={ink.dark}
            strokeWidth={1.8}
          />
          <Table apples={2} sketch />
          {circle(300)}
        </g>
      </Move>
      <Move
        to={
          at === 2
            ? [wide ? 292 : 118, floor + 14]
            : [wide ? 74 : 62, floor + 14]
        }
      >
        <Duck brush={at === 2 ? 20 : 0} />
      </Move>
      <Move
        to={wide ? [278, floor - 82] : [104, floor - 82]}
        show={at === 2}
        delay={at === 2 ? 1000 : 0}
        ease="pop"
      >
        <Says w={108} side={-30}>
          <Label at={[0, 5]} size={13} fill={ink.dark}>
            {t.one}
          </Label>
        </Says>
      </Move>
    </>
  )
}
export function CompareFigure() {
  return (
    <SceneFigure
      scene={CompareScene}
      narrow={[320, 298]}
      wide={[540, 240]}
      text={useWords().compare}
    />
  )
}

// --- What's urgent goes first ---

// Three by five tiles for a letter.
const LETTERS = {
  t: "010111010010011",
  e: "111101111100111",
  a: "110001111101111",
}
const COLS = 13
const ROWS = 7
// The big slow painting: the word in tiles, done one by one. `rows` is how far it got.
const Mural = ({
  word,
  rows,
  color,
  size,
}: {
  word: string
  rows: number
  color: string
  size: number
}) => {
  const on = new Set(
    [...word].flatMap((letter, n) =>
      [...LETTERS[letter as keyof typeof LETTERS]].flatMap((bit, i) =>
        bit === "1" ? [`${1 + n * 4 + (i % 3)} ${1 + Math.floor(i / 3)}`] : []
      )
    )
  )
  return Array.from({ length: COLS * ROWS }, (_, i) => {
    const row = Math.floor(i / COLS)
    const done = row < rows
    const tile = on.has(`${i % COLS} ${row}`)
    return (
      <rect
        key={i}
        x={(i % COLS) * size}
        y={row * size}
        width={size - 1.5}
        height={size - 1.5}
        rx={2}
        fill={done ? (tile ? color : ink.rule) : ink.paper}
        style={{ transition: `fill 0s ${done ? 300 + i * 14 : 0}ms` }}
        className="motion-reduce:delay-0!"
      />
    )
  })
}

function FirstScene({ at, wide }: SceneProps) {
  const w = wide ? 540 : 320
  const floor = wide ? 200 : 268
  const tile = wide ? 18 : 17
  const mural = wide ? [292, 26] : [84, 78]
  return (
    <>
      <Attic w={w} h={wide ? 240 : 304} floor={floor} />
      {/* The field: small, and quick to paint. */}
      <g transform={at0(wide ? [30, 30] : [84, 14])}>
        <rect width={wide ? 150 : 221} height={48} rx={8} fill={ink.gold} />
        <rect
          x={6}
          y={6}
          width={(wide ? 150 : 221) - 12}
          height={36}
          rx={4}
          fill={ink.white}
        />
        <Label at={[20, 31]} size={21} fill={ink.dark} anchor="start" mono>
          {at === 0 ? "te" : "tea"}
        </Label>
        <rect
          x={at === 0 ? 47 : 60}
          y={13}
          width={2.5}
          height={22}
          fill={ink.balloon}
        />
      </g>
      <g transform={at0(mural as [number, number])}>
        <rect
          x={-7}
          y={-7}
          width={tile * COLS + 12.5}
          height={tile * ROWS + 12.5}
          rx={4}
          fill={ink.wood}
        />
        {at < 2 ? (
          <Mural
            word="te"
            rows={at === 0 ? 4 : 0}
            color={ink.shell}
            size={tile}
          />
        ) : (
          <Mural word="tea" rows={ROWS} color={ink.leaf} size={tile} />
        )}
      </g>
      <Move to={[wide ? (at === 1 ? 70 : 226) : 32, floor + 16]} ms={350}>
        <Duck brush={at === 1 ? 24 : 8} />
      </Move>
    </>
  )
}
export function FirstFigure() {
  return (
    <SceneFigure
      scene={FirstScene}
      narrow={[320, 304]}
      wide={[540, 240]}
      text={useWords().first}
    />
  )
}

// --- Drawn twice: the page from the server and the one made here ---

const Morning = () => (
  <>
    <rect width={96} height={74} fill="oklch(0.86 0.07 220)" />
    <circle cx={70} cy={24} r={12} fill={ink.shine} />
    <path d="M0 74V54q24-14 48 0t48 0v20Z" fill={ink.leaf} />
  </>
)
const Night = () => (
  <>
    <rect width={96} height={74} fill="oklch(0.36 0.07 272)" />
    <path d="M74 12a13 13 0 1 0 9 21 11 11 0 0 1-9-21Z" fill={ink.shine} />
    <circle cx={22} cy={18} r={1.8} fill={ink.white} />
    <circle cx={42} cy={30} r={1.8} fill={ink.white} />
    <path d="M0 74V54q24-14 48 0t48 0v20Z" fill="oklch(0.42 0.07 160)" />
  </>
)

const Sheet = ({ children }: { children: ReactNode }) => (
  <>
    <rect
      x={-5}
      y={-5}
      width={106}
      height={84}
      fill={ink.white}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    {children}
  </>
)

function TwiceScene({ at, wide }: SceneProps) {
  const t = useWords().twice
  const w = wide ? 540 : 320
  const floor = wide ? 200 : 272
  const size = wide ? 1.35 : 1.2
  const frame = wide ? [96, 30] : [20, 14]
  const own = wide ? [324, 34] : [168, 74]
  const together = [frame[0] + 8 * size, frame[1] + 8 * size]
  const wrong = at > 2
  return (
    <>
      <Attic w={w} h={wide ? 240 : 308} floor={floor} />
      <g transform={`${at0(frame as [number, number])} scale(${size})`}>
        <Framed>
          <Morning />
          <Move to={[0, 0]} show={at === 4} delay={at === 4 ? 500 : 0}>
            <Night />
          </Move>
        </Framed>
      </g>
      <Move
        to={(at === 2 ? together : own) as [number, number]}
        show={at > 0 && at < 4}
        delay={at === 1 || at === 3 ? 200 : 0}
      >
        <g transform={`scale(${size})`}>
          <Sheet>{wrong ? <Night /> : <Morning />}</Sheet>
        </g>
      </Move>
      {/* It came in the post, from the server. */}
      <g transform={`${at0(frame as [number, number])} scale(${size})`}>
        <Move to={[96, 6]} show={at < 4} turn={8}>
          <rect
            x={-13}
            y={-15}
            width={26}
            height={30}
            fill={ink.white}
            stroke={ink.dark}
            strokeWidth={1.4}
            strokeDasharray="3 2"
          />
          <rect x={-8} y={-10} width={16} height={20} fill={ink.beret} />
        </Move>
      </g>
      <Move
        to={wide ? [288, 88] : [160, 64]}
        show={at === 2 || at === 3}
        delay={at === 2 || at === 3 ? 700 : 0}
        ease="pop"
        scale={1.25}
      >
        <Badge
          kind={at === 3 ? "different" : "yes"}
          fill={at === 3 ? ink.apple : ink.leaf}
          line={ink.white}
        />
      </Move>
      <g transform={at0(wide ? [488, floor + 16] : [62, floor + 16])}>
        <Duck left={wide} brush={at === 1 || at === 4 ? 18 : 0} />
      </g>
      <Move
        to={wide ? [476, floor - 80] : [76, floor - 80]}
        show={at === 4}
        delay={at === 4 ? 700 : 0}
        ease="pop"
      >
        <Says w={122} side={wide ? -14 : 40}>
          <Label at={[0, 5]} size={13} fill={ink.dark}>
            {t.again}
          </Label>
        </Says>
      </Move>
    </>
  )
}
export function TwiceFigure() {
  return (
    <SceneFigure
      scene={TwiceScene}
      narrow={[320, 308]}
      wide={[540, 240]}
      text={useWords().twice}
    />
  )
}
