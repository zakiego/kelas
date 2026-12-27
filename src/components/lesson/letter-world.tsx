import type { ReactNode } from "react"
import { Print } from "./hash-world"
import { Label } from "./scene-kit"

// The world the JWT scenes play in: a town in amber evening light, where a token is an
// open letter with a wax seal and the server is a castle with a gatekeeper.

export const ink = {
  sky: "oklch(0.84 0.095 66)",
  sun: "oklch(0.96 0.05 85)",
  far: "oklch(0.75 0.1 58)",
  ground: "oklch(0.5 0.09 48)",
  edge: "oklch(0.43 0.08 46)",
  stone: "oklch(0.62 0.075 50)",
  stoneDark: "oklch(0.53 0.075 48)",
  gate: "oklch(0.25 0.035 45)",
  paper: "oklch(0.985 0.012 80)",
  band: "oklch(0.9 0.045 75)",
  line: "oklch(0.72 0.05 65)",
  dark: "oklch(0.27 0.04 45)",
  wax: "oklch(0.55 0.175 28)",
  waxDark: "oklch(0.4 0.14 27)",
  waxLight: "oklch(0.68 0.15 32)",
  gold: "oklch(0.86 0.13 85)",
  plum: "oklch(0.46 0.11 340)",
  tan: "oklch(0.68 0.08 55)",
  green: "oklch(0.5 0.12 155)",
  night: "oklch(0.3 0.06 290)",
}

const encode = (json: string) =>
  btoa(json).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_")
// The 64 characters a signature is made of, for its print.
const hexOf = (signature: string) =>
  [...atob(signature.replace(/-/g, "+").replace(/_/g, "/"))]
    .map((c) => c.charCodeAt(0).toString(16).padStart(2, "0"))
    .join("")

export const HEADER = '{"alg":"HS256","typ":"JWT"}'
// Real tokens, signed with HMAC-SHA256 and the secret `kelas`. The first one is the
// token in the lesson. The signatures are written down, because this app's own SHA-256
// only takes text.
const token = (payload: string, signature: string) => ({
  header: encode(HEADER),
  payload: encode(payload),
  text: payload,
  signature,
  hash: hexOf(signature),
})
export const ANAS = token(
  '{"name":"Ana","admin":false}',
  "W-Ug4nnQ7P9HV2kPVqQWaOSXqTo2VYb0X9Kd7V6Rz70"
)
export const TIMED = token(
  '{"name":"Ana","exp":1767225600}',
  "TiaUYA4yOlI930M8-osw6rA5pa01nKB2F6BecSWuHck"
)
export const FAKED = token(
  '{"name":"Budi","exp":1767225600}',
  "l437Pi3QttrFT__Zn5aQwSeqm7KdhN7uBNEFD3kn5vM"
)

const EDGE = Array.from({ length: 11 }, (_, i) => {
  const a = (i / 11) * Math.PI * 2
  return [
    (Math.cos(a) * 25).toFixed(1),
    (Math.sin(a) * 25).toFixed(1),
    (7.5 + (i % 3) * 1.6).toFixed(1),
  ]
})
// A signature as a wax seal, with the print of its own hash. About 66 across.
export const Wax = ({ hash }: { hash: string }) => (
  <>
    <g fill={ink.wax}>
      {EDGE.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} />
      ))}
      <circle r={28} />
    </g>
    <circle r={23.5} fill={ink.waxDark} />
    <Print hash={hash} size={0.7} dark={ink.gold} soft={ink.waxLight} />
  </>
)

// What the gatekeeper seals with. Held at 0,0.
export const Stamp = ({ name }: { name: string }) => (
  <>
    <circle cy={-15} r={7} fill={ink.waxDark} />
    <path d="M-3.500-12H3.500L6 4H-6Z" fill={ink.waxDark} />
    <rect x={-14} y={3} width={28} height={8} rx={2.5} fill={ink.gold} />
    <rect x={-34} y={14} width={52} height={18} rx={5} fill={ink.paper} />
    <Label at={[-8, 26.5]} size={11.5} fill={ink.dark} mono>
      {name}
    </Label>
  </>
)

// What someone says. The tip is at 0,0 and the bubble is to its left, or above it.
export const Say = ({
  w,
  above,
  children,
}: {
  w: number
  above: boolean
  children: ReactNode
}) => (
  <>
    <path d={above ? "M0 0-5-12H9Z" : "M0 0-13-8V4Z"} fill={ink.paper} />
    <g transform={above ? `translate(${w / 2 + 10} -21)` : undefined}>
      <rect
        x={-w - 10}
        y={-14}
        width={w}
        height={25}
        rx={10}
        fill={ink.paper}
      />
      <Label at={[-w / 2 - 10, 3]} size={13} fill={ink.dark}>
        {children}
      </Label>
    </g>
  </>
)

export const Pencil = () => (
  <g transform="rotate(-38) scale(1.35)">
    <path d="M-3.500 8V-16H3.500V8Z" fill={ink.gold} />
    <path d="M-3.500-16 0-24 3.500-16Z" fill={ink.paper} />
    <path d="M-1.400-20.800 0-24 1.400-20.800Z" fill={ink.dark} />
    <rect x={-3.5} y={6} width={7} height={5} rx={1.5} fill={ink.wax} />
  </g>
)

// The castle, 150 wide, its gate around 0,0 on the ground. The gate is a grid that
// goes up when someone may come in.
export const CASTLE = { left: -52, right: 104 }
export const Castle = ({
  top,
  name,
  children,
}: {
  // How high the wall is.
  top: number
  name: string
  // The grid of the gate.
  children: ReactNode
}) => {
  const teeth = Array.from(
    { length: 5 },
    (_, i) => `V${-top}h18v12h${i < 4 ? 16.5 : 0}`
  ).join("")
  return (
    <>
      <path
        d={`M${CASTLE.left} 0${teeth}V0Z`}
        fill={ink.stone}
        strokeLinejoin="round"
      />
      <path
        d={`M-42 ${-top + 78}h20M72 ${-top + 78}h20M-40 ${-top + 126}h16M74 ${-top + 146}h18`}
        stroke={ink.stoneDark}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path d="M-33 0V-54Q0-92 33-54V0Z" fill={ink.gate} />
      {children}
      <rect x={-33} y={-104} width={66} height={20} rx={5} fill={ink.dark} />
      <Label at={[0, -89.5]} size={13} fill={ink.paper} mono>
        {name}
      </Label>
    </>
  )
}

export const Grid = () => (
  <path
    d="M-22-62V0M-11-71V0M0-73V0M11-71V0M22-62V0M-33-46H33M-33-26H33M-33-8H33"
    stroke={ink.line}
    strokeWidth={3.5}
  />
)

// Evening in town: sky, roofs far away and the ground from `floor` down.
export const Town = ({
  w,
  h,
  floor,
}: {
  w: number
  h: number
  floor: number
}) => (
  <>
    <path
      d={`M0 ${floor}V${floor - 34}H${w * 0.06}L${w * 0.12} ${floor - 56}L${w * 0.18} ${floor - 34}H${w * 0.27}V${floor - 62}H${w * 0.37}V${floor - 26}H${w * 0.52}L${w * 0.58} ${floor - 50}L${w * 0.64} ${floor - 26}H${w * 0.74}V${floor - 72}H${w * 0.83}V${floor - 38}H${w}V${floor}Z`}
      fill={ink.far}
    />
    <rect y={floor} width={w} height={h - floor} fill={ink.ground} />
    <rect y={floor} width={w} height={4} fill={ink.edge} />
  </>
)
