import type { ReactNode } from "react"
import { Label, Mouth, Move } from "./scene-kit"

// The world the Git scenes play in: a workshop where a squirrel builds a little town on a
// table and keeps copies of it in jars. The town is the project, the table is the folder,
// a jar is a commit and a tag on a string is a branch. Everything stands on 0,0.

export const jar = {
  wall: "oklch(0.93 0.035 15)",
  light: "oklch(0.97 0.02 25)",
  floor: "oklch(0.78 0.06 25)",
  board: "oklch(0.72 0.07 25)",
  wood: "oklch(0.62 0.09 40)",
  deep: "oklch(0.48 0.075 35)",
  dark: "oklch(0.28 0.035 25)",
  paper: "oklch(0.99 0.008 60)",
  glass: "oklch(0.95 0.02 220)",
  rim: "oklch(0.72 0.04 230)",
  grass: "oklch(0.78 0.11 140)",
  leaf: "oklch(0.6 0.12 150)",
  plain: "oklch(0.9 0.03 80)",
  shade: "oklch(0.83 0.04 75)",
  gray: "oklch(0.68 0.03 250)",
  red: "oklch(0.6 0.19 25)",
  blue: "oklch(0.55 0.13 250)",
  gold: "oklch(0.8 0.15 85)",
  green: "oklch(0.62 0.14 155)",
  fur: "oklch(0.6 0.12 45)",
  back: "oklch(0.5 0.11 40)",
  belly: "oklch(0.92 0.04 70)",
  coon: "oklch(0.62 0.015 260)",
  mask: "oklch(0.33 0.02 260)",
  quill: "oklch(0.45 0.04 60)",
}

// The room: a wall with light on it, and a floor from `floor` down.
export const Room = ({
  w,
  h,
  floor,
}: {
  w: number
  h: number
  floor: number
}) => (
  <>
    <rect width={w} height={h} fill={jar.wall} />
    <path
      d={`M${w * 0.56} 0H${w * 0.8}L${w * 0.62} ${floor}H${w * 0.3}Z`}
      fill={jar.light}
      opacity={0.7}
    />
    <rect y={floor} width={w} height={h - floor} fill={jar.floor} />
    <rect y={floor} width={w} height={4} fill={jar.board} />
  </>
)

// A table whose top is at 0,0.
export const Table = ({ w, h }: { w: number; h: number }) => (
  <>
    <path
      d={`M${-w / 2 + 14} 8V${h}M${w / 2 - 14} 8V${h}`}
      stroke={jar.deep}
      strokeWidth={8}
      strokeLinecap="round"
    />
    <rect x={-w / 2} y={0} width={w} height={11} rx={4} fill={jar.wood} />
    <rect x={-w / 2} y={7} width={w} height={4} rx={2} fill={jar.deep} />
  </>
)

// A shelf whose top is at 0,0.
export const Shelf = ({ w }: { w: number }) => (
  <>
    <path
      d={`M${-w / 2 + 22} 8v16l14-14M${w / 2 - 22} 8v16l-14-14`}
      fill="none"
      stroke={jar.deep}
      strokeWidth={5}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    <rect x={-w / 2} y={0} width={w} height={9} rx={3} fill={jar.wood} />
  </>
)

export type Things = {
  // The color of the café's roof, and none while nobody knows it yet.
  roof?: string
  tree?: boolean
  bench?: boolean
  cake?: boolean
  halfWall?: boolean
  // Knocked over.
  fallen?: boolean
}

