import { useId, type ReactNode } from "react"
import { useUi } from "@/i18n"
import {
  AnaSitting,
  Attacker,
  AttackerArm,
  BrowserWindow,
  Bubble,
  Cat,
  Clerk,
  Helper,
  HelperArm,
  Label,
  Light,
  LockedBox,
  Mark,
  Move,
  SceneFigure,
  Shadow,
  Trail,
  ink,
  type SceneProps,
} from "./auth-world"

// CSRF: the other site is a stage set. Ana sits in front of it and sees cats. Behind
// it someone hands a form to her browser, the helper, who adds her cookie to anything.

type Point = readonly [x: number, y: number]

const SIZE = { wide: [720, 330], narrow: [320, 448] } as const

// Where everything stands. Side by side when wide. On a phone Ana and the set are
// upstairs, and the helper sits right under the attacker, with the bank next to him.
const wideSpots = {
  ana: [66, 276],
  page: [122, 84],
  pageScale: 1,
  back: { x: 262, y: 0, w: 122, h: 330 },
  attacker: [322, 276],
  helper: [454, 276],
  bank: [632, 276],
  bankScale: 1,
  // Which way the helper's work goes: a form comes in on one side, the box is on
  // the other, next to the bank.
  way: 1,
} as const
const narrowSpots = {
  ana: [46, 176],
  page: [84, 40],
  pageScale: 0.72,
  back: { x: 186, y: 0, w: 134, h: 200 },
  attacker: [256, 178],
  helper: [238, 426],
  bank: [77, 426],
  bankScale: 0.84,
  way: -1,
} as const

const add = ([x, y]: Point, dx: number, dy: number): Point => [x + dx, y + dy]
const at0 = ([x, y]: Point) => `translate(${x} ${y})`

