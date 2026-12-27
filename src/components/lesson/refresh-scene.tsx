import { useWords } from "@/i18n"
import { words } from "./figures/words/auth"
import {
  AnaHead,
  AnaStanding,
  Attacker,
  AttackerArm,
  Bubble,
  Clerk,
  Desk,
  Label,
  Light,
  Mark,
  Move,
  SceneFigure,
  Shadow,
  TokenKey,
  Trail,
  Window,
  add,
  at0,
  ink,
  type Point,
  type SceneProps,
} from "./auth-world"

// Refresh tokens: a front desk. Ana has a pass that runs out and a card that gets her
// a new one. The desk swaps the card too, so a copy of the old one gives a thief away.

const SIZE = { wide: [720, 330], narrow: [320, 470] } as const

// How long ago Ana logged in, at each step. A pass lasts 15 minutes.
const MINUTES = [0, 0, 15, 15, 25, 25]

const wideSpots = {
  scale: 1,
  clock: [52, 66],
  // Ana walks up to the desk to get a new pass, and stays there.
  ana: [
    [126, 284],
    [246, 284],
  ],
  desk: [452, 276],
  night: { x: 570, y: 0, w: 150, h: 330 },
  // The thief waits outside, then walks up to the desk.
  thief: [
    [664, 284],
    [648, 284],
  ],
} as const
const narrowSpots = {
  scale: 0.88,
  clock: [38, 40],
  ana: [
    [94, 440],
    [94, 440],
  ],
  desk: [166, 214],
  night: { x: 190, y: 226, w: 130, h: 244 },
  thief: [
    [277, 440],
    [277, 440],
  ],
} as const

