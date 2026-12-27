import type { ReactNode } from "react"
import { Label, Move, type Point } from "./scene-kit"

// The world the LLM scenes play in: a small print shop. The model is always the same
// printer, a mole who works with ready-made blocks and reads the number on the back.
// A token is always a wooden block, and what goes in or comes out is paper.

export const ink = {
  wall: "oklch(0.47 0.075 145)",
  panel: "oklch(0.41 0.068 146)",
  deep: "oklch(0.31 0.05 148)",
  wood: "oklch(0.63 0.095 62)",
  plank: "oklch(0.52 0.09 55)",
  paper: "oklch(0.965 0.018 100)",
  crease: "oklch(0.87 0.03 95)",
  block: "oklch(0.87 0.085 88)",
  side: "oklch(0.7 0.1 74)",
  dark: "oklch(0.26 0.035 150)",
  fur: "oklch(0.42 0.028 50)",
  snout: "oklch(0.62 0.045 50)",
  nose: "oklch(0.76 0.12 12)",
  lime: "oklch(0.88 0.15 122)",
  red: "oklch(0.6 0.18 28)",
  skin: "oklch(0.78 0.075 60)",
  hair: "oklch(0.3 0.04 35)",
  mouse: "oklch(0.72 0.03 235)",
  shirt: "oklch(0.74 0.13 45)",
}

// The big press in the back. Its feet are on 0,0 and it's 150 tall.
const Press = () => (
  <g fill={ink.panel}>
    <rect x={-52} y={-150} width={13} height={150} rx={3} />
    <rect x={39} y={-150} width={13} height={150} rx={3} />
    <rect x={-60} y={-150} width={120} height={17} rx={4} />
    <rect x={-6} y={-140} width={12} height={62} />
    <rect x={-32} y={-84} width={64} height={13} rx={3} />
    <rect x={-60} y={-52} width={120} height={14} rx={3} />
    <circle
      cx={64}
      cy={-104}
      r={26}
      fill="none"
      stroke={ink.panel}
      strokeWidth={6}
    />
    <path d="M64-130V-78M38-104H90" stroke={ink.panel} strokeWidth={5} />
  </g>
)

// Fresh prints on a line. It hangs from both corners.
const Drying = ({ w }: { w: number }) => {
  const sag = (x: number) => 26 - 22 * ((2 * x) / w - 1) ** 2
  return (
    <>
      <path
        d={`M0 ${sag(0)}Q${w / 2} ${sag(w / 2) * 2 - sag(0)} ${w} ${sag(w)}`}
        fill="none"
        stroke={ink.panel}
        strokeWidth={2.5}
      />
      {Array.from({ length: Math.round(w / 46) }, (_, i) => {
        const x = 24 + i * 46
        return (
          <g
            key={i}
            transform={`translate(${x} ${sag(x)}) rotate(${(i % 3) * 3 - 3})`}
          >
            <rect
              x={-12}
              width={24}
              height={i % 2 ? 26 : 32}
              rx={1.5}
              fill={ink.panel}
            />
          </g>
        )
      })}
    </>
  )
}

// The back wall, with a cabinet of small drawers or the press, and the workbench from
// `bench` down. Everything on the wall stays dark, so the scene in front is what you
// see.
export function Shop({
  w,
  h,
  bench,
  drawers = true,
  press,
  drying = true,
}: {
  w: number
  h: number
  bench: number
  drawers?: boolean
  // Where the press stands, when it's in the picture.
  press?: number
  drying?: boolean
}) {
  const cols = Math.floor((w - 32) / 32)
  const left = (w - cols * 32) / 2
  return (
    <>
      <rect width={w} height={h} fill={ink.wall} />
      {drying && <Drying w={w} />}
      {press !== undefined && (
        <g transform={`translate(${press} ${bench})`}>
          <Press />
        </g>
      )}
      {drawers &&
        Array.from({ length: cols * 3 }, (_, i) => {
          const [x, y] = [
            left + (i % cols) * 32,
            bench - 92 + Math.floor(i / cols) * 26,
          ]
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x={2} width={28} height={22} rx={3} fill={ink.panel} />
              <path
                d="M12 12h8"
                stroke={ink.wall}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            </g>
          )
        })}
      <rect y={bench} width={w} height={h - bench} fill={ink.plank} />
      <rect y={bench} width={w} height={26} fill={ink.wood} />
    </>
  )
}

export const blockWidth = (text: string) => Math.max(26, text.length * 8.6 + 16)