function CsrfScene({ at, wide }: SceneProps) {
  const w = useUi().figures.world
  const t = useUi().figures.csrf
  const s = wide ? wideSpots : narrowSpots
  const { way } = s
  const lit = at >= 1
  const lax = at >= 4
  const refused = at === 5
  const paid = at === 3

  const hand = add(s.attacker, wide ? 58 : 30, wide ? -72 : -40)
  const desk = add(s.helper, -38 * way, -76)
  const counter = add(s.bank, -20, wide ? -33 : -25)
  const shelf = add(s.helper, 54 * way, -90)
  const raised = add(s.helper, 58 * way, -138)
  const reaching = at === 1 || at === 4

  return (
    <>
      <Room wide={wide} />
      <Backstage area={s.back} wide={wide} />
      <g transform={at0(s.attacker)}>
        <Shadow rx={46} />
        <g transform="translate(0 -44)">
          <Attacker
            name={w.attacker}
            mood={paid ? "smile" : refused ? "sad" : "flat"}
            delay={paid ? 1500 : refused ? 1000 : 0}
          />
        </g>
        <Crate />
      </g>
      <Dark area={s.back} on={!lit} eyes={add(s.attacker, 0, -101)} />

      <g transform={`${at0(s.page)} scale(${s.pageScale})`}>
        <StageSet title={t.site} />
      </g>
      <g transform={at0(s.ana)}>
        <g transform={wide ? undefined : "scale(.88)"}>
          <AnaSitting sips={at === 1 || at === 2} />
        </g>
        <Label at={[0, wide ? 24 : 13]} size={wide ? 14 : 12.5}>
          {w.ana}
        </Label>
      </g>

      <g transform={`${at0(s.bank)} scale(${s.bankScale})`}>
        <Bank name={t.bank}>
          <g transform="translate(-10 -102)">
            <Clerk
              mood={refused ? "flat" : "smile"}
              delay={refused ? 700 : 0}
            />
          </g>
          <Counter owner={w.ana} coins={paid ? 0 : 5} delay={paid ? 900 : 0} />
        </Bank>
      </g>

      <g transform={at0(s.helper)}>
        <Shadow rx={72} />
        <g transform="translate(0 -122)">
          <Helper
            look={reaching || at === 2 ? -5 * way : at === 0 ? 0 : 5 * way}
            mood={at === 4 ? "flat" : at === 1 ? "oh" : "smile"}
            strict={at === 4}
            turn={at === 4 ? -6 * way : 0}
            delay={reaching ? 500 : 0}
          />
        </g>
        <Desk name={t.browser} />
      </g>

      {/* Holds the form from behind, so it can be read. */}
      <g transform={`${at0(s.helper)} scale(${way} 1)`}>
        <Move
          to={[-23, -112]}
          turn={at === 3 || at === 5 || at === 0 ? 24 : 52}
        >
          <HelperArm />
        </Move>
      </g>

      {/* The first form gets the cookie. The second one is the same trick again. */}
      <FormLetter
        lines={t.form}
        to={at === 0 ? hand : at < 3 ? desk : counter}
        show={at >= 1 && at <= 3}
        signed={at >= 2}
        box={at < 2 ? add(shelf, -desk[0], -desk[1]) : undefined}
        mark={paid ? "ok" : undefined}
      />
      <FormLetter
        lines={t.form}
        to={at < 4 ? hand : at === 4 ? desk : counter}
        show={lax}
        delay={at === 4 ? 200 : 0}
        mark={refused ? "no" : undefined}
      />

      {/* The clerk's hands, on the counter or on the form that lies there. */}
      {[-46, 4].map((x) => (
        <circle
          key={x}
          cx={s.bank[0] + x * s.bankScale}
          cy={s.bank[1] - 70 * s.bankScale}
          r={6.5}
          fill={ink.pale}
          stroke={ink.dark}
          strokeWidth={1.6}
        />
      ))}

      <Move
        to={at === 4 ? raised : shelf}
        delay={at === 4 ? 900 : 0}
        ms={450}
        ease={at === 4 ? "pop" : "out"}
      >
        <LockedBox />
        {t.cookie.map((line, i) => (
          <Label key={line} at={[4 * way, i * 13 - 40]} size={12.5} mono>
            {line}
          </Label>
        ))}
        <Move to={[-6 * way, 38]} show={lax} scale={lax ? 1 : 0.94} ms={300}>
          <path d="M-14-11V-20M14-11V-20" stroke={ink.dark} strokeWidth={2} />
          <rect
            x={-50}
            y={-11}
            width={100}
            height={21}
            rx={5}
            fill={ink.dark}
          />
          <Label at={[0, 4]} size={12.5} fill={ink.paper} mono>
            SameSite=Lax
          </Label>
        </Move>
      </Move>

      <g transform={`${at0(s.helper)} scale(${way} 1)`}>
        {/* Down on the box, over to the form, or up and out of reach. */}
        <Move
          to={at === 2 ? [17, -100] : [23, -112]}
          turn={at === 2 ? 30 : at === 4 ? -118 : -36}
          delay={at === 4 ? 900 : at === 2 ? 250 : 0}
          ms={at === 2 ? 650 : 450}
          ease={at === 4 ? "pop" : at === 2 ? "inOut" : "out"}
        >
          <g transform="scale(-1 1)">
            <HelperArm />
          </g>
        </Move>
      </g>

      <Move
        scale={wide && reaching ? 0.8 : 1}
        to={add(s.attacker, wide ? 32 : 36, -64)}
        turn={reaching ? (wide ? 24 : 92) : paid ? (wide ? -48 : -66) : 30}
        show={reaching || paid}
        delay={paid ? 1000 : 0}
      >
        <AttackerArm />
      </Move>

      <Trail
        from={wide ? [274, 128] : [288, 184]}
        to={wide ? [404, 158] : [302, 306]}
        bend={wide ? -26 : -4}
        show={reaching}
        delay={250}
        fill={ink.red}
      />
      <Trail
        from={wide ? [562, 88] : [128, 236]}
        to={wide ? [400, 128] : [286, 200]}
        bend={wide ? 50 : -30}
        show={paid}
        delay={1000}
        fill={ink.gold}
        edge={ink.goldDark}
      />
      <Move
        to={
          at >= 3
            ? add(s.attacker, wide ? 56 : 42, wide ? -120 : -124)
            : add(s.bank, 30, -90)
        }
        show={paid}
        delay={paid ? 1000 : 0}
        ms={900}
        ease="inOut"
      >
        <Money />
      </Move>

      <Move
        to={add(s.helper, wide ? -13 : 0, wide ? -184 : -182)}
        show={at === 4}
        scale={at === 4 ? 1 : 0.94}
        delay={at === 4 ? 650 : 0}
      >
        <Bubble w={108}>
          <g transform="translate(-46 -36)">
            <rect
              width={30}
              height={24}
              rx={4}
              fill={ink.mid}
              stroke={ink.dark}
              strokeWidth={1.6}
            />
            <path d="M1 6H29" stroke={ink.dark} strokeWidth={1.6} />
            <g transform="translate(15 15) scale(.5)">
              <Cat />
            </g>
          </g>
          <Label at={[-6, -17]} size={20}>
            ≠
          </Label>
          <Label at={[27, -19]} size={14}>
            {t.bank}
          </Label>
        </Bubble>
      </Move>
      <Says
        at={add(s.bank, 0, -224 * s.bankScale)}
        show={at === 0 || paid}
        delay={paid ? 700 : 0}
        w={78}
      >
        {w.hello}
      </Says>
      <Says
        at={add(s.bank, 0, -224 * s.bankScale)}
        show={refused}
        delay={refused ? 700 : 0}
        w={114}
      >
        {t.who}
      </Says>
    </>
  )
}

