import { Fragment } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/llms"
import {
  blockWidth,
  Bowl,
  Bubble,
  Cake,
  Cat,
  Clock,
  Customer,
  ink,
  NoNuts,
  People,
  Printer,
  Sheet,
  Shop,
  SLICES,
  TokenBlock,
  Verdict,
  Wheel,
} from "./llm-world"
import {
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// Side by side with `gap` in between, centered on `middle`. Gives each middle.
function row(widths: readonly number[], middle: number, gap = 7) {
  const total = widths.reduce((a, b) => a + b, 0) + gap * (widths.length - 1)
  let x = middle - total / 2
  return widths.map((w) => {
    const at = x + w / 2
    x += w + gap
    return at
  })
}

// The real pieces of GPT-2 and their real numbers.
const PIECES = [
  { text: "st", id: "301" },
  { text: "raw", id: "1831" },
  { text: "berry", id: "8396" },
]

// Blocks: a word gets cut, the blocks turn around, and the printer only has numbers
// when the question comes.
function BlocksScene({ at, wide }: SceneProps) {
  const t = useWords(words).blocks
  const [w, h, bench] = wide ? [640, 250, 184] : [320, 276, 212]
  const [who, printer, middle] = wide ? [170, 470, 316] : [38, 276, 160]
  const widths = PIECES.map((p) => blockWidth(p.id.length > 3 ? p.id : "0000"))
  const spots = row(widths, middle)
  const top = bench - (wide ? 104 : 118)
  const paper = middle - 62

  return (
    <>
      <Shop w={w} h={h} bench={bench} />
      <g transform={`translate(${who} ${bench})`}>
        <Customer reach={at === 0 ? [paper - who + 4, 2] : undefined} />
      </g>
      <g transform={`translate(${printer} ${bench})`}>
        <Printer
          mood={at === 3 ? "puzzled" : "calm"}
          reach={
            at > 0 ? [spots[2] + widths[2] / 2 - printer + 6, 6] : undefined
          }
        />
      </g>
      <Move to={[paper, bench - 22]} show={at === 0}>
        <Sheet w={124} h={42}>
          <Label at={[62, 27]} size={17} fill={ink.dark} mono>
            strawberry
          </Label>
        </Sheet>
      </Move>
      {PIECES.map(({ text, id }, i) => (
        <Fragment key={id}>
          <Move
            to={[at === 0 ? middle + (i - 1) * 34 : spots[i], bench + 20]}
            show={at === 1}
            delay={at === 1 ? i * 120 : 0}
            ease="pop"
          >
            <TokenBlock text={text} w={widths[i]} />
          </Move>
          <Move
            to={[spots[i], bench + 20]}
            show={at > 1}
            delay={at === 2 ? i * 200 : 0}
          >
            <TokenBlock text={id} w={widths[i]} back />
          </Move>
        </Fragment>
      ))}
      <Move
        to={wide ? [452, top - 14] : [232, top - 16]}
        show={at > 1}
        delay={at === 2 ? 700 : 0}
        ease="pop"
      >
        <Bubble w={wide ? 158 : 148} tail={wide ? 8 : 36} thought>
          <Label at={[0, -11]} size={14} fill={ink.dark} mono>
            {PIECES.map((p) => p.id).join(" ")}
          </Label>
        </Bubble>
      </Move>
      <Move
        to={wide ? [196, top - 14] : [86, top - 52]}
        show={at === 3}
        ease="pop"
      >
        <Bubble w={wide ? 176 : 156} tail={wide ? -26 : -46}>
          <Label at={[0, -11]} size={13.5} fill={ink.dark}>
            {t.question}
          </Label>
        </Bubble>
      </Move>
      <Move
        to={[printer + (wide ? 36 : 28), bench - 92]}
        show={at === 3}
        delay={at === 3 ? 500 : 0}
        ease="pop"
      >
        <Label at={[0, 0]} size={30} fill={ink.lime}>
          ?
        </Label>
      </Move>
    </>
  )
}

// Next block: two rounds of the same job. In a round the blocks on the shelf stand as
// high as their chance, and one of them goes to the end of the line.
const HIGH = 0.95
function NextBlockScene({ at, wide }: SceneProps) {
  const t = useWords(words).nextBlock
  const [w, h, bench] = wide ? [640, 256, 206] : [320, 282, 236]
  const line = bench + 22
  const rounds = [t.first, t.second]
  const wins = rounds.map((r) => r[0].text)
  const printer = wide ? 486 : 276
  // The last one is the start of whatever comes after.
  const widths = [...t.line, ...wins, "…"].map((s) =>
    s === "…" ? 16 : Math.max(24, s.length * 7.6 + 9)
  )
  const spots = row(widths, w / 2, 4)
  const placed = at < 2 ? 0 : at < 4 ? 1 : 2
  const round = at < 3 ? 0 : 1
  const shelf = wide ? 142 : 156
  const stands = (wide ? [200, 290, 380] : [46, 118, 190]).map((x) => x)
  const open = at === 1 || at === 3

  return (
    <>
      <Shop w={w} h={h} bench={bench} drawers={false} drying={false} />
      <g transform={`translate(${printer} ${bench})`}>
        <Printer
          reach={
            placed > 0 && at % 2 === 0
              ? [
                  spots[t.line.length + placed - 1] +
                    widths[t.line.length + placed - 1] / 2 -
                    printer,
                  4,
                ]
              : undefined
          }
        />
      </g>
      <rect
        x={stands[0] - 40}
        y={shelf}
        width={stands[2] - stands[0] + 80}
        height={8}
        rx={3}
        fill={ink.wood}
      />
      {rounds.map((options, r) =>
        options.map(({ text, chance }, i) => {
          const up: Point = [stands[i], shelf - chance * HIGH]
          const goal: Point = [spots[t.line.length + r], line]
          const gone = i === 0 && placed > r
          const here = open && round === r
          const lands = at === (r + 1) * 2 && i === 0
          return (
            <Fragment key={text}>
              <Move
                to={[stands[i], shelf]}
                show={here}
                delay={here ? i * 140 : 0}
              >
                <rect
                  x={-15}
                  y={-chance * HIGH}
                  width={30}
                  height={chance * HIGH}
                  fill={ink.crease}
                  opacity={0.75}
                />
                <Label at={[0, 24]} size={12.5} fill={ink.paper}>
                  {t.outOf(chance)}
                </Label>
              </Move>
              <Move
                to={gone ? goal : up}
                via={lands ? hop(up, goal, 34) : undefined}
                ms={750}
                show={here || gone}
                delay={here ? i * 140 : 0}
              >
                <TokenBlock
                  text={text}
                  w={Math.max(24, text.length * 7.6 + 9)}
                  fill={gone ? ink.lime : ink.block}
                />
              </Move>
            </Fragment>
          )
        })
      )}
      {t.line.map((text, i) => (
        <g key={i} transform={`translate(${spots[i]} ${line})`}>
          <TokenBlock text={text} w={widths[i]} />
        </g>
      ))}
      {[...wins, "…"].map((text, r) => (
        <Move
          key={text}
          to={[spots[t.line.length + r], line]}
          show={placed === r}
        >
          <rect
            x={-widths[t.line.length + r] / 2}
            y={-31}
            width={widths[t.line.length + r]}
            height={29}
            rx={4}
            fill={ink.deep}
            stroke={ink.paper}
            strokeWidth={1.8}
            strokeDasharray="4 3"
          />
        </Move>
      ))}
    </>
  )
}

// Every wheel is the first one at another temperature: each chance to the power of
// 1 / temperature. The ten spins below it are what you'd get on average.
const NAMES = ["Luna", "Milo", "Kevin"]
const CHANCES = [60, 30, 10]
const at10 = (temperature: number) => {
  const raw = CHANCES.map((c) => c ** (1 / temperature))
  const total = raw.reduce((a, b) => a + b, 0)
  return raw.map((c) => (c / total) * 100)
}
const WHEELS = [
  { chances: at10(1), turn: 0, spins: "" },
  { chances: at10(1), turn: 810, spins: "0010120001" },
  { chances: at10(0.5), turn: 600, spins: "0000100010" },
  { chances: at10(2), turn: 780, spins: "0120101022" },
]

function WheelScene({ at, wide }: SceneProps) {
  const t = useWords(words).wheel
  const [w, h, bench] = wide ? [640, 262, 214] : [320, 356, 310]
  const [cx, cy, r] = wide ? [286, 108, 78] : [184, 128, 76]
  const heat = [1, 1, 0, 2][at]
  const dial: Point = wide ? [96, 142] : [44, 176]
  const cell = 26
  const strip: Point = wide ? [398, 92] : [16, 254]
  const printer: Point = wide ? [588, bench] : [276, bench]

  return (
    <>
      <Shop w={w} h={h} bench={bench} drawers={false} drying={false} />
      {/* The dial's wire runs to the wheel. */}
      <path
        d={
          wide
            ? `M${dial[0]} ${dial[1]}Q150 214 ${cx} ${cy}`
            : `M${dial[0]} ${dial[1]}Q70 230 ${cx} ${cy}`
        }
        fill="none"
        stroke={ink.deep}
        strokeWidth={5}
      />
      <rect
        x={cx - 7}
        y={cy}
        width={14}
        height={bench - cy + 4}
        fill={ink.deep}
      />
      <Label
        at={[wide ? 398 : 14, wide ? 44 : 26]}
        size={15}
        fill={ink.paper}
        anchor="start"
      >
        {t.start}
      </Label>
      <g transform={`translate(${dial.join(" ")})`}>
        <circle r={wide ? 30 : 25} fill={ink.deep} />
        <circle r={wide ? 24 : 20} fill={ink.paper} />
        <Move to={[0, 0]} turn={(heat - 1) * 70} ms={700}>
          <path
            d={wide ? "M0-3V-17" : "M0-3V-14"}
            stroke={ink.red}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </Move>
        <Label at={[0, wide ? -40 : -34]} size={12.5} fill={ink.paper}>
          temperature
        </Label>
        {t.heat.map((word, i) => (
          <Move key={word} to={[0, wide ? 50 : 44]} show={i === heat}>
            <Label at={[0, 0]} size={15} fill={ink.lime}>
              {word}
            </Label>
          </Move>
        ))}
      </g>
      {WHEELS.map(({ chances, turn }, i) =>
        // The first two are the same wheel, before and after a spin.
        i === 0 ? null : (
          <Move key={i} to={[cx, cy]} show={i === Math.max(1, at)}>
            <Wheel
              r={r}
              chances={chances}
              names={NAMES}
              turn={at >= i ? turn : -40}
            />
          </Move>
        )
      )}
      <g transform={`translate(${printer.join(" ")})`}>
        <Printer mood={at === 3 ? "puzzled" : at === 2 ? "happy" : "calm"} />
      </g>
      {WHEELS.map(({ spins }, i) => (
        <Move
          key={i}
          to={strip}
          show={i > 0 && i === at}
          delay={at === i ? 900 : 0}
        >
          <Label at={[0, -8]} size={13} fill={ink.paper} anchor="start">
            {t.spins}
          </Label>
          {[...spins].map((n, k) => {
            const [x, y] = [(k % 5) * cell, Math.floor(k / 5) * cell]
            return (
              <g key={k} transform={`translate(${x} ${y})`}>
                <rect
                  width={cell - 3}
                  height={cell - 3}
                  rx={4}
                  fill={SLICES[+n]}
                  stroke={ink.dark}
                  strokeWidth={1.4}
                />
                <Label
                  at={[(cell - 3) / 2, cell / 2 + 3]}
                  size={12}
                  fill={ink.dark}
                >
                  {NAMES[+n][0]}
                </Label>
              </g>
            )
          })}
        </Move>
      ))}
    </>
  )
}

// Desk: notes come in on the right and push the older ones to the left, until the
// first one drops off the end.
const NOTES = [NoNuts, People, Bowl, Clock, Cake, NoNuts]
function DeskScene({ at, wide }: SceneProps) {
  const [w, h, desk] = wide ? [640, 256, 164] : [320, 286, 186]
  const [first, step] = wide ? [196, 72] : [48, 50]
  const size = wide ? 54 : 42
  // How many notes have come in.
  const count = [1, 4, 5, 5, 6][at]
  const end = first - step / 2 - 4
  const floor = h - 16
  // There's only room for whoever is talking on a wide screen.
  const [printer, who] = wide ? [74, 540] : [274, 0]
  const right = first + step * 3.5 + 4

  return (
    <>
      <Shop
        w={w}
        h={h}
        bench={h - 34}
        drawers={false}
        press={wide ? 548 : undefined}
      />
      <rect
        x={end + 14}
        y={desk}
        width={12}
        height={h - 34 - desk}
        fill={ink.deep}
      />
      <rect
        x={right - 26}
        y={desk}
        width={12}
        height={h - 34 - desk}
        fill={ink.deep}
      />
      <rect
        x={end}
        y={desk}
        width={right - end}
        height={11}
        rx={3}
        fill={ink.wood}
      />
      <g transform={`translate(${printer} ${h - 34})`}>
        <Printer look={wide ? 1 : -1} mood={at === 4 ? "happy" : "calm"} />
      </g>
      {wide && (
        <g transform={`translate(${who} ${h - 34})`}>
          <Customer
            mood={at === 3 ? "sad" : at === 4 ? "happy" : "calm"}
            reach={
              at === 0 || at === 3
                ? undefined
                : [
                    first + (Math.min(count, 4) - 1) * step + size / 2 - who,
                    desk - 14 - (h - 34),
                  ]
            }
          />
        </g>
      )}
      {NOTES.map((Icon, i) => {
        const here = i < count
        // Newer notes push it along.
        const slot = i - Math.max(0, count - 4)
        const fell = here && slot < 0
        const spot: Point = fell
          ? [end - (wide ? 30 : 4) + i * (wide ? 66 : 52), floor - size + 8]
          : [first + (here ? slot : 4) * step - size / 2, desk - size]
        const drops = fell && (at === 2 || at === 4) && slot === -1
        return (
          <Move
            key={i}
            to={spot}
            via={
              drops ? hop([first - size / 2, desk - size], spot, 22) : undefined
            }
            turn={fell ? -16 : 0}
            show={here}
            ms={drops ? 800 : 600}
            delay={at === 1 && i > 0 ? (i - 1) * 260 : 0}
          >
            <Sheet w={size} h={size}>
              <g
                transform={`translate(${size / 2} ${size / 2}) scale(${wide ? 1.15 : 0.95})`}
              >
                <Icon />
              </g>
            </Sheet>
          </Move>
        )
      })}
      <Move
        to={[wide ? 108 : 250, wide ? 118 : 124]}
        show={at > 2}
        delay={at > 2 ? 500 : 0}
        ease="pop"
      >
        <Bubble w={76} h={62} tail={wide ? -22 : 18}>
          <g transform="translate(0 -26) scale(1.45)">
            <Cake nuts={at === 3} />
          </g>
        </Bubble>
      </Move>
      <Move
        to={wide ? [146, 58] : [288, 64]}
        show={at > 2}
        delay={at > 2 ? 800 : 0}
        ease="pop"
      >
        <Verdict ok={at === 4} />
      </Move>
    </>
  )
}

// Print: three posters in the same neat letters, whatever the printer had to go on.
const READ = [
  [7, 0],
  [5, 2],
  [0, 0],
]
function PrintScene({ at, wide }: SceneProps) {
  const t = useWords(words).print
  const [w, h, bench] = wide ? [640, 270, 232] : [320, 264, 228]
  const spots = wide ? [92, 232, 372] : [55, 160, 265]
  const [pw, ph] = wide ? [120, 92] : [96, 88]
  const top = 20
  const piles = bench + 4
  // The middle of a pile. Australia has two.
  const pile = (i: number, side: number) =>
    spots[i] + (READ[i][1] ? side * 60 - 30 : 0)

  return (
    <>
      <Shop
        w={w}
        h={h}
        bench={bench}
        drawers={false}
        drying={false}
        press={wide ? 530 : undefined}
      />
      {wide && (
        <g transform={`translate(548 ${bench})`}>
          <Printer mood={at === 1 ? "happy" : "calm"} />
        </g>
      )}
      {spots.map((x, i) => (
        <Fragment key={x}>
          <Move to={[x - pw / 2, top]} show={at === 0}>
            <rect
              width={pw}
              height={ph}
              rx={3}
              fill="none"
              stroke={ink.paper}
              strokeWidth={1.6}
              strokeDasharray="5 4"
              opacity={0.6}
            />
            <Label at={[pw / 2, ph / 2 - 6]} size={12.5} fill={ink.paper}>
              {t.capital}
            </Label>
            <Label at={[pw / 2, ph / 2 + 12]} size={13.5} fill={ink.paper}>
              {t.places[i]}?
            </Label>
          </Move>
          <Move
            to={[x - pw / 2, at > 0 ? top : top + 40]}
            show={at > 0}
            delay={at === 1 ? i * 260 : 0}
          >
            <Sheet w={pw} h={ph}>
              <rect
                x={6}
                y={6}
                width={pw - 12}
                height={ph - 12}
                fill="none"
                stroke={ink.wall}
                strokeWidth={1.4}
              />
              <Label at={[pw / 2, 27]} size={12} fill={ink.dark}>
                {t.capital}
              </Label>
              <Label at={[pw / 2, 43]} size={12} fill={ink.dark}>
                {t.places[i]}
              </Label>
              <Label at={[pw / 2, 68]} size={wide ? 20 : 18} fill={ink.wall}>
                {t.cities[i]}
              </Label>
            </Sheet>
          </Move>
          {/* The pages it learned from, one sheet for each. */}
          {READ[i].map((sheets, side) =>
            Array.from({ length: sheets }, (_, n) => (
              <rect
                key={`${side}-${n}`}
                x={pile(i, side) - 20 + (n % 2) * 2}
                y={piles - 7 - n * 7}
                width={38}
                height={5.5}
                rx={1}
                fill={ink.paper}
                stroke={ink.dark}
                strokeWidth={0.8}
              />
            ))
          )}
          {READ[i].map(
            (sheets, side) =>
              sheets > 0 && (
                <Label
                  key={side}
                  at={[pile(i, side), piles - 14 - READ[i][0] * 7]}
                  size={12}
                  fill={ink.paper}
                >
                  {side ? t.right : t.cities[i]}
                </Label>
              )
          )}
          {READ[i][0] === 0 && (
            <Label at={[x, piles - 12]} size={13} fill={ink.paper}>
              {t.nothing}
            </Label>
          )}
          <Move
            to={[x + pw / 2 - (wide ? 5 : 12), top + ph - 2]}
            show={at === 2}
            delay={at === 2 ? i * 300 : 0}
            ease="pop"
          >
            <Verdict ok={i === 0} />
          </Move>
          <Move
            to={[x, top + ph + 24]}
            show={at === 2}
            delay={at === 2 ? 300 + i * 300 : 0}
          >
            <Label at={[0, 0]} size={wide ? 13.5 : 12} fill={ink.lime}>
              {t.truth[i]}
            </Label>
          </Move>
        </Fragment>
      ))}
    </>
  )
}

// Order: the same printer gets a bare note and then a full one.
function OrderScene({ at, wide }: SceneProps) {
  const t = useWords(words).order
  const [w, h, bench] = wide ? [640, 262, 214] : [320, 326, 286]
  const full = at > 1
  const [who, printer] = wide ? [70, 420] : [42, 270]
  const note: Point = wide ? [112, full ? 60 : 118] : [16, full ? 18 : 128]
  const poster: Point = wide ? [482, 34] : [178, 18]
  const [pw, ph] = wide ? [132, 148] : [126, 148]
  // Where the hands are: hers on her note, the printer's on the poster.
  const under = note[1] + (full ? (wide ? 116 : 172) : 42)
  const hold: Point = [note[0] + (wide ? 14 : 60) - who, under - 4 - bench]
  const show: Point = [poster[0] + 4 - printer, poster[1] + ph - 40 - bench]

  return (
    <>
      <Shop
        w={w}
        h={h}
        bench={bench}
        drawers={false}
        drying={wide}
        press={wide ? 300 : undefined}
      />
      <g transform={`translate(${who} ${bench})`}>
        <Customer
          mood={at === 1 ? "sad" : at === 3 ? "happy" : "calm"}
          reach={at % 2 ? undefined : hold}
        />
      </g>
      <g transform={`translate(${printer} ${bench})`}>
        <Printer
          look={at % 2 ? 1 : -1}
          mood={at === 3 ? "happy" : "calm"}
          reach={wide && at % 2 ? show : undefined}
        />
      </g>
      <Move to={note} show={!full}>
        <Sheet w={wide ? 150 : 140} h={42}>
          <Label at={[12, 26]} size={13} fill={ink.dark} anchor="start">
            {t.bare}
          </Label>
        </Sheet>
      </Move>
      <Move to={note} show={full} delay={at === 2 ? 120 : 0}>
        <Sheet w={wide ? 212 : 150} h={wide ? 118 : 174}>
          {t.lines.map(({ part, says }, i) => (
            <g
              key={part}
              transform={`translate(12 ${(wide ? 23 : 24) + i * (wide ? 35 : 54)})`}
            >
              <Label at={[0, 0]} size={12} fill={ink.red} anchor="start">
                {part}
              </Label>
              {(wide ? [says.join(" ")] : says).map((text, k) => (
                <Label
                  key={k}
                  at={[0, 15 + k * 15]}
                  size={12.5}
                  fill={ink.dark}
                  anchor="start"
                >
                  {text}
                </Label>
              ))}
            </g>
          ))}
        </Sheet>
      </Move>
      {[1, 3].map((when) => (
        <Move
          key={when}
          to={[poster[0], poster[1] + (at < when ? 40 : 0)]}
          show={at === when || (when === 1 && at === 2 && wide)}
          delay={at === when ? 250 : 0}
        >
          <Sheet w={pw} h={ph}>
            <g
              transform={`translate(${pw / 2} ${when === 1 ? 92 : 66}) scale(${when === 1 ? 1.9 : 1.3})`}
            >
              <Cat />
            </g>
            <Label
              at={[pw / 2, 30]}
              size={when === 1 ? 14 : 19}
              fill={when === 1 ? ink.dark : ink.red}
            >
              {when === 1 ? t.anyCat : t.lost}
            </Label>
            {when === 3 &&
              t.details.map((line, i) => (
                <Label
                  key={line}
                  at={[pw / 2, 103 + i * 16]}
                  size={12.5}
                  fill={ink.dark}
                >
                  {line}
                </Label>
              ))}
          </Sheet>
        </Move>
      ))}
    </>
  )
}

export const Blocks = () => (
  <SceneFigure
    scene={BlocksScene}
    narrow={[320, 276]}
    wide={[640, 250]}
    text={useWords(words).blocks}
  />
)
export const NextBlock = () => (
  <SceneFigure
    scene={NextBlockScene}
    narrow={[320, 282]}
    wide={[640, 256]}
    text={useWords(words).nextBlock}
  />
)
export const SpinWheel = () => (
  <SceneFigure
    scene={WheelScene}
    narrow={[320, 356]}
    wide={[640, 262]}
    text={useWords(words).wheel}
  />
)
export const Desk = () => (
  <SceneFigure
    scene={DeskScene}
    narrow={[320, 286]}
    wide={[640, 256]}
    text={useWords(words).desk}
  />
)
export const Print = () => (
  <SceneFigure
    scene={PrintScene}
    narrow={[320, 264]}
    wide={[640, 270]}
    text={useWords(words).print}
  />
)
export const Order = () => (
  <SceneFigure
    scene={OrderScene}
    narrow={[320, 326]}
    wide={[640, 262]}
    text={useWords(words).order}
  />
)
