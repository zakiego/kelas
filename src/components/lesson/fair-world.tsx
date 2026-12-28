import type { ReactNode } from "react"
import { Label, Mouth, type Point } from "./scene-kit"

// The world the system design scenes play in: a fair at night, under strings of lamps.
// One role each, the same in every scene. Rabbits are the visitors and their phones, a
// penguin at a window is a server, and the turtle with the big book is the database.
// Everyone stands on 0,0.

export const ink = {
  sky: "oklch(0.33 0.085 5)",
  hill: "oklch(0.4 0.095 6)",
  ground: "oklch(0.5 0.095 18)",
  path: "oklch(0.6 0.085 32)",
  dark: "oklch(0.23 0.05 5)",
  room: "oklch(0.9 0.05 70)",
  wall: "oklch(0.83 0.065 62)",
  wood: "oklch(0.6 0.1 50)",
  plank: "oklch(0.47 0.085 42)",
  red: "oklch(0.58 0.19 18)",
  cream: "oklch(0.95 0.03 85)",
  white: "oklch(0.99 0.005 90)",
  lamp: "oklch(0.88 0.14 90)",
  orange: "oklch(0.75 0.16 60)",
  fur: "oklch(0.86 0.03 60)",
  gray: "oklch(0.72 0.025 40)",
  ear: "oklch(0.78 0.09 15)",
  coat: "oklch(0.33 0.035 265)",
  shell: "oklch(0.55 0.1 150)",
  shellDark: "oklch(0.44 0.09 152)",
  skin: "oklch(0.76 0.1 130)",
  blue: "oklch(0.62 0.13 250)",
  green: "oklch(0.66 0.13 155)",
  violet: "oklch(0.62 0.13 310)",
  board: "oklch(0.35 0.05 165)",
  pale: "oklch(0.93 0.035 30)",
}

export const at0 = ([x, y]: Point) => `translate(${x} ${y})`

export type Mood = "calm" | "happy" | "sad"
const MOUTHS: Record<Mood, string> = {
  calm: "M-3.500 0h7",
  happy: "M-4.500-1.500q4.500 5.500 9 0",
  sad: "M-4.500 2q4.500-5 9 0",
}

// A visitor, about 62 high with the ears. The scarf says who it is.
export function Rabbit({
  scarf = ink.gray,
  fur = ink.fur,
  mood = "calm",
  delay,
  left,
  children,
}: {
  scarf?: string
  fur?: string
  mood?: Mood
  delay?: number
  left?: boolean
  // What it holds, drawn around its paw.
  children?: ReactNode
}) {
  return (
    <>
      <ellipse rx={17} ry={3.5} fill={ink.dark} opacity={0.25} />
      <g transform={left ? "scale(-1 1)" : undefined}>
        <circle cx={-13} cy={-9} r={5} fill={ink.white} />
        <ellipse cy={-13} rx={13} ry={13.5} fill={fur} />
        <ellipse cx={-5} cy={-2} rx={6.5} ry={3.2} fill={fur} />
        <ellipse cx={7} cy={-2} rx={6.5} ry={3.2} fill={fur} />
        <path
          d="M-6-43Q-13-66-6-67Q1-66-1-43Z"
          fill={fur}
          stroke={ink.dark}
          strokeWidth={0.8}
        />
        <path
          d="M3-43Q3-67 9-66Q15-64 8-42Z"
          fill={fur}
          stroke={ink.dark}
          strokeWidth={0.8}
        />
        <path d="M-5.500-46Q-9-61-5.500-62Q-2-61-3-46Z" fill={ink.ear} />
        <path d="M5-46Q5-62 8.500-61Q11.500-60 7-46Z" fill={ink.ear} />
        <ellipse cx={1} cy={-34} rx={13.5} ry={12} fill={fur} />
        <path
          d="M-11-24Q1-17 13-24L12-18.500Q1-12-10-18.500Z"
          fill={scarf}
          stroke={ink.dark}
          strokeWidth={0.8}
        />
        <path d="M-7-19l-3 11 6 1 2-10Z" fill={scarf} />
        <circle cx={-2.5} cy={-36} r={1.9} fill={ink.dark} />
        <circle cx={8} cy={-36} r={1.9} fill={ink.dark} />
        <ellipse cx={3} cy={-32} rx={2} ry={1.4} fill={ink.red} />
        <g transform="translate(3 -28.500)">
          <Mouth
            shapes={MOUTHS}
            filled={["happy"]}
            mood={mood}
            delay={delay}
            line={ink.dark}
            width={1.5}
          />
        </g>
      </g>
      {children && (
        <>
          <g transform={left ? "translate(-15 -16)" : "translate(15 -16)"}>
            {children}
          </g>
          <circle cx={left ? -11 : 11} cy={-13} r={4} fill={fur} />
        </>
      )}
    </>
  )
}