// A token. Stands on 0,0 with its middle there. The back has the number.
export function TokenBlock({
  text,
  w = blockWidth(text),
  back,
  fill = ink.block,
}: {
  text: string
  w?: number
  back?: boolean
  fill?: string
}) {
  return (
    <>
      <rect
        x={-w / 2 + 3}
        y={-28}
        width={w}
        height={28}
        rx={4}
        fill={ink.side}
      />
      <rect
        x={-w / 2}
        y={-31}
        width={w}
        height={29}
        rx={4}
        fill={back ? ink.side : fill}
        stroke={ink.dark}
        strokeWidth={1.4}
      />
      <Label at={[0, -11.5]} size={14} fill={back ? ink.paper : ink.dark} mono>
        {text}
      </Label>
    </>
  )
}

// An arm from the shoulder to whatever the hand is on. Both in the body's own space.
const Arm = ({
  from,
  to,
  sleeve,
  hand,
}: {
  from: Point
  to: Point
  sleeve: string
  hand: string
}) => (
  <>
    <path
      d={`M${from.join(" ")}Q${(from[0] + to[0]) / 2} ${Math.max(from[1], to[1]) + 9} ${to.join(" ")}`}
      fill="none"
      stroke={sleeve}
      strokeWidth={10}
      strokeLinecap="round"
    />
    <circle cx={to[0]} cy={to[1]} r={6} fill={hand} />
  </>
)

type Mood = "calm" | "happy" | "puzzled"

// The model. Its feet are on 0,0 and it's 88 tall.
export function Printer({
  mood = "calm",
  look = -1,
  reach,
}: {
  mood?: Mood
  // Where it looks, from -1 to 1.
  look?: number
  // Where its hand is, from its feet.
  reach?: Point
}) {
  const face = look * 5
  return (
    <>
      <path d="M-27 0V-44A27 30 0 0 1 27-44V0Z" fill={ink.fur} />
      <path d="M-15-28H15L19 0H-19Z" fill={ink.paper} />
      <path d="M-13-28-17-38M13-28 17-38" stroke={ink.paper} strokeWidth={3} />
      <path d="M-6-14H9M-6-8H4" stroke={ink.crease} strokeWidth={2.5} />
      <g transform={`translate(${face} 0)`}>
        <ellipse cx={face * 0.8} cy={-42} rx={13} ry={8} fill={ink.snout} />
        <circle cx={face * 1.5} cy={-45} r={4.6} fill={ink.nose} />
        {[-8.5, 8.5].map((x) => (
          <g key={x} transform={`translate(${x} -56)`}>
            <circle
              r={7.6}
              fill={ink.paper}
              stroke={ink.side}
              strokeWidth={2.4}
            />
            {mood === "happy" ? (
              <path
                d="M-3.500 1.500q3.500-5 7 0"
                fill="none"
                stroke={ink.dark}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            ) : (
              <circle
                cx={look * 2.4}
                cy={mood === "puzzled" ? -2.5 : 0.5}
                r={2.8}
                fill={ink.dark}
              />
            )}
          </g>
        ))}
        {mood === "puzzled" && (
          <path
            d="M-15-68l9 2M15-70l-9 3"
            stroke={ink.dark}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
        )}
      </g>
      <path
        d="M-25-66A25 27 0 0 1 25-66Z"
        fill={ink.lime}
        stroke={ink.dark}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <rect
        x={look > 0 ? -25 : -39}
        y={-69}
        width={64}
        height={6}
        rx={3}
        fill={ink.lime}
        stroke={ink.dark}
        strokeWidth={1.4}
      />
      {reach && (
        <Arm
          from={[reach[0] < 0 ? -20 : 20, -30]}
          to={reach}
          sleeve={ink.fur}
          hand={ink.snout}
        />
      )}
    </>
  )
}

// Someone who wants something printed. Cut off by the bench, 84 tall.
export const Customer = ({
  mood = "calm",
  reach,
}: {
  mood?: "calm" | "happy" | "sad"
  reach?: Point
}) => (
  <>
    <path d="M-25 0V-22A20 18 0 0 1 25-22V0Z" fill={ink.shirt} />
    <rect x={-6} y={-46} width={12} height={14} fill={ink.skin} />
    <path
      d="M-19-52V-64A19 19 0 0 1 19-64V-38H11V-58H-11V-38H-19Z"
      fill={ink.hair}
    />
    <ellipse cy={-57} rx={14} ry={16} fill={ink.skin} />
    <path d="M-15-60Q-10-76 4-73T15-60Q4-62 0-68-4-61-15-60Z" fill={ink.hair} />
    <circle cx={-4} cy={-56} r={1.9} fill={ink.dark} />
    <circle cx={7} cy={-56} r={1.9} fill={ink.dark} />
    <path
      d={
        { calm: "M-2-48h7", happy: "M-3-49q5 5 9 0", sad: "M-3-46q5-5 9 0" }[
          mood
        ]
      }
      fill="none"
      stroke={ink.dark}
      strokeWidth={2}
      strokeLinecap="round"
    />
    {reach && (
      <Arm
        from={[reach[0] < 0 ? -18 : 18, -18]}
        to={reach}
        sleeve={ink.shirt}
        hand={ink.skin}
      />
    )}
  </>
)

