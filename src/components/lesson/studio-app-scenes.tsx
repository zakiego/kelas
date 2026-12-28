import type { ReactNode } from "react"
import { useLang } from "@/i18n"
import { words } from "./figures/words/studio-app"
import { Label, Move, SceneFigure, type SceneProps } from "./scene-kit"
import {
  at0,
  Attic,
  Duck,
  Framed,
  ink,
  Says,
  Sitter,
  Snail,
} from "./studio-world"

// The scenes of React Intermediate. The same attic as Basic, see studio-world.tsx.

const useWords = () => words[useLang()]

// --- An effect: one room, one cord ---

const Socket = ({
  name,
  on,
  delay = 0,
}: {
  name: string
  on: boolean
  delay?: number
}) => (
  <>
    <rect x={-34} y={-46} width={68} height={74} rx={8} fill={ink.white} />
    <rect
      x={-34}
      y={-46}
      width={68}
      height={74}
      rx={8}
      fill="none"
      stroke={ink.dark}
      strokeWidth={2}
    />
    <Label at={[0, -27]} size={12.5} fill={ink.dark}>
      {name}
    </Label>
    <circle cy={4} r={13} fill={ink.rule} stroke={ink.dark} strokeWidth={2} />
    <circle cx={-4.5} cy={4} r={2.4} fill={ink.dark} />
    <circle cx={4.5} cy={4} r={2.4} fill={ink.dark} />
    {/* The lamp says that somebody is connected. */}
    <circle
      cx={24}
      cy={-8}
      r={5}
      fill={ink.rule}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <Move to={[24, -8]} show={on} delay={delay}>
      <circle r={12} fill={ink.shine} opacity={0.55} />
      <circle r={5} fill={ink.gold} stroke={ink.dark} strokeWidth={1.6} />
    </Move>
  </>
)

// Its cord comes in from below. In a socket nobody sees the pins.
const Plug = ({ out }: { out?: boolean }) => (
  <>
    {out && (
      <path
        d="M-4-9v-7M4-9v-7"
        stroke={ink.dark}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
    )}
    <rect x={-9} y={-9} width={18} height={18} rx={5} fill={ink.balloon} />
  </>
)

const Cord = ({
  d,
  show,
  delay = 0,
}: {
  d: string
  show: boolean
  delay?: number
}) => (
  <Move to={[0, 0]} show={show} delay={delay} ms={200}>
    <path
      d={d}
      fill="none"
      stroke={ink.balloon}
      strokeWidth={4.5}
      strokeLinecap="round"
    />
  </Move>
)

function CordScene({ at, wide }: SceneProps) {
  const t = useWords().cord
  const w = wide ? 540 : 320
  const floor = wide ? 196 : 232
  const [phone, a, b, y] = wide ? [92, 270, 420, 84] : [58, 158, 262, 84]
  const from = [phone + 20, floor - 34] as const
  const curve = (x: number, end: number) =>
    `M${from[0]} ${from[1]}C${from[0] + 60} ${floor + 22} ${x} ${floor + 10} ${x} ${end}`
  const inA = at < 2
  const inB = at === 1 || at === 3
  const room = at === 0 ? t.a : t.b
  return (
    <>
      <Attic w={w} h={wide ? 236 : 270} floor={floor} />
      <g transform={at0([a, y])}>
        <Socket name={t.a} on={inA} />
      </g>
      <g transform={at0([b, y])}>
        <Socket name={t.b} on={inB} delay={inB ? 500 : 0} />
      </g>
      <Cord d={curve(a, y + 20)} show={inA} />
      {/* A paw pulls it out, before the other one goes in. */}
      <Cord d={curve(a, y + 66)} show={at === 2} />
      <Cord d={curve(b, y + 20)} show={inB} delay={inB ? 300 : 0} />
      <Move to={at === 2 ? [a, y + 56] : [a, y + 6]} show={at < 3}>
        <Plug out={at === 2} />
      </Move>
      <Move to={at === 2 ? [a, y + 58] : [a + 60, y + 190]} show={at === 2}>
        <path
          d={`M8-9Q-8-11-12-3-11 8 2 9L${wide ? "90 130H130" : "60 160H96"}L14-4Q13-8 8-9Z`}
          fill={ink.cat}
        />
        <path
          d="M-6-6v6M0-8v6"
          stroke={ink.dark}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      </Move>
      <Move to={[b, y + 6]} show={inB} delay={inB ? 300 : 0}>
        <Plug />
      </Move>
      {/* The phone says which room it's on. */}
      <g transform={at0([phone, floor + 8])}>
        <ellipse rx={38} ry={4} fill={ink.dark} opacity={0.18} />
        <path
          d="M-24-26-28-1M24-26 28-1"
          stroke={ink.wood}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <rect x={-38} y={-33} width={76} height={9} rx={3} fill={ink.wood} />
        <path
          d="M-30-34Q-28-62-14-66H14Q28-62 30-34Z"
          fill={ink.beret}
          stroke={ink.dark}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M-34-61Q-36-79-22-79H22Q36-79 34-61L22-62Q22-68 16-68H-16Q-22-68-22-62Z"
          fill={ink.dark}
        />
        <rect x={-28} y={-59} width={56} height={19} rx={4} fill={ink.white} />
        <Label at={[0, -45.5]} size={12} fill={ink.dark}>
          {room}
        </Label>
      </g>
      {/* Two at the same time. */}
      <Move
        to={[a + (wide ? 34 : 24), y - 34]}
        show={at === 1}
        delay={at === 1 ? 700 : 0}
        ease="pop"
      >
        <Says w={wide ? 66 : 58}>
          <Label at={[0, 5]} size={13} fill={ink.dark}>
            {t.hello}
          </Label>
        </Says>
      </Move>
      <Move
        to={[b + (wide ? 34 : 14), y - 34]}
        show={at === 1}
        delay={at === 1 ? 900 : 0}
        ease="pop"
      >
        <Says w={wide ? 66 : 58}>
          <Label at={[0, 5]} size={13} fill={ink.dark}>
            {t.hello}
          </Label>
        </Says>
      </Move>
    </>
  )
}
export function CordFigure() {
  return (
    <SceneFigure
      scene={CordScene}
      narrow={[320, 270]}
      wide={[540, 236]}
      text={useWords().cord}
    />
  )
}