// A clerk, about 58 high, with a red cap.
export function Penguin({
  mood = "calm",
  delay,
  left,
  tired,
  back,
  children,
}: {
  mood?: Mood
  delay?: number
  left?: boolean
  // Drops of sweat.
  tired?: boolean
  // Seen from behind, looking at what's at the back.
  back?: boolean
  children?: ReactNode
}) {
  return (
    <>
      <ellipse rx={17} ry={3.5} fill={ink.dark} opacity={0.25} />
      <g transform={left ? "scale(-1 1)" : undefined}>
        <ellipse cx={-7} cy={-1.5} rx={6} ry={3} fill={ink.orange} />
        <ellipse cx={7} cy={-1.5} rx={6} ry={3} fill={ink.orange} />
        <path
          d="M-17-20Q-18-53 0-53Q18-53 17-20Q16-2 0-2Q-16-2-17-20Z"
          fill={ink.coat}
        />
        {!back && (
          <>
            <path
              d="M-11-18Q-12-37 0-37Q12-37 11-18Q10-4 0-4Q-10-4-11-18Z"
              fill={ink.white}
            />
            <circle cx={-5} cy={-41} r={4} fill={ink.white} />
            <circle cx={5} cy={-41} r={4} fill={ink.white} />
            <circle cx={-4.3} cy={-41} r={1.9} fill={ink.dark} />
            <circle cx={5.7} cy={-41} r={1.9} fill={ink.dark} />
            <path d="M-4-37.500H5L.500-32Z" fill={ink.orange} />
            <g transform="translate(.5 -27.500)">
              <Mouth
                shapes={MOUTHS}
                filled={[]}
                mood={mood}
                delay={delay}
                line={ink.dark}
                width={1.6}
              />
            </g>
          </>
        )}
        <path d="M-15-49Q0-65 15-49Z" fill={ink.red} />
        <path
          d={back ? "M-16-49H16" : "M-15-49H22"}
          stroke={ink.dark}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      </g>
      {tired && (
        <path
          d="M-23-50q-4 6 0 8q4-2 0-8M24-44q-4 6 0 8q4-2 0-8M-25-34q-3 5 0 6q3-1 0-6"
          fill={ink.blue}
          stroke={ink.white}
          strokeWidth={0.8}
        />
      )}
      {children && (
        <g transform={left ? "translate(-20 -22)" : "translate(20 -22)"}>
          {children}
        </g>
      )}
      <path
        d={left ? "M-14-32Q-24-26-20-18" : "M14-32Q24-26 20-18"}
        fill="none"
        stroke={ink.coat}
        strokeWidth={7}
        strokeLinecap="round"
      />
    </>
  )
}

// Who looks things up in the big book, one at a time. About 74 wide, looks left.
export function Turtle({
  mood = "calm",
  delay,
  right,
  tired,
}: {
  mood?: Mood
  delay?: number
  right?: boolean
  tired?: boolean
}) {
  return (
    <>
      <ellipse rx={36} ry={4} fill={ink.dark} opacity={0.25} />
      <g transform={right ? "scale(-1 1)" : undefined}>
        <ellipse cx={-15} cy={-4} rx={7} ry={5} fill={ink.skin} />
        <ellipse cx={17} cy={-4} rx={7} ry={5} fill={ink.skin} />
        <path d="M-20-14Q-33-22-31-34Q-26-42-17-20Z" fill={ink.skin} />
        <ellipse cx={-33} cy={-38} rx={12.5} ry={11} fill={ink.skin} />
        <path d="M-25-8Q-24-39 4-39Q31-38 31-8Z" fill={ink.shell} />
        <path
          d="M-14-32 -7-22 -14-9M-7-22H11L18-32M11-22 18-9M2-39V-37"
          fill="none"
          stroke={ink.shellDark}
          strokeWidth={2.8}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M-26-8H32"
          stroke={ink.shellDark}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <circle
          cx={-39}
          cy={-40}
          r={4.8}
          fill={ink.white}
          stroke={ink.dark}
          strokeWidth={1.6}
        />
        <circle
          cx={-28.5}
          cy={-40}
          r={4.8}
          fill={ink.white}
          stroke={ink.dark}
          strokeWidth={1.6}
        />
        <circle cx={-39.5} cy={-39.5} r={1.7} fill={ink.dark} />
        <circle cx={-29} cy={-39.5} r={1.7} fill={ink.dark} />
        <g transform="translate(-34.500 -31.500)">
          <Mouth
            shapes={MOUTHS}
            filled={[]}
            mood={mood}
            delay={delay}
            line={ink.dark}
            width={1.5}
          />
        </g>
      </g>
      {tired && (
        <path
          d="M-50-52q-4 6 0 8q4-2 0-8M-20-56q-4 6 0 8q4-2 0-8"
          fill={ink.blue}
          stroke={ink.white}
          strokeWidth={0.8}
        />
      )}
    </>
  )
}

