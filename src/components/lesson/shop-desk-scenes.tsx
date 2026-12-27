import { useWords } from "@/i18n"
import { words } from "./figures/words/shop"
import { ANA, BUDI, Person } from "./program-world"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"
import { COVERS, ink, Plank, Room, Tortoise } from "./shop-world"

// Two more scenes in the bookshop, for SQL Intermediate.

// The writers in the order their books came in. A place on the shelf has a number and
// nothing else, like a row in a table.
const WRITERS = [
  "Woolf",
  "Eliot",
  "Poe",
  "Austen",
  "Verne",
  "Kafka",
  "Swift",
  "Hugo",
  "Thoreau",
  "Defoe",
  "Tolstoy",
  "Gogol",
] as const
const WANTED = WRITERS.indexOf("Thoreau")
const NEW = "Joyce"

const Spine = ({
  writer,
  place,
  color,
  looked,
  found,
  delay = 0,
}: {
  writer: string
  place: number
  color: string
  looked?: boolean
  found?: boolean
  delay?: number
}) => (
  <>
    <Move to={[0, 0]} show={!!found} delay={delay} ms={200}>
      <rect x={-18} y={-72} width={36} height={78} rx={5} fill={ink.sun} />
    </Move>
    <rect
      x={-13}
      y={-66}
      width={26}
      height={66}
      rx={2.5}
      fill={color}
      stroke={ink.plank}
      strokeWidth={1.8}
    />
    <path
      d="M-13-58H13M-13-9H13"
      stroke={ink.paper}
      strokeWidth={1.4}
      opacity={0.5}
    />
    <g transform="translate(3.600 -13) rotate(-90)">
      <Label at={[0, 0]} size={10} fill={ink.paper} anchor="start">
        {writer}
      </Label>
    </g>
    <Label at={[0, 21]} size={10.5} fill={ink.paper} mono>
      {place}
    </Label>
    {/* One look, one mark. */}
    <Move
      to={[0, -76]}
      show={!!looked}
      scale={looked ? 1 : 0.3}
      delay={delay}
      ms={200}
    >
      <ellipse
        rx={7}
        ry={4.4}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={1.4}
      />
      <circle r={2.2} fill={ink.dark} />
    </Move>
  </>
)

// A card of the drawer: the writer, and the place on the shelf.
const Card = ({
  writer,
  place,
  hot,
}: {
  writer: string
  place: number
  hot?: boolean
}) => (
  <>
    <rect
      x={-56}
      y={-9}
      width={112}
      height={18}
      rx={2}
      fill={hot ? ink.apron : ink.paper}
      stroke={ink.dark}
      strokeWidth={1.4}
    />
    <Label at={[-49, 4]} size={11} fill={ink.dark} anchor="start">
      {writer}
    </Label>
    <Label at={[49, 4]} size={11} fill={ink.dark} anchor="end" mono>
      {place}
    </Label>
  </>
)