// --- A late answer: the snail that went for "te" ---

const Tag = ({ children }: { children: ReactNode }) => (
  <>
    <path d="M0 6V-8" stroke={ink.dark} strokeWidth={2.4} />
    <rect
      x={-24}
      y={-32}
      width={48}
      height={25}
      rx={5}
      fill={ink.white}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <Label at={[0, -14.5]} size={15} fill={ink.dark} mono>
      {children}
    </Label>
  </>
)

function LateScene({ at, wide }: SceneProps) {
  const t = useWords().late
  const w = wide ? 540 : 320
  const floor = wide ? 196 : 238
  const frame = wide ? 60 : 24
  const door = wide ? 226 : 134
  // What the page shows, and where the two are.
  const list = at === 0 ? "" : at === 2 ? "te" : "tea"
  const slow = at < 2 ? (at === 0 ? w - 34 : w - 60) : door + 30
  return (
    <>
      <Attic w={w} h={wide ? 236 : 276} floor={floor} />
      <g
        transform={`${at0([frame, wide ? 26 : 12])} scale(${wide ? 1.35 : 1.2})`}
      >
        <Framed>
          <rect width={96} height={74} fill={ink.paper} />
          <rect
            x={7}
            y={7}
            width={82}
            height={19}
            rx={4}
            fill={ink.white}
            stroke={ink.dark}
            strokeWidth={1.5}
          />
          <circle
            cx={16}
            cy={15.5}
            r={3.6}
            fill="none"
            stroke={ink.dark}
            strokeWidth={1.6}
          />
          <path
            d="M18.700 18.200 22 21.500"
            stroke={ink.dark}
            strokeWidth={1.6}
          />
          <Label at={[28, 20.5]} size={12} fill={ink.dark} anchor="start" mono>
            tea
          </Label>
          {(["tea", "te"] as const).map((is) => (
            <Move
              key={is}
              to={[0, 0]}
              show={list === is}
              delay={list === is && at < 3 ? 900 : 0}
            >
              <rect
                x={7}
                y={32}
                width={82}
                height={35}
                rx={4}
                fill={is === "te" ? ink.balloon : ink.leaf}
              />
              <Label at={[48, 47]} size={9.5} fill={ink.white}>
                {t.found}
              </Label>
              <Label at={[48, 61]} size={13} fill={ink.white} mono>
                {is}
              </Label>
            </Move>
          ))}
        </Framed>
      </g>
      {/* Somebody guards the way in, once there's a cleanup. */}
      <Move to={[door - (wide ? 6 : 18), floor + 16]} show={at === 3}>
        <Duck
          holds={
            <>
              <path d="M22 54V-34" stroke={ink.wood} strokeWidth={4} />
              <path d="M24-34h34l-9 11 9 11H24Z" fill={ink.apple} />
              <circle cx={20} cy={2} r={5} fill={ink.wing} />
            </>
          }
        />
      </Move>
      <Move
        to={[at === 0 ? w - (wide ? 190 : 124) : door + 26, floor + 20]}
        show={at < 2}
        ms={1000}
      >
        <g transform="scale(-1 1)">
          <Snail mood="calm">{null}</Snail>
        </g>
        <g transform="translate(4 -44)">
          <Tag>tea</Tag>
        </g>
      </Move>
      <Move
        to={[at === 3 ? door + (wide ? 120 : 104) : slow, floor + 28]}
        ms={1000}
      >
        <g transform="scale(-1 1)">
          <Snail mood={at === 3 ? "sad" : "calm"}>{null}</Snail>
        </g>
        <g transform="translate(4 -44)">
          <Tag>te</Tag>
        </g>
      </Move>
    </>
  )
}
export function LateFigure() {
  return (
    <SceneFigure
      scene={LateScene}
      narrow={[320, 276]}
      wide={[540, 236]}
      text={useWords().late}
    />
  )
}

