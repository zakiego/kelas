import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { sha256 } from "@/lib/sha256"
import {
  AnaHead,
  AnaStanding,
  Attacker,
  AttackerArm,
  Bubble,
  Cat,
  Clerk,
  Helper,
  HelperArm,
  Label,
  Light,
  Mark,
  Mouth,
  Move,
  SceneFigure,
  Shadow,
  TokenKey,
  Trail,
  add,
  at0,
  ink,
  type Mood,
  type Point,
  type SceneProps,
} from "./auth-world"
import { words } from "./figures/words/oauth"
import { Paper, Print } from "./hash-world"

// Logging in with another site, in the auth world. The print shop is on the left with
// an orange awning, the photo site on the right with a teal one. Ana's browser is the
// helper, on his feet here, and he carries everything that goes through an address.
// What the two sites tell each other goes through the pipe. A token is the gold key.

const awning = { shop: ink.shirt, site: ink.teal }

// --- Parts ---

// Who runs the print shop: a cap and an apron. Stands like the clerk, neck at 0,0.
const Printer = ({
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
const PrinterArm = () => (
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
const Stall = ({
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
const Runner = ({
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
const Slip = ({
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

// The code, as a cloakroom ticket with a notch on each side.
const Ticket = ({ label }: { label: string }) => (
  <>
    <path
      d="M-30-14H30V-5A5 5 0 0 0 30 5V14H-30V5A5 5 0 0 0-30-5Z"
      fill={ink.goldLight}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <Label at={[0, 4.5]} size={13} mono>
      {label}
    </Label>
  </>
)

// The key to everything: heavy and dark, so nobody takes it for the token.
const masterKey = "M0 18V48M0 47H10M0 37H8"
const MasterKey = () => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    {(
      [
        [ink.dark, 11],
        [ink.gray, 6.5],
      ] as const
    ).map(([stroke, width]) => (
      <g key={stroke} stroke={stroke} strokeWidth={width}>
        <circle cy={8} r={10} />
        <path d={masterKey} />
      </g>
    ))}
  </g>
)

const Says = ({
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

const Sign = ({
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

const Picture = ({ fill = ink.teal }: { fill?: string }) => (
  <>
    <rect
      x={-21}
      y={-17}
      width={42}
      height={34}
      rx={3}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.7}
    />
    <rect x={-16} y={-12} width={32} height={24} fill={ink.mid} />
    <g transform="translate(0 2) scale(.68)">
      <Cat fill={fill} />
    </g>
  </>
)

// A street by day.
const Town = ({ w, h, ground }: { w: number; h: number; ground: number }) => (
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

// --- A key for one room ---

const HOUSE = { wide: [700, 312], narrow: [320, 452] } as const

const Room = ({
  open,
  color,
  name,
  children,
}: {
  open: boolean
  color: string
  name: string
  children: ReactNode
}) => (
  <>
    <rect
      x={-45}
      y={-118}
      width={90}
      height={118}
      fill={ink.dark}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <rect x={-43} y={-116} width={86} height={116} fill={ink.light} />
    <g transform="translate(6 -56)">{children}</g>
    <g
      style={{
        transform: `translateX(-43px) scaleX(${open ? 0.2 : 1})`,
        transition: "transform 500ms cubic-bezier(.77,0,.175,1)",
      }}
    >
      <rect
        y={-116}
        width={86}
        height={116}
        fill={color}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      <path
        d="M12-104H74V-62H12ZM12-48H74V-12H12Z"
        fill="none"
        stroke={ink.dark}
        strokeWidth={1.6}
        opacity={0.45}
      />
      <circle
        cx={75}
        cy={-55}
        r={4.5}
        fill={ink.gold}
        stroke={ink.dark}
        strokeWidth={1.5}
      />
    </g>
    <rect
      x={-33}
      y={-141}
      width={66}
      height={19}
      rx={4}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.4}
    />
    <Label at={[0, -127]} size={12.5}>
      {name}
    </Label>
  </>
)

function GuestKeyScene({ at, wide }: SceneProps) {
  const t = useWords(words)
  const s = t.guestKey
  const [w, h] = wide ? HOUSE.wide : HOUSE.narrow
  const ground = wide ? 236 : 226
  const house: Point = wide ? [510, ground] : [160, ground]
  const front = wide ? 288 : 424
  const ana: Point = wide ? [66, front] : [62, front]
  const shop: Point = wide ? [232, front] : [236, front]
  const all = at === 1
  const guest = at === 2
  return (
    <>
      <Town w={w} h={h} ground={ground} />
      {/* The photo site is a house with a room for everything Ana keeps there. */}
      <g transform={`${at0(house)} scale(${wide ? 1.06 : 0.95})`}>
        <path
          d="M-168-152 0-196 168-152Z"
          fill={ink.teal}
          stroke={ink.dark}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <Label at={[0, -163]} size={14.5} fill={ink.paper}>
          {s.house}
        </Label>
        <rect
          x={-156}
          y={-153}
          width={312}
          height={153}
          fill={ink.pale}
          stroke={ink.dark}
          strokeWidth={2}
        />
        {s.rooms.map((name, i) => (
          <g key={name} transform={`translate(${-101 + i * 101} 0)`}>
            <Room
              name={name}
              color={[ink.shirt, ink.suit, ink.nightLine][i]}
              open={all || (guest && i === 0)}
            >
              {i === 0 && (
                <>
                  <g transform="translate(6 -26)">
                    <Picture />
                  </g>
                  <g transform="translate(6 18)">
                    <Picture fill={ink.shirt} />
                  </g>
                </>
              )}
              {i === 1 &&
                [-22, 6, 34].map((y) => (
                  <g key={y} transform={`translate(6 ${y})`}>
                    <rect
                      x={-20}
                      y={-11}
                      width={40}
                      height={22}
                      rx={3}
                      fill={ink.paper}
                      stroke={ink.dark}
                      strokeWidth={1.6}
                    />
                    <path
                      d="M-19-9 0 3 19-9"
                      fill="none"
                      stroke={ink.dark}
                      strokeWidth={1.6}
                    />
                  </g>
                ))}
              {i === 2 && (
                <g transform="translate(6 24)">
                  <rect
                    x={-23}
                    y={-26}
                    width={46}
                    height={50}
                    rx={4}
                    fill={ink.gray}
                    stroke={ink.dark}
                    strokeWidth={1.8}
                  />
                  <circle
                    r={10}
                    fill={ink.paper}
                    stroke={ink.dark}
                    strokeWidth={1.8}
                  />
                  <path d="M0-10V10M-10 0H10" stroke={ink.dark} />
                </g>
              )}
            </Room>
            <Sign
              at={[14, -26]}
              ok
              show={guest && i === 0}
              delay={450}
              size={1.2}
            />
          </g>
        ))}
      </g>

      <Move to={ana}>
        <g transform={wide ? undefined : "scale(.94)"}>
          <AnaStanding
            right={at === 0 ? 74 : at === 1 ? 104 : at === 3 ? 128 : 30}
            mood={at === 1 ? "oh" : "smile"}
            delay={at === 1 ? 700 : 0}
          />
        </g>
        <Label at={[0, 15]} size={13}>
          {t.world.ana}
        </Label>
      </Move>
      <Move to={shop}>
        <Shadow rx={34} />
        <path
          d="M-11-6V-40M11-6V-40"
          stroke={ink.jeans}
          strokeWidth={15}
          strokeLinecap="round"
        />
        <path d="M-20 0V-8H-4V0ZM4 0V-8H20V0Z" fill={ink.dark} />
        <g transform="translate(0 -84)">
          <Printer mood={at === 3 ? "flat" : "smile"} />
        </g>
        <Move to={[-25, -78]} turn={at === 1 ? 72 : 6}>
          <PrinterArm />
        </Move>
        <Move to={[25, -78]} turn={at >= 2 ? -72 : -6}>
          <g transform="scale(-1 1)">
            <PrinterArm />
          </g>
        </Move>
        <Label at={[0, 15]} size={13}>
          {t.world.shop}
        </Label>
      </Move>
      {/* The key to the whole house: with Ana, or in the shop's hand. */}
      <Move
        to={
          at === 1
            ? add(shop, -62, -72)
            : add(
                ana,
                at === 0 ? 58 : at === 3 ? 46 : 34,
                at === 0 ? -72 : at === 3 ? -132 : -52
              )
        }
        ms={700}
        ease="inOut"
      >
        <MasterKey />
      </Move>
      <Move
        to={at >= 2 ? add(shop, 62, -70) : add(house, wide ? -110 : -100, -30)}
        show={at === 2}
        ms={700}
        ease="inOut"
        scale={1.15}
      >
        <TokenKey />
      </Move>
      <Trail
        from={wide ? [390, 244] : [120, 236]}
        to={wide ? [312, 232] : [290, 338]}
        bend={wide ? 8 : -34}
        show={at === 2}
        delay={200}
        fill={ink.gold}
        edge={ink.goldDark}
      />
      {/* Cancelled: the key is still in the shop's hand, but it opens nothing. */}
      <Move to={add(shop, 62, -70)} show={at === 3} scale={1.15}>
        <g opacity={0.5}>
          <TokenKey />
        </g>
      </Move>
      <Sign
        at={add(shop, 64, -42)}
        ok={false}
        show={at === 3}
        delay={300}
        size={1.1}
      />
      <Says at={add(ana, wide ? 34 : 24, -160)} show={all} w={118} delay={700}>
        {s.hey}
      </Says>
      <Says at={add(shop, 0, -146)} show={at === 0} w={118}>
        {s.ask}
      </Says>
      <Says at={add(ana, wide ? 22 : 24, -160)} show={at === 3} w={92}>
        {s.enough}
      </Says>
    </>
  )
}

// --- The round trip ---

const TRIP = { wide: [720, 352], narrow: [320, 464] } as const

function RoundTripScene({ at, wide }: SceneProps) {
  const t = useWords(words)
  const s = t.roundTrip
  const [w, h] = wide ? TRIP.wide : TRIP.narrow
  const back = wide ? 236 : 190
  const front = wide ? 266 : 338
  const shop: Point = wide ? [104, back] : [80, back]
  const site: Point = wide ? [616, back] : [240, back]
  const scale = wide ? 1 : 0.86
  const counter = 66 * scale
  // Where Ana and her browser stand: at the shop, at the photo site, at the shop.
  const near = at === 1
  const runner: Point = near
    ? wide
      ? [454, front]
      : [196, front]
    : wide
      ? [272, front]
      : [122, front]
  const ana: Point = near
    ? wide
      ? [362, front]
      : [104, front]
    : wide
      ? [366, front]
      : [226, front]
  const pipeY = wide ? 318 : 420
  const pipe = wide
    ? `M${shop[0]} ${back}V${pipeY - 14}Q${shop[0]} ${pipeY} ${shop[0] + 14} ${pipeY}H${site[0] - 14}Q${site[0]} ${pipeY} ${site[0]} ${pipeY - 14}V${back}`
    : `M14 ${back}V${pipeY - 14}Q14 ${pipeY} 28 ${pipeY}H292Q306 ${pipeY} 306 ${pipeY - 14}V${back}`
  const capsule = (x: number): Point => [x, pipeY]
  return (
    <>
      <Town w={w} h={h} ground={back - 6} />
      <path
        d={pipe}
        fill="none"
        stroke={ink.dark}
        strokeWidth={30}
        strokeLinejoin="round"
      />
      <path d={pipe} fill="none" stroke={ink.gray} strokeWidth={26} />
      <path
        d={pipe}
        fill="none"
        stroke={ink.paper}
        strokeWidth={16}
        opacity={0.6}
      />
      <Label at={[w / 2, pipeY + (wide ? 27 : 32)]} size={12.5}>
        {s.pipe}
      </Label>

      <g transform={`${at0(shop)} scale(${scale})`}>
        <Stall name={t.world.shop} color={awning.shop}>
          <g transform="translate(0 -104)">
            <Printer mood={at >= 4 ? "smile" : at === 0 ? "smile" : "flat"} />
          </g>
        </Stall>
      </g>
      <g transform={`${at0(site)} scale(${scale})`}>
        <Stall name={t.world.site} color={awning.site}>
          <g transform="translate(0 -104)">
            <Clerk mood="smile" />
          </g>
        </Stall>
      </g>

      <Move to={ana} ms={900} ease="inOut" scale={wide ? 0.92 : 0.86}>
        <AnaStanding
          right={near ? 118 : 14}
          left={near ? 10 : at === 0 ? 96 : 8}
        />
        <Label at={[0, 15]} size={13}>
          {t.world.ana}
        </Label>
      </Move>
      <Move to={runner} ms={900} ease="inOut" scale={wide ? 0.95 : 0.88}>
        <Runner
          look={near ? 5 : at >= 3 ? 4 : -5}
          left={near ? 10 : at === 2 || at === 0 ? 74 : 10}
          right={near ? 74 : 10}
          mood={at >= 3 ? "flat" : "smile"}
          name={t.world.browser}
        />
      </Move>

      {/* The note: who asks, and for what. */}
      <Move
        to={add(runner, near ? 62 : -62, -52)}
        show={at <= 1}
        ms={900}
        ease="inOut"
        scale={wide ? 1 : 0.92}
      >
        <Slip lines={s.note} w={wide ? 98 : 94} />
      </Move>
      <Says
        at={add(ana, wide ? 8 : 0, wide ? -146 : -138)}
        show={near}
        delay={900}
        w={54}
      >
        {s.yes}
      </Says>

      {/* The code comes back the same way. */}
      <Trail
        from={wide ? [560, 128] : [214, 92]}
        to={wide ? [304, 158] : [142, 218]}
        bend={wide ? 70 : -24}
        show={at === 2}
        delay={200}
        fill={ink.gold}
        edge={ink.goldDark}
      />
      <Move
        to={
          at < 2
            ? add(site, -20, -counter - 12)
            : at === 2
              ? add(runner, -62, -52)
              : at === 3
                ? capsule(wide ? 424 : 206)
                : capsule(site[0])
        }
        show={at === 2 || at === 3}
        delay={at === 3 ? 100 : 0}
        ms={at === 3 ? 1000 : 900}
        ease="inOut"
      >
        <Ticket label={s.code} />
      </Move>
      {/* With the shop's own secret stamped next to it. */}
      <Move
        to={at < 3 ? add(shop, 26, -counter - 6) : capsule(wide ? 340 : 124)}
        show={at === 3}
        delay={at === 3 ? 100 : 0}
        ms={1000}
        ease="inOut"
      >
        <Seal label={s.secret} />
      </Move>
      <Trail
        from={wide ? [232, pipeY] : [56, pipeY]}
        to={wide ? [298, pipeY] : [84, pipeY]}
        show={at === 3}
        delay={500}
        fill={ink.teal}
      />
      <Trail
        from={wide ? [470, pipeY] : [248, pipeY]}
        to={wide ? [536, pipeY] : [280, pipeY]}
        show={at === 3}
        delay={700}
        fill={ink.teal}
      />
      <Trail
        from={wide ? [540, pipeY] : [270, pipeY]}
        to={wide ? [180, pipeY] : [54, pipeY]}
        show={at === 4}
        fill={ink.gold}
        edge={ink.goldDark}
      />
      <Move
        to={
          at < 4 ? capsule(site[0] - 40) : add(shop, 40 * scale, -counter - 46)
        }
        show={at === 4}
        delay={at === 4 ? 500 : 0}
        ms={1000}
        ease="inOut"
        scale={1.15}
      >
        <TokenKey />
      </Move>
    </>
  )
}

// The shop's secret, as its own stamp.
const Seal = ({ label }: { label: string }) => (
  <>
    <rect
      x={-33}
      y={-14}
      width={66}
      height={28}
      rx={14}
      fill={ink.shirt}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <Label at={[0, 4.5]} size={12.5} mono fill={ink.paper}>
      {label}
    </Label>
  </>
)

// --- Two halves of a ticket ---

const HALVES = { wide: [720, 320], narrow: [320, 470] } as const

// One half of a torn ticket. The other one fits when it's from the same one.
const tear = "L3-9 -3-3 3 4 -2 10 2 16"
const Half = ({ side, color }: { side: "left" | "right"; color: string }) => (
  <g transform={side === "right" ? "scale(-1 1)" : undefined}>
    <path
      d={
        side === "left"
          ? `M-28-16H0${tear}H-28Z`
          : "M-28-16H0L-3-9 3-3-3 4 2 10-2 16H-28Z"
      }
      fill={color}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <circle
      cx={-15}
      r={5}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.4}
    />
  </g>
)

// A drawer in the shop, for what someone keeps in their account.
const Drawer = ({
  open,
  face,
  children,
}: {
  open: boolean
  face: ReactNode
  children?: ReactNode
}) => (
  <>
    <rect
      x={-40}
      y={-34}
      width={80}
      height={68}
      rx={4}
      fill={ink.dark}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <Move to={[0, -14]} show={open} ms={300}>
      {children}
    </Move>
    <Move to={[0, open ? 38 : 0]} ms={450} ease="inOut">
      <rect
        x={-38}
        y={-32}
        width={76}
        height={64}
        rx={4}
        fill={ink.woodLight}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      <g transform="translate(0 -4) scale(.72)">{face}</g>
      <rect
        x={-11}
        y={18}
        width={22}
        height={7}
        rx={3.5}
        fill={ink.gold}
        stroke={ink.dark}
        strokeWidth={1.3}
      />
    </Move>
  </>
)

const ThiefFace = () => (
  <g transform="translate(0 52)">
    <Attacker name="" mood="smile" />
  </g>
)

function HalfTicketScene({ at, wide }: SceneProps) {
  const t = useWords(words)
  const s = t.halfTicket
  const [w, h] = wide ? HALVES.wide : HALVES.narrow
  const night = wide
    ? { x: 0, y: 0, w: 178, h }
    : { x: 0, y: 262, w: 116, h: h - 262 }
  const thief: Point = wide ? [88, 270] : [58, 452]
  const ground = wide ? 262 : 250
  const stall: Point = wide ? [470, ground] : [86, ground]
  const front = wide ? 292 : 448
  const runner: Point = wide ? [334, front] : [186, front]
  const ana: Point = wide ? [248, front] : [272, front]
  const drawers: Point[] = wide
    ? [
        [634, 92],
        [634, 206],
      ]
    : [
        [258, 78],
        [258, 188],
      ]
  const paper = add(runner, wide ? 64 : -62, -58)
  const checks = at >= 3
  const own = at === 4
  return (
    <>
      <Town w={w} h={h} ground={ground - 8} />
      <rect {...toRect(night)} fill={ink.night} />
      <rect
        x={night.x}
        y={night.y + night.h - (wide ? 58 : 20)}
        width={night.w}
        height={wide ? 58 : 20}
        fill={ink.nightFloor}
      />
      {/* The shop's wall of drawers. */}
      <rect
        x={drawers[0][0] - 56}
        y={drawers[0][1] - 56}
        width={112}
        height={wide ? 222 : 216}
        rx={5}
        fill={ink.wood}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <g transform={at0(drawers[0])}>
        <Drawer
          open={own}
          face={
            <g transform="translate(0 4)">
              <AnaHead />
            </g>
          }
        >
          <Picture />
        </Drawer>
      </g>
      <g transform={at0(drawers[1])}>
        <Drawer
          open={at === 2}
          face={
            <g transform="translate(0 -2) scale(.78)">
              <ThiefFace />
            </g>
          }
        >
          <Picture />
        </Drawer>
      </g>
      <g transform={`${at0(stall)} scale(${wide ? 1 : 0.94})`}>
        <Stall name={t.world.shop} color={awning.shop}>
          <g transform="translate(0 -104)">
            <Printer
              mood={at === 3 ? "flat" : "smile"}
              delay={at === 3 ? 600 : 0}
            />
          </g>
        </Stall>
      </g>

      <g transform={at0(thief)}>
        <Attacker
          name={t.world.attacker}
          mood={at === 2 ? "smile" : at === 3 ? "sad" : "flat"}
          delay={at >= 2 ? 900 : 0}
        />
      </g>
      <Move
        to={add(thief, 30, -40)}
        turn={at === 1 ? 4 : -40}
        show={at < 2}
        scale={0.9}
      >
        <AttackerArm />
      </Move>

      <Move to={ana} scale={wide ? 0.94 : 0.9}>
        <AnaStanding
          left={at === 2 || at === 4 ? 10 : 8}
          right={wide ? 40 : 10}
          mood={at === 3 ? "oh" : "smile"}
          delay={at === 3 ? 700 : 0}
        />
        <Label at={[0, 15]} size={13}>
          {t.world.ana}
        </Label>
      </Move>
      <Move to={runner} scale={wide ? 0.95 : 0.9}>
        <Runner
          look={wide ? 5 : -5}
          left={wide ? 10 : at === 0 ? 8 : 74}
          right={wide ? (at === 0 ? 8 : 74) : 10}
          mood={at === 3 ? "oh" : "smile"}
          delay={at === 3 ? 500 : 0}
          name={t.world.browser}
        />
      </Move>

      {/* The attacker's own login, one step before the end. */}
      <Move
        to={at === 0 ? add(thief, wide ? 56 : 28, wide ? -106 : -116) : paper}
        show={at < 4}
        ms={900}
        ease="inOut"
        scale={wide ? 1 : 0.94}
      >
        <LoginSlip
          title={s.login}
          face={<ThiefFace />}
          half={checks ? <Half side="right" color={ink.gold} /> : undefined}
        />
      </Move>
      <Trail
        from={wide ? [166, 178] : [92, 358]}
        to={wide ? [330, 160] : [128, 352]}
        bend={wide ? -30 : -8}
        show={at === 1}
        delay={150}
        fill={ink.red}
      />
      {/* And a login Ana started herself. */}
      <Move to={paper} show={own} scale={wide ? 1 : 0.94}>
        <LoginSlip
          title={s.login}
          face={
            <g transform="translate(0 4)">
              <AnaHead />
            </g>
          }
          half={<Half side="right" color={ink.teal} />}
        />
      </Move>
      {/* The half that stayed in this browser: none, or the one that fits. */}
      <Move
        to={add(runner, wide ? -7 : 7, -40)}
        show={checks}
        delay={at === 3 ? 400 : 0}
      >
        <rect
          x={-26}
          y={-20}
          width={52}
          height={38}
          rx={5}
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={1.7}
          strokeDasharray={own ? undefined : "4 3.5"}
        />
        {own ? (
          <g transform="translate(14 -1)">
            <Half side="left" color={ink.teal} />
          </g>
        ) : (
          <Label at={[0, 5]} size={17}>
            ?
          </Label>
        )}
      </Move>

      <Says
        at={add(stall, wide ? 0 : 10, wide ? -186 : -146)}
        show={at === 2}
        w={92}
        delay={400}
      >
        {s.welcome}
      </Says>
      <Says
        at={add(stall, wide ? 0 : 14, wide ? -186 : -146)}
        show={at === 3}
        w={148}
        delay={700}
      >
        {s.where}
      </Says>
      <Sign
        at={add(drawers[1], 30, -26)}
        ok={false}
        show={at === 2}
        delay={900}
      />
      <Sign at={add(paper, 34, -34)} ok={false} show={at === 3} delay={900} />
      <Sign at={add(drawers[0], 30, -26)} ok show={own} delay={700} />
    </>
  )
}

const toRect = ({
  x,
  y,
  w,
  h,
}: {
  x: number
  y: number
  w: number
  h: number
}) => ({
  x,
  y,
  width: w,
  height: h,
})

// The last page of a login: whose it is, and the half that travels along.
const LoginSlip = ({
  title,
  face,
  half,
}: {
  title: string
  face: ReactNode
  half?: ReactNode
}) => (
  <>
    <rect
      x={-36}
      y={-36}
      width={72}
      height={72}
      rx={4}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <Label at={[0, -21]} size={12.5}>
      {title}
    </Label>
    <g transform={`translate(${half ? -14 : 0} 10) scale(.56)`}>{face}</g>
    {half && <g transform="translate(6 12) scale(.92)">{half}</g>}
  </>
)

// --- Leave a print, bring the finger ---

const FINGER = { wide: [720, 330], narrow: [320, 470] } as const
// Any text would do. A real one is long, random and new for every login.
const SECRET = "the shop made this up"

const Creature = ({ label }: { label: string }) => (
  <Paper w={56} h={62} face={[42, 0.9]}>
    <Label at={[0, -13]} size={12} mono>
      {label}
    </Label>
  </Paper>
)

const PrintCard = ({ text, label }: { text: string; label?: string }) => (
  <>
    <rect
      x={-31}
      y={-33}
      width={62}
      height={label ? 72 : 62}
      rx={4}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <g transform="translate(0 -3)">
      <Print hash={sha256(text)} size={0.92} dark={ink.dark} />
    </g>
    {label && (
      <Label at={[0, 34]} size={12} mono>
        {label}
      </Label>
    )}
  </>
)

function OwnFingerScene({ at, wide }: SceneProps) {
  const t = useWords(words)
  const s = t.ownFinger
  const [w, h] = wide ? FINGER.wide : FINGER.narrow
  const ground = wide ? 232 : 196
  const shop: Point = wide ? [104, ground] : [78, ground]
  const site: Point = wide ? [606, ground] : [242, ground]
  const scale = wide ? 1 : 0.86
  const front = wide ? 292 : 336
  const night = wide
    ? { x: 262, y: 0, w: 190, h }
    : { x: 0, y: 352, w, h: h - 352 }
  const thief: Point = [wide ? (at === 2 ? 452 : 357) : 160, h]
  // Where someone stands who has something to show at the photo site.
  const spot: Point = wide ? [482, 262] : [212, 276]
  const runner: Point = wide
    ? at === 0
      ? [446, front]
      : [214, front]
    : at === 0
      ? [156, front]
      : [126, front]
  const wall = add(site, wide ? 38 : 33, wide ? -112 : -97)
  const home = add(shop, wide ? 38 : 32, wide ? -64 : -55)
  return (
    <>
      <Town w={w} h={h} ground={ground - 6} />

      <g transform={`${at0(shop)} scale(${scale})`}>
        <Stall name={t.world.shop} color={awning.shop}>
          <g transform="translate(-22 -104)">
            <Printer />
          </g>
        </Stall>
      </g>
      <g transform={`${at0(site)} scale(${scale})`}>
        <Stall name={t.world.site} color={awning.site}>
          <g transform="translate(-34 -104)">
            {" "}
            <Clerk
              mood={at === 2 ? "flat" : "smile"}
              delay={at === 2 ? 700 : 0}
            />
          </g>
        </Stall>
      </g>
      <Move to={[0, 0]} show={at === 1 || at === 2}>
        {!wide && <rect {...toRect(night)} fill={ink.night} />}
        {wide && (
          <path
            d="M292 330Q292 214 357 206T422 330Z"
            fill={ink.night}
            opacity={at === 1 ? 1 : 0}
          />
        )}
      </Move>

      {/* The secret stays in the shop until the very end. */}
      <Move
        to={at >= 3 ? spot : home}
        ms={1000}
        ease="inOut"
        scale={wide ? 1 : 0.82}
      >
        <Creature label={s.secret} />
      </Move>
      <Trail
        from={wide ? [190, 130] : [122, 150]}
        to={wide ? [476, 176] : [196, 200]}
        bend={wide ? -60 : -14}
        show={at === 3}
        delay={200}
        fill={ink.teal}
      />

      <Move
        to={add(at >= 3 ? spot : shop, -60, -26)}
        show={at >= 3}
        ms={1000}
        ease="inOut"
      >
        <Ticket label={s.code} />
      </Move>

      {/* Its print goes along with the browser and hangs at the photo site. */}
      <Move
        to={at === 0 ? add(runner, wide ? 62 : 60, wide ? -122 : -118) : wall}
        scale={wide ? 0.88 : 0.76}
        ms={700}
        ease="inOut"
      >
        <PrintCard text={SECRET} />
      </Move>
      <Trail
        from={wide ? [176, 150] : [118, 112]}
        to={wide ? [508, 160] : [238, 184]}
        bend={wide ? -64 : -20}
        show={at === 0}
        delay={200}
        fill={ink.teal}
      />

      <Move
        to={runner}
        ms={900}
        ease="inOut"
        show={at < 2}
        scale={wide ? 0.95 : 0.9}
      >
        <Runner
          look={at === 0 ? 5 : -5}
          right={at === 0 ? 118 : 10}
          left={at === 0 ? 10 : 74}
          name={t.world.browser}
        />
      </Move>
      <Move
        to={add(runner, -62, -52)}
        show={at === 1}
        delay={at === 1 ? 300 : 0}
        ms={900}
        ease="inOut"
      >
        <Ticket label={s.code} />
      </Move>

      <Trail
        from={wide ? [512, 96] : [160, 88]}
        to={wide ? [186, 110] : [138, 92]}
        bend={wide ? 34 : 0}
        show={at === 4}
        delay={150}
        fill={ink.gold}
        edge={ink.goldDark}
      />

      {/* A thief gets a copy of the code, and tries it. */}
      <Move to={thief} show={at === 1 || at === 2} ms={800} ease="inOut">
        <Attacker
          name={t.world.attacker}
          mood={at === 2 ? "sad" : "smile"}
          delay={at === 2 ? 900 : 0}
        />
      </Move>
      <Trail
        from={wide ? [192, 222] : [66, 306]}
        to={wide ? [322, 204] : [188, 402]}
        bend={wide ? -60 : -26}
        show={at === 1}
        delay={600}
        fill={ink.red}
      />
      <Move
        to={
          at === 2
            ? wide
              ? [528, 268]
              : [252, 412]
            : wide
              ? [368, 200]
              : [226, 408]
        }
        show={at === 1 || at === 2}
        delay={at === 1 ? 900 : 0}
        ms={800}
        ease="inOut"
      >
        <Ticket label={s.code} />
      </Move>
      <Move
        to={at === 2 ? (wide ? [386, 220] : [70, 410]) : thief}
        show={at === 2}
        delay={at === 2 ? 400 : 0}
        scale={wide ? 0.92 : 0.86}
      >
        <PrintCard text="a guess" label={s.guess} />
      </Move>
      <Trail
        from={wide ? [540, 240] : [256, 384]}
        to={wide ? [576, 170] : [246, 214]}
        show={at === 2}
        delay={500}
        fill={ink.red}
      />
      <Sign
        at={wide ? [416, 192] : [98, 380]}
        ok={false}
        show={at === 2}
        delay={1000}
        size={1.5}
      />

      <Sign
        at={add(wall, wide ? 24 : 18, 28)}
        ok
        show={at >= 3}
        delay={1000}
        size={1.2}
      />
      <Move
        to={
          at === 4
            ? add(shop, wide ? 50 : 42, wide ? -122 : -108)
            : add(site, -70, -100)
        }
        show={at === 4}
        ms={900}
        ease="inOut"
        scale={1.25}
      >
        <TokenKey />
      </Move>
    </>
  )
}

export const GuestKey = () => (
  <SceneFigure
    scene={GuestKeyScene}
    size={HOUSE}
    text={useWords(words).guestKey}
  />
)
export const RoundTrip = () => (
  <SceneFigure
    scene={RoundTripScene}
    size={TRIP}
    text={useWords(words).roundTrip}
  />
)
export const HalfTicket = () => (
  <SceneFigure
    scene={HalfTicketScene}
    size={HALVES}
    text={useWords(words).halfTicket}
  />
)
export const OwnFinger = () => (
  <SceneFigure
    scene={OwnFingerScene}
    size={FINGER}
    text={useWords(words).ownFinger}
  />
)