function Says({
  at,
  show,
  delay,
  w,
  children,
}: {
  at: Point
  show: boolean
  delay: number
  w: number
  children: string
}) {
  return (
    <Move
      to={at}
      show={show}
      scale={show ? 1 : 0.94}
      delay={show ? delay : 0}
      ms={300}
    >
      <Bubble w={w}>
        <Label at={[0, -19]} size={14}>
          {children}
        </Label>
      </Bubble>
    </Move>
  )
}

// Ana's living room, the helper's post room and the street with the bank.
const Room = ({ wide }: { wide: boolean }) =>
  wide ? (
    <>
      <rect width={272} height={330} fill={ink.day} />
      <rect y={258} width={272} height={72} fill={ink.floor} />
      <Window x={22} y={42} />
      <ellipse cx={92} cy={282} rx={84} ry={11} fill={ink.mid} />
      <rect x={384} width={160} height={330} fill={ink.mid} />
      <rect x={384} y={258} width={336} height={72} fill={ink.nightLine} />
      <Pigeonholes x={398} y={36} />
      <Street x={542} w={178} h={258} />
      <rect x={538} width={8} height={258} fill={ink.woodDark} />
    </>
  ) : (
    <>
      <rect width={192} height={200} fill={ink.day} />
      <rect y={166} width={192} height={34} fill={ink.floor} />
      <Window x={8} y={8} />
      <rect y={200} width={320} height={248} fill={ink.mid} />
      <g transform="translate(0 204)">
        <Street x={0} w={160} h={210} />
      </g>
      <rect y={412} width={320} height={36} fill={ink.nightLine} />
      <Pigeonholes x={176} y={220} />
      <rect x={149} y={200} width={6} height={208} fill={ink.woodDark} />
      <rect y={197} width={320} height={9} fill={ink.woodDark} />
      {/* The hatch the form drops through. */}
      <rect x={264} y={195} width={50} height={13} fill={ink.nightFloor} />
    </>
  )

const Window = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect
      width={62}
      height={58}
      rx={3}
      fill={ink.paper}
      stroke={ink.line}
      strokeWidth={5}
    />
    <circle cx={44} cy={18} r={8} fill={ink.goldLight} />
    <path d="M2 56V44Q16 28 30 42T60 38V56Z" fill={ink.mid} />
    <path d="M31 2V56M2 29H60" stroke={ink.line} strokeWidth={3} />
  </g>
)

const Pigeonholes = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`} opacity={0.55}>
    <rect width={130} height={64} rx={3} fill={ink.uniform} />
    {[0, 1, 2, 3].flatMap((i) =>
      [0, 1].map((j) => (
        <g
          key={`${i}${j}`}
          transform={`translate(${5 + i * 31} ${5 + j * 29})`}
        >
          <rect width={27} height={25} rx={2} fill={ink.dark} />
          {(i + j) % 3 !== 1 && (
            <path
              d="M4 25V12L21 8V25Z"
              fill={(i + j) % 2 ? ink.soft : ink.line}
            />
          )}
        </g>
      ))
    )}
  </g>
)

function Street({ x, w, h }: { x: number; w: number; h: number }) {
  const id = useId()
  return (
    <g transform={`translate(${x} 0)`}>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor={ink.day} />
        <stop offset="1" stopColor={ink.light} />
      </linearGradient>
      <rect width={w} height={h} fill={`url(#${id})`} />
      <path
        d={`M0 ${h}V${h - 96}H22V${h - 132}H${w - 40}V${h - 170}H${w - 12}V${h - 118}H${w}V${h}Z`}
        fill={ink.mid}
      />
    </g>
  )
}

