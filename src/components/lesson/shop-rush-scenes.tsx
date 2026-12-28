import { useWords } from "@/i18n"
import { words } from "./figures/words/shop"
import { ANA, BUDI, Person } from "./program-world"
import {
  Badge,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"
import { COVERS, ink, PEOPLE, Plank, Room, Tortoise } from "./shop-world"

// Three more scenes in the bookshop, for SQL Advanced. Two of them have two people who
// do something at the same moment, which one SQLite in a browser can't show for real.

const CARDS = [
  ["Bandung", "Ana"],
  ["Bandung", "Budi"],
  ["Bandung", "Citra"],
  ["Bandung", "Eko"],
  ["Makassar", "Budi"],
  ["Makassar", "Dewi"],
  ["Medan", "Ana"],
  ["Medan", "Budi"],
  ["Medan", "Fitri"],
  ["Solo", "Budi"],
  ["Solo", "Gilang"],
] as const

// What someone says or sees. The tail points at `tail`, from the middle.
const Bubble = ({
  w,
  tail = 0,
  children,
}: {
  w: number
  tail?: number
  children: string
}) => (
  <>
    <path
      d={`M${-w / 2}-15H${w / 2}V9H${tail + 7}L${tail} 18L${tail - 7} 9H${-w / 2}Z`}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
    <Label at={[0, 1.5]} size={12} fill={ink.dark}>
      {children}
    </Label>
  </>
)

// Scattered: cards sorted by city and then by name. A city is one piece of the drawer,
// but a name is spread over all of it, until the cards are sorted the other way.
function ScatteredScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 344] : [320, 500]
  const floor = wide ? 280 : 326
  const byName = at === 4
  const order = CARDS.map((_, i) => i).sort((a, b) =>
    byName ? CARDS[a][1].localeCompare(CARDS[b][1]) || a - b : a - b
  )
  const wanted = (city: string, name: string) =>
    at === 1
      ? city === "Bandung"
      : at === 2
        ? city === "Bandung" && name === "Budi"
        : at > 2 && name === "Budi"
  const ask = ["", "Bandung?", "Budi, Bandung?", "Budi?", "Budi?"][at]
  const cabinet: Point = wide ? [320, 22] : [160, 22]
  const clerk: Point = wide ? [112, 326] : [72, 486]
  const ana: Point = wide ? [540, 328] : [250, 486]
  const step = 23

  return (
    <>
      <Room w={w} h={h} floor={floor} />
      <g transform={`translate(${cabinet.join()})`}>
        <rect
          x={-112}
          y={-12}
          width={224}
          height={292}
          rx={5}
          fill={ink.wood}
          stroke={ink.plank}
          strokeWidth={2}
        />
        {CARDS.map(([city, name], i) => {
          const hot = wanted(city, name)
          const row = order.indexOf(i)
          const cells = byName ? [name, city] : [city, name]
          return (
            <Move
              key={i}
              to={[hot ? 12 : 0, 10 + row * step]}
              delay={byName ? row * 60 : 0}
              ms={byName ? 700 : 350}
            >
              <rect
                x={-88}
                y={-10}
                width={176}
                height={20}
                rx={2}
                fill={hot ? ink.apron : ink.paper}
                stroke={ink.dark}
                strokeWidth={1.4}
              />
              <Label at={[-79, 4.5]} size={12} fill={ink.dark} anchor="start">
                {cells[0]}
              </Label>
              <Label at={[8, 4.5]} size={12} fill={ink.dark} anchor="start">
                {cells[1]}
              </Label>
            </Move>
          )
        })}
        {/* One look, one eye. Only the name alone makes her look at every card. */}
        {CARDS.map(([city, name], i) => {
          const looked = at === 3 || wanted(city, name)
          return (
            <Move
              key={i}
              to={[-100, 10 + order.indexOf(i) * step]}
              show={looked}
              scale={looked ? 1 : 0.3}
              delay={at === 3 ? i * 90 : 0}
              ms={200}
            >
              <ellipse
                rx={7.5}
                ry={4.8}
                fill={ink.paper}
                stroke={ink.dark}
                strokeWidth={1.4}
              />
              <circle r={2.3} fill={ink.dark} />
            </Move>
          )
        })}
      </g>
      <g transform={`translate(${clerk.join()})`}>
        <Tortoise
          eyes={0.9}
          mood={at === 3 ? "oh" : at === 0 ? "calm" : "happy"}
          right={at === 0 ? -16 : -130}
        />
      </g>
      <g transform={`translate(${ana.join()})`}>
        <Person
          look={ANA}
          eyes={-0.6}
          mood={at === 0 || at === 3 ? "calm" : "happy"}
        />
      </g>
      <Move to={[ana[0], ana[1] - 104]} show={at > 0}>
        <Bubble w={wide ? 116 : 112}>{ask}</Bubble>
      </Move>
    </>
  )
}