// --- Context: a note through every hand, or a radio ---

const Letter = () => (
  <>
    <rect
      x={-23}
      y={-13}
      width={46}
      height={26}
      rx={2.5}
      fill={ink.white}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <rect x={14} y={-10} width={6} height={7} fill={ink.balloon} />
    <Label at={[-1, 8]} size={12} fill={ink.dark} mono>
      budi
    </Label>
  </>
)

const Waves = ({ on }: { on: boolean }) => (
  <>
    {[14, 26, 38].map((r, i) => (
      <Move key={r} to={[0, 0]} show={on} delay={on ? 200 + i * 160 : 0}>
        <path
          d={`M${r * 0.7} ${-r * 0.7}A${r} ${r} 0 0 1 ${r * 0.7} ${r * 0.7}`}
          fill="none"
          stroke={ink.beret}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </Move>
    ))}
  </>
)

function RadioScene({ at, wide }: SceneProps) {
  const t = useWords().radio
  const w = wide ? 540 : 320
  const floor = wide ? 200 : 232
  const gap = wide ? 122 : 76
  const x = (n: number) => (wide ? 208 : 104) + n * gap
  const tuned = at === 4
  const guests = ["ana", "zul", "budi"] as const
  // Who has the letter. The duck is -1.
  const has = at - 1
  const says = at === 1 || at === 2 ? t.notMine : t.mine
  return (
    <>
      <Attic w={w} h={wide ? 240 : 272} floor={floor} />
      <g transform={at0([wide ? 66 : 34, floor + 14])}>
        <g transform={wide ? undefined : "scale(.8)"}>
          <Duck
            holds={
              tuned ? (
                <>
                  <path
                    d="M-2 2 10-12"
                    stroke={ink.dark}
                    strokeWidth={5}
                    strokeLinecap="round"
                  />
                  <circle cx={13} cy={-16} r={7} fill={ink.fox} />
                </>
              ) : (
                <g />
              )
            }
          />
        </g>
      </g>
      {guests.map((who, n) => (
        <g key={who} transform={at0([x(n), floor + 10])}>
          <Sitter
            who={who}
            tag={who}
            holds={has === n && !tuned}
            mood={
              n === 2
                ? at > 2
                  ? "happy"
                  : "calm"
                : has === n
                  ? "sad"
                  : tuned
                    ? "happy"
                    : "calm"
            }
            delay={has === n ? 500 : 0}
          />
          {/* Only the last one needs to hear it. */}
          {n === 2 && (
            <Move to={[0, -48]} show={tuned}>
              <path
                d="M-21 0a21 21 0 0 1 42 0"
                fill="none"
                stroke={ink.dark}
                strokeWidth={4}
              />
              <rect
                x={-26}
                y={-6}
                width={9}
                height={16}
                rx={4}
                fill={ink.beret}
              />
              <rect
                x={17}
                y={-6}
                width={9}
                height={16}
                rx={4}
                fill={ink.beret}
              />
            </Move>
          )}
        </g>
      ))}
      <Move
        to={
          has < 0
            ? [wide ? 106 : 68, floor - 20]
            : [x(Math.min(has, 2)) + 38, floor - 18]
        }
        show={!tuned}
      >
        <Letter />
      </Move>
      {[0, 1, 2].map((n) => (
        <Move
          key={n}
          to={[x(n) + 8, floor - 74]}
          show={has === n || (tuned && n === 2)}
          delay={has === n || (tuned && n === 2) ? 600 : 0}
          ease="pop"
        >
          <Says w={88} side={!wide && n === 2 ? -18 : 0}>
            <Label at={[0, 5]} size={13} fill={ink.dark}>
              {says}
            </Label>
          </Says>
        </Move>
      ))}
      {/* The radio on its shelf. */}
      <Move to={[wide ? 178 : 98, wide ? 84 : 78]} show={tuned}>
        <rect x={-40} y={22} width={80} height={7} rx={3} fill={ink.wood} />
        <path d="M18-18 34-44" stroke={ink.dark} strokeWidth={2.6} />
        <circle cx={34} cy={-45} r={4} fill={ink.apple} />
        <rect x={-30} y={-20} width={60} height={42} rx={7} fill={ink.beret} />
        <circle cx={-12} cy={1} r={12} fill={ink.white} />
        <circle cx={-12} cy={1} r={6} fill={ink.rule} />
        <rect x={7} y={-10} width={16} height={6} rx={2} fill={ink.white} />
        <circle cx={15} cy={9} r={5} fill={ink.gold} />
        <g transform="translate(40 -36)">
          <Waves on={tuned} />
        </g>
      </Move>
    </>
  )
}
export function RadioFigure() {
  return (
    <SceneFigure
      scene={RadioScene}
      narrow={[320, 272]}
      wide={[540, 240]}
      text={useWords().radio}
    />
  )
}
