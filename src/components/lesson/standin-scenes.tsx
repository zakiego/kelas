import { useWords } from "@/i18n"
import {
  ANA,
  at0,
  Badge,
  Bridge,
  BUDI,
  Canyon,
  Clipboard,
  ink,
  INSPECTOR,
  tone,
  Truck,
  type Place,
} from "./bridge-world"
import { words } from "./figures/words/standins"
import { COURIER, Person, Says } from "./program-world"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The scenes of Testing Intermediate. They play at the same bridge as the ones in
// testing-scenes.tsx.

const WIDE: Place = { w: 640, h: 262, deck: 150, left: 196, right: 444 }
const NARROW: Place = { w: 320, h: 270, deck: 158, left: 92, right: 232 }
const placeOf = (wide: boolean) => (wide ? WIDE : NARROW)
const middle = ({ left, right }: Place) => (left + right) / 2

const Lines = () => (
  <path
    d="M-14-6H14M-14 1H14M-14 8H2"
    stroke={ink.gray}
    strokeWidth={3}
    strokeLinecap="round"
  />
)

// Says that this step is another run, not the next moment.
const Again = () => (
  <>
    <rect
      x={-38}
      y={-14}
      width={76}
      height={27}
      rx={4}
      fill={tone.yellow}
      stroke={tone.dark}
      strokeWidth={2.2}
    />
    <path
      d="M-20-4A8 8 0 1 0-18 5M-20-9V-3H-26"
      fill="none"
      stroke={tone.dark}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Label at={[10, 5]} size={14} fill={tone.dark} mono>
      run 2
    </Label>
  </>
)

// --- Signed: he leaves before the truck is across ---

function SignedScene({ at, wide }: SceneProps) {
  const place = placeOf(wide)
  const { deck, left, right } = place
  const step = (right - left) / 6
  const fell = at > 1
  const start: Point = [wide ? 138 : 48, deck]
  const half: Point = [left + step * (wide ? 1.4 : 1.7), deck]
  const stuck: Point = [middle(place) + (wide ? 16 : 8), deck + 18]
  // He signs, goes home, and is back for the second try.
  const man: Point = [wide ? 492 : 262, deck]
  const home: Point = [wide ? 612 : 302, deck]
  const board: Point = wide ? [550, deck - 64] : [160, deck - 116]
  const signed = at === 1 || at === 2

  return (
    <>
      <Canyon {...place} />
      <Bridge at={place} gone={fell ? [3] : []} delay={at === 2 ? 600 : 0} />
      <Move
        to={fell ? stuck : at ? half : start}
        turn={fell ? 16 : 0}
        ms={900}
        delay={at === 2 ? 200 : 0}
      >
        <Truck load="test" small={!wide} />
      </Move>
      <path
        d={
          wide
            ? `M${board[0]} ${deck}V${board[1]}`
            : `M${board[0] - 20} 0V${board[1] - 20}M${board[0] + 20} 0V${board[1] - 20}`
        }
        stroke={tone.beam}
        strokeWidth={wide ? 6 : 2.4}
      />
      <g transform={`translate(${board[0]} ${board[1]}) scale(1.35)`}>
        <Clipboard>
          <Lines />
        </Clipboard>
      </g>
      {/* On his way home he looks the other way. */}
      <Move to={at === 2 ? home : man} ms={900}>
        <Person
          look={INSPECTOR}
          eyes={at === 2 ? 1 : -1}
          mood={at === 3 ? "oh" : signed ? "happy" : "calm"}
        />
      </Move>
      <Move to={[board[0] + 26, board[1] + 18]} show={signed} ease="pop">
        <Badge ok />
      </Move>
      <Move
        to={[board[0] + 26, board[1] + 18]}
        show={at === 3}
        delay={at === 3 ? 400 : 0}
        ease="pop"
      >
        <Badge ok={false} />
      </Move>
      {/* A second try, or it looks like he came back. */}
      <Move to={wide ? [54, 30] : [44, 24]} show={at === 3}>
        <Again />
      </Move>
      <Move to={[man[0] - (wide ? 0 : 8), deck - 112]} show={at === 3}>
        <Says w={62}>await</Says>
      </Move>
    </>
  )
}