// Night, hills and lamps. The same places every time. `floor` is where the ground
// begins.
export function Night({
  w,
  h,
  floor,
  wheel,
  lamps = true,
}: {
  w: number
  h: number
  floor: number
  // Where the Ferris wheel stands in the distance.
  wheel?: number
  lamps?: boolean
}) {
  const poles = Math.round(w / 107)
  const gap = w / poles
  return (
    <>
      <rect width={w} height={h} fill={ink.sky} />
      {Array.from({ length: Math.round(w / 32) }, (_, i) => (
        <circle
          key={i}
          cx={(i * 97 + 23) % w}
          cy={(i * 41 + 9) % Math.max(20, floor - 60)}
          r={i % 3 ? 0.9 : 1.4}
          fill={ink.cream}
          opacity={0.6}
        />
      ))}
      {wheel !== undefined && (
        <g transform={`translate(${wheel} ${floor - 48})`} opacity={0.55}>
          <path d="M0 0-20 50M0 0 20 50" stroke={ink.path} strokeWidth={3.5} />
          <circle r={34} fill="none" stroke={ink.path} strokeWidth={3} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i * Math.PI) / 4
            const [x, y] = [Math.cos(a) * 34, Math.sin(a) * 34]
            return (
              <g key={i}>
                <path
                  d={`M0 0L${x.toFixed(1)} ${y.toFixed(1)}`}
                  stroke={ink.path}
                  strokeWidth={1.4}
                />
                <circle
                  cx={x.toFixed(1)}
                  cy={y.toFixed(1)}
                  r={4.2}
                  fill={i % 2 ? ink.lamp : ink.ear}
                />
              </g>
            )
          })}
        </g>
      )}
      <path
        d={`M0 ${floor - 22}Q${w * 0.2} ${floor - 48} ${w * 0.42} ${floor - 20}T${w} ${floor - 30}V${h}H0Z`}
        fill={ink.hill}
      />
      <rect y={floor} width={w} height={h - floor} fill={ink.ground} />
      <path
        d={`M0 ${floor}H${w}`}
        stroke={ink.path}
        strokeWidth={2}
        opacity={0.6}
      />
      {lamps &&
        Array.from({ length: poles }, (_, i) => (
          <g key={i} transform={`translate(${i * gap} 0)`}>
            <path
              d={`M0 6Q${gap / 2} 34 ${gap} 6`}
              fill="none"
              stroke={ink.dark}
              strokeWidth={1.6}
            />
            {[0.2, 0.5, 0.8].map((t) => (
              <circle
                key={t}
                cx={t * gap}
                cy={6 + 56 * t * (1 - t) + 4}
                r={3.6}
                fill={ink.lamp}
              />
            ))}
          </g>
        ))}
    </>
  )
}

// A striped roof, from its top left corner.
export const Awning = ({ w, h = 24 }: { w: number; h?: number }) => {
  const n = Math.max(4, Math.round(w / 22))
  const stripe = w / n
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <path
          key={i}
          d={`M${i * stripe} 0h${stripe}v${h - stripe / 2}a${stripe / 2} ${stripe / 2} 0 0 1-${stripe} 0Z`}
          fill={i % 2 ? ink.cream : ink.red}
        />
      ))}
      <rect y={-4} width={w} height={6} rx={3} fill={ink.plank} />
    </>
  )
}

// The room behind the windows, cut open. From its top left corner.
export const Room = ({ w, h }: { w: number; h: number }) => (
  <>
    <rect width={w} height={h} fill={ink.wall} />
    <path
      d={Array.from(
        { length: Math.floor(w / 26) },
        (_, i) => `M${(i + 1) * 26} 0V${h}`
      ).join("")}
      stroke={ink.wood}
      strokeWidth={1}
      opacity={0.35}
    />
    <rect y={h - 7} width={w} height={7} fill={ink.wood} />
    <rect width={w} height={h} fill="none" stroke={ink.plank} strokeWidth={4} />
  </>
)

// A wooden counter with its feet on 0,0, around the middle.
export const Counter = ({ w, h = 24 }: { w: number; h?: number }) => (
  <>
    <rect x={-w / 2} y={-h} width={w} height={h} fill={ink.wood} />
    <path
      d={`M${-w / 2 + 6} ${-h / 2}H${w / 2 - 6}`}
      stroke={ink.plank}
      strokeWidth={1.6}
      opacity={0.6}
    />
    <rect
      x={-w / 2 - 4}
      y={-h - 5}
      width={w + 8}
      height={7}
      rx={3}
      fill={ink.plank}
    />
  </>
)