type Area = { x: number; y: number; w: number; h: number }

const Backstage = ({ area, wide }: { area: Area; wide: boolean }) => {
  const { x, w, h } = area
  const bulb = x + (wide ? 66 : 72)
  const ground = h - (wide ? 72 : 28)
  return (
    <>
      <rect x={x} width={w} height={h} fill={ink.night} />
      <rect
        x={x}
        y={ground}
        width={w}
        height={h - ground}
        fill={ink.nightFloor}
      />
      <Light
        d={`M${bulb} 34 ${bulb - 58} ${ground + 16}H${bulb + 58}Z`}
        strength={0.4}
      />
      <path d={`M${bulb} 0V20`} stroke={ink.nightLine} strokeWidth={2} />
      <circle cx={bulb} cy={27} r={7} fill={ink.light} />
      {/* The brace that keeps the set from falling over. */}
      <path
        d={`M${x - 14} ${wide ? 70 : 40} ${x + 40} ${ground + 12}M${x - 10} ${ground - 66}H${x + 22}`}
        stroke={ink.woodDark}
        strokeWidth={6}
      />
    </>
  )
}

// The light is off back there until someone looks behind the page.
const Dark = ({ area, on, eyes }: { area: Area; on: boolean; eyes: Point }) => (
  <Move to={[0, 0]} show={on}>
    <rect
      x={area.x}
      width={area.w}
      height={area.h}
      fill={ink.nightFloor}
      opacity={0.94}
    />
    <g transform={at0(eyes)}>
      {[-7, 7].map((x) => (
        <g key={x}>
          <circle cx={x} r={3.6} fill={ink.paper} />
          <circle cx={x - 2} r={1.7} fill={ink.dark} />
        </g>
      ))}
    </g>
  </Move>
)

const Crate = () => (
  <>
    <rect
      x={-42}
      y={-44}
      width={84}
      height={44}
      rx={2}
      fill={ink.wood}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <path
      d="M-42-29H42M-42-15H42M-31-44V0M31-44V0"
      stroke={ink.woodDark}
      strokeWidth={1.8}
    />
  </>
)

// The other site: a cheerful page that is only a front, seen from the side.
const StageSet = ({ title }: { title: string }) => (
  <g transform="matrix(.7 -.13 0 1 0 0)">
    <rect
      x={8}
      y={6}
      width={208}
      height={186}
      rx={11}
      fill={ink.dark}
      opacity={0.35}
    />
    <rect x={5} width={206} height={184} rx={11} fill={ink.woodDark} />
    <BrowserWindow w={206} h={184} />
    <Label at={[103, 48]} size={21}>
      {title}
    </Label>
    <g transform="translate(103 98) scale(2.4)">
      <Cat />
      <path
        d="M-1.2 6.2H1.2L0 7.6ZM-9 6-16 5M-9 8-16 9M9 6 16 5M9 8 16 9"
        fill={ink.paper}
        stroke={ink.paper}
        strokeWidth={0.8}
        strokeLinecap="round"
      />
    </g>
    {[ink.shirt, ink.suit, ink.gray].map((fill, i) => (
      <g key={fill} transform={`translate(${45 + i * 58} 157) scale(.85)`}>
        <Cat fill={fill} />
      </g>
    ))}
  </g>
)

const Desk = ({ name }: { name: string }) => (
  <>
    <g stroke={ink.dark} strokeWidth={1.8}>
      <rect x={-72} y={-64} width={144} height={64} rx={4} fill={ink.wood} />
      <rect
        x={-80}
        y={-70}
        width={160}
        height={11}
        rx={3}
        fill={ink.woodLight}
      />
    </g>
    <rect x={-56} y={-30} width={112} height={24} rx={4} fill={ink.paper} />
    <Label at={[0, -13]} size={14}>
      {name}
    </Label>
  </>
)