export function ScatteredFigure() {
  return (
    <SceneFigure
      scene={ScatteredScene}
      narrow={[320, 500]}
      wide={[640, 344]}
      text={useWords(words).scattered}
    />
  )
}

const Book = ({ color }: { color: string }) => (
  <>
    <rect
      x={-10}
      y={-46}
      width={20}
      height={46}
      rx={2}
      fill={color}
      stroke={ink.plank}
      strokeWidth={1.6}
    />
    <path d="M-10-40H10M-10-7H10" stroke={ink.paper} opacity={0.5} />
  </>
)

// A note someone wrote for themselves, on 0,0.
const Memo = ({ children }: { children: string }) => (
  <>
    <rect
      x={-38}
      y={-17}
      width={76}
      height={31}
      rx={2}
      fill={ink.apron}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <Label at={[0, 4]} size={14} fill={ink.dark} mono>
      {children}
    </Label>
  </>
)

// Lost update: both read 5 and both write 4, but two books are gone. When they say "one
// less" instead, the database does the sums one after the other.
function LostUpdateScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 330] : [320, 450]
  const floor = wide ? 262 : 330
  const mid = w / 2
  const shelf: Point = [mid, wide ? 176 : 196]
  const again = at > 3
  // Books that are left, what's on the board, and what's on their notes.
  const left = [5, 5, 4, 3, 5, 3][at]
  const board = ["5", "5", "4", "4", "5", "3"][at]
  const { less } = useWords(words)["lost-update"]
  const notes = at === 0 ? undefined : again ? less : at > 1 ? "5-1=4" : "5"
  const notesOf = (budi: boolean) => (!again && at === 2 && budi ? "5" : notes)
  const ana: Point = wide ? [112, 300] : [56, 412]
  const budi: Point = wide ? [528, 300] : [264, 412]
  const sold = {
    ana: at === 2 || at === 3 || at === 5,
    budi: at === 3 || at === 5,
  }

  return (
    <>
      <Room w={w} h={h} floor={floor} />
      <g transform={`translate(${mid} ${wide ? 20 : 26})`}>
        <rect
          x={-64}
          y={-6}
          width={128}
          height={78}
          rx={5}
          fill="oklch(0.33 0.035 160)"
          stroke={ink.wood}
          strokeWidth={6}
        />
        <Label at={[0, 15]} size={12} fill={ink.paper} mono>
          stock
        </Label>
        <Label at={[0, 57]} size={40} fill={ink.paper} mono>
          {board}
        </Label>
        <Move
          to={[wide ? 88 : 84, 34]}
          show={at === 3 || at === 5}
          scale={at === 3 || at === 5 ? 1.1 : 0.4}
          delay={500}
          ease="pop"
        >
          <Badge
            kind={at === 5 ? "yes" : "different"}
            fill={at === 5 ? ink.green : ink.red}
            line={ink.paper}
          />
        </Move>
      </g>
      <Plank from={[mid - 92, shelf[1]]} to={mid + 92} />
      {[0, 1, 2, 3, 4].map((i) => {
        // The outer ones go: the first to Ana, the last to Budi.
        const taken = i === 0 ? sold.ana : i === 4 && sold.budi
        const owner = i === 0 ? ana : budi
        const side = i === 0 ? 34 : -34
        return (
          <Move
            key={i}
            to={
              taken
                ? [owner[0] + side, owner[1] - 24]
                : [shelf[0] - 64 + i * 32, shelf[1]]
            }
            delay={at === 5 && i === 4 ? 700 : 0}
            ms={600}
          >
            <Book color={COVERS[i]} />
          </Move>
        )
      })}
      <Label at={[mid, shelf[1] + 32]} size={13} fill={ink.paper} mono>
        {`${left}x`}
      </Label>
      {[
        { look: ANA, at: ana, isBudi: false, name: "Ana" },
        { look: BUDI, at: budi, isBudi: true, name: "Budi" },
      ].map(({ look, at: spot, isBudi, name }) => (
        <g key={name}>
          <g transform={`translate(${spot.join()})`}>
            <Person
              look={look}
              eyes={isBudi ? -0.5 : 0.5}
              mood={at === 3 ? "oh" : at === 5 ? "happy" : "calm"}
              left={!isBudi || at === 0 ? 8 : 40}
              right={isBudi || at === 0 ? -8 : -40}
            />
            <Label at={[0, 17]} size={12} fill={ink.dark}>
              {name}
            </Label>
          </g>
          <Move to={[spot[0], spot[1] - 108]} show={at > 0}>
            <Memo>{notesOf(isBudi) ?? "5"}</Memo>
          </Move>
        </g>
      ))}
      <Move to={[mid, wide ? 322 : 440]} show={again}>
        <Tortoise
          mood={at === 5 ? "happy" : "calm"}
          left={at === 5 ? 150 : 16}
          right={at === 5 ? -150 : -16}
        />
      </Move>
    </>
  )
}

