import { useWords } from "@/i18n"
import { words } from "./figures/words/harbor-crates"
import { Boat, Board, Crate, Harbor, ink, Pelican, Strip } from "./harbor-world"
import {
  hop,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The harbor scenes of Go Intermediate: frames in front of crates, a quay that's full, a
// rope to a boat, and a ring for any boat with a hook.

const STEP = 50

// A frame someone looks through, around crates from slot `from`, `n` long. Its name
// hangs above or below it.
const Frame = ({
  from,
  n,
  name,
  color,
  pad,
  below,
}: {
  from: number
  n: number
  name: string
  color: string
  pad: number
  below?: boolean
}) => {
  const x = from * STEP - STEP / 2 - pad + 2
  const width = n * STEP + pad * 2 - 4
  return (
    <>
      <rect
        x={x}
        y={-22 - pad}
        height={44 + pad * 2}
        width={width}
        rx={6}
        fill="none"
        stroke={ink.dark}
        strokeWidth={7.5}
        style={{ transition: "width 500ms ease" }}
      />
      <rect
        x={x}
        y={-22 - pad}
        height={44 + pad * 2}
        width={width}
        rx={6}
        fill="none"
        stroke={color}
        strokeWidth={4.5}
        style={{ transition: "width 500ms ease" }}
      />
      <g transform={`translate(${x + 40} ${below ? 36 + pad : -36 - pad})`}>
        <Board w={name.length * 9 + 18} fill={color}>
          {name}
        </Board>
      </g>
    </>
  )
}

// --- Two frames in front of one row ---

const PAINTS = [ink.red, ink.blue, ink.green, ink.gray]

function FramesScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 340] : [320, 474]
  const quay = wide ? 92 : 116
  const row: Point = wide ? [112, 176] : [106, 206]
  const own: Point = wide ? [404, 264] : [106, 366]
  const cloned = at > 2
  const colors = PAINTS.map((c, i) => (i === 1 && at > 1 ? ink.gold : c))
  const spots: Point[] = [
    [w - 60, quay + 34],
    [w - 60, quay + 34],
    [row[0] - 76, row[1] + 32],
    wide ? [328, 300] : [30, row[1] + 90],
    [own[0] - 76, own[1] + 32],
  ]
  const bird = spots[at]

  const code = [
    "crates := []string{ ... }",
    "two := crates[1:3]",
    'two[0] = "gold"',
    "mine := slices.Clone(crates)",
    'mine[0] = "pink"',
  ][at]

  return (
    <>
      <Harbor w={w} h={h} quay={quay} ship={0.5} />
      <Move to={wide ? [480, 160] : [160, h - 28]} key={code} delay={100}>
        <Strip w={wide ? 270 : 280} lines={[code]} />
      </Move>
      {colors.map((c, i) => (
        <g key={i} transform={`translate(${row[0] + i * STEP} ${row[1]})`}>
          <Crate paint={c} />
        </g>
      ))}
      <g transform={`translate(${row.join()})`}>
        <Frame from={0} n={4} name="crates" color={ink.night} pad={9} />
      </g>
      <Move to={at > 0 ? row : [row[0], row[1] + 46]} show={at > 0} ms={600}>
        <Frame from={1} n={2} name="two" color={ink.beak} pad={1} below />
      </Move>
      {PAINTS.map((_, i) => {
        const from: Point = [row[0] + i * STEP, row[1]]
        const to: Point = [own[0] + i * STEP, own[1]]
        return (
          <Move
            key={i}
            to={cloned ? to : from}
            show={cloned}
            ms={650}
            delay={at === 3 ? i * 90 : 0}
          >
            <Crate paint={i === 0 && at > 3 ? ink.pink : colors[i]} />
          </Move>
        )
      })}
      <Move to={own} show={cloned} delay={at === 3 ? 700 : 0}>
        <Frame from={0} n={4} name="mine" color={ink.green} pad={9} />
      </Move>
      <Move to={bird} ms={700}>
        <Pelican
          cap={ink.red}
          left={at < 2}
          holds={
            at === 2 || at === 4 ? (
              // Long enough for the second crate, when that's the one.
              <g transform={`rotate(${at === 2 ? -76 : -52})`}>
                <path
                  d={`M0 -4V${at === 2 ? 56 : 14}`}
                  stroke={ink.dark}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                />
                <path
                  d={`M0 -4V${at === 2 ? 56 : 14}`}
                  stroke={ink.wood}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
                <rect
                  x={-8}
                  y={at === 2 ? 54 : 12}
                  width={16}
                  height={11}
                  rx={2}
                  fill={at === 2 ? ink.gold : ink.pink}
                  stroke={ink.dark}
                  strokeWidth={1.8}
                />
              </g>
            ) : undefined
          }
        />
      </Move>
    </>
  )
}