// --- Cardboard: the letters stay in his bag ---

const Letter = () => (
  <>
    <rect
      x={-13}
      y={-9}
      width={26}
      height={18}
      rx={2}
      fill={tone.paper}
      stroke={tone.dark}
      strokeWidth={1.8}
    />
    <path
      d="M-12-8L0 2L12-8"
      fill="none"
      stroke={tone.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </>
)

// Flat, with a foot behind him, and a dashed cut line around him.
const CardboardPostman = () => (
  <>
    <path
      d="M-20 0H26M10 0L22-46"
      stroke={tone.beam}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path
      d="M-22 0V-44Q-22-56-15-60V-74Q-15-92 0-92H22Q29-82 20-76H15V-60Q22-56 22-44V0Z"
      fill="oklch(0.8 0.07 72)"
      stroke={tone.beam}
      strokeWidth={2.2}
      strokeDasharray="5 3.500"
    />
    <g opacity={0.92}>
      <path d="M-13-18V-42Q-13-53 0-53T13-42V-18Z" fill={ink.blue} />
      <path d="M-6-18V-2M6-18V-2" stroke={tone.dark} strokeWidth={8} />
      <circle cy={-67} r={12} fill={ink.skin} />
      <path
        d="M-13-71C-13-83-7-88 0-88S13-83 13-73H22Q23-69 19-69H-13Z"
        fill={ink.red}
      />
      <circle cx={-3} cy={-65} r={1.7} fill={tone.dark} />
      <circle cx={6} cy={-65} r={1.7} fill={tone.dark} />
      <path
        d="M-2-59.500H5"
        stroke={tone.dark}
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </g>
  </>
)

const Bag = () => (
  <path
    d="M-17-12H17L14 13Q14 16 10 16H-10Q-14 16-14 13Z"
    fill={tone.wood}
    stroke={tone.dark}
    strokeWidth={2.2}
    strokeLinejoin="round"
  />
)

function CardboardScene({ at, wide }: SceneProps) {
  const place = placeOf(wide)
  const { deck, left } = place
  const post: Point = [left - (wide ? 74 : 28), deck]
  const mayor: Point = [wide ? 548 : 284, deck]
  const cardboard = at > 1
  const reading = at === 3
  const bag: Point = [post[0] + (wide ? 34 : 24), deck - 17]
  const pile = at === 1 ? (wide ? 15 : 10) : at === 0 ? 1 : 0
  const row = wide ? 5 : 3

  return (
    <>
      <Canyon {...place} />
      <Bridge at={place} />
      <Move to={[middle(place) + (wide ? 0 : 4), deck]}>
        <Truck load="test" small={!wide} />
      </Move>
      {/* The mayor behind everything that gets delivered to him. */}
      <g transform={at0(mayor)}>
        <Person
          look={{ ...BUDI, shirt: ink.dark, hair: ink.gray }}
          eyes={-1}
          mood={at === 1 ? "sad" : cardboard ? "happy" : "calm"}
        />
        {/* His chain. */}
        <path
          d="M-9-50Q0-34 9-50"
          fill="none"
          stroke={tone.yellow}
          strokeWidth={3}
        />
        <circle cy={-40} r={4} fill={tone.yellow} />
      </g>
      {Array.from({ length: 15 }, (_, i) => (
        <Move
          key={i}
          to={[
            mayor[0] + (wide ? -50 : -34) + (i % row) * (wide ? 25 : 27),
            deck - 9 - Math.floor(i / row) * 13 + (i % 2) * 2,
          ]}
          turn={((i * 37) % 25) - 12}
          show={i < pile}
          delay={at === 1 ? i * 60 : 0}
        >
          <Letter />
        </Move>
      ))}
      <Move to={post} show={!cardboard}>
        <Person
          look={COURIER}
          eyes={1}
          mood={at === 1 ? "sad" : "calm"}
          right={-70}
          inRight={<Letter />}
        />
      </Move>
      <Move to={post} show={cardboard}>
        <CardboardPostman />
      </Move>
      <Move to={[bag[0], bag[1] - 17]} show={at === 2} delay={300}>
        <Letter />
      </Move>
      <Move to={bag} show={cardboard}>
        <Bag />
      </Move>
      {/* She takes it out and reads what's on it. */}
      <Move
        to={[wide ? 48 : 20, deck]}
        show={wide || at === 3}
        delay={reading && !wide ? 200 : 0}
      >
        <Person
          look={ANA}
          eyes={1}
          mood={reading ? "happy" : at === 1 ? "oh" : "calm"}
          right={reading ? -150 : -8}
        />
      </Move>
      <Move
        to={[52, deck - (wide ? 117 : 121)]}
        show={reading}
        delay={300}
        ease="pop"
      >
        <rect
          x={-46}
          y={-22}
          width={92}
          height={42}
          rx={3}
          fill={tone.paper}
          stroke={tone.dark}
          strokeWidth={2.2}
        />
        <Label at={[-38, -4]} size={13} fill={tone.dark} anchor="start" mono>
          to: mayor
        </Label>
        <Label at={[-38, 13]} size={13} fill={tone.dark} anchor="start" mono>
          1 truck
        </Label>
        <g transform="translate(46 -20) scale(0.85)">
          <Badge ok />
        </g>
      </Move>
    </>
  )
}

// --- Hands: she turns the clock instead of waiting for six ---

const Clock = ({ minutes, r }: { minutes: number; r: number }) => (
  <>
    <circle r={r} fill={tone.paper} stroke={tone.dark} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => (
      <path
        key={i}
        d={`M0 ${-r + 5}V${-r + (i % 3 ? 8.5 : 11)}`}
        stroke={tone.dark}
        strokeWidth={i % 3 ? 1.4 : 2.6}
        transform={`rotate(${i * 30})`}
      />
    ))}
    <Move to={[0, 0]} turn={minutes / 2} ms={1100}>
      <path
        d={`M0 4V${-r * 0.5}`}
        stroke={tone.dark}
        strokeWidth={5}
        strokeLinecap="round"
      />
    </Move>
    <Move to={[0, 0]} turn={minutes * 6} ms={1100}>
      <path
        d={`M0 5V${-r * 0.74}`}
        stroke={tone.red}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </Move>
    <circle r={3.4} fill={tone.dark} />
  </>
)

