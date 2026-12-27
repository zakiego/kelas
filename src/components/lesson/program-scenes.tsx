import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/program"
import {
  ANA,
  Brush,
  BUDI,
  House,
  ink,
  Note,
  Person,
  Street,
} from "./program-world"
import {
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

const at0 = ([x, y]: Point) => `translate(${x} ${y})`

// Links: a note leads to a house. Copying the note doesn't copy the house, so a door
// painted by one is painted for both, until someone builds a second house.
function LinksScene({ at, wide }: SceneProps) {
  const floor = wide ? 176 : 150
  const near = wide ? 226 : 288
  const [five, six]: Point[] = wide
    ? [
        [366, floor + 6],
        [508, floor + 6],
      ]
    : [
        [70, floor + 4],
        [212, floor + 4],
      ]
  const ana: Point = wide ? [70, near] : [44, near]
  const guest: Point = wide ? [190, near - 24] : [140, near]
  // Next to a door, where Budi stands to paint it.
  const beside = ([x, y]: Point): Point => [x + 48, y + 22]
  const budi = at < 2 ? guest : beside(at === 2 ? five : six)
  const door = at < 2 ? ink.yellow : ink.blue

  // From the note in a hand to the foot of a door.
  const way = ([x, y]: Point, [hx, hy]: Point) =>
    wide
      ? `M${x + 44} ${y - 52}Q${(x + hx) / 2 + 20} ${near + 22} ${hx - 4} ${hy + 10}`
      : `M${x + 36} ${y - 92}Q${x + 40} ${hy + 40} ${hx + 6} ${hy + 10}`
  // From his note around his feet to the door he stands at.
  const own = `M${budi[0] + 36} ${budi[1] - 48}Q${budi[0] + 44} ${budi[1] + 22} ${budi[0] - 2} ${budi[1] + 12}T${budi[0] - 42} ${budi[1] - 10}`
  const trail = (d: string, show: boolean, delay = 0) => (
    <Move to={[0, 0]} show={show} delay={delay}>
      <path
        d={d}
        fill="none"
        stroke={ink.paper}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <path
        d={d}
        fill="none"
        stroke={ink.dark}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray="0.1 8"
      />
    </Move>
  )

  return (
    <>
      <Street w={wide ? 640 : 320} h={wide ? 250 : 306} floor={floor} />
      <g transform={at0(five)}>
        <House number={5} door={door} delay={at === 2 ? 450 : 0} />
      </g>
      <Move
        to={at > 2 ? six : [six[0], six[1] + 24]}
        show={at > 2}
        delay={at === 3 ? 100 : 0}
      >
        <House
          number={6}
          door={at < 4 ? ink.blue : ink.red}
          delay={at === 4 ? 350 : 0}
        />
      </Move>
      {trail(way(guest, five), at === 1, at === 1 ? 500 : 0)}
      {trail(own, at > 1, 700)}
      <g transform={at0(ana)}>
        <Person
          look={ANA}
          eyes={1}
          mood={at === 2 ? "oh" : at === 4 ? "happy" : "calm"}
          right={-105}
          inRight={<Note name="a" number={5} />}
          delay={at === 2 ? 600 : 0}
        />
      </g>
      <Move
        to={at ? budi : [budi[0] + 40, budi[1]]}
        show={at > 0}
        ms={at > 1 ? 700 : 500}
      >
        <Person
          look={BUDI}
          eyes={at < 2 ? 1 : -1}
          mood={at === 4 ? "happy" : "calm"}
          left={at === 2 || at === 4 ? 98 : 8}
          right={-105}
          delay={at === 2 || at === 4 ? 250 : 0}
          inLeft={
            at === 2 || at === 4 ? (
              <Brush paint={at === 2 ? ink.blue : ink.red} />
            ) : undefined
          }
          inRight={<Note name="b" number={at < 3 ? 5 : 6} />}
        />
      </Move>
      {trail(way(ana, five), true)}
    </>
  )
}

// What someone says, over their head. `tail` is where the head is.
const Says = ({
  w,
  tail = 0,
  answer,
  children,
}: {
  w: number
  tail?: number
  answer?: boolean
  children: ReactNode
}) => {
  const [back, front] = answer ? [ink.paper, ink.dark] : [ink.dark, ink.paper]
  return (
    <>
      <path d={`M${tail - 7} 8L${tail} 19L${tail + 7} 8Z`} fill={back} />
      <rect x={-w / 2} y={-14} width={w} height={26} rx={13} fill={back} />
      <Label at={[0, 4]} size={13} fill={front} mono>
        {children}
      </Label>
    </>
  )
}

// What the function carries: a bag with a window that shows the count.
const Backpack = ({ count }: { count: number }) => (
  <g transform="translate(-31 -36)">
    <path
      d="M-19 18V-8Q-19-22 0-22T19-8V18Q19 22 14 22H-14Q-19 22-19 18Z"
      fill={ink.plum}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path
      d="M-7-22Q-7-29 0-29T7-22"
      fill="none"
      stroke={ink.dark}
      strokeWidth={3}
    />
    <Count count={count} />
    <Label at={[-3, 37]} size={12.5} fill={ink.dark} mono>
      count
    </Label>
  </g>
)

const Count = ({ count }: { count: number }) => (
  <>
    <rect
      x={-13}
      y={-11}
      width={26}
      height={25}
      rx={4}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={2}
    />
    {[0, 1, 2].map((n) => (
      <Move key={n} to={[0, 0]} show={n === count}>
        <Label at={[0, 8.5]} size={19} fill={ink.dark} mono>
          {n}
        </Label>
      </Move>
    ))}
  </>
)

const COURIER = { shirt: ink.blue, skin: ink.skin, hair: ink.red, cut: "cap" }
const COURIER_TOO = { ...COURIER, shirt: ink.green, skin: ink.tan }

// Backpack: a function is made in a workshop, next to a count. The workshop closes,
// and the count goes along.
function BackpackScene({ at, wide }: SceneProps) {
  const floor = wide ? 196 : 178
  const near = floor + 24
  const shop: Point = wide ? [120, floor + 4] : [92, floor + 4]
  const inside: Point = [shop[0] + 22, shop[1] - 4]
  const first: Point = wide ? [462, near] : [192, near + 40]
  const second: Point = wide ? [326, near] : [98, near + 40]
  const ana: Point = wide ? [580, near] : [282, near + 40]
  const open = at === 0 || at === 4
  const rings = at === 2 || at === 3

  return (
    <>
      <Street
        w={wide ? 640 : 320}
        h={wide ? 256 : 286}
        floor={floor}
        sun={0.84}
      />
      <g transform={at0(shop)}>
        <rect x={-82} y={-118} width={164} height={118} fill={ink.wall} />
        <path d="M-92-116H92L80-140H-80Z" fill={ink.roof} />
        <rect x={-62} y={-134} width={124} height={22} rx={4} fill={ink.dark} />
        <Label at={[0, -118.5]} size={13} fill={ink.paper} mono>
          makeCounter
        </Label>
        <rect
          x={-62}
          y={-98}
          width={124}
          height={98}
          fill={ink.yellow}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <path d="M-62-46H-14" stroke={ink.wood} strokeWidth={5} />
      </g>
      {/* The count on the shelf, until someone takes it along. */}
      <Move to={[shop[0] - 38, shop[1] - 63]} show={at === 0}>
        <Count count={0} />
        <Label at={[0, -17]} size={12.5} fill={ink.dark} mono>
          count
        </Label>
      </Move>
      <Move
        to={at ? first : inside}
        ms={900}
        delay={at === 1 ? 100 : 0}
        via={at === 1 ? [inside, [inside[0] + 20, near + 6]] : undefined}
      >
        <Person
          look={COURIER as typeof ANA}
          eyes={at === 0 ? -1 : 0.6}
          mood={rings ? "happy" : "calm"}
          right={rings ? -120 : -8}
          left={at === 0 ? 70 : 8}
          behind={
            <Move to={[0, 0]} show={at > 0}>
              <Backpack count={Math.min(2, Math.max(0, at - 1))} />
            </Move>
          }
        />
      </Move>
      {/* The shutter comes down when the function is done. */}
      <g transform={at0([shop[0], shop[1] - 98])}>
        <g
          style={{
            transform: `scaleY(${open ? 0.06 : 1})`,
            transition: `transform 600ms ease ${at === 1 ? 700 : 0}ms`,
          }}
        >
          <rect
            x={-62}
            width={124}
            height={98}
            fill={ink.wood}
            stroke={ink.dark}
            strokeWidth={2}
          />
          <path
            d="M-62 16H62M-62 33H62M-62 49H62M-62 65H62M-62 82H62"
            stroke={ink.roof}
            strokeWidth={2}
          />
        </g>
      </g>
      <Move
        to={at === 4 ? second : inside}
        show={at === 4}
        ms={900}
        via={at === 4 ? [inside, [inside[0] + 20, near + 6]] : undefined}
      >
        <Person
          look={COURIER_TOO as typeof ANA}
          eyes={0.6}
          behind={<Backpack count={0} />}
        />
      </Move>
      <Move to={[first[0], first[1] + 18]} show={at > 0} delay={600}>
        <Label at={[0, 0]} size={13} fill={ink.dark} mono>
          front
        </Label>
      </Move>
      <Move to={[second[0], second[1] + 18]} show={at === 4} delay={600}>
        <Label at={[0, 0]} size={13} fill={ink.dark} mono>
          back
        </Label>
      </Move>
      <g transform={at0(ana)}>
        <Person
          look={ANA}
          eyes={-1}
          mood={rings ? "happy" : "calm"}
          left={at === 1 ? 8 : 100}
        />
      </g>
      <Move to={[ana[0] - 28, ana[1] - 110]} show={open}>
        <Says w={122} tail={28}>
          makeCounter()
        </Says>
      </Move>
      <Move to={[ana[0], ana[1] - 110]} show={rings}>
        <Says w={74}>front()</Says>
      </Move>
      {[1, 2].map((n) => (
        <Move
          key={n}
          to={[first[0], first[1] - 110]}
          show={at === n + 1}
          delay={at === n + 1 ? 500 : 0}
        >
          <Says w={36} answer>
            {n}
          </Says>
        </Move>
      ))}
    </>
  )
}

const Ticket = ({ number }: { number: number }) => (
  <g transform="translate(0 -12)">
    <path
      d="M-15-15H15V-4A4 4 0 0 0 15 4V15H-15V4A4 4 0 0 0-15-4Z"
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <Label at={[0, 6]} size={17} fill={ink.dark} mono>
      {number}
    </Label>
  </g>
)

const Bowl = () => (
  <>
    <path
      d="M-5-22Q-9-28-5-33M5-22Q1-28 5-33"
      fill="none"
      stroke={ink.wood}
      strokeWidth={2}
      strokeLinecap="round"
    />
    <path d="M-16-14Q0-24 16-14Z" fill={ink.yellow} />
    <path d="M-19-14H19Q18 2 6 2H-6Q-18 2-19-14Z" fill={ink.red} />
  </>
)

// Ticket: ordering gives you a number, not food. You go on, and the number is called
// when the food is there, or when there won't be any.
function TicketScene({ at, wide }: SceneProps) {
  const floor = wide ? 190 : 176
  const near = floor + 34
  const stall: Point = wide ? [500, floor + 12] : [232, floor + 6]
  const counter: Point = wide ? [336, near] : [104, near + 40]
  const bench: Point = wide ? [130, near] : [48, near + 40]
  const away = at === 2
  const lit = at === 3 ? "ready" : at === 4 ? "failed" : undefined
  const pass: Point = [stall[0] - 46, stall[1] - 46]
  const number = at === 4 ? 8 : 7

  return (
    <>
      <Street w={wide ? 640 : 320} h={wide ? 262 : 292} floor={floor} />
      {/* Another day, so nobody thinks the food was taken away again. */}
      <Move to={[0, 0]} show={at === 4}>
        <rect width={wide ? 640 : 320} height={floor} fill={ink.gray} />
        {(wide ? [70, 210, 330] : [50, 130]).map((x, i) => (
          <g key={x} transform={at0([x, 46 + (i % 2) * 26])}>
            <path
              d="M-34 12A13 13 0 0 1-26-12A19 19 0 0 1 10-18A16 16 0 0 1 32 12Z"
              fill={ink.cloud}
            />
            <path
              d="M-22 24L-27 38M-4 24L-9 38M14 24L9 38"
              stroke={ink.blue}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </g>
        ))}
      </Move>
      {/* The stall: a roof, the cook behind the counter, and the board. */}
      <g transform={at0(stall)}>
        <rect x={-78} y={-128} width={156} height={128} fill={ink.shade} />
        <Move to={[34, -20]}>
          <Person
            look={{ ...BUDI, shirt: ink.paper }}
            eyes={at === 1 || away ? 1 : -1}
            mood={at === 4 ? "sad" : at === 3 ? "happy" : "calm"}
            left={at === 3 ? 75 : 8}
          />
        </Move>
        <rect
          x={-84}
          y={-46}
          width={168}
          height={46}
          fill={ink.wood}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <path d="M-84-34H84" stroke={ink.roof} strokeWidth={2} />
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            d={`M${-90 + i * 30}-138H${-60 + i * 30}V-122A15 13 0 0 1 ${-90 + i * 30}-122Z`}
            fill={i % 2 ? ink.paper : ink.red}
          />
        ))}
        {/* The number board. */}
        <rect x={-70} y={-104} width={52} height={36} rx={5} fill={ink.dark} />
        <Move to={[-44, -86]} show={!lit}>
          <Label at={[0, 6]} size={18} fill={ink.wood} mono>
            - -
          </Label>
        </Move>
        <Move to={[-52, -86]} show={!!lit} delay={at > 2 ? 100 : 0}>
          <Label at={[0, 7]} size={22} fill={ink.yellow} mono>
            {number}
          </Label>
          <g transform="translate(21 -1)">
            <circle r={9} fill={lit === "failed" ? ink.red : ink.green} />
            <path
              d={
                lit === "failed"
                  ? "M-3.500-3.500L3.500 3.500M3.500-3.500L-3.500 3.500"
                  : "M-4 0L-1 3.500L4-3"
              }
              fill="none"
              stroke={ink.paper}
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </Move>
        {/* What's cooking. */}
        <Move to={[1, -46]} show={at === 1 || away}>
          <path
            d="M-6-26Q-11-33-6-39M4-26Q-1-33 4-39"
            fill="none"
            stroke={ink.wood}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <path d="M-14-22H14V-4Q14 0 10 0H-10Q-14 0-14-4Z" fill={ink.dark} />
          <path d="M-17-22H17" stroke={ink.roof} strokeWidth={4} />
        </Move>
      </g>
      {/* A bench to sit out the wait. */}
      <path
        d={`M${bench[0] - 34} ${bench[1] - 20}H${bench[0] + 34}M${bench[0] - 26} ${bench[1] - 18}V${bench[1]}M${bench[0] + 26} ${bench[1] - 18}V${bench[1]}`}
        stroke={ink.roof}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <Move to={away ? [bench[0], bench[1] - 5] : counter} ms={800}>
        <Person
          look={ANA}
          eyes={away ? -0.6 : 1}
          mood={at === 3 ? "happy" : at === 4 ? "sad" : "calm"}
          left={away ? 60 : 8}
          right={at === 0 ? -95 : at === 3 ? -100 : -80}
          delay={at === 3 || at === 4 ? 500 : 0}
          inLeft={
            <Move to={[0, 0]} show={away} delay={away ? 500 : 0}>
              <rect
                x={-9}
                y={-27}
                width={18}
                height={30}
                rx={3.5}
                fill={ink.dark}
              />
              <rect
                x={-6.5}
                y={-23}
                width={13}
                height={21}
                rx={1}
                fill={ink.glass}
              />
            </Move>
          }
          inRight={
            <Move to={[0, 0]} show={at > 0 && at !== 3}>
              <Ticket number={number} />
            </Move>
          }
        />
      </Move>
      <Move
        to={at === 3 ? [counter[0] + 38, counter[1] - 42] : pass}
        via={
          at === 3
            ? hop(pass, [counter[0] + 38, counter[1] - 42], 14)
            : undefined
        }
        show={at === 3}
        ms={600}
        delay={at === 3 ? 700 : 0}
      >
        <Bowl />
      </Move>
    </>
  )
}

export function Links() {
  return (
    <SceneFigure
      scene={LinksScene}
      narrow={[320, 306]}
      wide={[640, 250]}
      text={useWords(words).links}
    />
  )
}

export function BackpackFigure() {
  return (
    <SceneFigure
      scene={BackpackScene}
      narrow={[320, 286]}
      wide={[640, 256]}
      text={useWords(words).backpack}
    />
  )
}

export function TicketFigure() {
  return (
    <SceneFigure
      scene={TicketScene}
      narrow={[320, 292]}
      wide={[640, 262]}
      text={useWords(words).ticket}
    />
  )
}