function RefreshScene({ at, wide }: SceneProps) {
  const w = useWords(words).world
  const t = useWords(words).refresh
  const s = wide ? wideSpots : narrowSpots
  const swapped = at >= 3
  const caught = at === 5
  const ana = s.ana[swapped ? 1 : 0]
  const thief = s.thief[at >= 4 ? 1 : 0]

  // What Ana holds, one thing in each hand.
  const inLeft = add(ana, -70 * s.scale, -98 * s.scale)
  const inRight = add(ana, 70 * s.scale, -98 * s.scale)
  const copy = add(thief, -72 * s.scale, -104 * s.scale)
  const clerk = add(s.desk, -14, -92)
  const rack = add(s.desk, 44, -30)
  const swap = at === 3

  return (
    <>
      <Lobby wide={wide} />
      <Clock at={s.clock} minutes={MINUTES[at]} label={t.later} below={!wide} />

      <g transform={at0(s.desk)}>
        <Label at={[0, wide ? -170 : -158]} size={16}>
          {t.desk}
        </Label>
        <Shadow rx={104} />
        <g transform="translate(-14 -102)">
          <Clerk mood={caught ? "flat" : "smile"} delay={caught ? 300 : 0} />
        </g>
        <Desk w={188}>
          <rect
            x={-86}
            y={-54}
            width={172}
            height={48}
            rx={4}
            fill={ink.woodDark}
          />
          {t.used.map((line, i) => (
            <Label
              key={line}
              at={[-40, -33 + i * 15]}
              size={13}
              fill={ink.paper}
            >
              {line}
            </Label>
          ))}
          <rect
            x={13}
            y={-51}
            width={62}
            height={42}
            rx={5}
            fill="none"
            stroke={ink.woodLight}
            strokeWidth={1.6}
            strokeDasharray="4 4"
          />
        </Desk>
        <Alarm on={caught} />
      </g>

      <Night area={s.night} wide={wide} />
      <Move to={thief} ms={600} ease="inOut">
        <g transform={`scale(${s.scale})`}>
          <Shadow rx={44} />
          <path
            d="M-38-80C-44-50-46-20-46 0H46C46-20 44-50 38-80Z"
            fill={ink.dark}
            stroke={ink.nightLine}
            strokeWidth={1.5}
          />
          <g transform="translate(0 -78)">
            <Attacker
              name={t.thief}
              mood={caught ? "sad" : at === 1 || at === 4 ? "smile" : "flat"}
              delay={caught ? 700 : at === 1 ? 900 : 0}
            />
          </g>
        </g>
      </Move>

      <Move to={ana} ms={600} ease="inOut">
        <g transform={`scale(${s.scale})`}>
          <AnaStanding
            left={80}
            right={80}
            mood={caught ? "sad" : at === 2 ? "oh" : "smile"}
            delay={caught ? 1000 : at === 2 ? 900 : 0}
          />
          <Label at={[0, 24]} size={14}>
            {w.ana}
          </Label>
        </g>
      </Move>

      {/* The first pass runs out, the second one comes with the new card. */}
      <Move scale={s.scale} to={inLeft} show={at <= 2} ms={600} ease="inOut">
        <Pass left={1} />
        <Move to={[0, 0]} show={at >= 2} delay={at === 2 ? 800 : 0}>
          <Pass left={0} />
        </Move>
      </Move>
      <Move
        scale={s.scale}
        to={swapped ? inLeft : clerk}
        show={swapped}
        delay={swap ? 900 : 0}
        ms={650}
        ease="inOut"
      >
        <Pass left={1} />
        <Move to={[0, 0]} show={at >= 4} delay={at === 4 ? 800 : 0}>
          <Pass left={1 / 3} />
        </Move>
      </Move>
      <Move
        scale={s.scale}
        to={swapped ? inRight : clerk}
        show={swapped}
        delay={swap ? 1100 : 0}
        ms={650}
        ease="inOut"
      >
        <Card kind="new" />
        <Cross show={caught} delay={1000} />
      </Move>
      {/* The old card walks along with Ana, then stays at the desk with a hole in it. */}
      <Move to={inRight} ms={600} ease="inOut">
        <Move
          scale={s.scale}
          to={swapped ? add(rack, -inRight[0], -inRight[1]) : [0, 0]}
          delay={swap ? 500 : 0}
          ms={650}
          ease="inOut"
        >
          <Card kind="old" />
          {/* The same card twice is what sets off the alarm. */}
          <Move to={[0, 0]} show={caught} delay={caught ? 300 : 0}>
            <rect
              x={-34}
              y={-24}
              width={68}
              height={48}
              rx={8}
              fill="none"
              stroke={ink.red}
              strokeWidth={4}
            />
          </Move>
          <Move to={[0, -11]} show={swapped} delay={swap ? 1100 : 0}>
            <circle
              r={5}
              fill={ink.woodDark}
              stroke={ink.dark}
              strokeWidth={1.4}
            />
          </Move>
        </Move>
      </Move>

      {(
        [
          [inLeft, t.access],
          [inRight, t.refresh],
        ] as const
      ).map(([to, lines], i) => (
        <Move key={i} to={to} ms={600} ease="inOut">
          {lines.map((line, j) => (
            <Label key={line} at={[0, j * 13 - 40]} size={12.5} mono>
              {line}
            </Label>
          ))}
        </Move>
      ))}

      {/* The thief's copy of the first card. */}
      <Move
        scale={s.scale}
        to={at >= 1 ? copy : inRight}
        show={at >= 1}
        delay={at === 1 ? 200 : 0}
        ms={at === 1 ? 900 : 600}
        ease="inOut"
      >
        <Card kind="old" />
        <rect
          x={-31}
          y={-42}
          width={62}
          height={19}
          rx={5}
          fill={ink.dark}
          stroke={ink.nightLine}
        />
        <Label at={[0, -28.5]} size={12.5} fill={ink.paper} mono>
          {t.copy}
        </Label>
        <Cross show={caught} delay={600} />
      </Move>
      <Move
        to={add(thief, -30 * s.scale, -100 * s.scale)}
        show={at >= 1}
        delay={at === 1 ? 600 : 0}
        ms={600}
        ease="inOut"
      >
        <g transform={`scale(${-0.66 * s.scale} ${0.66 * s.scale}) rotate(24)`}>
          <AttackerArm />
        </g>
      </Move>

      <Trail
        from={wide ? [226, 150] : [166, 384]}
        to={wide ? [572, 138] : [210, 382]}
        bend={wide ? -104 : 14}
        show={at === 1}
        delay={150}
        fill={ink.red}
      />
      <Trail
        from={wide ? [540, 170] : [212, 300]}
        to={wide ? [474, 172] : [212, 222]}
        bend={0}
        show={at === 4}
        delay={at === 4 ? 500 : 0}
        fill={ink.red}
      />

      <Says at={add(s.desk, -14, -146)} show={swap} delay={1300} w={176}>
        {t.fresh}
      </Says>
      <Says at={add(s.desk, -14, -146)} show={caught} delay={300} w={148}>
        {t.twice}
      </Says>
    </>
  )
}