// Drawer: without an index every book is looked at. The drawer has a card for each one,
// by the alphabet, and a card says where to walk. A new book needs a new card too.
function DrawerScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 330] : [320, 520]
  const floor = wide ? 268 : 236
  const across = 6
  const spot = (i: number): Point => [
    (wide ? 44 : 34) + (i % across) * (wide ? 47 : 42) + (i >= 12 ? 0 : 0),
    104 + Math.floor(i / across) * 102,
  ]
  const added = at === 4
  const cards = [
    ...WRITERS.map((writer, i) => ({ writer: writer as string, place: i + 1 })),
  ]
  if (added) cards.push({ writer: NEW, place: 13 })
  cards.sort((a, b) => (a.writer < b.writer ? -1 : 1))
  const cabinet: Point = wide ? [470, 32] : [92, 262]
  const target = spot(WANTED)
  const beside: Point = [target[0] + (wide ? 34 : 34), floor + (wide ? 36 : 0)]
  const clerk: Point = wide
    ? [at === 1 ? 300 : at === 3 ? beside[0] : 366, 306]
    : [at === 1 ? 286 : 226, 506]
  const ask: Point = wide ? [590, 312] : [284, 506]

  return (
    <>
      <Room w={w} h={h} floor={floor} />
      {[0, 1].map((row) => (
        <Plank
          key={row}
          from={[wide ? 18 : 10, spot(row * across)[1]]}
          to={wide ? 356 : 310}
        />
      ))}
      {WRITERS.map((writer, i) => (
        <g key={writer} transform={`translate(${spot(i).join()})`}>
          <Spine
            writer={writer}
            place={i + 1}
            color={COVERS[(i * 5 + 1) % COVERS.length]}
            looked={at === 1}
            found={(at === 1 || at === 3) && i === WANTED}
            delay={
              at === 1 ? i * 110 + (i === WANTED ? 150 : 0) : at === 3 ? 500 : 0
            }
          />
        </g>
      ))}
      {/* The new book just goes in the next free place. */}
      <Move
        to={
          added
            ? [spot(11)[0] + (wide ? 47 : 41), spot(11)[1]]
            : [wide ? 366 : 300, floor + 30]
        }
        show={added}
        ms={600}
      >
        <Spine writer={NEW} place={13} color={ink.red} />
      </Move>

      {/* The cabinet, with its drawer of sorted cards. */}
      <g transform={`translate(${cabinet.join()})`}>
        <rect
          x={-70}
          y={-14}
          width={140}
          height={wide ? 244 : 236}
          rx={5}
          fill={ink.wood}
          stroke={ink.plank}
          strokeWidth={2}
        />
        <Label at={[0, 2]} size={11} fill={ink.paper}>
          A - Z
        </Label>
        {cards.map(({ writer, place }, i) => (
          <Move
            key={writer}
            to={[
              (at === 2 || at === 3) && writer === "Thoreau"
                ? wide
                  ? -14
                  : 14
                : 0,
              19 + i * (added ? 17 : 17.5),
            ]}
            delay={added && writer === NEW ? 700 : 0}
          >
            <Card
              writer={writer}
              place={place}
              hot={
                ((at === 2 || at === 3) && writer === "Thoreau") ||
                (added && writer === NEW)
              }
            />
          </Move>
        ))}
      </g>

      <Move to={clerk} ms={at === 1 ? 1300 : 700}>
        <Tortoise
          mood={at === 1 ? "oh" : at === 3 ? "happy" : "calm"}
          moodDelay={at === 1 ? 1300 : 0}
          eyes={
            at === 2 || at === 4 ? (wide ? 0.9 : -0.9) : at === 0 ? 0.6 : -0.8
          }
          left={at === 1 || at === 3 ? 128 : at === 2 && !wide ? 100 : 16}
          right={at === 2 && wide ? -118 : -16}
        />
      </Move>
      <g transform={`translate(${ask.join()})`}>
        <Person
          look={ANA}
          mood={at === 1 || at === 3 ? "happy" : "calm"}
          eyes={-0.6}
        />
      </g>
      <Move to={[ask[0] - (wide ? 6 : 14), ask[1] - 100]} show={at < 4}>
        <path
          d="M-38-15H38V8H12L6 16 0 8H-38Z"
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <Label at={[0, 1]} size={12} fill={ink.dark}>
          Thoreau?
        </Label>
      </Move>
    </>
  )
}

export function DrawerFigure() {
  return (
    <SceneFigure
      scene={DrawerScene}
      narrow={[320, 520]}
      wide={[640, 330]}
      text={useWords(words).drawer}
    />
  )
}

const Coin = () => (
  <>
    <ellipse
      rx={15}
      ry={5.6}
      cy={3}
      fill="oklch(0.7 0.13 75)"
      stroke={ink.dark}
      strokeWidth={1.4}
    />
    <ellipse
      rx={15}
      ry={5.6}
      fill={ink.apron}
      stroke={ink.dark}
      strokeWidth={1.4}
    />
  </>
)

// A jar on 0,0 with room for seven coins of 10.
const Jar = ({ name, amount }: { name: string; amount: number }) => (
  <>
    <rect
      x={-25}
      y={-82}
      width={50}
      height={82}
      rx={9}
      fill={ink.paper}
      opacity={0.3}
    />
    <rect
      x={-25}
      y={-82}
      width={50}
      height={82}
      rx={9}
      fill="none"
      stroke={ink.paper}
      strokeWidth={2.4}
    />
    <rect x={-20} y={-90} width={40} height={9} rx={3} fill={ink.soft} />
    <Label at={[0, 20]} size={13} fill={ink.dark}>
      {name}
    </Label>
    <Label at={[0, 37]} size={14} fill={ink.dark} mono>
      {amount}
    </Label>
  </>
)