// --- The quay is full ---

function NewQuayScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 330] : [380, 430]
  const old: Point = wide ? [70, 130] : [64, 118]
  const fresh: Point = wide ? [300, 246] : [64, 318]
  const moved = at > 1
  const first = at > 2 ? 99 : 1
  const Quay = ({ n, name }: { n: number; name: string }) => (
    <>
      <path
        d={`M${-STEP / 2 - 5} 19H${n * STEP - STEP / 2 + 5}V48H${-STEP / 2 - 5}Z`}
        fill={ink.quay}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      <path
        d={Array.from({ length: n }, (_, i) =>
          i ? `M${i * STEP - STEP / 2} 20V47` : ""
        ).join("")}
        stroke={ink.edge}
        strokeWidth={2}
      />
      {/* A place nobody uses yet. */}
      {Array.from({ length: n }, (_, i) => (
        <rect
          key={i}
          x={i * STEP - 18}
          y={-16}
          width={36}
          height={32}
          rx={3}
          fill="none"
          stroke={ink.paper}
          strokeWidth={2}
          strokeDasharray="4 5"
          opacity={0.8}
        />
      ))}
      {Array.from({ length: n }, (_, i) => (
        <path
          key={i}
          d={`M${i * STEP - 15} 48V66M${i * STEP + 15} 48V66`}
          stroke={ink.plank}
          strokeWidth={5}
        />
      ))}
      <title>{name}</title>
    </>
  )

  return (
    <>
      <rect width={w} height={h} fill={ink.sea} />
      <path
        d={Array.from(
          { length: Math.ceil(w / 90) * 5 },
          (_, i) =>
            `M${(i % 8) * 90 + (i % 3) * 30} ${26 + Math.floor(i / 8) * 74 + (i % 2) * 28}q8-6 16 0t16 0`
        ).join("")}
        fill="none"
        stroke={ink.wave}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <g transform={`translate(${old.join()})`}>
        <Quay n={3} name="old" />
      </g>
      <Move to={fresh} show={moved} ms={500}>
        <Quay n={6} name="new" />
      </Move>
      {[1, 2, 3].map((n, i) => (
        <g key={n} transform={`translate(${old[0] + i * STEP} ${old[1]})`}>
          <Crate name={n} />
        </g>
      ))}
      {[1, 2, 3].map((n, i) => {
        const from: Point = [old[0] + i * STEP, old[1]]
        const to: Point = [fresh[0] + i * STEP, fresh[1]]
        return (
          <Move
            key={n}
            to={moved ? to : from}
            via={at === 2 ? hop(from, to, 40) : undefined}
            show={moved}
            ms={750}
            delay={at === 2 ? 350 + i * 130 : 0}
          >
            <Crate
              name={i ? n : first}
              paint={!i && at > 2 ? ink.gold : undefined}
            />
          </Move>
        )
      })}
      <Move
        to={[fresh[0] + 4 * STEP, fresh[1] - (at > 3 ? 0 : 40)]}
        show={at > 3}
        ms={500}
      >
        <Crate name={5} />
      </Move>
      <g transform={`translate(${old.join()})`}>
        <Frame from={0} n={3} name="list" color={ink.night} pad={4} />
      </g>
      <Move to={fresh} show={moved} delay={at === 2 ? 1000 : 0}>
        <Frame
          from={0}
          n={at > 3 ? 5 : 4}
          name="more"
          color={ink.beak}
          pad={4}
        />
      </Move>
      <Move
        to={
          at === 1
            ? [old[0] + 3 * STEP + 8, old[1] + 48]
            : wide
              ? [w - 60, 118]
              : [w - 72, 92 + (at > 1 ? 40 : 0)]
        }
        ms={600}
      >
        {at === 1 && (
          <rect x={-22} y={0} width={56} height={9} rx={3} fill={ink.plank} />
        )}
        {at !== 1 && <path d="M-32 0H34L24 16H-24Z" fill={ink.plank} />}
        <Pelican
          cap={ink.blue}
          mood={at === 1 ? "oh" : "calm"}
          left={at !== 1}
        />
      </Move>
      {/* The one that has to be added. */}
      <Move
        to={
          moved
            ? [fresh[0] + 3 * STEP, fresh[1]]
            : [old[0] + 3 * STEP + 66, old[1] + 14]
        }
        show={at > 0}
        ms={650}
        delay={at === 2 ? 800 : 0}
      >
        <Crate name={4} />
      </Move>
      <Move to={wide ? [134, 290] : [w / 2, h - 24]} show={at > 0} key={at}>
        <Strip
          w={wide ? 236 : 250}
          lines={[
            [
              "",
              "more := append(list, 4)",
              "more := append(list, 4)",
              "more[0] = 99",
              "more = append(more, 5)",
            ][at],
          ]}
        />
      </Move>
    </>
  )
}

