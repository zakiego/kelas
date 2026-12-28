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
import { words } from "./figures/words/testing"
import { Person } from "./program-world"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

const WIDE: Place = { w: 640, h: 262, deck: 150, left: 196, right: 444 }
const NARROW: Place = { w: 320, h: 270, deck: 158, left: 92, right: 232 }
const placeOf = (wide: boolean) => (wide ? WIDE : NARROW)
const middle = ({ left, right }: Place) => (left + right) / 2

// --- Truck: the same truck finds what somebody broke, before anyone else is on it ---

function TruckScene({ at, wide }: SceneProps) {
  const place = placeOf(wide)
  const { deck, left, right } = place
  const start: Point = [wide ? 146 : 48, deck]
  const over: Point = [wide ? 484 : 274, deck]
  const stuck: Point = [middle(place) - 4, deck + 18]
  const fell = at === 3

  return (
    <>
      <Canyon {...place} />
      <Bridge
        at={place}
        other={at > 1 ? 3 : undefined}
        gone={fell ? [3] : []}
        delay={700}
      />
      {/* The ones who want to cross, on the far side. */}
      {(wide ? [550, 582, 612] : [286]).map((x, i) => (
        <Move
          key={x}
          to={[at === 1 && !wide ? x + 60 : x, deck]}
          show={wide || at !== 1}
        >
          <Person
            look={
              i === 1
                ? { ...ANA, shirt: ink.green }
                : { ...BUDI, shirt: i ? ink.yellow : ink.blue }
            }
            eyes={-1}
            mood={fell ? "oh" : at === 1 ? "happy" : "calm"}
            delay={fell ? 900 : 0}
          />
        </Move>
      ))}
      {wide && (
        <g transform={at0([34, deck])}>
          <Person
            look={ANA}
            eyes={1}
            mood={fell ? "oh" : at === 1 ? "happy" : "calm"}
            right={-70}
            delay={fell ? 900 : 0}
            inRight={
              <g transform="translate(6 -4) scale(0.62)">
                <Clipboard>
                  <path
                    d="M-14-6H14M-14 1H14M-14 8H4"
                    stroke={ink.gray}
                    strokeWidth={3}
                  />
                </Clipboard>
              </g>
            }
          />
        </g>
      )}
      <Move
        to={at === 1 ? over : fell ? stuck : start}
        turn={fell ? 16 : 0}
        ms={at === 1 ? 1300 : 900}
      >
        <Truck load="test" small={!wide} />
      </Move>
      <Move
        to={[middle(place), deck - 88]}
        show={at === 1 || fell}
        delay={at === 1 ? 1200 : fell ? 900 : 0}
        ease="pop"
      >
        <Badge ok={!fell} />
      </Move>
      {/* Somebody puts in a new plank. */}
      <Move
        to={[left + ((right - left) / 6) * (wide ? 4.7 : 5.2), deck]}
        show={at === 2}
      >
        <Person
          look={{ ...BUDI, shirt: ink.yellow, hair: ink.red, cut: "cap-left" }}
          eyes={-1}
          left={62}
          inLeft={
            <path
              d="M-11-20H9V-12H3V5H-3V-12H-11Z"
              fill={tone.iron}
              stroke={tone.dark}
              strokeWidth={1.8}
              transform="rotate(-24)"
            />
          }
        />
      </Move>
    </>
  )
}

// --- Lamp: green because nobody connected it ---