const Tree = () => (
  <>
    <path d="M0 0V-12" stroke={jar.deep} strokeWidth={3.5} />
    <circle cy={-19} r={9.5} fill={jar.leaf} />
    <circle cx={-3} cy={-22} r={3} fill={jar.grass} />
  </>
)
const Bench = () => (
  <path
    d="M-9 0V-6H9V0M-9-6V-12M9-6V-12M-10-11H10"
    fill="none"
    stroke={jar.red}
    strokeWidth={2.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
)
// Half a wall, with a trowel on it: somebody is still busy here.
const Wall = () => (
  <>
    {[
      [0, 0],
      [1, 0],
      [2, 0],
      [0.5, 1],
      [1.5, 1],
      [0, 2],
    ].map(([x, y]) => (
      <rect
        key={`${x}${y}`}
        x={-15 + x * 10}
        y={-6.5 - y * 6.5}
        width={9.4}
        height={6}
        rx={0.8}
        fill={jar.red}
        stroke={jar.dark}
        strokeWidth={1.1}
      />
    ))}
    <path
      d="M4-14L12-15 7-9.500ZM9.500-14L14-20"
      fill={jar.gray}
      stroke={jar.dark}
      strokeWidth={1.6}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </>
)
export const Cake = () => (
  <>
    <rect
      x={-9}
      y={-10}
      width={18}
      height={10}
      rx={2}
      fill={jar.paper}
      stroke={jar.dark}
      strokeWidth={1.4}
    />
    <path
      d="M-9-7q3 4 6 0t6 0t6 0V-10H-9Z"
      fill={jar.red}
      stroke={jar.dark}
      strokeWidth={1.2}
    />
    <circle cy={-13} r={2.8} fill={jar.red} />
  </>
)

export const Key = ({ color = jar.gold }: { color?: string }) => (
  <g
    fill="none"
    stroke={jar.dark}
    strokeWidth={6}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 0H20M15 0v6" />
    <circle cx={-3} r={6} />
    <g stroke={color} strokeWidth={3.4}>
      <path d="M4 0H20M15 0v6" />
      <circle cx={-3} r={6} />
    </g>
  </g>
)

const awning = [0, 1, 2, 3, 4]

// The little town, about 84 wide and 52 high: a house, the café, and what else there is.
export const Town = ({
  roof = jar.plain,
  tree,
  bench,
  cake,
  halfWall,
  fallen,
}: Things) => (
  <>
    <ellipse cy={-3} rx={43} ry={7} fill={jar.leaf} />
    <ellipse cy={-5} rx={43} ry={6.5} fill={jar.grass} />
    {/* A house behind, a bit to the left. */}
    <Move to={[-24, -7]} turn={fallen ? -58 : 0}>
      <rect x={-9} y={-19} width={18} height={19} fill={jar.shade} />
      <path d="M-13-18L0-30L13-18Z" fill={jar.gray} />
      <rect x={-3} y={-9} width={7} height={9} fill={jar.deep} />
    </Move>
    {/* The café. */}
    <Move to={[4, -5]} turn={fallen ? 74 : 0}>
      <rect
        x={-15}
        y={-25}
        width={30}
        height={25}
        fill={jar.paper}
        stroke={jar.dark}
        strokeWidth={1.4}
      />
      <path
        d="M-19-25L-13-39H13L19-25Z"
        fill={roof}
        stroke={jar.dark}
        strokeWidth={1.4}
        strokeLinejoin="round"
        style={{ transition: "fill 400ms ease" }}
      />
      <rect x={-11} y={-14} width={8} height={14} fill={jar.deep} />
      <rect
        x={1}
        y={-14}
        width={10}
        height={8}
        fill={jar.glass}
        stroke={jar.dark}
        strokeWidth={1.2}
      />
      {awning.map((i) => (
        <rect
          key={i}
          x={-17 + i * 6.8}
          y={-22}
          width={6.8}
          height={5}
          fill={i % 2 ? jar.paper : jar.red}
        />
      ))}
    </Move>
    <Move to={[31, -5]} show={!!tree} turn={fallen ? 80 : 0} ease="pop">
      <Tree />
    </Move>
    <Move to={[-24, -1]} show={!!bench} ease="pop">
      <Bench />
    </Move>
    <Move to={[28, -2]} show={!!cake} ease="pop">
      <g transform="scale(1.15)">
        <Cake />
      </g>
    </Move>
    <Move to={[-27, 2]} show={!!halfWall} ease="pop">
      <g transform="scale(1.25)">
        <Wall />
      </g>
    </Move>
  </>
)

// A jar with a town in it, 96 wide and 84 high. The number says which one came first.
export const Jar = ({
  n,
  dusty,
  children,
  ...things
}: Things & { n?: number | string; dusty?: boolean; children?: ReactNode }) => (
  <>
    <ellipse cy={1} rx={44} ry={4} fill={jar.dark} opacity={0.18} />
    <path
      d="M-38-70Q-48-64-48-54V-8Q-48 0-40 0H40Q48 0 48-8V-54Q48-64 38-70Z"
      fill={jar.glass}
      stroke={jar.rim}
      strokeWidth={2.4}
    />
    <g transform="translate(0 -4) scale(0.94)">
      <Town {...things} />
    </g>
    {children}
    <path
      d="M-41-52V-16"
      stroke={jar.paper}
      strokeWidth={4}
      strokeLinecap="round"
      opacity={0.85}
    />
    {dusty && (
      <path
        d="M-46-20Q-20-30 0-18T46-24V-8Q46-2 40-2H-40Q-46-2-46-8Z"
        fill={jar.gray}
        opacity={0.35}
      />
    )}
    <rect
      x={-36}
      y={-82}
      width={72}
      height={14}
      rx={4}
      fill={jar.wood}
      stroke={jar.deep}
      strokeWidth={2}
    />
    {n !== undefined && (
      <>
        <circle
          cy={-75}
          r={9.5}
          fill={jar.paper}
          stroke={jar.deep}
          strokeWidth={1.8}
        />
        <Label at={[0, -70.8]} size={12} fill={jar.dark} mono>
          {n}
        </Label>
      </>
    )}
  </>
)

// A tag on a string that hangs from 0,0. The one you're on is dark.
export const NameTag = ({
  name,
  here,
  color = jar.gold,
}: {
  name: string
  here?: boolean
  color?: string
}) => {
  const w = name.length * 8.2 + 22
  return (
    <>
      <path d="M0-4V9" stroke={jar.deep} strokeWidth={1.8} />
      <path
        d={`M${-w / 2 + 7} 8H${w / 2 - 4}Q${w / 2} 8 ${w / 2} 12V26Q${w / 2} 30 ${w / 2 - 4} 30H${-w / 2 + 7}L${-w / 2} 19Z`}
        fill={here ? jar.dark : color}
        stroke={jar.dark}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <Label at={[2, 23.5]} size={13} fill={here ? jar.paper : jar.dark} mono>
        {name}
      </Label>
    </>
  )
}

// --- Who's there ---

export type Mood = "calm" | "happy" | "oh" | "sad"
const MOUTHS: Record<Mood, string> = {
  calm: "M-3 0Q0 2 3 0",
  happy: "M-4-1Q0 5 4-1Z",
  oh: "M-2 1A2 2.500 0 1 0 2 1A2 2.500 0 1 0-2 1Z",
  sad: "M-3.500 2Q0-1 3.500 2",
}

type Who = "squirrel" | "hedgehog" | "raccoon"
const LOOKS: Record<Who, { fur: string; back: string; belly: string }> = {
  squirrel: { fur: jar.fur, back: jar.back, belly: jar.belly },
  hedgehog: { fur: jar.shade, back: jar.quill, belly: jar.belly },
  raccoon: { fur: jar.coon, back: jar.mask, belly: jar.light },
}

// About 82 high with the ears. It looks and reaches to the right, and `flip` turns it
// around. An arm hangs down at 0 and points right at -90.
export const Critter = ({
  who = "squirrel",
  mood = "calm",
  arm = 0,
  held,
  flip,
  delay = 0,
}: {
  who?: Who
  mood?: Mood
  arm?: number
  held?: ReactNode
  flip?: boolean
  delay?: number
}) => {
  const { fur, back, belly } = LOOKS[who]
  return (
    <g transform={flip ? "scale(-1 1)" : undefined}>
      <ellipse rx={24} ry={4} fill={jar.dark} opacity={0.16} />
      {who === "squirrel" && (
        <path
          d="M-10-6C-34 0-44-22-38-44-34-62-18-68-14-56-11-46-24-44-24-34-24-24-14-20-8-20Z"
          fill={back}
        />
      )}
      {who === "raccoon" && (
        <>
          <path
            d="M-6-6C-24 2-46-6-44-28-43-42-28-44-26-32-25-24-18-20-8-22Z"
            fill={fur}
          />
          <path
            d="M-20.500-5L-19.500-18M-32-9L-26.500-20M-40.500-21.500L-29-27M-39-35L-28.500-35"
            stroke={back}
            strokeWidth={4.6}
          />
        </>
      )}
      {who === "hedgehog" && (
        <path
          d="M4-68L-6-72-9-64-18-65-19-56-27-53-25-44-32-38-27-31-32-23-25-18-27-9-17-6 4-2Z"
          fill={back}
        />
      )}
      <path
        d="M-8 0H-2M4 0H11"
        stroke={back}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <ellipse cx={1} cy={-20} rx={15} ry={19} fill={fur} />
      <ellipse cx={5} cy={-18} rx={8.5} ry={13} fill={belly} />
      {who === "squirrel" && (
        <path d="M-8-62L-7-79L2-68M6-68L14-79L14-61Z" fill={fur} />
      )}
      {who !== "squirrel" && (
        <>
          <circle cx={-7} cy={-68} r={5.5} fill={back} />
          <circle cx={13} cy={-68} r={5.5} fill={back} />
        </>
      )}
      <circle cx={3} cy={-55} r={16} fill={fur} />
      <ellipse cx={9} cy={-49} rx={9.5} ry={7} fill={belly} />
      {who === "raccoon" && (
        <path
          d="M-9-60Q3-67 18-60L17-53Q10-50 4-54-4-49-10-54Z"
          fill={jar.mask}
        />
      )}
      <g fill={who === "raccoon" ? jar.paper : jar.dark}>
        <circle cx={1.5} cy={-57} r={2.2} />
        <circle cx={12} cy={-57} r={2.2} />
      </g>
      <ellipse cx={11} cy={-51.5} rx={2.8} ry={2} fill={jar.dark} />
      <g transform="translate(9.500 -46.500)">
        <Mouth
          shapes={MOUTHS}
          filled={["happy", "oh"]}
          mood={mood}
          delay={delay}
          line={jar.dark}
          width={1.5}
        />
      </g>
      <Move to={[7, -32]} turn={arm} delay={delay}>
        <path
          d="M0 0V17"
          stroke={fur}
          strokeWidth={7.5}
          strokeLinecap="round"
        />
        <circle cy={20} r={4.3} fill={back} />
        <Move to={[0, 22]} turn={-arm} delay={delay}>
          {held}
        </Move>
      </Move>
    </g>
  )
}

// A chest with a lock on it. The lock and its key have the same color.
export const Chest = ({ lock, open }: { lock: string; open?: boolean }) => (
  <>
    <rect
      x={-28}
      y={-26}
      width={56}
      height={26}
      rx={3}
      fill={jar.wood}
      stroke={jar.dark}
      strokeWidth={2}
    />
    <Move to={[-28, -26]} turn={open ? -24 : 0}>
      <path
        d="M0 0V-6Q0-16 12-16H44Q56-16 56-6V0Z"
        fill={jar.deep}
        stroke={jar.dark}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </Move>
    <path
      d="M-5-25V-30Q-5-35 0-35T5-30V-25"
      fill="none"
      stroke={jar.dark}
      strokeWidth={3}
    />
    <rect
      x={-9}
      y={-26}
      width={18}
      height={15}
      rx={3}
      fill={lock}
      stroke={jar.dark}
      strokeWidth={2}
      style={{ transition: "fill 400ms ease" }}
    />
    <circle cy={-19} r={2.4} fill={jar.dark} />
  </>
)

// A thought or a question over somebody's head.
export const Bubble = ({ w, children }: { w: number; children: ReactNode }) => (
  <>
    <path d="M-7 12L0 24L9 11Z" fill={jar.paper} />
    <rect
      x={-w / 2}
      y={-18}
      width={w}
      height={32}
      rx={14}
      fill={jar.paper}
      stroke={jar.dark}
      strokeWidth={1.4}
    />
    {children}
  </>
)
