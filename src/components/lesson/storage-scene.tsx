import { useWords } from "@/i18n"
import { words } from "./figures/words/auth"
import {
  AnaStanding,
  Arm,
  BurglarMask,
  BurglarStanding,
  Desk,
  Helper,
  HelperArm,
  Label,
  LockedBox,
  Mark,
  Move,
  NamePlate,
  NoKey,
  SceneFigure,
  Shadow,
  TokenKey,
  Window,
  add,
  at0,
  ink,
  type Point,
  type SceneProps,
} from "./auth-world"

// Where to keep a token: the page is a hallway. The key hangs on a hook by the door,
// lies in Ana's hand or sits in the helper's locked box. The script tries all three,
// then the page reloads.

const SIZE = { wide: [720, 330], narrow: [320, 470] } as const
const BAR = 26

// `tries` is where the burglar stands for each place, `reach` where his glove ends.
const wideSpots = {
  scale: 1,
  door: [58, 270],
  hook: [152, 146],
  ana: [304, 276],
  helper: [648, 276],
  box: [566, 186],
  tries: [
    [226, 280],
    [444, 280],
    [462, 280],
  ],
  reach: [
    [160, 198],
    [392, 190],
    [536, 202],
  ],
  signs: [
    [152, 306],
    [352, 306],
    [612, 306],
  ],
} as const
const narrowSpots = {
  scale: 0.92,
  door: null,
  hook: [58, 104],
  ana: [172, 214],
  helper: [246, 432],
  box: [170, 349],
  tries: [
    [126, 218],
    [286, 218],
    [62, 436],
  ],
  reach: [
    [66, 152],
    [244, 150],
    [142, 362],
  ],
  signs: [
    [58, 240],
    [200, 240],
    [218, 453],
  ],
} as const

