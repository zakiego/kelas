import { useWords } from "@/i18n"
import { words } from "./figures/words/jars"
import {
  Bubble,
  Chest,
  Critter,
  Jar,
  jar,
  Key,
  NameTag,
  Room,
  Shelf,
  Table,
  Town,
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

const WIDE = [640, 270] as const
const NARROW = [320, 300] as const
const sizeOf = (wide: boolean) => (wide ? WIDE : NARROW)
const at0 = ([x, y]: Point) => `translate(${x} ${y})`

// --- Jars: a copy of the whole town, not of what changed ---

function JarsScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 26
  const top: Point = wide ? [212, floor - 74] : [214, floor - 62]
  const shelf: Point = wide ? [494, 156] : [160, 112]
  const scale = wide ? 1 : 0.86
  const places: Point[] = wide
    ? [
        [436, 156],
        [552, 156],
      ]
    : [
        [96, 112],
        [222, 112],
      ]
  const now: Things = {
    roof: at > 1 ? jar.blue : undefined,
    tree: at > 1,
    fallen: at === 4,
  }
  return (
    <>
      <Room w={w} h={h} floor={floor} />
      <g transform={at0(shelf)}>
        <Shelf w={wide ? 250 : 262} />
      </g>
      <g transform={at0(top)}>
        <Table w={wide ? 170 : 150} h={floor - top[1]} />
      </g>
      <Move to={top} scale={wide ? 1.5 : 1.3}>
        <Town {...now} />
      </Move>
      {/* The mug that did it. */}
      <Move
        to={[top[0] + (wide ? 60 : 52), top[1] - (at === 4 ? 7 : 0)]}
        turn={at === 4 ? -90 : 0}
        show={at === 3 || at === 4}
      >
        <path
          d="M-8 0V-17H8V0ZM8-13q8 0 7 6t-7 5"
          fill={jar.paper}
          stroke={jar.dark}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </Move>
      <Move to={[top[0] + 14, top[1]]} show={at === 4} delay={250}>
        <path
          d="M-58 2Q-30-8 4-5T50 1V16Q46 24 42 16V8H-52Q-60 8-58 2Z"
          fill={jar.deep}
        />
      </Move>
      {places.map((place, i) => (
        // It goes from the table to its place, and what's on the table stays.
        <Move
          key={i}
          to={at > i * 2 ? place : top}
          scale={scale}
          show={at > i * 2}
          ms={800}
        >
          <Jar n={i + 1} roof={i ? jar.blue : undefined} tree={i > 0} />
        </Move>
      ))}
      {/* The way back: a copy comes out of the last jar. */}
      <Move
        to={[places[1][0] - (wide ? 6 : 0), places[1][1] + (wide ? -92 : 14)]}
        show={at === 5}
      >
        <path
          d={
            wide
              ? "M0 4Q-150-70-318 26m4-15l-4 15 15 1"
              : "M0 0Q8 10 2 22m-8-9l8 10 9-8"
          }
          fill="none"
          stroke={jar.dark}
          strokeWidth={3.2}
          strokeDasharray="2 7"
          strokeLinecap="round"
        />
      </Move>
      <Move to={[wide ? 76 : 62, floor]} scale={wide ? 1.25 : 1.1}>
        <Critter
          mood={at === 4 ? "oh" : at === 0 ? "calm" : "happy"}
          arm={
            at === 2 ? -96 : at === 4 ? -130 : at === 1 || at === 3 ? -70 : -30
          }
          held={
            at === 2 ? (
              <path
                d="M0 4V-16M-5-16H5L4-26H-4Z"
                fill={jar.blue}
                stroke={jar.dark}
                strokeWidth={2}
                strokeLinejoin="round"
              />
            ) : undefined
          }
        />
      </Move>
    </>
  )
}

// --- Tray: only what you put on it goes in the jar ---

function TrayScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 26
  const table: Point = wide ? [178, floor - 66] : [98, floor - 46]
  const tray: Point = wide ? [376, floor - 66] : [246, floor - 46]
  const shelf: Point = wide ? [560, 112] : [160, 104]
  const jars: Point[] = wide
    ? [
        [562, 112],
        [562, 212],
      ]
    : [
        [104, 104],
        [216, 104],
      ]
  const size = wide ? 1.35 : 1.12
  return (
    <>
      <Room w={w} h={h} floor={floor} />
      <g transform={at0(shelf)}>
        <Shelf w={wide ? 136 : 244} />
      </g>
      {wide && (
        <g transform={at0([560, 212])}>
          <Shelf w={136} />
        </g>
      )}
      <g transform={at0(table)}>
        <Table w={wide ? 168 : 132} h={floor - table[1]} />
      </g>
      {/* The tray, on a stand of its own. */}
      <g transform={at0(tray)}>
        <path
          d={`M0 6V${floor - tray[1]}M-20 ${floor - tray[1]}H20`}
          stroke={jar.deep}
          strokeWidth={7}
          strokeLinecap="round"
        />
        <path
          d={
            wide
              ? "M-74-8Q-72 5-60 5H60Q72 5 74-8"
              : "M-62-8Q-60 5-50 5H50Q60 5 62-8"
          }
          fill={jar.gray}
          stroke={jar.dark}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      </g>
      <Move to={table} scale={size}>
        <Town tree halfWall />
      </Move>
      <Move to={tray} scale={size}>
        <Town tree={at > 0} />
      </Move>
      {/* What goes across, and what doesn't. */}
      <Move
        to={[(table[0] + tray[0]) / 2, table[1] - (wide ? 62 : 58)]}
        show={at === 1}
      >
        <path
          d={
            wide
              ? "M-52 8Q0-26 52 4m-14-7l15 8 1-17"
              : "M-34 6Q0-16 34 4m-12-6l13 7 1-14"
          }
          fill="none"
          stroke={jar.dark}
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Move>
      <Move to={jars[0]} scale={wide ? 0.92 : 0.84}>
        <Jar n={1} />
      </Move>
      <Move
        to={at > 1 ? jars[1] : tray}
        scale={wide ? 0.92 : 0.84}
        show={at > 1}
        ms={800}
      >
        <Jar n={2} tree />
      </Move>
      <Move
        to={[table[0] - (wide ? 38 : 30), table[1] - (wide ? 50 : 42)]}
        show={at === 3}
        ease="pop"
      >
        <circle
          cy={wide ? 34 : 28}
          r={wide ? 25 : 21}
          fill="none"
          stroke={jar.dark}
          strokeWidth={3}
          strokeDasharray="6 5"
        />
      </Move>
      <Move to={[wide ? 52 : 172, floor]} scale={wide ? 1.15 : 0.7}>
        <Critter
          mood={at > 1 ? "happy" : "calm"}
          arm={at === 1 ? -95 : at === 3 ? (wide ? -80 : -150) : -30}
        />
      </Move>
    </>
  )
}

// --- Old key: the newest jar is clean, and the one before it isn't ---

function OldKeyScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 26
  const shelf: Point = wide ? [402, 136] : [160, 118]
  const jars: Point[] = wide
    ? [
        [282, 136],
        [402, 136],
        [522, 136],
      ]
    : [
        [60, 118],
        [160, 118],
        [260, 118],
      ]
  const scale = wide ? 1.08 : 0.9
  const chest: Point = wide ? [178, floor] : [130, floor]
  const thief = at > 1
  const newLock = at > 2
  const spot: Point = newLock
    ? [wide ? 300 : 262, floor]
    : wide
      ? [446, floor]
      : [214, floor - 34]
  return (
    <>
      <Room w={w} h={h} floor={floor} />
      <g transform={at0(shelf)}>
        <Shelf w={wide ? 372 : 304} />
      </g>
      {jars.map((place, i) => (
        <Move
          key={i}
          to={place}
          scale={scale}
          show={i < 2 || at > 0}
          ease="pop"
        >
          <Jar n={i + 1} tree={i > 0}>
            {i === 1 && (
              <g transform="translate(-9 -15) scale(1.2)">
                <Key />
              </g>
            )}
          </Jar>
        </Move>
      ))}
      {/* The loupe is right on it. */}
      <Move
        to={[jars[1][0] - (wide ? 4 : 2), jars[1][1] - (wide ? 9 : 8)]}
        show={at === 2}
        delay={at === 2 ? 500 : 0}
      >
        <circle
          r={wide ? 29 : 25}
          fill="none"
          stroke={jar.dark}
          strokeWidth={5}
        />
        <path
          d={wide ? "M20 21L38 42" : "M17 19L31 40"}
          stroke={jar.dark}
          strokeWidth={8}
          strokeLinecap="round"
        />
      </Move>
      <g transform={at0(chest)}>
        <g transform={`scale(${wide ? 1.4 : 1.15})`}>
          <Chest lock={newLock ? jar.blue : jar.gold} />
        </g>
      </g>
      {/* The shelf is too high on a phone, so there's a box to stand on. */}
      <Move to={[214, floor]} show={!wide && at === 2}>
        <rect
          x={-24}
          y={-34}
          width={48}
          height={34}
          rx={3}
          fill={jar.board}
          stroke={jar.deep}
          strokeWidth={2}
        />
        <path d="M-24-17H24" stroke={jar.deep} strokeWidth={2} />
      </Move>
      <Move to={spot} show={thief} scale={wide ? 1.2 : 1.05} ms={700}>
        <Critter
          who="raccoon"
          flip
          mood={newLock ? "sad" : "happy"}
          arm={newLock ? -70 : -150}
          held={newLock ? <Key /> : undefined}
        />
      </Move>
      <Move
        to={[chest[0] + (wide ? 62 : 52), chest[1] - (wide ? 62 : 58)]}
        show={newLock}
        delay={500}
        ease="pop"
      >
        <Badge kind="no" fill={jar.red} line={jar.paper} />
      </Move>
      <Move to={[wide ? 76 : 56, floor]} scale={wide ? 1.2 : 1.08}>
        <Critter
          mood={at === 0 || at === 2 ? "oh" : "happy"}
          arm={at === 3 ? -60 : at === 0 ? -120 : -20}
          held={at === 3 ? <Key color={jar.blue} /> : undefined}
        />
      </Move>
    </>
  )
}

// --- Labels: a branch is a tag on a jar, and only the one you're on moves ---

function LabelsScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 24
  const y = wide ? 100 : 104
  const jars = wide ? [150, 330, 510] : [58, 160, 262]
  const scale = wide ? 1 : 0.84
  const top: Point = wide ? [330, floor - 34] : [196, floor - 34]
  const under = y + 8
  const main: Point = [jars[1] - (at === 1 ? (wide ? 42 : 30) : 0), under]
  const cakes: Point =
    at > 1 ? [jars[2], under] : [jars[1] + (wide ? 40 : 34), under]
  const onCakes = at === 1 || at === 2
  return (
    <>
      <Room w={w} h={h} floor={floor} />
      <g transform={at0([w / 2, y])}>
        <Shelf w={wide ? 560 : 312} />
      </g>
      {/* What came after what. */}
      <path
        d={`M${jars[0] + 46 * scale} ${y - 34}H${jars[1] - 46 * scale}`}
        stroke={jar.deep}
        strokeWidth={3}
        strokeDasharray="2 7"
        strokeLinecap="round"
      />
      <Move to={[0, 0]} show={at > 1}>
        <path
          d={`M${jars[1] + 46 * scale} ${y - 34}H${jars[2] - 46 * scale}`}
          stroke={jar.deep}
          strokeWidth={3}
          strokeDasharray="2 7"
          strokeLinecap="round"
        />
      </Move>
      <Move to={[jars[0], y]} scale={scale}>
        <Jar n={1} />
      </Move>
      <Move to={[jars[1], y]} scale={scale}>
        <Jar n={2} roof={jar.blue} />
      </Move>
      <Move
        to={at > 1 ? [jars[2], y] : [top[0], top[1]]}
        scale={scale}
        show={at > 1}
        ms={700}
      >
        <Jar n={3} roof={jar.blue} cake />
      </Move>
      <Move to={main} ms={450}>
        <NameTag name="main" here={!onCakes} />
      </Move>
      <Move to={cakes} show={at > 0} ms={700}>
        <NameTag name="cakes" here={onCakes} />
      </Move>
      <g transform={at0(top)}>
        <Table w={wide ? 170 : 148} h={34} />
      </g>
      <Move to={top} scale={wide ? 1.2 : 1.12}>
        <Town roof={jar.blue} cake={at === 2} />
      </Move>
      <Move to={[wide ? 196 : 76, floor]} scale={wide ? 1.05 : 0.98}>
        <Critter
          mood={at === 2 ? "happy" : "calm"}
          arm={at === 1 ? -150 : at === 2 ? -80 : -30}
        />
      </Move>
    </>
  )
}