function HandsScene({ at, wide }: SceneProps) {
  const place = placeOf(wide)
  const { deck, left } = place
  const r = wide ? 34 : 31
  const tower: Point = wide ? [66, deck - 96] : [287, deck - 114]
  const gate: Point = [left - (wide ? 20 : 14), deck]
  // Noon, one minute to six, six, and noon again.
  const minutes = [720, 1079, 1080, 1440][at]
  const time = ["12:00", "17:59", "18:00", "12:00"][at]
  const closed = at === 2
  const asks = at === 1 || at === 2

  return (
    <>
      <Canyon {...place} />
      <Bridge at={place} />
      <path
        d={`M${tower[0]} ${deck}V${tower[1]}`}
        stroke={tone.beam}
        strokeWidth={9}
      />
      <g transform={at0(tower)}>
        <Clock minutes={minutes} r={r} />
      </g>
      <rect
        x={tower[0] - 27}
        y={deck - 44}
        width={54}
        height={22}
        rx={4}
        fill={tone.dark}
      />
      <Label at={[tower[0], deck - 28]} size={15} fill={tone.yellow} mono>
        {time}
      </Label>
      {/* She stands on a crate, or she can't reach the hands. */}
      <g transform={at0([wide ? 130 : 0, deck])}>
        {wide && (
          <>
            <rect
              x={-18}
              y={-22}
              width={36}
              height={22}
              rx={2}
              fill={tone.plank}
              stroke={tone.beam}
              strokeWidth={2.2}
            />
            <path d="M-18-11H18" stroke={tone.beam} strokeWidth={2} />
          </>
        )}
      </g>
      <Move to={wide ? [130, deck - 22] : [243, deck]}>
        <Person
          look={ANA}
          eyes={at === 0 ? 0 : wide ? (asks ? 1 : -1) : asks ? -1 : 1}
          mood={at === 0 ? "sad" : at === 3 ? "calm" : "happy"}
          left={wide && at ? 118 : 8}
          right={!wide && at ? -142 : -8}
        />
      </Move>
      <g transform={at0(gate)}>
        <rect x={-6} y={-36} width={12} height={36} rx={2} fill={tone.iron} />
        <Move to={[0, -30]} turn={closed ? 0 : -72} delay={closed ? 900 : 0}>
          <rect
            y={-4}
            width={wide ? 74 : 52}
            height={8}
            rx={3}
            fill={tone.paper}
            stroke={tone.dark}
            strokeWidth={1.8}
          />
          {(wide ? [10, 32, 54] : [10, 30]).map((x) => (
            <rect key={x} x={x} y={-3} width={11} height={6} fill={tone.red} />
          ))}
        </Move>
      </g>
      <Move
        to={[middle(place) + (wide ? 0 : 10), deck - (wide ? 72 : 70)]}
        show={asks}
        delay={asks ? 1100 : 0}
        ease="pop"
      >
        <Badge ok />
      </Move>
    </>
  )
}