function StorageScene({ at, wide }: SceneProps) {
  const w = useWords(words).world
  const { storage: t, steal } = useWords(words)
  const s = wide ? wideSpots : narrowSpots
  const reloaded = at === 4
  // Which place the script is at. Before and after that he waits outside.
  const trying = at >= 1 && at <= 3 ? at - 1 : null
  const spot = trying ?? (at === 0 ? 0 : 2)
  // She pulls the key close when the script comes for it.
  const close = at === 2
  const hand = add(
    s.ana,
    (close ? 43 : 56) * s.scale,
    (close ? -120 : -88) * s.scale
  )

  return (
    <>
      <Hall wide={wide} />
      {s.door && <Door at={s.door} eyes={at === 0} />}

      <g transform={at0(s.hook)}>
        <rect
          x={-54}
          y={-20}
          width={108}
          height={26}
          rx={4}
          fill={ink.wood}
          stroke={ink.dark}
          strokeWidth={1.8}
        />
        <Label at={[0, -2]} size={13} fill={ink.paper} mono>
          localStorage
        </Label>
        <path
          d="M0 6V16"
          stroke={ink.dark}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <g transform="translate(0 14) scale(1.25)">
          <TokenKey />
        </g>
      </g>

      <g transform={`${at0(s.ana)} scale(${s.scale})`}>
        <AnaStanding
          right={close ? 140 : 84}
          mood={reloaded ? "oh" : close ? "flat" : "smile"}
          delay={reloaded ? 700 : 0}
        />
      </g>
      <Move to={hand}>
        <Move to={[0, 0]} show={!reloaded}>
          <g transform="translate(2 0) scale(1.25)">
            <TokenKey />
          </g>
        </Move>
        <Move to={[2, 4]} show={reloaded} delay={reloaded ? 600 : 0}>
          <g transform="scale(1.15)">
            <NoKey stroke={ink.dark} />
          </g>
        </Move>
        {/* Her fingers, around the ring. */}
        <path
          d="M-6-1Q0 6 7 0"
          fill="none"
          stroke={ink.dark}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <path
          d="M-6-1Q0 6 7 0"
          fill="none"
          stroke={ink.skin}
          strokeWidth={5.5}
          strokeLinecap="round"
        />
        <Label at={[-9, -18]} size={13} anchor="start" mono>
          {t.variable}
        </Label>
      </Move>

      <g transform={`${at0(s.helper)} scale(${s.scale})`}>
        <Shadow rx={80} x={-20} />
        <g transform="translate(0 -122)">
          <Helper
            look={at === 3 ? -5 : 0}
            strict={at === 3}
            mood={at === 3 ? "flat" : "smile"}
            delay={at === 3 ? 400 : 0}
          />
        </g>
        <g transform="translate(-36 0)">
          <Desk w={wide ? 200 : 206}>
            <g transform="translate(0 -20)">
              <NamePlate>{w.browser}</NamePlate>
            </g>
          </Desk>
        </g>
      </g>
      <g transform={at0(s.box)}>
        <g
          className={
            at === 3
              ? "animate-nudge [animation-delay:700ms] motion-reduce:animate-none"
              : undefined
          }
        >
          <LockedBox />
        </g>
        {t.cookie.map((line, i) => (
          <Label key={line} at={[0, i * 13 - 43]} size={12.5} mono>
            {line}
          </Label>
        ))}
      </g>
      <g transform={`${at0(s.helper)} scale(${s.scale})`}>
        <Move to={[-23, -112]} turn={52}>
          <HelperArm />
        </Move>
        <Move to={[23, -112]} turn={-14}>
          <g transform="scale(-1 1)">
            <HelperArm />
          </g>
        </Move>
      </g>

      {/* The script walks from one place to the next. */}
      <Move
        to={
          trying === null
            ? add(s.tries[spot], at === 0 ? -40 : 0, 0)
            : s.tries[spot]
        }
        show={trying !== null}
        ms={600}
        ease="inOut"
      >
        {/* An arm for each place, so it never changes sides on the way. */}
        {s.reach.map(([x, y], i) => (
          <Move
            key={x}
            to={
              trying === i ? [x - s.tries[i][0], y - s.tries[i][1]] : [0, -76]
            }
            show={trying === i}
            delay={trying === i ? 420 : 0}
            ms={420}
          >
            <g transform={`scale(${i === 2 ? 0.78 : -0.78} 1)`}>
              <Arm />
            </g>
          </Move>
        ))}
        <BurglarStanding
          name={w.script}
          mood={at === 3 ? "sad" : at === 2 ? "flat" : "smile"}
        />
      </Move>
      <Move
        to={add(s.tries[1], 0, -142)}
        show={at === 2}
        scale={at === 2 ? 1 : 0.9}
        delay={at === 2 ? 700 : 0}
        ease="pop"
        ms={300}
      >
        <Label at={[0, 0]} size={24}>
          ?
        </Label>
      </Move>

      <Move
        to={
          at === 0 ? add(s.hook, 0, 14) : add(s.tries[0], 0, wide ? -186 : -182)
        }
        show={at === 1}
        delay={at === 1 ? 760 : 0}
        ms={650}
        ease="inOut"
      >
        <TokenKey />
        <Label
          at={[16, 24]}
          size={12.5}
          anchor="start"
          fill={ink.goldDark}
          mono
        >
          {steal.copy}
        </Label>
      </Move>

      {/* How each place did, against the script and against a reload. */}
      {(["no", "partly", "yes"] as const).map((safe, i) => (
        <g key={safe} transform={at0(s.signs[i])}>
          <Results
            safe={at > i ? (safe === "partly" ? safe : safe === "yes") : null}
            kept={reloaded ? i !== 1 : null}
            delay={at !== i + 1 ? 0 : i === 0 ? 1400 : 800}
          />
        </g>
      ))}

      <Bar wide={wide} reloaded={reloaded} label={t.reload} />
      {reloaded && (
        <rect
          y={BAR}
          width={wide ? 720 : 320}
          height={470}
          fill={ink.paper}
          className="animate-out duration-500 ease-out fill-mode-forwards fade-out motion-reduce:hidden"
        />
      )}
    </>
  )
}

// The page's hallway, and next to it (or under it) the browser's own room.
const Hall = ({ wide }: { wide: boolean }) =>
  wide ? (
    <>
      <rect width={510} height={330} fill={ink.day} />
      <path d="M0 268H510" stroke={ink.line} strokeWidth={8} />
      <rect y={270} width={510} height={60} fill={ink.floor} />
      <rect x={510} width={210} height={330} fill={ink.mid} />
      <rect x={510} y={270} width={210} height={60} fill={ink.nightLine} />
      <rect x={506} width={9} height={270} fill={ink.woodDark} />
      <Window x={326} y={48} />
      <Lamp x={420} />
      <Lamp x={612} />
    </>
  ) : (
    <>
      <rect width={320} height={262} fill={ink.day} />
      <path d="M0 208H320" stroke={ink.line} strokeWidth={6} />
      <rect y={210} width={320} height={52} fill={ink.floor} />
      <rect y={262} width={320} height={208} fill={ink.mid} />
      <rect y={428} width={320} height={42} fill={ink.nightLine} />
      <rect y={258} width={320} height={8} fill={ink.woodDark} />
    </>
  )

