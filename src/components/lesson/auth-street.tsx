import type { ReactNode } from "react"
import {
  Bubble,
  Helper,
  HelperArm,
  Label,
  Light,
  Mark,
  Mouth,
  Move,
  Shadow,
  ink,
  type Mood,
  type Point,
} from "./auth-world"

// The street in the auth world, for the scenes about logging in with another site and
// about passkeys: stalls that are websites, and Ana's browser on his feet.

export const awning = { shop: ink.shirt, site: ink.teal }

// Who runs the print shop: a cap and an apron. Stands like the clerk, neck at 0,0.
export const Printer = ({
  mood = "smile",
  delay,
}: {
  mood?: Mood
  delay?: number
}) => (
  <>
    <path
      d="M-28 40V14Q-28-4-8-4H8Q28-4 28 14V40Z"
      fill={ink.goldLight}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <path
      d="M-15 40V8Q0 15 15 8V40ZM-13 9-9-4M13 9 9-4"
      fill={ink.shirt}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <g transform="translate(0 -22)">
      <ellipse rx={16} ry={18} fill={ink.skin} />
      <path
        d="M-17 0C-18-10-16-13-14-14H14C16-13 18-10 17 0L14-6H-14Z"
        fill={ink.dark}
      />
      <path
        d="M-18-9Q-18-25 0-25T18-9H25Q26-5 21-5H-18Z"
        fill={ink.shirt}
        stroke={ink.dark}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <circle cx={-5} cy={1} r={2} fill={ink.dark} />
      <circle cx={7} cy={1} r={2} fill={ink.dark} />
      <Mouth mood={mood} x={1} y={9} delay={delay} />
    </g>
  </>
)

// One of his arms, hanging down from the shoulder at 0,0.
export const PrinterArm = () => (
  <>
    {(
      [
        [ink.dark, 14.5],
        [ink.goldLight, 11.5],
      ] as const
    ).map(([stroke, width]) => (
      <path
        key={stroke}
        d="M0 0Q5 14 1 29"
        fill="none"
        stroke={stroke}
        strokeWidth={width}
        strokeLinecap="round"
      />
    ))}
    <circle
      cy={37}
      r={6.5}
      fill={ink.skin}
      stroke={ink.dark}
      strokeWidth={1.4}
    />
  </>
)

// A stall with someone behind the counter. The floor is at 0,0, and it's 156 wide.
export const Stall = ({
  name,
  color,
  children,
  front,
}: {
  name: string
  color: string
  children: ReactNode
  // On the counter.
  front?: ReactNode
}) => (
  <>
    <Shadow rx={84} />
    <rect
      x={-70}
      y={-166}
      width={140}
      height={166}
      fill={ink.pale}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <Light d="M-68-164H68V-60H-68Z" strength={0.8} />
    {children}
    <rect
      x={-74}
      y={-58}
      width={148}
      height={58}
      fill={ink.wood}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <rect
      x={-80}
      y={-66}
      width={160}
      height={11}
      rx={3}
      fill={ink.woodLight}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    {/* Awning */}
    <path
      d="M-84-160-70-192H70L84-160Z"
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    {[0, 1, 2, 3].map((i) => (
      <path
        key={i}
        d={`M${-84 + i * 48}-160L${-70 + i * 40}-192H${-50 + i * 40}L${-60 + i * 48}-160Z`}
        fill={color}
      />
    ))}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <path
        key={i}
        d={`M${-84 + i * 24}-160A12 9 0 0 0 ${-60 + i * 24}-160Z`}
        fill={i % 2 ? ink.paper : color}
        stroke={ink.dark}
        strokeWidth={1.4}
      />
    ))}
    <rect x={-62} y={-44} width={124} height={26} rx={5} fill={ink.paper} />
    <Label at={[0, -26]} size={14.5}>
      {name}
    </Label>
    {front}
  </>
)