// The big book, open on a stand. Its pages are 0,0 in the middle and about 76 wide.
export const Book = ({
  children,
  lines = true,
  stand = 20,
}: {
  children?: ReactNode
  lines?: boolean
  stand?: number
}) => (
  <>
    <path
      d={`M0 22V${22 + stand}M-14 ${22 + stand}H14`}
      stroke={ink.plank}
      strokeWidth={6}
      strokeLinecap="round"
    />
    <path d="M-42-22H42V26H-42Z" fill={ink.red} />
    <path
      d="M0-20Q-20-28-38-22V22Q-20 16 0 23Q20 16 38 22V-22Q20-28 0-20Z"
      fill={ink.white}
    />
    <path d="M0-20V23" stroke={ink.gray} strokeWidth={1.6} />
    {lines && (
      <path
        d="M-32-14H-7M-32-7H-10M-32 0H-7M7-14H32M7-7H28"
        stroke={ink.gray}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    )}
    {children}
  </>
)

// A picture of the Ferris wheel, 0,0 in the middle.
export const Photo = ({ s = 1 }: { s?: number }) => (
  <g transform={`scale(${s})`}>
    <rect
      x={-12}
      y={-12}
      width={24}
      height={24}
      rx={2.5}
      fill={ink.white}
      stroke={ink.dark}
      strokeWidth={1.2}
    />
    <rect x={-9.5} y={-9.5} width={19} height={16} fill={ink.sky} />
    <circle cy={-2.5} r={5.5} fill="none" stroke={ink.lamp} strokeWidth={1.8} />
    <path
      d="M0-8V3M-5.500-2.500H5.500M0-2.500-3.500 6M0-2.500 3.500 6"
      stroke={ink.lamp}
      strokeWidth={1.2}
    />
  </g>
)

// A phone, with what's on its screen drawn around 0,0.
export const Phone = ({ children }: { children?: ReactNode }) => (
  <>
    <rect x={-14} y={-22} width={28} height={42} rx={5} fill={ink.dark} />
    <rect x={-11} y={-18} width={22} height={34} rx={2} fill={ink.cream} />
    {children}
  </>
)

// A wooden sign with words that fit the width, 0,0 at the top in the middle.
export const Sign = ({
  w,
  h = 30,
  other = false,
  children,
}: {
  w: number
  h?: number
  // The same moment as an earlier picture, told another way.
  other?: boolean
  children: ReactNode
}) => (
  <>
    <rect
      x={-w / 2}
      width={w}
      height={h}
      rx={7}
      fill={other ? ink.lamp : ink.cream}
      stroke={ink.plank}
      strokeWidth={3}
      style={{ transition: "fill 200ms ease" }}
    />
    {children}
  </>
)

// Every step has a text of its own in the same place.
export const Turns = ({
  at,
  of,
  size = 15,
  y = 20,
  delay = 0,
  fill = ink.dark,
}: {
  at: number
  of: readonly string[]
  size?: number
  y?: number
  delay?: number
  fill?: string
}) =>
  of.map((text, i) => (
    <g
      key={i}
      className="motion-reduce:delay-0!"
      style={{
        opacity: i === at ? 1 : 0,
        transition: `opacity 160ms ease ${i === at ? delay : 0}ms`,
      }}
    >
      <Label at={[0, y]} size={size} fill={fill}>
        {text}
      </Label>
    </g>
  ))

// Which way something went, for who sees a still picture. It bends by `bend`.
export function Trail({
  from: [x1, y1],
  to: [x2, y2],
  bend = 24,
}: {
  from: Point
  to: Point
  bend?: number
}) {
  const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2 - bend]
  const a = Math.atan2(y2 - my, x2 - mx)
  const tip = (turn: number) =>
    `${(x2 - Math.cos(a + turn) * 9).toFixed(1)} ${(y2 - Math.sin(a + turn) * 9).toFixed(1)}`
  const line = `M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`
  const head = `M${tip(0.55)}L${x2} ${y2}L${tip(-0.55)}`
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* A dark edge, so it's there on the wall of a booth too. */}
      <path
        d={line + head}
        stroke={ink.dark}
        strokeWidth={5.4}
        opacity={0.75}
      />
      <path d={line} stroke={ink.lamp} strokeWidth={3} strokeDasharray="1 7" />
      <path d={head} stroke={ink.lamp} strokeWidth={3} />
    </g>
  )
}

// The name of somebody or something, readable on the night and on the ground.
export const Name = ({ at, children }: { at: Point; children: ReactNode }) => (
  <g
    stroke={ink.dark}
    strokeWidth={4}
    strokeLinejoin="round"
    style={{ paintOrder: "stroke" }}
  >
    <Label at={at} size={14} fill={ink.cream}>
      {children}
    </Label>
  </g>
)
