import { useWords } from "@/i18n"
import { words } from "./figures/words/python"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The world of the Python drawings: a house seen from above, in the path's own violet blue.
// A small snake walks through the code the way Python does.
export const ink = {
  ground: "oklch(0.88 0.06 275)",
  hall: "oklch(0.98 0.012 275)",
  room: "oklch(0.95 0.06 95)",
  wall: "oklch(0.4 0.09 275)",
  door: "oklch(0.64 0.12 60)",
  line: "oklch(0.28 0.05 275)",
  quiet: "oklch(0.58 0.04 275)",
  snake: "oklch(0.6 0.15 145)",
  belly: "oklch(0.86 0.12 120)",
  white: "oklch(1 0 0)",
  tongue: "oklch(0.62 0.2 20)",
  paper: "oklch(1 0 0)",
}

export function Snake({ happy }: { happy?: boolean }) {
  return (
    <g>
      <path
        d="M-3-9C-13-15-17-25-8-30"
        fill="none"
        stroke={ink.snake}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <path
        d="M0 12v6m0 0-3 4m3-4 3 4"
        fill="none"
        stroke={ink.tongue}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <ellipse rx={12.5} ry={14} fill={ink.snake} />
      <ellipse cy={5} rx={7} ry={6} fill={ink.belly} />
      {[-5.5, 5.5].map((x) => (
        <g key={x} transform={`translate(${x} -4)`}>
          <circle r={4} fill={ink.white} />
          <circle cy={1} r={2.1} fill={ink.line} />
        </g>
      ))}
      {happy && (
        <path
          d="M-3.500 6.500Q0 9.500 3.500 6.500"
          fill="none"
          stroke={ink.line}
          strokeWidth={1.4}
          strokeLinecap="round"
        />
      )}
    </g>
  )
}

const LINES = [
  "",
  "if stock == 0:",
  'print("Sold out")',
  'print("Try Monday")',
  'print("Bye")',
]
const PRINTS = ["Sold out", "Try Monday", "Bye"]
const INSIDE = [2, 3]

// Hallway: lines in line with the `if` are in the hallway, lines further in are in a
// room behind it. The door only opens when the check is true, and the hallway goes on.
function HallwayScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 278] : [320, 356]
  const second = at > 3
  const open = at > 0 && at < 4
  const y = (row: number) => [40, 84, 142, 182, 240][row]
  const hall = 38
  const room = 112
  // The line the snake is at.
  const row = [0, 1, 3, 4, 1, 4][at]
  const deep = INSIDE.includes(row)
  const place: Point = [deep ? room + 18 : hall, y(row)]
  const via: Partial<Record<number, Point[]>> = {
    2: [
      [hall, y(1)],
      [hall, 126],
      [room + 18, 126],
      [room + 18, y(2)],
      [room + 18, y(2)],
    ],
    3: [
      [room + 18, y(3)],
      [room + 18, 126],
      [hall, 126],
      [hall, y(3)],
    ],
    5: [
      [hall, y(1)],
      [hall, y(3)],
    ],
  }
  const printed = [
    at === 2 || at === 3,
    at === 2 || at === 3,
    at === 3 || at === 5,
  ]
  const lit = (n: number) =>
    n === row || (at === 2 && INSIDE.includes(n)) || (n === 0 && at === 4)

  return (
    <>
      <rect width={w} height={h} fill={ink.ground} />
      <rect x={14} y={14} width={292} height={250} rx={14} fill={ink.hall} />
      <rect
        x={room - 8}
        y={112}
        width={194}
        height={98}
        rx={8}
        fill={ink.room}
        stroke={ink.wall}
        strokeWidth={4}
      />
      {/* The gap in the wall, and the door in it. */}
      <path d={`M${room - 8} 115v24`} stroke={ink.room} strokeWidth={5} />
      <g transform={`translate(${room - 8} 114)`}>
        <Move to={[0, 0]} turn={open ? 78 : 0} ms={400}>
          <path
            d="M0 0v24"
            stroke={ink.door}
            strokeWidth={5.5}
            strokeLinecap="round"
          />
        </Move>
      </g>
      {LINES.map((line, n) => (
        <Label
          key={n}
          at={[INSIDE.includes(n) ? room + 38 : hall + 24, y(n) + 4]}
          size={12}
          fill={lit(n) ? ink.line : ink.quiet}
          anchor="start"
          mono
        >
          {line || `stock = ${second ? 3 : 0}`}
        </Label>
      ))}
      <Move
        to={place}
        via={via[at]}
        ms={at === 2 ? 1400 : at === 3 || at === 5 ? 900 : 450}
      >
        <Snake happy={at === 3 || at === 5} />
      </Move>
      {/* What the program has printed so far. */}
      <g transform={wide ? "translate(340 66)" : "translate(14 276)"}>
        <rect
          width={wide ? 272 : 292}
          height={wide ? 128 : 66}
          rx={10}
          fill={ink.paper}
        />
        {PRINTS.map((text, i) => {
          const above = printed.slice(0, i).filter(Boolean).length
          return (
            <Move
              key={text}
              to={[16, (wide ? 34 : 15) + above * (wide ? 32 : 18)]}
              show={printed[i]}
              ms={0}
              delay={at === 2 ? 700 + i * 500 : at === 3 || at === 5 ? 800 : 0}
            >
              <Label
                at={[0, 4]}
                size={wide ? 15 : 12.5}
                fill={ink.line}
                anchor="start"
                mono
              >
                {text}
              </Label>
            </Move>
          )
        })}
      </g>
    </>
  )
}

export function HallwayFigure() {
  return (
    <SceneFigure
      scene={HallwayScene}
      narrow={[320, 356]}
      wide={[640, 278]}
      text={useWords(words).hallway}
    />
  )
}