// Ana's browser on his feet, with the floor at 0,0. Hands hang from the shoulders:
// 0 is down, 90 is level, to his left and to his right.
export const Runner = ({
  mood = "smile",
  look = 0,
  left = 8,
  right = 8,
  strict,
  delay = 0,
  name,
}: {
  mood?: Mood
  look?: number
  left?: number
  right?: number
  strict?: boolean
  delay?: number
  name?: string
}) => (
  <>
    <Shadow rx={34} />
    <path
      d="M-11-6V-30M11-6V-30"
      stroke={ink.dark}
      strokeWidth={13}
      strokeLinecap="round"
    />
    <path d="M-21 0V-7H-4V0ZM4 0V-7H21V0Z" fill={ink.nightLine} />
    <Move to={[-24, -72]} turn={left} delay={delay}>
      <HelperArm />
    </Move>
    <g transform="translate(0 -82)">
      <Helper mood={mood} look={look} strict={strict} delay={delay} />
    </g>
    <Move to={[24, -72]} turn={-right} delay={delay}>
      <g transform="scale(-1 1)">
        <HelperArm />
      </g>
    </Move>
    {name && (
      <Label at={[0, 15]} size={12.5}>
        {name}
      </Label>
    )}
  </>
)

// A slip of paper with a few words on it.
export const Slip = ({
  w = 70,
  lines,
  fill = ink.paper,
}: {
  w?: number
  lines: readonly string[]
  fill?: string
}) => (
  <>
    <rect
      x={-w / 2}
      y={-6 - lines.length * 7}
      width={w}
      height={12 + lines.length * 14}
      rx={3}
      fill={fill}
      stroke={ink.dark}
      strokeWidth={1.7}
    />
    {lines.map((line, i) => (
      <Label
        key={line}
        at={[0, 4.5 + (i - (lines.length - 1) / 2) * 14]}
        size={12.5}
      >
        {line}
      </Label>
    ))}
  </>
)

export const Says = ({
  at,
  show = true,
  w,
  delay = 0,
  children,
}: {
  at: Point
  show?: boolean
  w: number
  delay?: number
  children: string
}) => (
  <Move
    to={at}
    show={show}
    scale={show ? 1 : 0.92}
    delay={show ? delay : 0}
    ms={300}
  >
    <Bubble w={w}>
      <Label at={[0, -19]} size={13.5}>
        {children}
      </Label>
    </Bubble>
  </Move>
)

export const Sign = ({
  at,
  ok,
  show,
  delay = 0,
  size = 1.4,
}: {
  at: Point
  ok: boolean
  show: boolean
  delay?: number
  size?: number
}) => (
  <Move
    to={at}
    show={show}
    scale={show ? size : size * 0.7}
    delay={show ? delay : 0}
    ease="pop"
    ms={320}
  >
    <circle r={11.5} fill={ink.paper} />
    <Mark ok={ok} />
  </Move>
)

// A street by day.
export const Town = ({
  w,
  h,
  ground,
}: {
  w: number
  h: number
  ground: number
}) => (
  <>
    <rect width={w} height={h} fill={ink.day} />
    <circle cx={w * 0.5} cy={36} r={17} fill={ink.goldLight} />
    {Array.from({ length: Math.ceil(w / 74) + 1 }, (_, i) => {
      const x = i * 74 - 30
      const top = ground - 62 - ((i * 53) % 58)
      const flat = i % 3 === 1
      return (
        <g key={i} opacity={0.55}>
          <path
            d={`M${x} ${ground}V${top}${flat ? "H" : `L${x + 34} ${top - 24}L`}${x + 68}${flat ? "" : ` ${top}`}V${ground}Z`}
            fill={ink.mid}
          />
          {[14, 40].map((dx) => (
            <rect
              key={dx}
              x={x + dx}
              y={top + 14}
              width={13}
              height={15}
              rx={2}
              fill={ink.day}
            />
          ))}
        </g>
      )
    })}
    <rect y={ground} width={w} height={h - ground} fill={ink.floor} />
  </>
)
