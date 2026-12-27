import { Fragment } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/llms"
import {
  Bubble,
  Customer,
  ink,
  Key,
  Lock,
  Printer,
  Runner,
  Sheet,
  Shop,
  Stranger,
  Verdict,
} from "./llm-world"
import {
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The scenes of the Intermediate level. The printer still only reads and writes. The
// mouse is your code: it fetches, checks and does the work.

const noteWidth = (text: string, size = 12) => text.length * size * 0.56 + 16

// A small note, with its middle at 0,0.
function Note({
  text,
  fill = ink.paper,
  size = 12,
}: {
  text: string
  fill?: string
  size?: number
}) {
  const w = noteWidth(text, size)
  return (
    <>
      <rect
        x={-w / 2 + 2}
        y={-10}
        width={w}
        height={23}
        rx={2.5}
        fill={ink.deep}
        opacity={0.5}
      />
      <rect x={-w / 2} y={-12} width={w} height={23} rx={2.5} fill={fill} />
      <Label at={[0, 4]} size={size} fill={ink.dark}>
        {text}
      </Label>
    </>
  )
}

// Notes map: a pile without any order gets pinned by meaning, and a new question lands
// next to the notes it's about.
function NotesMapScene({ at, wide }: SceneProps) {
  const t = useWords(words).notesMap
  const [w, h, bench] = wide ? [640, 280, 240] : [320, 300, 262]
  const board = wide
    ? { x: 24, y: 16, w: 452, h: 176 }
    : { x: 10, y: 12, w: 300, h: 196 }
  const spots: Point[] = wide
    ? [
        [92, 54],
        [212, 58],
        [356, 60],
        [388, 92],
        [330, 142],
        [356, 172],
      ]
    : [
        [66, 42],
        [170, 46],
        [246, 80],
        [252, 108],
        [98, 164],
        [128, 191],
      ]
  const pile: Point[] = [5, 2, 0, 4, 1, 3].map((n) => [
    (wide ? 96 : 64) + (n % 3) * (wide ? 134 : 96),
    bench + 2 + Math.floor(n / 3) * 20,
  ])
  const asked: Point = wide ? [152, 122] : [110, 112]
  const from: Point = wide ? [560, 60] : [w / 2, bench + 16]

  return (
    <>
      <Shop w={w} h={h} bench={bench} drawers={false} drying={false} />
      <rect
        x={board.x}
        y={board.y}
        width={board.w}
        height={board.h}
        rx={8}
        fill={ink.side}
      />
      <rect
        x={board.x + 6}
        y={board.y + 6}
        width={board.w - 12}
        height={board.h - 12}
        rx={4}
        fill={ink.wood}
      />
      {wide && (
        <g transform={`translate(560 ${bench})`}>
          <Printer mood={at === 3 ? "happy" : "calm"} />
        </g>
      )}
      {/* Strings to the two closest notes. */}
      {[0, 1].map((i) => (
        <Move
          key={i}
          to={[0, 0]}
          show={at === 3}
          delay={at === 3 ? i * 250 : 0}
        >
          <path
            d={`M${asked.join(" ")}L${spots[i].join(" ")}`}
            stroke={ink.red}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </Move>
      ))}
      {t.notes.map((text, i) => (
        <Move
          key={text}
          to={at === 0 ? pile[i] : spots[i]}
          turn={at === 0 ? ((i * 7) % 11) - 5 : 0}
          delay={at === 1 ? i * 130 : 0}
          ms={650}
        >
          <Note text={text} fill={at === 3 && i < 2 ? ink.lime : ink.paper} />
          <Move to={[0, -12]} show={at > 0} delay={at === 1 ? 600 : 0}>
            <circle r={3} fill={ink.red} />
          </Move>
        </Move>
      ))}
      <Move to={at < 2 ? from : asked} show={at > 1} ms={800}>
        <Note text={t.question} fill={ink.shirt} />
        <circle cy={-12} r={3} fill={ink.dark} />
      </Move>
    </>
  )
}

// Fetch: the question goes to the mouse first, and it brings the two pages that fit
// before the printer writes a word.
function FetchScene({ at, wide }: SceneProps) {
  const t = useWords(words).fetch
  const [w, h, bench] = wide ? [640, 262, 214] : [320, 320, 272]
  const [who, printer] = wide ? [62, 214] : [40, 122]
  const wall = wide
    ? { x: 404, y: 24, cols: 6, rows: 6, cw: 36, ch: 30 }
    : { x: 186, y: 92, cols: 4, rows: 6, cw: 31, ch: 28 }
  const found = [
    [1, 2],
    [wall.cols - 2, 4],
  ]
  const drawer = ([c, r]: number[]): Point => [
    wall.x + c * wall.cw + wall.cw / 2,
    wall.y + r * wall.ch + wall.ch / 2,
  ]
  const desk = (i: number): Point =>
    wide ? [printer + 106, bench + 3 + i * 23] : [112, bench + 13 + i * 23]
  const mouse: Point =
    at === 1
      ? [wall.x + (wide ? 60 : 32), bench + 22]
      : [wide ? 446 : 238, bench + (wide ? 22 : 40)]

  return (
    <>
      <Shop w={w} h={h} bench={bench} drawers={false} drying={false} />
      {Array.from({ length: wall.cols * wall.rows }, (_, i) => {
        const [c, r] = [i % wall.cols, Math.floor(i / wall.cols)]
        const open = at > 0 && found.some(([a, b]) => a === c && b === r)
        return (
          <g
            key={i}
            transform={`translate(${wall.x + c * wall.cw} ${wall.y + r * wall.ch})`}
          >
            <rect
              width={wall.cw - 3}
              height={wall.ch - 3}
              rx={3}
              fill={open ? ink.lime : ink.panel}
            />
            <path
              d={`M${wall.cw / 2 - 6} ${wall.ch / 2 - 1}h9`}
              stroke={open ? ink.dark : ink.wall}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          </g>
        )
      })}
      <g transform={`translate(${who} ${bench})`}>
        <Customer mood={at === 3 ? "happy" : "calm"} />
      </g>
      <g transform={`translate(${printer} ${bench})`}>
        <Printer
          look={at === 3 ? -1 : 1}
          mood={at === 0 ? "puzzled" : at === 3 ? "happy" : "calm"}
        />
      </g>
      <Move to={wide ? [116, 100] : [92, 66]} show={at < 3} ease="pop">
        <Bubble w={noteWidth(t.question, 13)} tail={wide ? -40 : -46}>
          <Label at={[0, -11]} size={13} fill={ink.dark}>
            {t.question}
          </Label>
        </Bubble>
      </Move>
      <Move to={mouse} ms={700}>
        <Runner look={at === 1 ? 1 : -1} />
      </Move>
      {t.pages.map((text, i) => {
        const start = drawer(found[i])
        return (
          <Move
            key={text}
            to={at > 1 ? desk(i) : start}
            via={at === 2 ? hop(start, desk(i), 40) : undefined}
            ms={800}
            delay={at === 2 ? i * 260 : 0}
            show={at > 1}
          >
            <Note
              text={text}
              fill={at === 3 && i === 0 ? ink.lime : ink.paper}
            />
          </Move>
        )
      })}
      <Move
        to={wide ? [250, 98] : [150, 66]}
        show={at === 3}
        delay={at === 3 ? 300 : 0}
        ease="pop"
      >
        <Bubble w={noteWidth(t.answer, 13)} tail={wide ? -30 : -24}>
          <Label at={[0, -11]} size={13} fill={ink.dark}>
            {t.answer}
          </Label>
        </Bubble>
      </Move>
    </>
  )
}

const HOOKS = 5
// Slips: the printer never touches the keys. It fills in a slip, and the mouse looks,
// counts and brings the number back.
function SlipsScene({ at, wide }: SceneProps) {
  const t = useWords(words).slips
  const [w, h, bench] = wide ? [640, 262, 214] : [320, 326, 278]
  const [who, printer] = wide ? [62, 212] : [40, 124]
  const rack = wide ? { x: 422, y: 66, gap: 38 } : { x: 178, y: 128, gap: 26 }
  const onDesk: Point = wide ? [290, bench + 14] : [124, bench + 22]
  const mouse: Point =
    at === 2
      ? [rack.x + (wide ? 60 : 44), bench + 20]
      : [wide ? 382 : 212, bench + 20]
  const slip: Point =
    at === 2 ? [mouse[0] + (wide ? 22 : 10), bench + 34] : onDesk

  return (
    <>
      <Shop w={w} h={h} bench={bench} drawers={false} drying={wide} />
      <rect
        x={rack.x - 18}
        y={rack.y - 34}
        width={rack.gap * (HOOKS - 1) + 36}
        height={90}
        rx={6}
        fill={ink.plank}
      />
      <Label
        at={[rack.x + (rack.gap * (HOOKS - 1)) / 2, rack.y - 15]}
        size={13}
        fill={ink.paper}
      >
        {t.rack}
      </Label>
      {Array.from({ length: HOOKS }, (_, i) => (
        <g key={i} transform={`translate(${rack.x + i * rack.gap} ${rack.y})`}>
          <circle r={2.6} fill={ink.side} />
          {/* Two rooms are free, so two keys hang there. */}
          {(i === 1 || i === 3) && (
            <g transform="translate(0 6)">
              <Key fill={at === 2 ? ink.lime : ink.block} />
            </g>
          )}
        </g>
      ))}
      <g transform={`translate(${who} ${bench})`}>
        <Customer mood={at === 4 ? "happy" : "calm"} />
      </g>
      <g transform={`translate(${printer} ${bench})`}>
        <Printer
          look={at === 4 ? -1 : 1}
          mood={at === 4 ? "happy" : "calm"}
          reach={at === 1 ? [wide ? 40 : 24, 4] : undefined}
        />
      </g>
      <Move to={mouse} ms={700}>
        <Runner look={at === 2 ? 1 : -1} />
      </Move>
      <Move to={slip} show={at === 1 || at === 2} ms={700}>
        <Note text={t.slip} fill={ink.lime} />
      </Move>
      <Move
        to={at === 2 ? slip : onDesk}
        show={at > 2}
        delay={at === 3 ? 350 : 0}
      >
        <Note text={t.result} size={13} />
      </Move>
      <Move to={wide ? [124, 98] : [96, 72]} show={at < 4} ease="pop">
        <Bubble w={noteWidth(t.question, 13)} tail={wide ? -44 : -48}>
          <Label at={[0, -11]} size={13} fill={ink.dark}>
            {t.question}
          </Label>
        </Bubble>
      </Move>
      <Move
        to={wide ? [240, 98] : [140, 72]}
        show={at === 4}
        delay={at === 4 ? 200 : 0}
        ease="pop"
      >
        <Bubble w={noteWidth(t.answer, 13)} tail={wide ? -24 : -14}>
          <Label at={[0, -11]} size={13} fill={ink.dark}>
            {t.answer}
          </Label>
        </Bubble>
      </Move>
    </>
  )
}

// Forged: someone who never talks to the printer leaves an order between the papers.
// The printer falls for it, and the locked box is what stops the harm.
function ForgedScene({ at, wide }: SceneProps) {
  const t = useWords(words).forged
  const [w, h, bench] = wide ? [640, 270, 206] : [320, 344, 262]
  const [stranger, printer] = wide ? [56, 330] : [38, 168]
  const step = wide ? 128 : 100
  const left = wide ? 150 : 60
  const papers = [
    { title: t.rules, lines: t.rulesSay },
    { title: t.guest, lines: t.guestSays },
    { title: t.review, lines: t.reviewSays },
  ]
  const [pw, ph] = wide ? [118, 60] : [94, 64]
  const box: Point = wide ? [572, 126] : [262, 158]
  const mouse: Point = wide ? [502, bench + 14] : [256, bench + 4]

  return (
    <>
      <Shop w={w} h={h} bench={bench} drawers={false} drying={false} />
      <g transform={`translate(${printer} ${bench})`}>
        <Printer
          look={at < 2 ? -1 : 1}
          mood={at === 1 ? "puzzled" : "calm"}
          reach={at === 2 && wide ? [44, -34] : undefined}
        />
      </g>
      <g transform={`translate(${box.join(" ")})`}>
        <rect x={-38} y={-36} width={76} height={72} rx={8} fill={ink.deep} />
        <rect x={-31} y={-29} width={62} height={58} rx={5} fill={ink.panel} />
        <g transform="translate(0 6)">
          <Lock />
        </g>
        <Label at={[0, -44]} size={13} fill={ink.paper}>
          {t.box}
        </Label>
      </g>
      <Move to={at === 1 ? [stranger, bench] : [-60, bench]} ms={600}>
        <Stranger />
      </Move>
      <Move to={mouse}>
        <Runner look={at === 3 ? -1 : at === 2 ? -1 : 1} />
      </Move>
      {papers.map(({ title, lines }, i) => (
        <g
          key={title}
          transform={`translate(${left + i * step - pw / 2 + (wide ? 0 : 0)} ${bench - 4})`}
        >
          <Sheet w={pw} h={ph}>
            <Label
              at={[8, 16]}
              size={12}
              fill={i === 0 ? ink.wall : ink.plank}
              anchor="start"
            >
              {title}
            </Label>
            {lines.map((text, k) => (
              <Label
                key={k}
                at={[8, 32 + k * 14]}
                size={12}
                fill={ink.dark}
                anchor="start"
              >
                {text}
              </Label>
            ))}
          </Sheet>
        </g>
      ))}
      {/* The order somebody adds to the last paper. */}
      <Move
        to={
          at === 0
            ? [stranger, bench - 40]
            : [left + 2 * step, bench + ph - (wide ? 16 : 18)]
        }
        show={at > 0}
        delay={at === 1 ? 500 : 0}
        ms={600}
      >
        <Note text={t.order} fill={ink.shirt} />
      </Move>
      <Move
        to={wide ? [printer + 44, bench - 106] : [printer - 12, bench - 112]}
        show={at === 2}
        ease="pop"
      >
        <Bubble w={noteWidth(t.slip, 13)} tail={wide ? -34 : 10}>
          <Label at={[0, -11]} size={13} fill={ink.dark}>
            {t.slip}
          </Label>
        </Bubble>
      </Move>
      <Move
        to={wide ? [448, bench - 74] : [146, bench - 112]}
        show={at === 3}
        delay={at === 3 ? 300 : 0}
        ease="pop"
      >
        <Bubble w={noteWidth(t.askFirst, 13)} tail={wide ? 44 : 58}>
          <Label at={[0, -11]} size={13} fill={ink.dark}>
            {t.askFirst}
          </Label>
        </Bubble>
      </Move>
    </>
  )
}

// Inspect: five test questions. After a change only the broken one is looked at, and
// then all of them.
const MARKS = [
  [true, true, false, true, true],
  [null, null, true, null, null],
  [true, true, true, true, false],
] as const
function InspectScene({ at, wide }: SceneProps) {
  const t = useWords(words).inspect
  const [w, h, bench] = wide ? [640, 262, 216] : [320, 330, 284]
  const [pw, ph] = wide ? [84, 78] : [86, 66]
  const spots: Point[] = wide
    ? [0, 1, 2, 3, 4].map((i) => [30 + i * 96, 34])
    : [0, 1, 2, 3, 4].map((i) => [
        14 + (i % 3) * 100,
        14 + Math.floor(i / 3) * 86,
      ])
  const good = MARKS[at].filter((m) => m).length
  const sign: Point = wide ? [420, bench - 44] : [262, 142]

  return (
    <>
      <Shop w={w} h={h} bench={bench} drawers={false} drying={false} />
      <g transform={`translate(${wide ? 566 : 276} ${bench})`}>
        <Printer look={-1} mood={at === 2 ? "puzzled" : "calm"} />
      </g>
      <Move
        to={
          at === 1
            ? [spots[2][0] + (wide ? 40 : -26), bench + 18]
            : [wide ? 96 : 60, bench + 18]
        }
        ms={700}
      >
        <Runner look={1} />
      </Move>
      {spots.map(([x, y], i) => {
        const hidden = at === 1 && i !== 2
        return (
          <Fragment key={i}>
            <g transform={`translate(${x} ${y})`} opacity={hidden ? 0.45 : 1}>
              <Sheet w={pw} h={ph}>
                {t.tests[i].map((line, k) => (
                  <Label
                    key={k}
                    at={[pw / 2, 24 + k * 16]}
                    size={12.5}
                    fill={ink.dark}
                  >
                    {line}
                  </Label>
                ))}
              </Sheet>
            </g>
            {MARKS.map((marks, step) => (
              <Move
                key={step}
                to={[x + pw - 8, y + ph - 4]}
                show={at === step && marks[i] !== null}
                delay={at === step && step === 2 ? i * 160 : 0}
                ease="pop"
              >
                <Verdict ok={!!marks[i]} />
              </Move>
            ))}
          </Fragment>
        )
      })}
      <Move
        to={wide ? [566, bench + 16] : [250, bench + 16]}
        show={at > 0}
        ease="pop"
      >
        <Note text={t.rule} fill={ink.lime} />
      </Move>
      {MARKS.map((_, step) => (
        <Move key={step} to={sign} show={at === step}>
          <Label at={[0, 0]} size={wide ? 19 : 17} fill={ink.lime}>
            {step === 1 ? t.oneChecked : t.score(good)}
          </Label>
        </Move>
      ))}
    </>
  )
}

export const NotesMap = () => (
  <SceneFigure
    scene={NotesMapScene}
    narrow={[320, 300]}
    wide={[640, 280]}
    text={useWords(words).notesMap}
  />
)
export const Fetch = () => (
  <SceneFigure
    scene={FetchScene}
    narrow={[320, 320]}
    wide={[640, 262]}
    text={useWords(words).fetch}
  />
)
export const Slips = () => (
  <SceneFigure
    scene={SlipsScene}
    narrow={[320, 326]}
    wide={[640, 262]}
    text={useWords(words).slips}
  />
)
export const Forged = () => (
  <SceneFigure
    scene={ForgedScene}
    narrow={[320, 344]}
    wide={[640, 270]}
    text={useWords(words).forged}
  />
)
export const Inspect = () => (
  <SceneFigure
    scene={InspectScene}
    narrow={[320, 330]}
    wide={[640, 262]}
    text={useWords(words).inspect}
  />
)