const Bank = ({ name, children }: { name: string; children: ReactNode }) => (
  <>
    <Shadow rx={90} />
    <g stroke={ink.dark} strokeWidth={1.8} strokeLinejoin="round">
      <rect x={-76} y={-172} width={152} height={172} fill={ink.pale} />
      <rect x={-56} y={-160} width={112} height={150} fill={ink.night} />
    </g>
    <Light d="M-55-159H55V-64H-55Z" strength={0.7} />
    {children}
    <g stroke={ink.dark} strokeWidth={1.8} strokeLinejoin="round">
      {[-66, 66].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <rect x={-9} y={-164} width={18} height={158} fill={ink.paper} />
          <path d="M-3-158V-12M3-158V-12" stroke={ink.line} />
        </g>
      ))}
      <path d="M-86-174 0-218 86-174Z" fill={ink.pale} />
      <rect x={-86} y={-176} width={172} height={12} fill={ink.paper} />
      <rect x={-86} y={-8} width={172} height={9} fill={ink.gray} />
    </g>
    <Label at={[0, -184]} size={16}>
      {name}
    </Label>
  </>
)

// Ana's money lies on the counter, over her name.
const Counter = ({
  owner,
  coins,
  delay,
}: {
  owner: string
  coins: number
  delay: number
}) => (
  <>
    <rect
      x={-56}
      y={-64}
      width={112}
      height={56}
      fill={ink.wood}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    {[0, 1, 2, 3, 4].map((i) => (
      <Move key={i} to={[41, -67 - i * 6]} show={i < coins} delay={delay}>
        <ellipse
          rx={11}
          ry={4.5}
          fill={ink.gold}
          stroke={ink.goldDark}
          strokeWidth={1.6}
        />
      </Move>
    ))}
    <Label at={[41, -44]} size={13} fill={ink.paper}>
      {owner}
    </Label>
  </>
)

const Money = () => (
  <g stroke={ink.goldDark} strokeWidth={1.8} strokeLinejoin="round">
    <path d="M-7-12Q-22 2-18 13-14 20 0 20T18 13Q22 2 7-12Z" fill={ink.gold} />
    <path d="M-10-21Q0-16 10-21L7-12H-7Z" fill={ink.gold} />
    <g fill={ink.goldLight}>
      <ellipse cy={10} rx={9} ry={3.6} />
      <ellipse cy={5} rx={9} ry={3.6} />
      <ellipse rx={9} ry={3.6} />
    </g>
  </g>
)

// The form as a letter. The dashed spot is where the bank looks for a cookie.
function FormLetter({
  lines,
  to,
  show,
  delay = 0,
  signed = false,
  box = [21, 15],
  mark,
}: {
  lines: readonly string[]
  to: Point
  show: boolean
  delay?: number
  signed?: boolean
  box?: Point
  mark?: "ok" | "no"
}) {
  return (
    <Move to={to} show={show} delay={delay} ms={750} ease="inOut">
      <rect
        x={-42}
        y={-31}
        width={84}
        height={62}
        rx={4}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      {lines.map((line, i) => (
        <Label key={line} at={[-35, -16 + i * 14]} size={12.5} anchor="start">
          {line}
        </Label>
      ))}
      <rect
        x={5}
        y={5}
        width={33}
        height={21}
        rx={4}
        fill="none"
        stroke={ink.gray}
        strokeWidth={1.6}
        strokeDasharray="3.5 3.5"
      />
      {/* Who gets the money. */}
      <path
        d="M-34 16H-24M-28 12-24 16-28 20"
        fill="none"
        stroke={ink.dark}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="translate(-9 28) scale(.27)">
        <Attacker name="" mood="flat" />
      </g>
      <Move
        to={box}
        scale={signed ? 0.62 : 1}
        show={signed}
        delay={signed && !mark ? 250 : 0}
        ms={650}
        ease="inOut"
      >
        <LockedBox />
      </Move>
      <Move
        to={[-46, -12]}
        scale={mark ? 1 : 0.9}
        show={!!mark}
        delay={mark ? 800 : 0}
        ease="pop"
        ms={300}
      >
        <circle r={11.5} fill={ink.paper} />
        <Mark ok={mark === "ok"} />
      </Move>
    </Move>
  )
}

export const Csrf = () => (
  <SceneFigure scene={CsrfScene} size={SIZE} text={useUi().figures.csrf} />
)