const Says = ({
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
}) => (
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

const Cross = ({ show, delay }: { show: boolean; delay: number }) => (
  <Move
    to={[0, 0]}
    show={show}
    scale={show ? 1.5 : 1.35}
    delay={show ? delay : 0}
    ease="pop"
    ms={300}
  >
    <circle r={11.5} fill={ink.paper} />
    <Mark ok={false} />
  </Move>
)

// The access token: a paper pass with a clock that runs down.
function Pass({ left }: { left: number }) {
  const out = left === 0
  const angle = left * 2 * Math.PI
  const end = `${11 * Math.sin(angle)} ${-11 * Math.cos(angle)}`
  return (
    <>
      <path
        d="M-30-20H30V-6A6 6 0 0 0 30 6V20H-30V6A6 6 0 0 0-30-6Z"
        fill={out ? ink.gray : ink.paper}
        stroke={ink.dark}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <g transform="translate(-8 0)">
        <circle r={11} fill={ink.soft} stroke={ink.dark} strokeWidth={1.6} />
        {left === 1 ? (
          <circle r={11} fill={ink.green} stroke={ink.dark} strokeWidth={1.6} />
        ) : (
          !out && <path d={`M0 0V-11A11 11 0 ${0} 1 ${end}Z`} fill={ink.red} />
        )}
        <path
          d="M0-7V0L4 3"
          fill="none"
          stroke={left === 1 ? ink.paper : ink.dark}
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g transform="translate(16 -10) scale(.5)">
        <TokenKey />
      </g>
      {out && (
        <path
          d="M-26 16 26-16"
          stroke={ink.red}
          strokeWidth={4}
          strokeLinecap="round"
        />
      )}
    </>
  )
}

// The refresh token: a card with Ana's face. The new one looks different.
const Card = ({ kind }: { kind: "old" | "new" }) => (
  <>
    <rect
      x={-30}
      y={-20}
      width={60}
      height={40}
      rx={5}
      fill={kind === "old" ? ink.chair : ink.shirt}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    {kind === "old" ? (
      <path
        d="M-29 13H29M-29 17H29"
        stroke={ink.paper}
        strokeWidth={2}
        strokeDasharray="5 3"
      />
    ) : (
      <path d="M-29 10H29V15Q29 19 25 19H-25Q-29 19-29 15Z" fill={ink.gold} />
    )}
    <g transform="translate(-14 -1) scale(.42)">
      <AnaHead />
    </g>
    <g transform="translate(12 -15) scale(.5)">
      <TokenKey />
    </g>
  </>
)

const Lobby = ({ wide }: { wide: boolean }) =>
  wide ? (
    <>
      <rect width={570} height={330} fill={ink.day} />
      <path d="M0 256H570" stroke={ink.line} strokeWidth={7} />
      <rect y={258} width={570} height={72} fill={ink.floor} />
      <path
        d="M340 64H564V256H340Z"
        fill={ink.mid}
        stroke={ink.line}
        strokeWidth={3}
      />
      <ellipse cx={190} cy={292} rx={172} ry={15} fill={ink.mid} />
      <Window x={214} y={44} />
    </>
  ) : (
    <>
      <rect width={320} height={470} fill={ink.day} />
      <path d="M72 16H260V206H72Z" fill={ink.mid} />
      <path d="M0 204H320" stroke={ink.line} strokeWidth={6} />
      <rect y={206} width={320} height={264} fill={ink.floor} />
      <ellipse cx={92} cy={448} rx={88} ry={14} fill={ink.mid} />
      <Plant x={292} y={212} />
    </>
  )

const Plant = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d="M0-20Q-22-40-14-64 0-50 0-24 2-58 18-72 24-46 0-20Z"
      fill={ink.uniform}
    />
    <path d="M-11-22H11L8 0H-8Z" fill={ink.shirt} stroke={ink.dark} />
  </g>
)