// --- A copy of the boat, or a rope to it ---

function RopeScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 300] : [320, 410]
  const water = wide ? 150 : 164
  const real: Point = wide ? [500, water + 18] : [238, water + 6]
  const copy: Point = wide ? [270, water + 18] : [96, water + 40]
  const quay = wide ? 214 : 266
  const bird: Point = wide ? [150, quay + 52] : [76, quay + 66]
  const tied = at > 2
  const tip: Point = [bird[0] + 58, bird[1] - 50]
  const hook: Point = [real[0] - 46, real[1] - 16]
  return (
    <>
      <Harbor w={w} h={h} quay={quay} ship={wide ? 0.16 : 0.2} />
      <rect y={water - 6} width={w} height={quay - water + 6} fill={ink.sea} />
      <path
        d={Array.from(
          { length: Math.ceil(w / 80) },
          (_, i) => `M${i * 80 + 20} ${water + 34}q8-6 16 0t16 0`
        ).join("")}
        fill="none"
        stroke={ink.wave}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <g transform={`translate(${real.join()})`}>
        <g transform="scale(1.15)">
          <Boat name="Rosa" color={ink.red} tank={at > 3 ? 1 : 0} />
        </g>
        <g transform="translate(-6 -72)">
          <Board w={52}>boat</Board>
        </g>
      </g>
      <Move
        to={at === 0 ? real : at > 1 ? [copy[0], copy[1] + 26] : copy}
        show={at === 1}
        ms={650}
      >
        <g transform="scale(1.15)">
          <Boat name="Rosa" color={ink.gray} ghost tank={at > 0 ? 1 : 0} />
        </g>
      </Move>
      <path
        d={`M${tip.join()}Q${(tip[0] + hook[0]) / 2} ${Math.max(tip[1], hook[1]) + 30} ${hook.join()}`}
        fill="none"
        stroke={ink.dark}
        strokeWidth={6}
        strokeLinecap="round"
        style={{ opacity: tied ? 1 : 0, transition: "opacity 200ms" }}
      />
      <path
        d={`M${tip.join()}Q${(tip[0] + hook[0]) / 2} ${Math.max(tip[1], hook[1]) + 30} ${hook.join()}`}
        fill="none"
        stroke={ink.pouch}
        strokeWidth={3}
        strokeLinecap="round"
        style={{ opacity: tied ? 1 : 0, transition: "opacity 200ms" }}
      />
      <g transform={`translate(${bird.join()})`}>
        <Pelican
          cap={ink.gold}
          mood={at === 2 ? "oh" : at > 3 ? "happy" : "calm"}
          wing={at === 1 || at === 4 ? 22 : 0}
        />
      </g>
      <Move to={wide ? [420, h - 32] : [160, h - 26]} key={at}>
        <Strip
          w={wide ? 300 : 286}
          lines={[
            [
              "boat.Fuel == 0",
              "fill(boat)",
              "boat.Fuel == 0",
              "fill(&boat)",
              "boat.Fuel == 100",
            ][at],
          ]}
          size={15}
        />
      </Move>
    </>
  )
}

// --- A ring for any boat with a hook ---

const Hook = () => (
  <>
    <path
      d="M0 0C-14-6-26-2-30 4"
      fill="none"
      stroke={ink.dark}
      strokeWidth={6}
      strokeLinecap="round"
    />
    <path
      d="M-30 4C-34 11-24 15-21 8"
      fill="none"
      stroke={ink.dark}
      strokeWidth={5}
      strokeLinecap="round"
    />
  </>
)

function RingScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 280] : [320, 400]
  // The quay is on the left here, seen from the side, with the ring on its wall.
  const wall = wide ? 210 : 104
  const top = wide ? 128 : 176
  const ring: Point = [wall + 8, top + 48]
  const dock: Point = [wall + 86, top + 60]
  const out: Point = [w + 90, top + 60]
  const boats = [
    { name: "Tea", color: ink.green, on: at === 1 },
    { name: "Book", color: ink.blue, on: at === 2 },
    { name: "Cake", color: ink.pink, on: at > 2 },
  ]
  return (
    <>
      <rect width={w} height={h} fill={ink.sky} />
      <circle cx={w * 0.86} cy={wide ? 96 : 42} r={17} fill={ink.sun} />
      <rect y={top + 52} width={w} height={h} fill={ink.sea} />
      <path
        d={Array.from(
          { length: 12 },
          (_, i) =>
            `M${wall + 20 + (i % 5) * 84 + (i % 2) * 24} ${top + 92 + Math.floor(i / 5) * 36}q8-6 16 0t16 0`
        ).join("")}
        fill="none"
        stroke={ink.wave}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      {boats.map(({ name, color, on }, i) => (
        <Move
          key={name}
          to={on ? (i === 2 && at === 3 ? [dock[0] + 34, dock[1]] : dock) : out}
          ms={900}
        >
          {(i < 2 || at > 3) && (
            <g transform="translate(-44 -16)">
              <Hook />
            </g>
          )}
          <Boat name={name} color={color} />
        </Move>
      ))}
      <rect x={0} y={top} width={wall} height={h} fill={ink.quay} />
      <rect x={0} y={top} width={wall + 5} height={11} fill={ink.edge} />
      <path
        d={`M0 ${top + 46}H${wall}M0 ${top + 84}H${wall}M0 ${top + 122}H${wall}M${wall * 0.4} ${top + 11}v35M${wall * 0.72} ${top + 46}v38M${wall * 0.3} ${top + 84}v38`}
        stroke={ink.stone}
        strokeWidth={2.4}
      />
      <circle
        cx={ring[0]}
        cy={ring[1]}
        r={13}
        fill="none"
        stroke={ink.dark}
        strokeWidth={8}
      />
      <circle
        cx={ring[0]}
        cy={ring[1]}
        r={13}
        fill="none"
        stroke={ink.gold}
        strokeWidth={4.5}
      />
      {/* What the ring asks for. */}
      <g transform={`translate(${wide ? 108 : 56} ${top - (wide ? 94 : 122)})`}>
        <path
          d={`M0 20V${wide ? 94 : 122}`}
          stroke={ink.plank}
          strokeWidth={5}
        />
        <rect
          x={wide ? -62 : -52}
          y={-24}
          width={wide ? 124 : 104}
          height={48}
          rx={6}
          fill={ink.night}
        />
        <g transform="translate(0 -9)">
          <Board w={96} fill={ink.night} size={14}>
            Priced
          </Board>
        </g>
        <g transform="translate(0 10)">
          <Board w={96} fill={ink.night} size={13}>
            Price() int
          </Board>
        </g>
      </g>
      <g
        transform={`translate(${wide ? 170 : 74} ${top})${wide ? "" : " scale(.86)"}`}
      >
        <Pelican
          cap={ink.red}
          mood={at === 3 ? "oh" : at > 0 ? "happy" : "calm"}
          left={at === 0}
        />
      </g>
      <Move
        to={wide ? [430, 34] : [160, h - 26]}
        show={at > 0}
        key={at}
        delay={300}
      >
        <Strip
          w={wide ? 330 : 296}
          size={wide ? 14 : 13}
          lines={[
            [
              "",
              "func (t Tea) Price() int",
              "func (b Book) Price() int",
              "missing method Price",
              "func (c Cake) Price() int",
            ][at],
          ]}
        />
      </Move>
    </>
  )
}

export function FramesFigure() {
  return (
    <SceneFigure
      scene={FramesScene}
      narrow={[320, 474]}
      wide={[640, 340]}
      text={useWords(words).frames}
    />
  )
}
export function NewQuayFigure() {
  return (
    <SceneFigure
      scene={NewQuayScene}
      narrow={[380, 430]}
      wide={[640, 330]}
      text={useWords(words)["new-quay"]}
    />
  )
}
export function RopeFigure() {
  return (
    <SceneFigure
      scene={RopeScene}
      narrow={[320, 410]}
      wide={[640, 300]}
      text={useWords(words).rope}
    />
  )
}
export function RingFigure() {
  return (
    <SceneFigure
      scene={RingScene}
      narrow={[320, 400]}
      wide={[640, 280]}
      text={useWords(words).ring}
    />
  )
}
