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
    <Label at={[0, 20]} size={12.5} fill={ink.dark}>
      {name}
    </Label>
    <circle cy={-10} r={13} fill={ink.rule} stroke={ink.dark} strokeWidth={2} />
    <circle cx={-4.5} cy={-10} r={2.4} fill={ink.dark} />
    <circle cx={4.5} cy={-10} r={2.4} fill={ink.dark} />
    {/* The lamp says that somebody is connected. */}
    <circle
      cy={-34}
      r={5}
      fill={ink.rule}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <Move to={[0, -34]} show={on} delay={delay}>
      <circle r={12} fill={ink.shine} opacity={0.55} />
      <circle r={5} fill={ink.gold} stroke={ink.dark} strokeWidth={1.6} />
    </Move>
  </>
)

const Plug = () => (
  <>
    <rect x={-9} y={-9} width={18} height={18} rx={5} fill={ink.balloon} />
    <path
      d="M-4 9v5M4 9v5"
      stroke={ink.dark}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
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
  const [phone, a, b, y] = wide ? [92, 270, 420, 84] : [58, 158, 262, 72]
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
      <Cord d={curve(a, y + 6)} show={inA} />
      {/* Pulled out, it lies on the floor for a moment. */}
      <Cord
        d={`M${from[0]} ${from[1]}C${from[0] + 40} ${floor + 24} ${a - 60} ${floor + 26} ${a - 8} ${floor + 16}`}
        show={at === 2}
      />
      <Cord d={curve(b, y + 6)} show={inB} delay={inB ? 300 : 0} />
      <Move to={at === 2 ? [a, floor + 14] : [a, y - 8]} show={at < 3}>
        <g transform={at === 2 ? "rotate(80)" : undefined}>
          <Plug />
        </g>
      </Move>
      <Move to={[b, y - 8]} show={inB} delay={inB ? 300 : 0}>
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
        <rect x={-25} y={-88} width={50} height={56} rx={8} fill={ink.dark} />
        <rect x={-20} y={-82} width={40} height={40} rx={4} fill={ink.white} />
        <Label at={[0, -58]} size={12} fill={ink.dark}>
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
  const door = wide ? 248 : 150
  // What the page shows, and where the two are.
  const list = at === 0 ? "" : at === 2 ? "te" : "tea"
  const slow = at < 2 ? (at === 0 ? w - 60 : w - 90) : door + 30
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
        <Duck />
        <g transform="translate(46 -54)">
          <path d="M0 34V-34" stroke={ink.wood} strokeWidth={4} />
          <path d="M2-34h34l-9 11 9 11H2Z" fill={ink.apple} />
        </g>
      </Move>
      <Move
        to={[at === 0 ? w - (wide ? 190 : 150) : door + 26, floor + 20]}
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

const Note = () => (
  <>
    <rect
      x={-13}
      y={-10}
      width={26}
      height={20}
      rx={2}
      fill={ink.white}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <path
      d="M-13-10 0 2 13-10"
      fill="none"
      stroke={ink.dark}
      strokeWidth={1.8}
    />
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
  const w = wide ? 540 : 320
  const floor = wide ? 196 : 226
  const gap = wide ? 122 : 78
  const first = wide ? 196 : 104
  const x = (n: number) => first + n * gap
  const passing = at === 1
  const tuned = at === 2
  return (
    <>
      <Attic w={w} h={wide ? 236 : 266} floor={floor} />
      <g transform={at0([wide ? 70 : 36, floor + 14])}>
        <g transform={wide ? undefined : "scale(.8)"}>
          <Duck />
        </g>
      </g>
      {(["ana", "zul", "budi"] as const).map((who, n) => (
        <g key={who} transform={at0([x(n), floor + 10])}>
          <Sitter
            who={who}
            mood={
              n === 2
                ? at > 0
                  ? "happy"
                  : "calm"
                : passing
                  ? "sad"
                  : tuned
                    ? "happy"
                    : "calm"
            }
            delay={n === 2 && passing ? 1700 : 0}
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
        to={passing ? [x(2) + 22, floor - 8] : [wide ? 112 : 66, floor - 26]}
        via={
          passing
            ? [
                [wide ? 112 : 66, floor - 26],
                [x(0) + 22, floor - 8],
                [x(0) + 22, floor - 8],
                [x(1) + 22, floor - 8],
                [x(1) + 22, floor - 8],
              ]
            : undefined
        }
        ms={1800}
        show={!tuned}
      >
        <Note />
      </Move>
      {/* The radio on its shelf. */}
      <Move to={[wide ? 118 : 72, wide ? 62 : 66]} show={tuned}>
        <rect x={-40} y={22} width={80} height={7} rx={3} fill={ink.wood} />
        <path d="M18-18 34-44" stroke={ink.dark} strokeWidth={2.6} />
        <circle cx={34} cy={-45} r={4} fill={ink.apple} />
        <rect x={-30} y={-20} width={60} height={42} rx={7} fill={ink.beret} />
        <circle cx={-12} cy={1} r={12} fill={ink.white} />
        <circle cx={-12} cy={1} r={6} fill={ink.rule} />
        <rect x={7} y={-10} width={16} height={6} rx={2} fill={ink.white} />
        <circle cx={15} cy={9} r={5} fill={ink.gold} />
        <g transform="translate(40 -46)">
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
      narrow={[320, 266]}
      wide={[540, 236]}
      text={useWords().radio}
    />
  )
}