const Lamp = ({ x }: { x: number }) => (
  <g transform={`translate(${x} ${BAR})`}>
    <path d="M0 0V16" stroke={ink.dark} strokeWidth={2} />
    <path
      d="M-20 32Q-18 16 0 16T20 32Z"
      fill={ink.chair}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <path d="M-7 33A7 7 0 0 0 7 33Z" fill={ink.light} />
  </g>
)

const Door = ({ at, eyes }: { at: Point; eyes: boolean }) => (
  <g transform={at0(at)}>
    <rect x={-40} y={-178} width={80} height={178} rx={3} fill={ink.woodDark} />
    <rect
      x={-33}
      y={-171}
      width={66}
      height={171}
      rx={2}
      fill={ink.wood}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <rect
      x={-20}
      y={-154}
      width={40}
      height={44}
      rx={3}
      fill={ink.night}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <Move to={[0, -130]} show={eyes}>
      {[-7, 7].map((x) => (
        <g key={x}>
          <circle cx={x} r={3.8} fill={ink.paper} />
          <circle cx={x + 1.8} r={1.8} fill={ink.dark} />
        </g>
      ))}
    </Move>
    <circle cx={23} cy={-82} r={4.5} fill={ink.gray} stroke={ink.dark} />
    <rect x={-44} y={2} width={92} height={9} rx={4} fill={ink.chair} />
  </g>
)

const ReloadIcon = () => (
  <>
    <path
      d="M5.5-3A6.3 6.3 0 1 0 6.2 1.5"
      fill="none"
      stroke={ink.dark}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    <path d="M8.5-7.5V-1H2Z" fill={ink.dark} />
  </>
)

// The top of the browser window. The reload button turns when the page reloads.
const Bar = ({
  wide,
  reloaded,
  label,
}: {
  wide: boolean
  reloaded: boolean
  label: string
}) => (
  <>
    <rect width={wide ? 720 : 320} height={BAR} fill={ink.soft} />
    <path d={`M0 ${BAR}H720`} stroke={ink.line} strokeWidth={1.5} />
    {[16, 27, 38].map((x) => (
      <circle key={x} cx={x} cy={13} r={3.4} fill={ink.line} />
    ))}
    <rect
      x={82}
      y={5}
      width={wide ? 300 : 170}
      height={16}
      rx={8}
      fill={ink.paper}
    />
    {/* Pressed, with its name, so a still picture shows it too. */}
    <Move to={[0, 0]} show={reloaded}>
      <rect x={50} y={2} width={92} height={22} rx={11} fill={ink.gold} />
      <Label at={[79, 17.5]} size={13} anchor="start">
        {label}
      </Label>
    </Move>
    <Move to={[63, 13]} turn={reloaded ? 360 : 0} ms={700} ease="inOut">
      <ReloadIcon />
    </Move>
  </>
)

function Results({
  safe,
  kept,
  delay,
}: {
  safe: boolean | "partly" | null
  kept: boolean | null
  delay: number
}) {
  return (
    <>
      <rect
        x={-52}
        y={-14}
        width={104}
        height={28}
        rx={7}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={1.6}
      />
      <g transform="translate(-36 1) scale(.62)">
        <BurglarMask />
      </g>
      <Slot x={-13} ok={safe} delay={delay} />
      <g transform="translate(13 0)">
        <ReloadIcon />
      </g>
      <Slot x={36} ok={kept} delay={700} />
    </>
  )
}

const Slot = ({
  x,
  ok,
  delay,
}: {
  x: number
  ok: boolean | "partly" | null
  delay: number
}) => (
  <g transform={`translate(${x} 0)`}>
    <circle
      r={8}
      fill="none"
      stroke={ink.gray}
      strokeWidth={1.5}
      strokeDasharray="3 3"
    />
    <Move
      to={[0, 0]}
      show={ok !== null}
      scale={ok === null ? 0.9 : 1}
      delay={ok === null ? 0 : delay}
      ease="pop"
      ms={300}
    >
      <Mark ok={ok ?? false} />
    </Move>
  </g>
)

export const Storage = () => (
  <SceneFigure
    scene={StorageScene}
    size={SIZE}
    text={useWords(words).storage}
  />
)