const Clock = ({
  at,
  minutes,
  label,
  below,
}: {
  at: Point
  minutes: number
  label: (minutes: number) => string
  below: boolean
}) => (
  <g transform={at0(at)}>
    <circle r={26} fill={ink.paper} stroke={ink.dark} strokeWidth={2.4} />
    <path
      d="M0-22V-18M0 22V18M22 0H18M-22 0H-18"
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path
      d="M0 0-8-9"
      stroke={ink.dark}
      strokeWidth={3.4}
      strokeLinecap="round"
    />

    <Move to={[0, 0]} turn={minutes * 6} ms={900} ease="inOut">
      <path
        d="M0 0V-17"
        stroke={ink.red}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
    </Move>
    <circle r={3} fill={ink.dark} />
    <Move
      to={below ? [0, 44] : [34, 5]}
      show={minutes > 0}
      delay={minutes === 15 ? 500 : 0}
    >
      <Label at={[0, 0]} size={14} anchor={below ? "middle" : "start"}>
        {label(minutes || 15)}
      </Label>
    </Move>
  </g>
)

const Night = ({
  area: { x, y, w, h },
  wide,
}: {
  area: { x: number; y: number; w: number; h: number }
  wide: boolean
}) => (
  <>
    <rect x={x} y={y} width={w} height={h} fill={ink.night} />
    <rect
      x={x}
      y={y + h - (wide ? 72 : 44)}
      width={w}
      height={wide ? 72 : 44}
      fill={ink.nightFloor}
    />
    <Light
      d={`M${x + w * 0.62} ${y + 18}L${x + 14} ${y + h - 30}H${x + w - 4}Z`}
      strength={0.3}
    />
    <circle cx={x + w * 0.62} cy={y + 16} r={6} fill={ink.light} />
    <rect x={x - 4} y={y} width={8} height={h} fill={ink.woodDark} />
  </>
)

// The lamp on the desk, with beams when it's on, so it isn't only a color.
const Alarm = ({ on }: { on: boolean }) => (
  <g transform="translate(66 -70)">
    <Move to={[0, 0]} show={on} delay={on ? 300 : 0}>
      <circle cy={-10} r={24} fill={ink.red} opacity={0.22} />
      <path
        d="M-15-20-24-26M0-26V-37M15-20 24-26M-18-8H-28M18-8H28"
        stroke={ink.red}
        strokeWidth={3.2}
        strokeLinecap="round"
      />
    </Move>
    <path
      d="M-10-3V-10A10 10 0 0 1 10-10V-3Z"
      fill={ink.red}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <rect x={-14} y={-4} width={28} height={6} rx={2} fill={ink.dark} />
  </g>
)

export const Refresh = () => (
  <SceneFigure
    scene={RefreshScene}
    size={SIZE}
    text={useWords(words).refresh}
  />
)
