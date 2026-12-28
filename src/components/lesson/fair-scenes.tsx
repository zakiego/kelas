import { useWords } from "@/i18n"
import {
  at0,
  Awning,
  Book,
  Counter,
  ink,
  Name,
  Night,
  Penguin,
  Phone,
  Photo,
  Rabbit,
  Room,
  Sign,
  Trail,
  Turns,
  Turtle,
} from "./fair-world"
import { words } from "./figures/words/fair"
import {
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The drawings of System design Basic. Numbers in a picture are the ones from its
// lesson.

// Booth: a photo is only somewhere else once it's in the book.
function BoothScene({ at, wide }: SceneProps) {
  const t = useWords(words).booth
  const [w, h] = wide ? [640, 270] : [320, 350]
  const room: Point = wide ? [292, 74] : [14, 56]
  const [rw, rh] = wide ? [336, 152] : [292, 128]
  const floor = room[1] + rh - 7
  const outside = wide ? 236 : 316
  const ana: Point = wide ? [70, outside] : [74, outside]
  const budi: Point = wide ? [190, outside] : [236, outside]
  const clerk: Point = wide ? [362, floor] : [82, floor]
  const book: Point = wide ? [560, floor - 42] : [252, floor - 42]
  const turtle: Point = wide ? [478, floor] : [172, floor]
  const inPhone = (who: Point): Point => [who[0] + 30, who[1] - 34]
  const counter: Point = wide ? [312, floor - 36] : [112, floor - 34]
  // On the page, and the copies that go to somebody.
  const page: Point = [book[0] + 20, book[1] + 8]
  const first = [inPhone(ana), counter, page, page][at]

  return (
    <>
      <Night w={w} h={h} floor={wide ? 206 : 262} wheel={wide ? 132 : 160} />
      <g transform={at0(room)}>
        <Room w={rw} h={rh} />
      </g>
      <g transform={at0([room[0] - 8, room[1] - 4])}>
        <Awning w={rw + 16} />
      </g>
      <g transform={at0([turtle[0], turtle[1]])}>
        <Turtle right mood={at > 1 ? "happy" : "calm"} delay={500} />
      </g>
      <g transform={at0(book)}>
        <Book />
      </g>
      <Move to={at === 2 ? [clerk[0] + 18, clerk[1]] : clerk} ms={400}>
        <Penguin left={!wide ? false : at !== 2} mood={at ? "happy" : "calm"} />
      </Move>
      <g transform={at0([wide ? 312 : 82, floor])}>
        <Counter w={wide ? 40 : 84} />
      </g>
      {[
        { who: ana, scarf: ink.blue, name: "Ana" },
        { who: budi, scarf: ink.green, name: "Budi" },
      ].map(({ who, scarf, name }, i) => (
        <g key={name} transform={at0(who)}>
          <Rabbit
            scarf={scarf}
            mood={
              i ? (at === 3 ? "happy" : at === 0 ? "sad" : "calm") : "happy"
            }
            delay={i && at === 3 ? 900 : 0}
          />
          <g transform="translate(30 -30)">
            <Phone />
          </g>
          <circle cx={15} cy={-15} r={4.5} fill={ink.fur} />
          <Name at={[2, 20]}>{name}</Name>
        </g>
      ))}
      {[
        [inPhone(ana), counter],
        [counter, page],
        [page, inPhone(budi)],
      ].map(([from, to], i) => (
        <Move key={i} to={[0, 0]} show={at === i + 1} delay={500}>
          <Trail
            from={[from[0] + (i === 2 ? -14 : 12), from[1] - 10]}
            to={[to[0] + (i === 2 ? 16 : -14), to[1] - 12]}
            bend={i === 2 ? (wide ? 70 : 10) : i ? 34 : wide ? 60 : 10}
          />
        </Move>
      ))}
      {/* Ana keeps hers, and what travels is a copy. */}
      <Move to={inPhone(ana)}>
        <Photo s={0.82} />
      </Move>
      <Move to={inPhone(budi)} show={at < 3}>
        <Label at={[0, 7]} size={20} fill={ink.red}>
          ?
        </Label>
      </Move>
      <Move to={first} show={at > 0} ms={700} delay={100}>
        <Photo s={0.95} />
      </Move>
      <Move
        to={at === 3 ? inPhone(budi) : page}
        show={at === 3}
        via={
          at === 3
            ? wide
              ? [page, [clerk[0], floor - 40], [counter[0], floor - 44]]
              : [page, [clerk[0], floor - 40]]
            : undefined
        }
        ms={1100}
      >
        <Photo s={0.82} />
      </Move>
      <Move to={wide ? [book[0], room[1] + 36] : [book[0] - 4, room[1] + 32]}>
        <Label at={[0, 0]} size={13.5} fill={ink.dark}>
          {t.book}
        </Label>
      </Move>
    </>
  )
}

// How many are in line at each step, with one rabbit for 50 people.
const LINE = [0, 100, 300, 300]
const COATS = [
  ink.blue,
  ink.green,
  ink.violet,
  ink.orange,
  ink.red,
  ink.lamp,
  ink.shell,
]

// Line: ten more a minute come than she can help.
function LineScene({ at, wide }: SceneProps) {
  const t = useWords(words).line
  const [w, h] = wide ? [640, 262] : [320, 366]
  const window: Point = wide ? [548, 214] : [252, 220]
  const n = LINE[at] / 50
  // On a phone the line goes back and forth.
  const spot = (i: number): Point =>
    wide
      ? [window[0] - 66 - i * 58, 232]
      : i < 3
        ? [window[0] - 62 - i * 56, 240]
        : [window[0] - 174 + (i - 3) * 56, 324]

  return (
    <>
      <Night w={w} h={h} floor={wide ? 200 : 208} wheel={wide ? 90 : 60} />
      <g transform={at0([window[0] - 46, window[1] - 112])}>
        <Room w={92} h={112} />
        <g transform="translate(-6 -4)">
          <Awning w={104} />
        </g>
      </g>
      <g transform={at0([window[0], window[1] - 14])}>
        <Penguin
          left
          tired={at > 1}
          mood={at > 1 ? "sad" : at ? "calm" : "happy"}
        />
      </g>
      <g transform={at0(window)}>
        <Counter w={88} />
      </g>
      {/* The one who is being helped. */}
      <g transform={at0([window[0] - 66 + (wide ? 0 : 4), wide ? 232 : 240])}>
        {at === 0 && <Rabbit scarf={ink.gray} mood="happy" />}
      </g>
      {Array.from({ length: 7 }, (_, i) => {
        const here = i < n
        // The last ones have had enough.
        const goes = at === 3 && i > 3
        const to = spot(i)
        return (
          <Move
            key={i}
            to={
              goes
                ? [to[0] - (wide ? 62 : -14), to[1] + (wide ? 14 : 22)]
                : here
                  ? to
                  : [wide ? -60 : -50, to[1]]
            }
            show={here}
            ms={700}
            delay={here && !goes ? i * 90 : 0}
          >
            <Rabbit
              scarf={COATS[i]}
              fur={i % 2 ? ink.fur : ink.cream}
              left={goes}
              mood={goes ? "sad" : at > 1 ? "sad" : "calm"}
            />
          </Move>
        )
      })}
      <g transform={at0(wide ? [222, 44] : [160, 34])}>
        <Sign w={wide ? 330 : 288} h={58}>
          <Turns at={at} of={t.rate} y={23} size={wide ? 16 : 14.5} />
          <Turns at={at} of={t.count} y={46} size={17} fill={ink.red} />
        </Sign>
      </g>
      <Move to={wide ? [222, 122] : [104, 116]} show={at > 0}>
        <Name at={[0, 0]}>{t.each}</Name>
      </Move>
    </>
  )
}

// One book: four windows, and all the clerks wait for the same turtle. What helps is
// asking her less.
function OneBookScene({ at, wide }: SceneProps) {
  const t = useWords(words)["one-book"]
  const [w, h] = wide ? [640, 316] : [320, 352]
  const room: Point = [wide ? 40 : 10, 50]
  const [rw, rh] = wide ? [560, 184] : [300, 206]
  const floor = room[1] + rh - 7
  const windows = wide ? [112, 226, 340, 454] : [48, 118, 188, 258]
  const open = at === 0 ? 1 : 4
  const book: Point = wide ? [548, 108] : [268, 104]
  const turtle: Point = wide ? [462, 150] : [186, 146]
  // Where a clerk waits for her turn.
  const inLine = (i: number): Point =>
    wide ? [396 - i * 66, 150] : [126 - i * 33, 146]
  const slips = at === 3 ? 1 : 4

  return (
    <>
      <Night w={w} h={h} floor={wide ? 226 : 246} lamps={false} />
      <g transform={at0(room)}>
        <Room w={rw} h={rh} />
      </g>
      <g transform={at0([room[0] - 6, room[1] - 4])}>
        <Awning w={rw + 12} h={20} />
      </g>
      {/* The floor at the back, where the book is. */}
      <path
        d={`M${room[0] + 2} ${turtle[1] + 2}H${room[0] + rw - 2}`}
        stroke={ink.wood}
        strokeWidth={5}
      />
      <g transform={at0(turtle)}>
        <Turtle right tired={at === 2} mood={at === 3 ? "happy" : "calm"} />
      </g>
      <g transform={at0(book)}>
        <g transform={`scale(${wide ? 1 : 0.9})`}>
          <Book stand={14} />
        </g>
      </g>
      {windows.map((x, i) => {
        const on = i < open
        // In the third picture everyone is at the back, in the last one the first two.
        const back = (at === 0 && i === 0) || at === 2 || (at === 3 && i === 0)
        const place = back
          ? inLine(at === 0 ? 0 : i)
          : ([x, floor - 10] as const)
        return (
          <g key={x}>
            <Move to={place} show={on} ms={700} delay={at === 1 ? i * 120 : 0}>
              <g transform={`scale(${wide ? 0.95 : 0.72})`}>
                <Penguin mood={at === 3 ? "happy" : at === 2 ? "sad" : "calm"}>
                  {Array.from({ length: 4 }, (_, k) => (
                    <Move
                      key={k}
                      to={[4 + k * 5, -14 - k * 6]}
                      scale={1.25}
                      show={k < slips}
                    >
                      <rect
                        x={-7}
                        y={-9}
                        width={15}
                        height={17}
                        rx={1.5}
                        fill={ink.white}
                        stroke={ink.dark}
                        strokeWidth={1.2}
                      />
                      <path
                        d="M-4-4H5M-4 0H3"
                        stroke={ink.gray}
                        strokeWidth={1.6}
                      />
                    </Move>
                  ))}
                </Penguin>
              </g>
            </Move>
            <g transform={at0([x, floor])}>
              <Counter w={wide ? 84 : 52} />
            </g>
            <Move to={[x, floor - 29]} show={!on}>
              <rect
                x={wide ? -42 : -26}
                y={-20}
                width={wide ? 84 : 52}
                height={20}
                rx={3}
                fill={ink.plank}
              />
              <path
                d={wide ? "M-34-13H34M-34-7H34" : "M-20-13H20M-20-7H20"}
                stroke={ink.wood}
                strokeWidth={2}
              />
            </Move>
          </g>
        )
      })}
      {Array.from({ length: 8 }, (_, i) => {
        // One line first, then two at every window, and in the end one at most.
        const col = at === 0 ? 0 : i % 4
        const row = at === 0 ? i : Math.floor(i / 4)
        const helped = at === 3 && row > 0
        const line = wide ? 46 : 32
        const to: Point =
          at === 0
            ? [windows[0] + 8 + row * line, wide ? 290 : 318]
            : [
                windows[col] + (row ? (wide ? 34 : 18) : wide ? -10 : -10),
                (wide ? 286 : 310) + row * (wide ? 18 : 30),
              ]
        return (
          <Move
            key={i}
            to={helped ? [to[0], h + 90] : to}
            ms={700}
            delay={at === 1 ? i * 50 : 0}
          >
            <g transform={`scale(${wide ? 0.8 : 0.62})`}>
              <Rabbit
                scarf={COATS[i % COATS.length]}
                fur={i % 2 ? ink.fur : ink.cream}
                mood={at === 3 ? "happy" : at === 2 ? "sad" : "calm"}
              />
            </g>
          </Move>
        )
      })}
      <g transform={at0([w / 2, 7])}>
        <Sign w={wide ? 330 : 292} h={27}>
          <Turns at={at} of={t.signs} y={18} size={14} />
        </Sign>
      </g>
    </>
  )
}

// Board: an answer that's close by, until it isn't right anymore.
function BoardScene({ at, wide }: SceneProps) {
  const t = useWords(words).board
  const [w, h] = wide ? [640, 270] : [320, 350]
  const room: Point = wide ? [300, 70] : [14, 54]
  const [rw, rh] = wide ? [328, 150] : [292, 130]
  const floor = room[1] + rh - 7
  const outside = wide ? 238 : 318
  const book: Point = wide ? [564, floor - 42] : [250, floor - 42]
  const turtle: Point = wide ? [480, floor] : [160, floor]
  const board: Point = wide ? [214, 130] : [212, 226]
  // She goes to the book for every question, until there's a board.
  // She only leaves her window to write on the board.
  const writes = at === 1 || at === 4
  const clerk: Point = writes
    ? wide
      ? [286, outside]
      : [290, outside + 6]
    : at === 0
      ? wide
        ? [424, floor]
        : [112, floor]
      : wide
        ? [344, floor]
        : [62, floor]
  const moved = at > 2
  const right = at === 4 || at === 1 || at === 2
  const readers: Point[] = wide
    ? [
        [44, outside],
        [100, outside],
        [156, outside],
      ]
    : [
        [34, outside],
        [82, outside],
        [130, outside],
      ]

  return (
    <>
      <Night w={w} h={h} floor={wide ? 206 : 262} />
      <g transform={at0(room)}>
        <Room w={rw} h={rh} />
      </g>
      <g transform={at0([room[0] - 8, room[1] - 4])}>
        <Awning w={rw + 16} />
      </g>
      <g transform={at0(turtle)}>
        <Turtle right />
      </g>
      <g transform={at0(book)}>
        <Book lines={false}>
          <Label at={[-19, 2]} size={12} fill={ink.dark}>
            {t.show}
          </Label>
          <Move to={[19, 4]} show={!moved}>
            <Label at={[0, 0]} size={15} fill={ink.dark}>
              8:00
            </Label>
          </Move>
          <Move to={[19, 4]} show={moved} delay={300}>
            <Label at={[0, 0]} size={15} fill={ink.red}>
              9:00
            </Label>
          </Move>
        </Book>
      </g>
      <Move to={clerk} ms={700}>
        {!writes && (
          <Penguin left={at > 0} mood={at === 3 ? "calm" : "happy"} />
        )}
      </Move>
      <g transform={at0([wide ? 332 : 62, floor])}>
        <Counter w={wide ? 56 : 80} />
      </g>
      {/* The board stands outside, where everybody walks by. */}
      <Move to={board} show={at > 0} delay={at === 1 ? 500 : 0}>
        <path
          d={wide ? "M-28 34-34 108M28 34 34 108" : "M-28 30-32 92M28 30 32 92"}
          stroke={ink.plank}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <rect
          x={-50}
          y={-34}
          width={100}
          height={72}
          rx={5}
          fill={ink.board}
          stroke={ink.wood}
          strokeWidth={5}
        />
        <Label at={[0, -9]} size={16} fill={ink.white}>
          {t.show}
        </Label>
        <Move to={[0, 24]} show={at < 4}>
          <Label at={[0, 0]} size={28} fill={ink.lamp}>
            8:00
          </Label>
        </Move>
        <Move to={[0, 24]} show={at === 4} delay={350}>
          <Label at={[0, 0]} size={28} fill={ink.lamp}>
            9:00
          </Label>
        </Move>
        <Move to={[50, -34]} show={at > 1} delay={500}>
          <circle
            r={13}
            fill={right ? ink.green : ink.red}
            stroke={ink.white}
            strokeWidth={2.4}
          />
          <path
            d={
              right
                ? "M-5.500 .5-1.500 4.500 6-4"
                : "M-4.500-4.500 4.500 4.500M4.500-4.500-4.500 4.500"
            }
            fill="none"
            stroke={ink.white}
            strokeWidth={2.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Move>
      </Move>
      <Move to={clerk} ms={700} show={writes}>
        <Penguin left mood="happy">
          <path
            d="M2 4-9-12"
            stroke={ink.white}
            strokeWidth={5}
            strokeLinecap="round"
          />
        </Penguin>
      </Move>
      {readers.map((to, i) => (
        <Move key={i} to={to}>
          <Rabbit
            scarf={COATS[i]}
            fur={i % 2 ? ink.fur : ink.cream}
            mood={at === 3 ? "calm" : at > 0 ? "happy" : "calm"}
          />
          <Move to={[6, -76]} show={at === 0} scale={at === 0 ? 1 : 0.6}>
            <circle r={12} fill={ink.white} />
            <path d="M-4 9-7 17 4 10Z" fill={ink.white} />
            <Label at={[0, 6]} size={17} fill={ink.dark}>
              ?
            </Label>
          </Move>
        </Move>
      ))}
    </>
  )
}

const ROWS = ["Ana", "Budi", "Siti"]

// A page of orders, with its rows. 0,0 is the middle of the page.
const Page = ({ rows, torn }: { rows: readonly string[]; torn?: boolean }) => (
  <>
    <rect
      x={-26}
      y={-30}
      width={52}
      height={60}
      rx={3}
      fill={ink.white}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    {rows.map((name, i) => (
      <Label
        key={name}
        at={[0, -12 + i * 17]}
        size={14}
        fill={torn ? ink.gray : ink.dark}
      >
        {name}
      </Label>
    ))}
  </>
)

// A book that's open on one page. Without one you see the tear.
const OpenBook = () => (
  <>
    <path
      d="M0 34V54M-16 54H16"
      stroke={ink.plank}
      strokeWidth={6}
      strokeLinecap="round"
    />
    <rect x={-34} y={-36} width={68} height={72} rx={5} fill={ink.red} />
    <path
      d="M-28-31H28L25-25 28-19 24-12 28-5 25 2 28 9 24 16 28 23 25 31H-28Z"
      fill={ink.wall}
    />
  </>
)

// Two books: the copy follows every change, also the wrong ones. The box from last night
// doesn't.
function TwoBooksScene({ at, wide }: SceneProps) {
  const t = useWords(words)["two-books"]
  const [w, h] = wide ? [640, 280] : [320, 372]
  const main: Point = wide ? [150, 158] : [84, 128]
  const second: Point = wide ? [336, 158] : [238, 128]
  const box: Point = wide ? [540, 214] : [160, 318]
  const gone = (from: Point): Point => [from[0] - 24, from[1] + 74]
  const back = at === 3

  return (
    <>
      <Night
        w={w}
        h={h}
        floor={wide ? 206 : 178}
        wheel={wide ? 436 : undefined}
      />
      {/* The box is kept somewhere else, up on a hill of its own. */}
      <ellipse
        cx={box[0]}
        cy={box[1] + 34}
        rx={wide ? 92 : 150}
        ry={wide ? 46 : 40}
        fill={ink.hill}
      />
      <g transform={at0(main)}>
        <OpenBook />
      </g>
      <g transform={at0(second)}>
        <OpenBook />
      </g>
      <g transform={at0([main[0] - (wide ? 74 : 50), main[1] + 58])}>
        <g transform={wide ? undefined : "scale(.72)"}>
          <Turtle right mood={at === 0 ? "calm" : back ? "happy" : "sad"} />
        </g>
      </g>
      <g transform={at0([second[0] + (wide ? 58 : 48), second[1] + 58])}>
        <g transform={wide ? undefined : "scale(.8)"}>
          <Penguin left mood={at === 2 ? "sad" : "calm"} />
        </g>
      </g>
      {/* The page of the first book, and the same page in its copy. */}
      <Move
        to={at === 0 ? main : gone(main)}
        turn={at === 0 ? 0 : -24}
        show={at < 3}
        ms={700}
      >
        <Page rows={ROWS} torn={at > 0} />
      </Move>
      <Move
        to={at < 2 ? second : gone(second)}
        turn={at < 2 ? 0 : -24}
        show={at < 3}
        ms={700}
      >
        <Page rows={ROWS} torn={at > 1} />
      </Move>
      <Move to={[(main[0] + second[0]) / 2, main[1] - 6]} show={at < 3}>
        <path
          d="M-20 0H16M8-8 17 0 8 8"
          fill="none"
          stroke={ink.lamp}
          strokeWidth={4.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Move>
      {/* What was written today isn't in it. */}
      <g transform={at0(box)}>
        <Move to={[0, back ? -44 : -30]} turn={back ? -16 : 0} ms={400}>
          <rect x={-36} y={-9} width={72} height={13} rx={4} fill={ink.plank} />
        </Move>
        <rect x={-33} y={-28} width={66} height={36} rx={3} fill={ink.wood} />
        <circle cy={-10} r={5} fill={ink.lamp} />
      </g>
      <Move
        to={back ? main : [box[0], box[1] - 18]}
        via={
          back ? hop([box[0], box[1] - 30], main, wide ? 80 : 30) : undefined
        }
        show={back}
        ms={1000}
        delay={250}
      >
        <Page rows={ROWS.slice(0, 2)} />
        {/* The place where Siti was. */}
        <path
          d="M-17 18H17"
          stroke={ink.red}
          strokeWidth={2.4}
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
      </Move>
      <Move to={[0, 0]} show={back} delay={1000}>
        <Trail
          from={[box[0] - (wide ? 30 : 10), box[1] - 52]}
          to={[main[0] + 34, main[1] + (wide ? -34 : 26)]}
          bend={wide ? 74 : 10}
        />
      </Move>
      <Name at={[main[0], main[1] - 46]}>{t.main}</Name>
      <Name at={[second[0], second[1] - 46]}>{t.second}</Name>
      <Name at={[box[0], box[1] + 28]}>{t.box}</Name>
    </>
  )
}

export const scenes = {
  booth: { scene: BoothScene, narrow: [320, 350], wide: [640, 270] },
  line: { scene: LineScene, narrow: [320, 366], wide: [640, 262] },
  "one-book": { scene: OneBookScene, narrow: [320, 352], wide: [640, 316] },
  board: { scene: BoardScene, narrow: [320, 350], wide: [640, 270] },
  "two-books": { scene: TwoBooksScene, narrow: [320, 372], wide: [640, 280] },
} as const

const figure = (name: keyof typeof scenes) => () => (
  <SceneFigure {...scenes[name]} text={useWords(words)[name]} />
)

export const Booth = figure("booth")
export const LineFigure = figure("line")
export const OneBook = figure("one-book")
export const Board = figure("board")
export const TwoBooks = figure("two-books")