// --- Halves: both fine against cardboard, and they don't meet ---

// Half a bridge that sticks out from a cliff. The middle is on 0,0.
const Half = ({
  long,
  flip,
  cardboard,
}: {
  long: number
  flip?: boolean
  cardboard?: boolean
}) => (
  <g transform={flip ? "scale(-1 1)" : undefined}>
    <rect
      x={-long - 6}
      width={long + 6}
      height={11}
      fill={cardboard ? "oklch(0.8 0.07 72)" : tone.steel}
      stroke={cardboard ? tone.beam : tone.iron}
      strokeWidth={2.4}
      strokeDasharray={cardboard ? "6 4" : undefined}
    />
    <path
      d={`M${-long - 6} 46L-14 12`}
      stroke={cardboard ? tone.beam : tone.iron}
      strokeWidth={cardboard ? 3 : 6}
      strokeDasharray={cardboard ? "6 4" : undefined}
      strokeLinecap="round"
    />
  </g>
)

function HalvesScene({ at, wide }: SceneProps) {
  const place = placeOf(wide)
  const { deck, left, right } = place
  const mid = middle(place)
  const long = mid - left
  const high = wide ? 26 : 24
  // The right half was built higher than the left one.
  const up = at < 3 ? high : 0
  const leftReal = at !== 1
  const rightReal = at !== 0
  const truck: Point =
    at === 0
      ? [left + long * 0.45, deck]
      : at === 1
        ? [right - long * 0.42, deck - high]
        : at === 2
          ? [mid - (wide ? 40 : 35), deck]
          : [mid + (wide ? 20 : 12), deck]

  return (
    <>
      <Canyon {...place} />
      {/* What the right half stands on, so it's higher. */}
      <Move to={[0, 0]} show={at === 1 || at === 2}>
        <path
          d={`M${right} ${deck + 2}V${deck - high}H${right + (wide ? 58 : 44)}L${right + (wide ? 104 : 74)} ${deck + 2}Z`}
          fill={tone.cliff}
          stroke={tone.shade}
          strokeWidth={2.4}
        />
      </Move>
      <Move to={[mid, deck]} show={leftReal}>
        <Half long={long} />
      </Move>
      <Move to={[mid, deck - high]} show={!leftReal}>
        <Half long={long} cardboard />
      </Move>
      <Move to={[mid, deck - (rightReal ? up : 0)]} show={rightReal} ms={800}>
        <Half long={long} flip />
      </Move>
      <Move to={[mid, deck]} show={!rightReal}>
        <Half long={long} flip cardboard />
      </Move>
      <g transform={at0([wide ? 84 : 32, deck])}>
        <Person
          look={ANA}
          eyes={1}
          mood={at === 2 ? "oh" : at === 1 ? "calm" : "happy"}
        />
      </g>
      <g transform={at0([wide ? 578 : 300, deck])}>
        <Person
          look={BUDI}
          eyes={-1}
          mood={at === 2 ? "oh" : at === 0 ? "calm" : "happy"}
        />
      </g>
      <Move to={truck} ms={at === 3 ? 1000 : 700} delay={at === 3 ? 600 : 0}>
        <Truck load="test" small />
      </Move>
      <Move to={[truck[0], truck[1] - 66]} delay={at === 3 ? 1300 : 500}>
        <Move to={[0, 0]} show={at !== 2}>
          <Badge ok />
        </Move>
        <Move to={[0, 0]} show={at === 2}>
          <Badge ok={false} />
        </Move>
      </Move>
    </>
  )
}

