import type { ReactNode } from "react"
import { ANA, BUDI, ink } from "./program-world"
import { Label, Move, type Point } from "./scene-kit"

// The world the Testing scenes play in: a bridge over a river between two orange
// cliffs, in the path's own hue (38). The bridge is the code. The people come from
// Ana's street. Everything on the deck stands on 0,0.

export const tone = {
  sky: "oklch(0.95 0.03 60)",
  sun: "oklch(0.98 0.03 80)",
  far: "oklch(0.89 0.05 45)",
  cliff: "oklch(0.7 0.12 42)",
  shade: "oklch(0.62 0.12 38)",
  grass: "oklch(0.78 0.1 55)",
  water: "oklch(0.72 0.08 225)",
  wave: "oklch(0.86 0.05 220)",
  wood: "oklch(0.68 0.09 65)",
  plank: "oklch(0.76 0.09 70)",
  beam: "oklch(0.45 0.07 45)",
  steel: "oklch(0.66 0.03 250)",
  iron: "oklch(0.42 0.03 260)",
  dark: "oklch(0.28 0.035 40)",
  paper: "oklch(0.99 0.008 70)",
  green: "oklch(0.66 0.16 150)",
  red: "oklch(0.6 0.2 25)",
  yellow: "oklch(0.86 0.15 90)",
  truck: "oklch(0.55 0.12 255)",
  night: "oklch(0.36 0.05 285)",
}

export const INSPECTOR = { ...BUDI, shirt: "oklch(0.62 0.13 300)" }
export { ANA, BUDI, ink }

export type Place = {
  w: number
  h: number
  // Where the deck is, and where the cliffs end.
  deck: number
  left: number
  right: number
}

const wave = (x: number, y: number) => `M${x} ${y}q9-6 18 0t18 0`

// Two cliffs with a river far below.
export const Canyon = ({
  w,
  h,
  deck,
  left,
  right,
  night = false,
}: Place & { night?: boolean }) => (
  <>
    <rect width={w} height={h} fill={tone.sky} />
    <circle cx={w * 0.3} cy={36} r={17} fill={tone.sun} />
    <path
      d={`M0 ${deck}V${deck - 34}L${w * 0.16} ${deck - 62}L${w * 0.3} ${deck - 30}L${w * 0.44} ${deck - 70}L${w * 0.6} ${deck - 26}L${w * 0.78} ${deck - 58}L${w} ${deck - 24}V${h}H0Z`}
      fill={tone.far}
    />
    <rect y={h - 40} width={w} height={40} fill={tone.water} />
    <path
      d={[0.36, 0.48, 0.6]
        .map((x, i) => wave(w * x - 18, h - 22 + (i % 2) * 10))
        .join("")}
      fill="none"
      stroke={tone.wave}
      strokeWidth={2.6}
      strokeLinecap="round"
    />
    <path
      d={`M0 ${deck}H${left}L${left - 9} ${deck + 34}L${left + 7} ${deck + 62}L${left + 2} ${h}H0Z`}
      fill={tone.cliff}
    />
    <path
      d={`M${w} ${deck}H${right}L${right + 10} ${deck + 28}L${right - 5} ${deck + 58}L${right + 3} ${h}H${w}Z`}
      fill={tone.cliff}
    />
    <path
      d={`M0 ${deck + 40}L${left - 40} ${deck + 48}M${w} ${deck + 44}L${right + 42} ${deck + 38}M0 ${deck + 72}L${left - 28} ${deck + 66}M${w} ${deck + 74}L${right + 26} ${deck + 80}`}
      stroke={tone.shade}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path
      d={`M0 ${deck}H${left}V${deck + 7}H0ZM${w} ${deck}H${right}V${deck + 7}H${w}Z`}
      fill={tone.grass}
    />
    <Move to={[0, 0]} show={night}>
      <rect width={w} height={h} fill={tone.night} opacity={0.62} />
    </Move>
  </>
)

export const PLANKS = 6