// --- Two roofs: Git joins what it can, and asks about the rest ---

function RoofsScene({ at, wide }: SceneProps) {
  const [w, h] = sizeOf(wide)
  const floor = h - 24
  const scale = wide ? 1 : 0.86
  const left: Point = wide ? [104, 118] : [66, 98]
  const right: Point = wide ? [536, 118] : [254, 98]
  const top: Point = wide ? [320, floor - 52] : [160, floor - 46]
  const roof = at > 1 ? jar.blue : jar.paper
  const big = wide ? 1.7 : 1.45
  return (
    <>
      <Room w={w} h={h} floor={floor} />
      <g transform={at0(left)}>
        <Shelf w={wide ? 150 : 116} />
      </g>
      <g transform={at0(right)}>
        <Shelf w={wide ? 150 : 116} />
      </g>
      <g transform={at0([left[0], left[1]])}>
        <g transform={`scale(${scale})`}>
          <Jar roof={jar.red} tree />
        </g>
      </g>
      <g transform={at0(right)}>
        <g transform={`scale(${scale})`}>
          <Jar roof={jar.blue} bench />
        </g>
        <g transform="translate(0 8)">
          <NameTag name="prices" />
        </g>
      </g>
      <g transform={at0(top)}>
        <Table w={wide ? 220 : 172} h={floor - top[1]} />
      </g>
      <Move to={top} scale={big} show={at > 0 && at < 3}>
        <Town roof={roof} tree bench />
      </Move>
      {/* The two that don't go together. */}
      {[jar.red, jar.blue].map((color, i) => {
        const side = i ? 1 : -1
        const chosen = i === 1
        const over: Point = [
          top[0] + side * (wide ? 58 : 42) + 4,
          top[1] - (wide ? 92 : 72),
        ]
        const on: Point = [top[0] + 4 * big, top[1] - 30 * big]
        return (
          <Move
            key={color}
            to={
              at < 1
                ? [i ? right[0] : left[0], left[1] - 34]
                : at === 1
                  ? over
                  : chosen
                    ? on
                    : [top[0] + (wide ? 152 : 112), floor - 2]
            }
            turn={at > 1 && !chosen ? 12 : at === 1 ? side * 6 : 0}
            show={at === 1 || (at === 2 && !chosen)}
            ms={700}
          >
            <path
              d="M-32 0L-22-24H22L32 0Z"
              fill={color}
              stroke={jar.dark}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
          </Move>
        )
      })}
      <Move
        to={[top[0] + 4, top[1] - (wide ? 128 : 124)]}
        show={at === 1}
        ease="pop"
        delay={500}
      >
        <Bubble w={44}>
          <Label at={[0, 5]} size={20} fill={jar.dark}>
            ?
          </Label>
        </Bubble>
      </Move>
      <Move to={top} scale={wide ? 1.28 : 1.14} show={at === 3} ms={600}>
        <Jar roof={jar.blue} tree bench />
      </Move>
      {/* main goes along to the new one. */}
      <Move
        to={at === 3 ? [top[0], top[1] + 10] : [left[0], left[1] + 8]}
        ms={700}
      >
        <NameTag name="main" here />
      </Move>
      <Move to={[wide ? 176 : 40, floor]} scale={wide ? 1.15 : 0.96}>
        <Critter
          mood={at === 1 ? "oh" : at === 3 ? "happy" : "calm"}
          arm={at === 2 ? -120 : at === 1 ? -20 : -50}
        />
      </Move>
    </>
  )
}

const sizes = { narrow: NARROW, wide: WIDE }

export function JarsFigure() {
  return (
    <SceneFigure scene={JarsScene} {...sizes} text={useWords(words).jars} />
  )
}
export function TrayFigure() {
  return (
    <SceneFigure scene={TrayScene} {...sizes} text={useWords(words).tray} />
  )
}
export function OldKeyFigure() {
  return (
    <SceneFigure scene={OldKeyScene} {...sizes} text={useWords(words).oldKey} />
  )
}
export function LabelsFigure() {
  return (
    <SceneFigure scene={LabelsScene} {...sizes} text={useWords(words).labels} />
  )
}
export function RoofsFigure() {
  return (
    <SceneFigure scene={RoofsScene} {...sizes} text={useWords(words).roofs} />
  )
}