// --- Crate: what the first one leaves behind ---

const Crate = () => (
  <>
    <rect
      x={-14}
      y={-26}
      width={28}
      height={26}
      rx={2}
      fill={tone.yellow}
      stroke={tone.beam}
      strokeWidth={2.4}
    />
    <path
      d="M-14-17H14M-14-9H14M-13-25L13-1"
      stroke={tone.beam}
      strokeWidth={2}
    />
  </>
)

const Broom = () => (
  <g transform="rotate(-18) scale(0.86)">
    <path
      d="M0-34V24"
      stroke={tone.beam}
      strokeWidth={4}
      strokeLinecap="round"
    />
    <path d="M-10 24H10L14 42H-14Z" fill={tone.yellow} />
    <path
      d="M-6 28L-8 41M0 28V41M6 28L8 41"
      stroke={tone.beam}
      strokeWidth={1.6}
    />
  </g>
)

function CrateScene({ at, wide }: SceneProps) {
  const place = placeOf(wide)
  const { deck, left, h } = place
  const mid = middle(place) + (wide ? 16 : 14)
  const over: Point = [wide ? 510 : 276, deck]
  const waits: Point = [wide ? 126 : 42, deck]
  const stop: Point = [mid - (wide ? 56 : 48), deck]
  const crash = at === 1
  const alone = at === 2
  const swept = at === 3
  // On the deck after the first truck, in the river once she's been there.
  const crate: Point = swept ? [left + (wide ? 74 : 44), h - 18] : [mid, deck]

  return (
    <>
      <Canyon {...place} />
      <Bridge at={place} />
      <Move to={wide ? [54, 30] : [44, 24]} show={alone}>
        <Again />
      </Move>
      <Move to={over} show={!alone}>
        <Truck load="1" small={!wide} color={tone.red} />
      </Move>
      <Move
        to={
          crash
            ? stop
            : alone
              ? [mid - 6, deck]
              : swept
                ? [mid + (wide ? 30 : 16), deck]
                : waits
        }
        ms={900}
        delay={swept ? 500 : 0}
      >
        <Truck load="2" small={!wide} />
      </Move>
      <Move
        to={crate}
        turn={swept ? 24 : 0}
        show={!alone}
        ms={700}
        delay={at === 0 ? 300 : 0}
      >
        <Crate />
      </Move>
      <Move to={[wide ? left + 24 : left + 8, deck]} show={swept}>
        <Person
          look={ANA}
          eyes={1}
          mood="happy"
          right={-34}
          inRight={<Broom />}
        />
      </Move>
      <Move
        to={[
          crash ? stop[0] + 20 : swept ? mid + (wide ? 30 : 16) : mid - 6,
          deck - (wide ? 76 : 72),
        ]}
        show={at > 0}
        delay={at ? 900 : 0}
      >
        <Move to={[0, 0]} show={!crash}>
          <Badge ok />
        </Move>
        <Move to={[0, 0]} show={crash}>
          <Badge ok={false} />
        </Move>
      </Move>
      <Move to={[over[0], deck - (wide ? 76 : 72)]} show={!alone}>
        <Badge ok />
      </Move>
    </>
  )
}

const sizes = {
  narrow: [NARROW.w, NARROW.h],
  wide: [WIDE.w, WIDE.h],
} as const

export function SignedFigure() {
  return (
    <SceneFigure scene={SignedScene} {...sizes} text={useWords(words).signed} />
  )
}
export function CardboardFigure() {
  return (
    <SceneFigure
      scene={CardboardScene}
      {...sizes}
      text={useWords(words).cardboard}
    />
  )
}
export function HandsFigure() {
  return (
    <SceneFigure scene={HandsScene} {...sizes} text={useWords(words).hands} />
  )
}
export function HalvesFigure() {
  return (
    <SceneFigure
      scene={HalvesScene}
      {...sizes}
      text={useWords(words)["half-bridges"]}
    />
  )
}
export function CrateFigure() {
  return (
    <SceneFigure scene={CrateScene} {...sizes} text={useWords(words).crate} />
  )
}