// Halfway: Ana gives Budi two coins. When the light goes out between taking and giving,
// they're gone. In a transaction both changes are only chalk on a board until COMMIT.
function HalfwayScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 324] : [320, 440]
  const floor = wide ? 252 : 330
  const shelf = wide ? 226 : 300
  const jars: Record<"ana" | "budi", Point> = wide
    ? { ana: [196, shelf], budi: [444, shelf] }
    : { ana: [84, shelf], budi: [236, shelf] }
  const lost = at === 2
  const dark = at === 1 || at === 4
  const moved = at === 5
  const ana = at === 1 || lost ? 3 : moved ? 3 : 5
  const budi = moved ? 3 : 1
  const board = at > 2
  const middle: Point = [(jars.ana[0] + jars.budi[0]) / 2, shelf]
  const at0: Point = wide ? [50, 246] : [30, 324]
  const at1: Point = wide ? [590, 246] : [290, 324]

  return (
    <>
      <Room w={w} h={h} floor={floor} />
      {/* The blackboard is where changes wait. */}
      <g transform={`translate(${w / 2} ${wide ? 24 : 34})`}>
        <Move to={[0, board ? 0 : -14]} show={board}>
          <rect
            x={-104}
            y={-8}
            width={208}
            height={92}
            rx={5}
            fill="oklch(0.33 0.035 160)"
            stroke={ink.wood}
            strokeWidth={6}
          />
          {["BEGIN", "Ana -20", "Budi +20", "COMMIT"].map((line, i) => {
            const shown =
              at === 3 ? i < 3 : at === 5 ? true : at === 4 ? i < 2 : false
            return (
              <Move
                key={line}
                to={[-90, 14 + i * 19]}
                show={shown}
                delay={at === 3 || at === 5 ? i * 260 : 0}
              >
                <Label
                  at={[0, 0]}
                  size={13}
                  fill={ink.paper}
                  anchor="start"
                  mono
                >
                  {line}
                </Label>
              </Move>
            )
          })}
          <Move
            to={[70, 62]}
            show={at === 5}
            scale={at === 5 ? 1 : 1.6}
            delay={900}
            ease="pop"
          >
            <circle r={17} fill={ink.green} />
            <path
              d="M-7 0-2 6 8-6"
              fill="none"
              stroke={ink.paper}
              strokeWidth={3.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Move>
        </Move>
      </g>
      <Plank from={[wide ? 130 : 34, shelf]} to={wide ? 510 : 286} />
      {(["ana", "budi"] as const).map((who) => {
        const count = who === "ana" ? ana : budi
        return (
          <g key={who} transform={`translate(${jars[who].join()})`}>
            {Array.from({ length: 7 }, (_, i) => (
              <Move
                key={i}
                to={[0, i < count ? -9 - i * 10 : -9 - i * 10 - 46]}
                show={i < count}
                delay={moved ? 1100 : 0}
              >
                <Coin />
              </Move>
            ))}
            <g transform="translate(0 12)">
              <g transform="translate(0 -12)">
                <Jar
                  name={who === "ana" ? "Ana" : "Budi"}
                  amount={count * 10}
                />
              </g>
            </g>
          </g>
        )
      })}
      {/* The two coins on their way, and where they should have landed. */}
      <Move to={[middle[0], shelf - 58]} show={at === 1}>
        <g transform="translate(0 10)">
          <Coin />
        </g>
        <Coin />
      </Move>
      <Move to={[middle[0], shelf - 50]} show={lost}>
        <g opacity={0.9}>
          {[0, 10].map((y) => (
            <ellipse
              key={y}
              cy={y}
              rx={15}
              ry={5.6}
              fill="none"
              stroke={ink.paper}
              strokeWidth={1.8}
              strokeDasharray="4 4"
            />
          ))}
        </g>
        <Label at={[0, -14]} size={17} fill={ink.paper} mono>
          -20
        </Label>
      </Move>
      <g transform={`translate(${at0.join()}) scale(0.92)`}>
        <Person
          look={ANA}
          eyes={0.6}
          mood={lost ? "sad" : dark ? "oh" : moved ? "happy" : "calm"}
        />
      </g>
      <g transform={`translate(${at1.join()}) scale(0.92)`}>
        <Person
          look={BUDI}
          eyes={-0.6}
          mood={lost ? "sad" : dark ? "oh" : moved ? "happy" : "calm"}
        />
      </g>
      {/* The power fails. Eyes and jars can still be seen. */}
      <rect
        width={w}
        height={h}
        fill="oklch(0.16 0.03 280)"
        style={{
          opacity: dark ? 0.72 : 0,
          transition: `opacity 160ms ease ${dark ? 700 : 0}ms`,
        }}
        className="motion-reduce:delay-0!"
      />
      <Move
        to={[w - (wide ? 74 : 36), wide ? 62 : 172]}
        show={dark}
        delay={dark ? 700 : 0}
        ms={120}
      >
        <path
          d="M4-24-12 4H-1L-6 24 13-7H1L8-24Z"
          fill={ink.sun}
          stroke={ink.dark}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </Move>
      <g transform={`translate(${wide ? `${w / 2} 316` : `${w / 2} 432`})`}>
        <Tortoise
          eyes={at === 1 ? 0.5 : 0}
          mood={dark || lost ? "oh" : moved ? "happy" : "calm"}
          moodDelay={dark ? 700 : 0}
          left={at === 3 ? 150 : 16}
          right={at === 5 ? -150 : -16}
        />
      </g>
    </>
  )
}

export function HalfwayFigure() {
  return (
    <SceneFigure
      scene={HalfwayScene}
      narrow={[320, 440]}
      wide={[640, 324]}
      text={useWords(words).halfway}
    />
  )
}