// What someone says or thinks. 0,0 is its bottom middle, and `tail` is where the
// speaker is, sideways from there.
export function Bubble({
  w,
  h = 32,
  tail,
  thought,
  children,
}: {
  w: number
  h?: number
  tail: number
  thought?: boolean
  children: ReactNode
}) {
  return (
    <>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={12} fill={ink.paper} />
      {thought ? (
        <>
          <circle cx={tail} cy={8} r={4.5} fill={ink.paper} />
          <circle cx={tail + 3} cy={17} r={2.8} fill={ink.paper} />
        </>
      ) : (
        <path d={`M${tail - 7}-2H${tail + 7}L${tail} 11Z`} fill={ink.paper} />
      )}
      {children}
    </>
  )
}

// A sheet of paper with its top left corner on 0,0.
export const Sheet = ({
  w,
  h,
  children,
}: {
  w: number
  h: number
  children?: ReactNode
}) => (
  <>
    <rect
      x={3}
      y={3}
      width={w}
      height={h}
      rx={3}
      fill={ink.deep}
      opacity={0.5}
    />
    <rect width={w} height={h} rx={3} fill={ink.paper} />
    {children}
  </>
)

// Shapes for the notes and the cakes, each around 0,0 and about 28 wide.
const thin = {
  fill: "none",
  stroke: ink.dark,
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const
export const Nut = () => (
  <>
    <path d="M-8-1Q-8 11 0 13 8 11 8-1Z" fill={ink.side} />
    <path d="M-10-1Q-9-10 0-10T10-1Z" fill={ink.plank} />
    <path
      d="M0-10V-14"
      stroke={ink.plank}
      strokeWidth={3}
      strokeLinecap="round"
    />
  </>
)
export const NoNuts = () => (
  <>
    <Nut />
    <circle r={16} fill="none" stroke={ink.red} strokeWidth={3.4} />
    <path d="M-11-11 11 11" stroke={ink.red} strokeWidth={3.4} />
  </>
)
export const People = () => (
  <>
    {[-9, 0, 9].map((x, i) => (
      <g key={x} transform={`translate(${x} ${i === 1 ? 3 : -2})`}>
        <circle cy={-6} r={4} fill={ink.dark} />
        <path d="M-5 8Q-5-1 0-1T5 8Z" fill={ink.dark} />
      </g>
    ))}
  </>
)
export const Bowl = () => (
  <>
    <path d="M-13 0H13Q12 11 0 11T-13 0Z" fill={ink.red} />
    <path d="M-5-5q-3-3 0-6M4-5q-3-3 0-6" {...thin} />
  </>
)
export const Clock = () => (
  <>
    <circle r={12} {...thin} />
    <path d="M0-7V0L5 3" {...thin} />
  </>
)
export const Cake = ({ nuts }: { nuts?: boolean }) => (
  <>
    <rect x={-19} y={12} width={38} height={3.5} rx={1.7} fill={ink.side} />
    <rect x={-15} y={-3} width={30} height={15} rx={1.5} fill={ink.shirt} />
    <path d="M-15 4.500H15" stroke={ink.paper} strokeWidth={2.4} />
    <path
      d="M-15-1V-4Q-15-7-12-7H12Q15-7 15-4V-1Q11 3 7-1 3 3 0-1-4 3-7-1-11 3-15-1Z"
      fill={ink.crease}
    />
    <path d="M0-7V-15" stroke={ink.red} strokeWidth={2.6} />
    <path d="M0-21Q4-16 0-15-4-16 0-21Z" fill={ink.side} />
    {nuts &&
      [-9, 9].map((x) => (
        <g key={x} transform={`translate(${x} -12) scale(0.5)`}>
          <Nut />
        </g>
      ))}
  </>
)
export const Cat = () => (
  <>
    <path
      d="M-15 14V-8L-13-20-5-13H5L13-20 15-8V14Z"
      fill={ink.shirt}
      strokeLinejoin="round"
    />
    <circle cx={-6} cy={-3} r={2.2} fill={ink.dark} />
    <circle cx={6} cy={-3} r={2.2} fill={ink.dark} />
    <path d="M-3 4q3 3 6 0M-19 2h7M12 2h7" {...thin} strokeWidth={1.6} />
  </>
)

// A check or a cross on a round sticker, so it never rests on color alone.
export const Verdict = ({ ok }: { ok: boolean }) => (
  <>
    <circle
      r={12}
      fill={ok ? ink.lime : ink.red}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <path
      d={
        ok
          ? "M-5 0l4 4 7-8"
          : "M-4.500-4.500 4.500 4.500M4.500-4.500-4.500 4.500"
      }
      fill="none"
      stroke={ok ? ink.dark : ink.paper}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
)

// Slices of a wheel in this order, clockwise from the top.
export const SLICES = [ink.shirt, ink.lime, ink.paper]

// The wheel that picks. `turn` is in degrees, and the words on it stay upright.
export function Wheel({
  r,
  chances,
  names,
  turn,
}: {
  r: number
  chances: readonly number[]
  names: readonly string[]
  turn: number
}) {
  const total = chances.reduce((a, b) => a + b, 0)
  const spot = (share: number, at: number) => {
    const a = share * Math.PI * 2 - Math.PI / 2
    return [Math.cos(a) * at, Math.sin(a) * at].map((n) => n.toFixed(1))
  }
  let from = 0
  const slices = chances.map((c) => {
    const start = from
    from += c / total
    return { start, end: from, share: c / total }
  })
  return (
    <>
      <circle r={r + 5} fill={ink.dark} />
      <Move to={[0, 0]} turn={turn} ms={1300}>
        {slices.map(({ start, end, share }, i) => (
          <path
            key={i}
            d={`M0 0L${spot(start, r).join(" ")}A${r} ${r} 0 ${share > 0.5 ? 1 : 0} 1 ${spot(end, r).join(" ")}Z`}
            fill={SLICES[i]}
            stroke={ink.dark}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
        ))}
        {slices.map(
          ({ start, share }, i) =>
            share > 0.08 && (
              <g
                key={i}
                transform={`translate(${spot(start + share / 2, r * 0.62).join(" ")})`}
              >
                <Move to={[0, 0]} turn={-turn} ms={1300}>
                  <Label at={[0, 4.5]} size={13} fill={ink.dark}>
                    {names[i]}
                  </Label>
                </Move>
              </g>
            )
        )}
      </Move>
      <circle r={6} fill={ink.dark} />
      <path
        d={`M-10 ${-r - 15}H10L0 ${-r + 7}Z`}
        fill={ink.red}
        stroke={ink.paper}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </>
  )
}

// Your code: the one who fetches, checks and does the work. Its feet are on 0,0 and
// it's 50 tall.
export const Runner = ({ look = 1 }: { look?: number }) => (
  <g transform={`scale(${look < 0 ? -1 : 1} 1)`}>
    <path
      d="M-14-6Q-34-4-30-22"
      fill="none"
      stroke={ink.nose}
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path d="M-15 0V-14A15 16 0 0 1 15-14V0Z" fill={ink.mouse} />
    <circle cx={-9} cy={-44} r={8.5} fill={ink.mouse} />
    <circle cx={-9} cy={-44} r={4.8} fill={ink.nose} />
    <circle cx={8} cy={-46} r={8.5} fill={ink.mouse} />
    <circle cx={8} cy={-46} r={4.8} fill={ink.nose} />
    <path
      d="M-13-32A13 12 0 0 1 12-36L23-27Q18-20 6-20-13-20-13-32Z"
      fill={ink.mouse}
    />
    <circle cx={23} cy={-27} r={2.8} fill={ink.nose} />
    <circle cx={7} cy={-31} r={2.6} fill={ink.dark} />
    <path d="M-13-20Q0-13 13-20L12-13Q0-7-13-13Z" fill={ink.red} />
    <path d="M-9-14-17-3-9-5Z" fill={ink.red} />
  </g>
)

// Someone who leaves a paper and goes. Their face is hidden.
export const Stranger = () => (
  <>
    <path
      d="M-27 0V-30Q-26-50-14-56-10-80 4-80T20-56Q28-48 28-30V0Z"
      fill={ink.deep}
    />
    <ellipse cx={4} cy={-58} rx={12} ry={13} fill={ink.dark} />
    <circle cx={1} cy={-58} r={2} fill={ink.paper} />
    <circle cx={10} cy={-58} r={2} fill={ink.paper} />
  </>
)

// Hangs from 0,0.
export const Key = ({ fill = ink.block }: { fill?: string }) => (
  <>
    <circle cy={6} r={6} fill="none" stroke={fill} strokeWidth={4} />
    <path
      d="M0 12V32M0 24H6M0 30H7"
      stroke={fill}
      strokeWidth={4}
      strokeLinecap="round"
    />
  </>
)

export const Lock = () => (
  <>
    <path
      d="M-9-4V-10A9 9 0 0 1 9-10V-4"
      fill="none"
      stroke={ink.block}
      strokeWidth={4.5}
    />
    <rect x={-14} y={-5} width={28} height={21} rx={4} fill={ink.block} />
    <circle cy={4} r={3} fill={ink.dark} />
    <path d="M0 4V10" stroke={ink.dark} strokeWidth={3} strokeLinecap="round" />
  </>
)