// The deck between the cliffs. `gone` planks fall in the river, `cracked` ones only
// look bad.
export const Bridge = ({
  at: { h, deck, left, right },
  steel = false,
  gone = [],
  cracked,
  other,
  delay = 0,
}: {
  at: Place
  steel?: boolean
  gone?: number[]
  cracked?: number
  // One in another color, that somebody replaced.
  other?: number
  delay?: number
}) => {
  const wide = (right - left) / PLANKS
  const mid = (left + right) / 2
  return (
    <>
      <Move to={[0, 0]} show={!steel}>
        <path
          d={`M${left - 4} ${deck + 46}Q${mid} ${deck - 2} ${right + 4} ${deck + 46}`}
          fill="none"
          stroke={tone.beam}
          strokeWidth={6}
        />
        {Array.from({ length: PLANKS }, (_, i) => {
          const fell = gone.includes(i)
          const x = left + wide * (i + 0.5)
          return (
            <Move
              key={i}
              to={
                fell
                  ? [x + (i % 2 ? 8 : -8), h - 32 + (i % 2) * 8]
                  : [x, deck + 5]
              }
              // The new one doesn't quite fit.
              turn={fell ? (i % 2 ? 28 : -22) : i === other ? -9 : 0}
              ms={700}
              delay={fell ? delay + i * 60 : 0}
            >
              <rect
                x={-wide / 2 + 1}
                y={-5}
                width={wide - 2}
                height={11}
                rx={1.5}
                fill={i === other ? tone.yellow : tone.plank}
                stroke={tone.beam}
                strokeWidth={2}
              />
              {i === cracked && (
                <path
                  d="M-5-9L4-3L-5 2L3 10"
                  fill="none"
                  stroke={tone.red}
                  strokeWidth={4.5}
                  strokeLinejoin="round"
                />
              )}
            </Move>
          )
        })}
        {[left, right].map((x) => (
          <path
            key={x}
            d={`M${x} ${deck + 2}V${deck - 34}`}
            stroke={tone.beam}
            strokeWidth={6}
            strokeLinecap="round"
          />
        ))}
      </Move>
      <Move to={[0, 0]} show={steel} delay={steel ? 200 : 0}>
        <path
          d={`M${left - 2} ${deck + 32}H${right + 2}${Array.from(
            { length: PLANKS },
            (_, i) => {
              const x = left + wide * i
              return `M${x} ${deck + 32}L${x + wide / 2} ${deck + 8}L${x + wide} ${deck + 32}`
            }
          ).join("")}`}
          fill="none"
          stroke={tone.iron}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        <rect
          x={left - 6}
          y={deck}
          width={right - left + 12}
          height={11}
          fill={tone.steel}
          stroke={tone.iron}
          strokeWidth={2.4}
        />
      </Move>
    </>
  )
}

// A truck of 78 wide that drives to the right, with its weight on the side.
export const Truck = ({
  load,
  small = false,
  color = tone.truck,
}: {
  load?: string
  small?: boolean
  color?: string
}) => (
  <g transform={small ? "scale(0.86)" : undefined}>
    <path
      d="M14-10V-38H27Q31-38 33-34L38-22V-10Z"
      fill={color}
      stroke={tone.dark}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <path d="M20-33H27L31-23H20Z" fill={ink.glass} />
    <rect
      x={-39}
      y={-48}
      width={52}
      height={38}
      rx={2}
      fill={tone.paper}
      stroke={tone.dark}
      strokeWidth={2}
    />
    <path d="M-39-10H38" stroke={tone.dark} strokeWidth={4} />
    {[-24, 24].map((x) => (
      <g key={x}>
        <circle cx={x} cy={-7} r={8} fill={tone.dark} />
        <circle cx={x} cy={-7} r={3} fill={ink.gray} />
      </g>
    ))}
    {load && (
      <Label at={[-13, -23]} size={17} fill={tone.dark} mono>
        {load}
      </Label>
    )}
  </g>
)

// A round sign that something passed or didn't.
export const Badge = ({ ok }: { ok: boolean }) => (
  <>
    <circle
      r={14}
      fill={ok ? tone.green : tone.red}
      stroke={tone.paper}
      strokeWidth={3}
    />
    <path
      d={ok ? "M-6 0L-2 5L6-4" : "M-5-5L5 5M5-5L-5 5"}
      fill="none"
      stroke={tone.paper}
      strokeWidth={3.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
)

// A sheet on a clipboard, for whoever checks things.
export const Clipboard = ({ children }: { children: ReactNode }) => (
  <>
    <rect
      x={-24}
      y={-20}
      width={48}
      height={36}
      rx={3}
      fill={tone.beam}
      stroke={tone.dark}
      strokeWidth={2}
    />
    <rect x={-20} y={-14} width={40} height={26} fill={tone.paper} />
    <rect x={-8} y={-24} width={16} height={8} rx={2} fill={ink.gray} />
    {children}
  </>
)

export const at0 = ([x, y]: Point) => `translate(${x} ${y})`
