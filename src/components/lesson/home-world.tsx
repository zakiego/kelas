import { ink } from "./program-world"

// Ana's room, in one of the houses on her street. The box and the shelf stand here.

export const CARTON = {
  lid: "oklch(0.83 0.075 74)",
  front: "oklch(0.76 0.09 70)",
  side: "oklch(0.69 0.09 66)",
}
const PAPER = "oklch(0.91 0.07 88)"
const STRIPE = "oklch(0.885 0.08 86)"

// The wall behind the table. It stretches with the card, so nothing on it has to line up
// with anything.
export const Wall = ({ className }: { className: string }) => (
  <svg
    viewBox="0 0 640 184"
    preserveAspectRatio="xMidYMax slice"
    className={className}
    aria-hidden="true"
  >
    <WallPaper w={640} h={184} />
    <Window x={60} y={76} />
    <Picture x={576} y={66} />
  </svg>
)

const WallPaper = ({ w, h }: { w: number; h: number }) => (
  <>
    <rect width={w} height={h} fill={PAPER} />
    {Array.from({ length: Math.ceil(w / 40) }, (_, i) => (
      <rect key={i} x={i * 40} width={16} height={h} fill={STRIPE} />
    ))}
  </>
)

const Window = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect
      x={-40}
      y={-44}
      width={80}
      height={88}
      rx={3}
      fill={ink.glass}
      stroke={ink.wood}
      strokeWidth={7}
    />
    <circle cx={16} cy={-18} r={11} fill={ink.sun} />
    <path d="M-36 40V18Q-16 2 4 18T36 14V40Z" fill={ink.green} />
    <path d="M0-42V42M-38 0H38" stroke={ink.wood} strokeWidth={4} />
  </g>
)

// Budi's portrait of the house next door.
const Picture = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect
      x={-30}
      y={-25}
      width={60}
      height={50}
      fill={ink.sky}
      stroke={ink.roof}
      strokeWidth={5}
    />
    <path d="M-14 22V2L0-10L14 2V22Z" fill={ink.wall} />
    <path d="M-19 4L0-14L19 4Z" fill={ink.red} />
    <rect x={-4} y={8} width={9} height={14} fill={ink.blue} />
  </g>
)

// The whole room, for a scene that draws its own floor.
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
    <WallPaper w={w} h={floor} />
    <rect y={floor} width={w} height={h - floor} fill={ink.wood} />
    <path
      d={`M0 ${floor + 26}H${w}M${w * 0.22} ${floor}V${floor + 26}M${w * 0.6} ${floor}V${floor + 26}M${w * 0.42} ${floor + 26}V${h}M${w * 0.85} ${floor + 26}V${h}`}
      stroke={ink.roof}
      strokeWidth={1.6}
      opacity={0.5}
    />
    <rect y={floor - 8} width={w} height={8} fill={ink.wall} />
    <rect y={floor} width={w} height={3} fill={ink.roof} />
  </>
)

// What stands on the shelf. All of them stand on 0,0 and are about 36 high.
export const Pen = () => (
  <g transform="rotate(16) translate(0 -2)">
    <path
      d="M-4-34H4V-9L0 0L-4-9Z"
      fill={ink.blue}
      stroke={ink.dark}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <path d="M-4-9H4L0 0Z" fill={ink.paper} stroke={ink.dark} strokeWidth={2} />
    <path d="M4-31H8V-19" fill="none" stroke={ink.dark} strokeWidth={2.4} />
  </g>
)

export const Cup = () => (
  <g>
    <path
      d="M11-22Q22-24 21-14T10-6"
      fill="none"
      stroke={ink.dark}
      strokeWidth={6.5}
    />
    <path
      d="M11-22Q22-24 21-14T10-6"
      fill="none"
      stroke={ink.red}
      strokeWidth={3}
    />
    <path
      d="M-14-28H12V-6Q12 0 6 0H-8Q-14 0-14-6Z"
      fill={ink.red}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path d="M-9-19H7" stroke={ink.paper} strokeWidth={4} />
  </g>
)

export const Key = () => (
  <g transform="translate(0 -26)">
    <path
      d="M0 6V26M0 16H8M0 24H10"
      stroke={ink.dark}
      strokeWidth={8}
      strokeLinecap="square"
    />
    <circle r={8} fill="none" stroke={ink.dark} strokeWidth={8.5} />
    <circle r={8} fill="none" stroke={ink.yellow} strokeWidth={4.6} />
    <path
      d="M0 8V26M0 16H8M0 24H10"
      stroke={ink.yellow}
      strokeWidth={4}
      strokeLinecap="square"
    />
  </g>
)

export const Hat = () => (
  <g>
    <ellipse
      cy={-6}
      rx={23}
      ry={6}
      fill={ink.yellow}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path
      d="M-13-7Q-13-27 0-27T13-7Q0-2-13-7Z"
      fill={ink.yellow}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path d="M-13-10Q0-5 13-10" fill="none" stroke={ink.red} strokeWidth={4} />
  </g>
)
