import type { ReactNode } from "react"
import { Label, Move } from "./scene-kit"

// The world the TypeScript scenes play in: a parcel depot at night shift, in the path's
// own blue. Ana comes to pick things up and Budi works there. They're drawn in
// `program-world.tsx`, so they look the same in every path.

export const ink = {
  wall: "oklch(0.46 0.075 245)",
  panel: "oklch(0.41 0.07 245)",
  floor: "oklch(0.33 0.055 245)",
  edge: "oklch(0.28 0.05 245)",
  night: "oklch(0.24 0.05 255)",
  steel: "oklch(0.8 0.035 240)",
  metal: "oklch(0.67 0.05 240)",
  dark: "oklch(0.24 0.035 250)",
  paper: "oklch(0.985 0.01 95)",
  shade: "oklch(0.9 0.03 90)",
  card: "oklch(0.77 0.085 72)",
  fold: "oklch(0.67 0.09 66)",
  tape: "oklch(0.88 0.06 85)",
  lamp: "oklch(0.88 0.14 92)",
  red: "oklch(0.64 0.19 28)",
  orange: "oklch(0.78 0.16 65)",
  green: "oklch(0.65 0.13 155)",
  blue: "oklch(0.62 0.13 245)",
  faint: "oklch(0.76 0.03 245)",
}

// The depot: a wall with a shelf of parcels and a window, and the floor from `floor`
// down.
export const Depot = ({
  w,
  h,
  floor,
  shelf,
  window: pane,
}: {
  w: number
  h: number
  floor: number
  // Where the shelf and the window hang. Leave one out when it's in the way.
  shelf?: readonly [x: number, y: number]
  window?: readonly [x: number, y: number]
}) => (
  <>
    <rect width={w} height={h} fill={ink.wall} />
    {Array.from({ length: Math.ceil(w / 80) }, (_, i) => (
      <rect
        key={i}
        x={i * 80}
        width={2}
        height={floor}
        fill={ink.panel}
        opacity={0.7}
      />
    ))}
    <rect y={floor - 26} width={w} height={26} fill={ink.panel} />
    {pane && (
      <g transform={`translate(${pane.join(" ")})`}>
        <rect
          x={-34}
          y={-26}
          width={68}
          height={52}
          rx={4}
          fill={ink.night}
          stroke={ink.metal}
          strokeWidth={4}
        />
        <circle cx={14} cy={-8} r={8} fill={ink.lamp} />
        <circle cx={18} cy={-10} r={7} fill={ink.night} />
        <path
          d="M-22-12h.1M-10 4h.1M-20 12h.1M2 12h.1"
          stroke={ink.paper}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        <path d="M0-26V26" stroke={ink.metal} strokeWidth={3} />
      </g>
    )}
    {shelf && (
      <g transform={`translate(${shelf.join(" ")})`}>
        <rect x={-40} y={-22} width={26} height={22} fill={ink.card} />
        <rect x={-31} y={-22} width={7} height={22} fill={ink.tape} />
        <rect x={-12} y={-32} width={22} height={32} fill={ink.fold} />
        <rect x={-4} y={-32} width={6} height={32} fill={ink.tape} />
        <rect x={14} y={-17} width={28} height={17} fill={ink.card} />
        <path
          d="M-48 2H50M-38 4V14M40 4V14"
          stroke={ink.dark}
          strokeWidth={4}
          strokeLinecap="round"
        />
      </g>
    )}
    <rect y={floor} width={w} height={h - floor} fill={ink.floor} />
    <rect y={floor} width={w} height={4} fill={ink.edge} />
  </>
)

// A closed pot, 46 wide and 50 high. You can't see what's in it, so its label is all
// you know.
export const Pot = ({ children }: { children?: ReactNode }) => (
  <>
    <path
      d="M-19-40H19Q24-34 24-25V-7Q24 0 17 0H-17Q-24 0-24-7V-25Q-24-34-19-40Z"
      fill={ink.shade}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path d="M12-40H19Q24-34 24-25V-7Q24 0 17 0H10Z" fill={ink.tape} />
    <rect
      x={-21}
      y={-48}
      width={42}
      height={9}
      rx={4}
      fill={ink.fold}
      stroke={ink.dark}
      strokeWidth={2}
    />
    {children}
  </>
)

// A paper label with its middle on 0,0.
export const Sticker = ({
  w = 42,
  size = 12,
  dashed,
  children,
}: {
  w?: number
  size?: number
  dashed?: boolean
  children?: ReactNode
}) => (
  <>
    <rect
      x={-w / 2}
      y={-9.5}
      width={w}
      height={19}
      rx={3}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.6}
      strokeDasharray={dashed ? "4 3" : undefined}
    />
    {children && (
      <Label at={[0, 4.2]} size={size} fill={ink.dark} mono>
        {children}
      </Label>
    )}
  </>
)

// A belt that runs from `from` to `to` with its top at 0.
export const Belt = ({ from, to }: { from: number; to: number }) => (
  <>
    <path
      d={`M${from + 16} 10V34M${to - 16} 10V34`}
      stroke={ink.dark}
      strokeWidth={6}
      strokeLinecap="round"
    />
    <rect
      x={from}
      width={to - from}
      height={14}
      rx={7}
      fill={ink.metal}
      stroke={ink.dark}
      strokeWidth={2}
    />
    {Array.from({ length: Math.floor((to - from - 8) / 18) }, (_, i) => (
      <circle key={i} cx={from + 13 + i * 18} cy={7} r={3} fill={ink.dark} />
    ))}
  </>
)

export const BOX = { w: 78, h: 54 }

// A parcel that stands on 0,0. `open` folds its lid up, so you can see inside.
export const Parcel = ({
  open,
  tape = ink.tape,
  delay = 0,
  inside,
  children,
}: {
  open: boolean
  tape?: string
  delay?: number
  // What sticks out when it's open.
  inside?: ReactNode
  children?: ReactNode
}) => {
  const { w, h } = BOX
  const flap = (side: -1 | 1) => (
    <Move
      to={[(side * w) / 2, -h]}
      turn={open ? side * 118 : 0}
      delay={delay}
      ms={400}
    >
      <rect
        x={side < 0 ? 0 : -w / 2}
        y={-5}
        width={w / 2}
        height={7}
        rx={1.5}
        fill={ink.fold}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
    </Move>
  )
  return (
    <>
      <rect
        x={-w / 2 + 3}
        y={-h - 3}
        width={w - 6}
        height={12}
        fill={ink.dark}
      />
      {inside}
      <rect
        x={-w / 2}
        y={-h}
        width={w}
        height={h}
        fill={ink.card}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <rect
        x={w / 2 - 15}
        y={-h + 1}
        width={14}
        height={h - 2}
        fill={ink.fold}
        opacity={0.6}
      />
      <rect x={-w / 2 + 1} y={-8} width={w - 16} height={4} fill={tape} />
      {flap(-1)}
      {flap(1)}
      <Move to={[0, -h]} show={!open} delay={open ? delay : 0}>
        <rect
          x={-8}
          y={-5}
          width={16}
          height={18}
          fill={tape}
          stroke={ink.dark}
          strokeWidth={1.4}
        />
      </Move>
      {children}
    </>
  )
}

export const Tick = ({ ok }: { ok: boolean }) => (
  <>
    <circle r={9} fill={ok ? ink.green : ink.red} />
    <path
      d={
        ok
          ? "M-4 0L-1 3.500L4-3"
          : "M-3.500-3.500L3.500 3.500M3.500-3.500L-3.500 3.500"
      }
      fill="none"
      stroke={ink.paper}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
)
