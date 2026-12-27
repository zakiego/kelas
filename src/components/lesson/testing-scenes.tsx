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
  const over: Point = [wide ? 498 : 274, deck]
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
      {(wide ? [568, 598, 626] : [286]).map((x, i) => (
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
      {/* Somebody was here with a new plank. */}
      <Move
        to={[left + ((right - left) / 6) * 3.5, deck - (at === 2 ? 26 : 60)]}
        show={at === 2}
      >
        <path
          d="M-9-13H9V-6H3V8H-3V-6H-9Z"
          fill={tone.iron}
          stroke={tone.dark}
          strokeWidth={1.6}
          transform="rotate(38)"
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
  const pole: Point = [wide ? 516 : 262, deck]
  const ana: Point = [wide ? 570 : 302, deck]
  const from: Point = [pole[0] - 5, deck - 8]
  const socket: Point = [right + (wide ? 12 : 6), deck + 4]

  return (
    <>
      <Canyon {...place} night={at === 1} />
      <Bridge at={place} gone={broken ? [1, 2, 3, 4] : []} delay={200} />
      {/* The socket on the bridge, and the cable of the lamp. */}
      <rect
        x={socket[0] - 7}
        y={socket[1] - 9}
        width={14}
        height={15}
        rx={3}
        fill={tone.dark}
      />
      <path
        d={
          wired
            ? `M${from[0]} ${from[1]}Q${(from[0] + socket[0]) / 2} ${deck + 16} ${socket[0]} ${socket[1]}`
            : `M${from[0]} ${from[1]}Q${from[0] - 14} ${deck + 6} ${from[0] - 8} ${deck + 26}T${from[0] - 16} ${deck + 44}`
        }
        fill="none"
        stroke={tone.dark}
        strokeWidth={4}
        strokeLinecap="round"
      />
      {!wired && (
        <g transform={at0([from[0] - 16, deck + 46])}>
          <rect
            x={-6}
            y={-2}
            width={12}
            height={12}
            rx={2}
            fill={tone.paper}
            stroke={tone.dark}
            strokeWidth={2}
          />
          <path d="M-3 10V16M3 10V16" stroke={tone.dark} strokeWidth={2.4} />
        </g>
      )}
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
          eyes={-1}
          mood={at === 2 ? "oh" : at === 4 ? "happy" : "calm"}
          left={at === 2 ? 50 : 8}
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
      <Move to={[middle(place), deck - (wide ? 92 : 104)]} delay={500}>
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
      {/* A tick for every plank he stepped on. */}
      {Array.from({ length: 6 }, (_, i) => (
        <Move
          key={i}
          to={[left + step * (i + 0.5), deck + 24]}
          show={i < done}
          delay={at < 3 ? (i % 3) * 220 : 0}
        >
          <circle r={7.5} fill={tone.green} />
          <path
            d="M-3.500 0L-1 3L3.500-2.500"
            fill="none"
            stroke={tone.paper}
            strokeWidth={2}
            strokeLinecap="round"
          />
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
        <Move to={[0, looks ? -50 : -68]}>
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
      {/* His report. */}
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
  const { deck } = place
  const steel = at > 0
  const start: Point = [wide ? 130 : 46, deck]
  const over: Point = [middle(place) + 14, deck]
  const drives = at !== 1
  const man: Point = [wide ? 512 : 278, deck]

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
          mood={at === 2 ? "sad" : at === 1 ? "oh" : "calm"}
        />
      </g>
      {/* What he wrote down about the bridge. */}
      <g
        transform={
          wide
            ? `translate(${man[0] + 58} ${deck - 58}) scale(1.35)`
            : `translate(${man[0] - 8} ${deck - 116}) scale(1.2)`
        }
      >
        <Clipboard>
          <g transform="translate(0 -4)">
            {[0, 1, 2].flatMap((x) =>
              [0, 1].map((y) => (
                <rect
                  key={`${x}${y}`}
                  x={-16 + x * 11.5}
                  y={-6 + y * 7}
                  width={9}
                  height={4.5}
                  fill={tone.plank}
                  stroke={tone.beam}
                  strokeWidth={1}
                />
              ))
            )}
          </g>
          <Label at={[0, 10.5]} size={10.5} fill={tone.dark} mono>
            = 6
          </Label>
        </Clipboard>
      </g>
      <Move
        to={wide ? [man[0] + 92, deck - 88] : [man[0] + 24, deck - 142]}
        delay={at === 2 ? 1100 : 0}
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