export function LostUpdateFigure() {
  return (
    <SceneFigure
      scene={LostUpdateScene}
      narrow={[320, 450]}
      wide={[640, 330]}
      text={useWords(words)["lost-update"]}
    />
  )
}

const Doorway = ({ open }: { open: boolean }) => (
  <>
    <rect
      x={-27}
      y={-104}
      width={54}
      height={104}
      fill="oklch(0.36 0.06 265)"
      stroke={ink.plank}
      strokeWidth={5}
    />
    <Move to={[-24, 0]} scale={1}>
      <path
        d={open ? "M0-101 10-94V-6L0 0Z" : "M0-101H48V0H0Z"}
        fill={ink.wood}
      />
    </Move>
  </>
)

// Skew: both check that the other one is there, and both leave. They change different
// things, so nothing is overwritten, and still the rule is broken.
function SkewScene({ at, wide }: SceneProps) {
  const t = useWords(words).skew
  const [w, h] = wide ? [640, 330] : [320, 440]
  const floor = wide ? 268 : 352
  const mid = w / 2
  const doors = wide ? [70, 570] : [36, 284]
  const gone = { ana: at === 2 || at > 3, budi: at === 2 }
  const inside = {
    ana: [wide ? 236 : 116, floor + 4] as Point,
    budi: [wide ? 404 : 204, floor + 4] as Point,
  }
  const alone = at > 2
  const waits = at === 2 || at === 5

  return (
    <>
      <Room w={w} h={h} floor={floor}>
        {doors.map((x) => (
          <g key={x} transform={`translate(${x} ${floor})`}>
            <Doorway open={x === doors[0] ? gone.ana : gone.budi} />
          </g>
        ))}
      </Room>
      {/* The rule of the shop. */}
      <g transform={`translate(${mid} ${wide ? 34 : 40})`}>
        <rect
          x={-104}
          y={-19}
          width={208}
          height={38}
          rx={4}
          fill={ink.paper}
          stroke={ink.wood}
          strokeWidth={4}
        />
        <Label at={[0, 5]} size={14} fill={ink.dark}>
          {t.rule}
        </Label>
        <Move
          to={[104, 14]}
          show={at === 2 || at === 5}
          scale={at === 2 || at === 5 ? 1 : 0.4}
          delay={600}
          ease="pop"
        >
          <Badge
            kind={at === 2 ? "no" : "yes"}
            fill={at === 2 ? ink.red : ink.green}
            line={ink.paper}
          />
        </Move>
      </g>
      {(
        [
          { id: "ana", look: ANA, door: doors[0], say: t.sees[0] },
          { id: "budi", look: BUDI, door: doors[1], say: t.sees[1] },
        ] as const
      ).map(({ id, look, door, say }) => {
        const away = gone[id]
        const me = inside[id]
        const looks = at === 1 || (at === 3 && id === "ana")
        const old = at === 4 && id === "budi"
        const again = at === 5 && id === "budi"
        return (
          <g key={id}>
            <Move
              to={away ? [door, floor - 4] : me}
              show={!away}
              scale={away ? 0.8 : 1}
              ms={700}
            >
              <Person
                look={look}
                eyes={id === "ana" ? 0.8 : -0.8}
                mood={at === 5 ? "happy" : old ? "oh" : "calm"}
              />
            </Move>
            <Move
              to={[me[0] + (wide ? 0 : id === "ana" ? -34 : 34), me[1] - 108]}
              show={looks || old || again}
              delay={old ? 500 : 0}
            >
              <Bubble
                w={wide ? 124 : 128}
                tail={wide ? 0 : id === "ana" ? 34 : -34}
              >
                {again ? t.nobody : say}
              </Bubble>
              <Move
                to={[wide ? 62 : 64, -14]}
                show={old}
                scale={old ? 0.8 : 0.3}
                delay={old ? 1100 : 0}
                ease="pop"
              >
                <Badge kind="no" fill={ink.red} line={ink.paper} />
              </Move>
            </Move>
          </g>
        )
      })}
      {/* The next customer finds out. */}
      <Move
        to={waits ? [mid, wide ? 318 : 430] : [mid, wide ? 350 : 470]}
        show={waits}
        delay={waits ? 500 : 0}
      >
        <Person
          look={PEOPLE[3].look}
          mood={at === 5 ? "happy" : "sad"}
          eyes={at === 5 ? 0.5 : 0}
        />
      </Move>
      <Move to={[mid, wide ? 320 : 432]} show={alone && at < 5}>
        <Tortoise
          mood="calm"
          eyes={at === 4 ? 0.8 : -0.8}
          left={at === 3 ? 120 : 16}
          right={at === 4 ? -120 : -16}
        />
      </Move>
    </>
  )
}

export function SkewFigure() {
  return (
    <SceneFigure
      scene={SkewScene}
      narrow={[320, 440]}
      wide={[640, 330]}
      text={useWords(words).skew}
    />
  )
}