function LampScene({ at, wide }: SceneProps) {
  const place = placeOf(wide)
  const { deck, right } = place
  const broken = at > 0 && at < 4
  const wired = at > 2
  const green = !broken || !wired
  const pole: Point = [wide ? 516 : 287, deck]
  const ana: Point = [wide ? 570 : 46, deck]
  const from: Point = [pole[0] - 5, deck - 6]
  const plug: Point = [pole[0] - (wide ? 26 : 23), deck - 7]
  const socket: Point = [right + (wide ? 12 : 6), deck + 4]

  return (
    <>
      <Canyon {...place} night={at === 1} />
      <Bridge at={place} gone={broken ? [1, 2, 3, 4] : []} delay={200} />
      {/* The socket on the bridge, and the cable of the lamp. */}
      <rect
        x={socket[0] - 10}
        y={socket[1] - 17}
        width={20}
        height={20}
        rx={3.5}
        fill={tone.paper}
        stroke={tone.dark}
        strokeWidth={2.4}
      />
      <path
        d={`M${socket[0] - 4} ${socket[1] - 10}V${socket[1] - 4}M${socket[0] + 4} ${socket[1] - 10}V${socket[1] - 4}`}
        stroke={tone.dark}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
      <Move
        to={wired ? [socket[0] + 2, socket[1] - 7] : plug}
        delay={at === 3 ? 200 : 0}
      >
        <path
          d={
            wired
              ? `M10 0Q${(from[0] - socket[0]) / 2} 16 ${from[0] - socket[0] - 2} ${from[1] - socket[1] + 7}`
              : `M8 0Q${from[0] - plug[0] + 10}-16 ${from[0] - plug[0]} ${from[1] - plug[1]}`
          }
          fill="none"
          stroke={tone.dark}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <path
          d="M-15-4H-8M-15 4H-8"
          stroke={ink.gray}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <rect
          x={-9}
          y={-8}
          width={18}
          height={16}
          rx={4}
          fill={tone.yellow}
          stroke={tone.dark}
          strokeWidth={2.4}
        />
      </Move>
      <g transform={at0(pole)}>
        <path d="M0 0V-70" stroke={tone.iron} strokeWidth={6} />
        <circle
          cy={-84}
          r={30}
          fill={green ? tone.green : tone.red}
          opacity={0.25}
          style={{ transition: "fill 300ms ease" }}
        />
        <circle
          cy={-84}
          r={17}
          fill={green ? tone.green : tone.red}
          stroke={tone.dark}
          strokeWidth={3}
          style={{ transition: "fill 300ms ease" }}
        />
        <path
          d={green ? "M-6-84L-2-79L7-89" : "M-6-90L6-78M6-90L-6-78"}
          fill="none"
          stroke={tone.paper}
          strokeWidth={3.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Move to={ana} show={at !== 1}>
        <Person
          look={ANA}
          eyes={wide ? -1 : 1}
          mood={at === 2 || at === 3 ? "oh" : at === 4 ? "happy" : "calm"}
          left={at === 2 && wide ? 50 : 8}
          right={at === 2 && !wide ? -62 : -8}
        />
      </Move>
    </>
  )
}

// --- Limit: a barrier that's right about small and huge, and wrong at the sign ---

function LimitScene({ at, wide }: SceneProps) {
  const place = placeOf(wide)
  const { deck, left } = place
  const gate: Point = [left - (wide ? 14 : 8), deck]
  const load = ["3 t", "30 t", "10 t", "10 t"][at]
  const open = at === 0 || at === 3
  const ok = at !== 2
  const before: Point = [wide ? 118 : 40, deck]
  const across: Point = [middle(place) + (wide ? 20 : 8), deck]

  return (
    <>
      <Canyon {...place} />
      <Bridge at={place} />
      {/* What was promised. */}
      <g transform={at0([wide ? 48 : 34, deck - (wide ? 0 : 42)])}>
        {wide && <path d="M0 0V-62" stroke={tone.beam} strokeWidth={6} />}
        <circle
          cy={-82}
          r={27}
          fill={tone.paper}
          stroke={tone.red}
          strokeWidth={6}
        />
        <Label at={[0, -76]} size={17} fill={tone.dark} mono>
          10 t
        </Label>
      </g>
      {["3 t", "30 t", "10 t"].map((weight, i) => {
        const now = weight === load
        const gone = i < at && !now
        return (
          <Move
            key={weight}
            to={now ? (open ? across : before) : gone ? [-70, deck] : before}
            show={now}
            ms={now && open ? 1000 : 500}
            delay={now && open ? 350 : 0}
          >
            <Truck
              load={weight}
              small={!wide}
              color={[tone.truck, tone.red, tone.green][i]}
            />
          </Move>
        )
      })}
      {/* The barrier goes up for whoever may cross. */}
      <g transform={at0(gate)}>
        <rect x={-6} y={-36} width={12} height={36} rx={2} fill={tone.iron} />
        <Move to={[0, -30]} turn={open ? -72 : 0}>
          <rect
            x={0}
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
        to={[gate[0] + (wide ? 34 : 40), deck - (wide ? 122 : 112)]}
        delay={500}
      >
        <Move to={[0, 0]} show={ok}>
          <Badge ok />
        </Move>
        <Move to={[0, 0]} show={!ok}>
          <Badge ok={false} />
        </Move>
      </Move>
      <g transform={at0([wide ? 540 : 276, deck])}>
        <Person
          look={ANA}
          eyes={-1}
          mood={ok ? (at === 3 ? "happy" : "calm") : "oh"}
        />
      </g>
    </>
  )
}

// --- Planks: he stepped on all of them with his eyes closed ---

function PlanksScene({ at, wide }: SceneProps) {
  const place = placeOf(wide)
  const { deck, left, right } = place
  const step = (right - left) / 6
  const spots: Point[] = [
    [left - (wide ? 40 : 34), deck],
    [left + step * 2.5, deck],
    [right + (wide ? 38 : 30), deck],
    [left + step * 2.2, deck],
  ]
  const done = [0, 3, 6, 6][at]
  const looks = at === 3
  const board: Point = wide ? [560, deck - 66] : [160, deck - 122]

  return (
    <>
      <Canyon {...place} />
      <Bridge at={place} cracked={3} />
      {/* His footprints, on every plank he stepped on. */}
      {Array.from({ length: 6 }, (_, i) => (
        <Move
          key={i}
          to={[left + step * (i + 0.5), deck + 25]}
          show={i < done}
          delay={at < 3 ? (i % 3) * 220 : 0}
        >
          {[-5, 5].map((x) => (
            <g
              key={x}
              transform={`scale(${wide ? 1 : 0.68}) translate(${x} ${x > 0 ? -2 : 2})`}
            >
              <ellipse cy={-3} rx={3.4} ry={5} fill={tone.dark} />
              <ellipse cy={5} rx={2.6} ry={2.4} fill={tone.dark} />
            </g>
          ))}
        </Move>
      ))}
      <Move to={spots[at]} ms={900}>
        <Person
          look={INSPECTOR}
          eyes={looks ? 1 : 0}
          mood={looks ? "oh" : at === 2 ? "happy" : "calm"}
          right={looks ? -42 : -8}
        />
        {/* The blindfold. */}
        <Move to={[0, looks ? -47 : -68]} scale={looks ? 0.8 : 1}>
          <path
            d="M-14-4H14V4H-14ZM13-3L23-8M13 1L22 5"
            fill={tone.dark}
            stroke={tone.dark}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </Move>
      </Move>
      {looks && (
        <circle
          cx={left + step * 3.5}
          cy={deck + 5}
          r={wide ? 21 : 16}
          fill="none"
          stroke={tone.red}
          strokeWidth={3.5}
          strokeDasharray="7 5"
        />
      )}
      {/* His report, on a post or hanging from above. */}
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
          {["0%", "50%", "100%"].map((text, i) => (
            <Move key={text} to={[0, 0]} show={i === Math.min(at, 2)}>
              <Label at={[0, 4.5]} size={14.5} fill={tone.dark} mono>
                {text}
              </Label>
            </Move>
          ))}
        </Clipboard>
      </g>
    </>
  )
}

// --- Rebuild: the truck still crosses, the one who counted planks complains ---

function RebuildScene({ at, wide }: SceneProps) {
  const place = placeOf(wide)
  const { deck, h, right } = place
  const steel = at > 0
  const start: Point = [wide ? 130 : 46, deck]
  const over: Point = [middle(place) + (wide ? 14 : 0), deck]
  const drives = at !== 1
  const man: Point = [wide ? 506 : 268, deck]
  const thrown = at === 3
  const held: Point = wide
    ? [man[0] + 62, deck - 52]
    : [man[0] + 14, deck - 118]
  const river: Point = [right - (wide ? 52 : 34), h - 26]

  return (
    <>
      <Canyon {...place} />
      <Bridge at={place} steel={steel} />
      <Move to={drives ? over : start} ms={1000} delay={at === 2 ? 100 : 0}>
        <Truck load="test" small={!wide} />
      </Move>
      <Move
        to={[over[0], deck - 78]}
        show={drives}
        delay={at === 2 ? 900 : 0}
        ease="pop"
      >
        <Badge ok />
      </Move>
      <g transform={at0(man)}>
        <Person
          look={INSPECTOR}
          eyes={-1}
          mood={at === 2 ? "sad" : at === 1 ? "oh" : thrown ? "happy" : "calm"}
          right={thrown ? -8 : wide ? -88 : -150}
          left={thrown ? 60 : 8}
        />
      </g>
      {/* What he wrote down about the bridge. */}
      <Move to={thrown ? river : held} turn={thrown ? -24 : 0} ms={800}>
        <g transform={thrown ? "scale(1)" : `scale(${wide ? 1.5 : 1.3})`}>
          <Clipboard>
            {[0, 1, 2].flatMap((x) =>
              [0, 1].map((y) => (
                <rect
                  key={`${x}${y}`}
                  x={-17 + x * 12}
                  y={-10 + y * 7.5}
                  width={10}
                  height={5}
                  fill={tone.plank}
                  stroke={tone.beam}
                  strokeWidth={1.2}
                />
              ))
            )}
            <Label at={[0, 10]} size={11} fill={tone.dark} mono>
              6
            </Label>
          </Clipboard>
        </g>
      </Move>
      <Move
        to={wide ? [held[0] + 32, held[1] - 34] : [held[0] + 22, held[1] - 24]}
      >
        <Move to={[0, 0]} show={at === 0}>
          <Badge ok />
        </Move>
        <Move to={[0, 0]} show={at === 2} delay={at === 2 ? 1100 : 0}>
          <Badge ok={false} />
        </Move>
      </Move>
    </>
  )
}

const sizes = {
  narrow: [NARROW.w, NARROW.h],
  wide: [WIDE.w, WIDE.h],
} as const

export function TruckFigure() {
  return (
    <SceneFigure scene={TruckScene} {...sizes} text={useWords(words).truck} />
  )
}
export function LampFigure() {
  return (
    <SceneFigure scene={LampScene} {...sizes} text={useWords(words).lamp} />
  )
}
export function LimitFigure() {
  return (
    <SceneFigure scene={LimitScene} {...sizes} text={useWords(words).limit} />
  )
}
export function PlanksFigure() {
  return (
    <SceneFigure scene={PlanksScene} {...sizes} text={useWords(words).planks} />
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
