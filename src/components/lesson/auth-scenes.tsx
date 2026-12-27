import { useId, type ReactNode } from "react"
import { useUi } from "@/i18n"
import { cn } from "@/lib/utils"
import {
  Ana,
  AnaHead,
  AnaMask,
  AnasPage,
  Arm,
  Attacker,
  BrowserWindow,
  Comment,
  Envelope,
  Label,
  LockedBox,
  Move,
  NoKey,
  Padlock,
  PANEL,
  SceneFigure,
  Storage,
  Tag,
  TokenKey,
  Trail,
  ink,
  lower,
  type SceneProps,
} from "./auth-world"

const WINDOW = { x: 82, y: 12, w: 228, h: 174 }
const STORAGE = [258, 116] as const
const COMMENT = [150, 152] as const
const ATTACKER = [278, PANEL.low] as const

// Ana's half: she sits at her browser, which holds the page and the token.
function AnasHalf({
  page,
  storage,
  children,
}: {
  page: ReactNode
  storage: ReactNode
  children?: ReactNode
}) {
  const t = useUi().figures.world
  return (
    <>
      <rect width={PANEL.w} height={PANEL.top} fill={ink.day} />
      <g transform={`translate(${WINDOW.x} ${WINDOW.y})`}>
        <BrowserWindow w={WINDOW.w} h={WINDOW.h}>
          {page}
        </BrowserWindow>
      </g>
      <g transform={`translate(${STORAGE.join(" ")})`}>{storage}</g>
      {children}
      <g transform={`translate(44 ${PANEL.top})`}>
        <Ana name={t.ana} />
      </g>
    </>
  )
}

// The other end: under Ana, or to her right and a bit taller.
const Half = ({ wide, children }: { wide: boolean; children: ReactNode }) => (
  <g transform={`translate(${lower(wide, [0, 0]).join(" ")})`}>{children}</g>
)

// The burglar's arm, out from behind his shoulder.
function Reach({ to, delay = 0 }: { to: number | null; delay?: number }) {
  const clip = useId()
  return (
    <>
      <clipPath id={clip}>
        <rect x={196} y={90} width={120} height={60} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <Move to={[to ?? 190, 121]} ms={420} delay={delay}>
          <Arm />
        </Move>
      </g>
    </>
  )
}

// Theft: a comment brings a burglar in, he copies the key, the attacker becomes Ana.
function StealScene({ at, wide }: SceneProps) {
  const w = useUi().figures.world
  const t = useUi().figures.steal
  const low = (x: number, y: number) => lower(wide, [x, y])
  const hook = [STORAGE[0], STORAGE[1] - 18] as const
  const caught = low(278, 4)
  const sender = low(wide ? 60 : 130, wide ? 141 : 34)

  return (
    <>
      <AnasHalf
        page={<AnasPage hello={w.hello} />}
        storage={
          <Storage name={["localStorage"]} token="token">
            <path
              d="M0-26V-16"
              stroke={ink.dark}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <g transform="translate(0 -18)">
              <TokenKey />
            </g>
          </Storage>
        }
      />
      <Half wide={wide}>
        <rect
          y={wide ? -40 : 0}
          width={PANEL.w}
          height={PANEL.top}
          fill={ink.night}
        />
        <g transform="translate(12 36)">
          <BrowserWindow w={228} h={112} night>
            <g transform="translate(114 56)">
              <Padlock fill={ink.nightText} />
            </g>
            <Label at={[114, 90]} fill={ink.nightText}>
              {t.logIn}
            </Label>
          </BrowserWindow>
        </g>
        <Move to={[12, 36]} show={at >= 4} delay={at === 4 ? 420 : 0}>
          <BrowserWindow w={228} h={112}>
            <AnasPage hello={w.hello} />
          </BrowserWindow>
        </Move>
        <g transform={`translate(${ATTACKER.join(" ")})`}>
          <Attacker name={w.attacker} mood={at >= 3 ? "smile" : "flat"} />
        </g>
        <Move
          to={[ATTACKER[0] - 2, at >= 4 ? 102 : 150]}
          turn={at >= 4 ? -8 : 0}
          show={at >= 4}
          delay={at === 4 ? 640 : 0}
          ease="pop"
          ms={450}
        >
          <AnaMask />
        </Move>
      </Half>

      <Trail
        from={wide ? [330, 181] : sender}
        to={wide ? [216, 181] : [118, 186]}
        show={at === 1}
        fill={ink.red}
      />
      <Move
        to={at >= 1 ? COMMENT : sender}
        scale={at >= 1 ? 1 : 0.6}
        show={at >= 1}
        ms={800}
        ease="inOut"
      >
        <Comment
          text={w.comment}
          script={w.script}
          burglar={at === 0 ? "hidden" : at === 1 ? "peek" : "out"}
          delay={at === 1 ? 640 : 0}
          open={at >= 2}
        />
      </Move>
      <Reach to={at === 3 ? 256 : null} />

      <Trail
        from={[hook[0] + 24, hook[1] + 30]}
        to={wide ? [caught[0] - 78, caught[1] + 20] : [282, caught[1] - 8]}
        bend={wide ? -24 : 0}
        show={at === 3}
        delay={500}
        fill={ink.gold}
        edge={ink.goldDark}
      />
      <Move
        to={at >= 4 ? low(210, 70) : at === 3 ? caught : hook}
        show={at >= 3}
        delay={at === 3 ? 420 : 0}
        ms={at === 4 ? 600 : 900}
        ease="inOut"
      >
        <TokenKey />
        {/* Named once it's out, so the word never lies on the burglar's arm. */}
        <Move to={[0, 0]} show={at >= 3} delay={at === 3 ? 1000 : 0}>
          <Label
            at={[-15, 24]}
            size={11.5}
            anchor="end"
            fill={at >= 4 ? ink.goldDark : ink.goldLight}
            recolorAfter={at === 4 ? 420 : 0}
            mono
          >
            {t.copy}
          </Label>
        </Move>
      </Move>
    </>
  )
}

const SERVER = { x: 22, y: 38, w: 176, h: 112 }

// HttpOnly: the same burglar and a locked box. He can't copy the key, only use the
// box while the page is open.
function HttpOnlyScene({ at, wide }: SceneProps) {
  const w = useUi().figures.world
  const t = useUi().figures.httpOnly
  const low = (x: number, y: number) => lower(wide, [x, y])
  const closed = at >= 4
  // The request waits outside the page, then slips into the server.
  const outside = low(wide ? 36 : 128, wide ? 0 : 18)
  const inside = low(60, 101)
  const post = at >= 3 ? inside : at === 2 ? outside : COMMENT
  const sent = at >= 2

  return (
    <>
      <AnasHalf
        page={
          <>
            <Move to={[0, 0]} show={!closed}>
              <AnasPage hello={w.hello} photoGone={at >= 3} />
            </Move>
            <Move to={[66, 92]} show={closed} delay={closed ? 260 : 0}>
              <rect
                x={-55}
                y={-54}
                width={108}
                height={114}
                rx={9}
                fill="none"
                stroke={ink.line}
                strokeWidth={1.8}
                strokeDasharray="5 5"
              />
              {t.closed.map((line, i) => (
                <Label key={line} at={[-1, i * 16]}>
                  {line}
                </Label>
              ))}
            </Move>
          </>
        }
        storage={
          <Storage name={t.cookie} token="token">
            <g transform="translate(0 10)">
              <g
                className={cn(
                  at === 1 &&
                    "animate-nudge [animation-delay:240ms] motion-reduce:animate-none"
                )}
              >
                <LockedBox />
              </g>
            </g>
          </Storage>
        }
      />
      <Half wide={wide}>
        <rect
          y={wide ? -40 : 0}
          width={220}
          height={PANEL.top}
          fill={ink.mid}
        />
        <rect
          x={220}
          y={wide ? -40 : 0}
          width={PANEL.w - 220}
          height={PANEL.top}
          fill={ink.night}
        />
        <Server
          name={t.server}
          yes={at >= 3}
          delay={at === 3 ? 480 : 0}
          says={t.yes}
        />
        <g transform={`translate(${ATTACKER.join(" ")})`}>
          <Attacker name={w.attacker} mood={closed ? "sad" : "flat"} />
        </g>
        <Move
          to={[ATTACKER[0], closed ? 10 : 18]}
          show={closed}
          delay={closed ? 420 : 0}
        >
          <g transform="translate(26 0)">
            <NoKey />
          </g>
          {t.noCopy.map((line, i) => (
            <Label
              key={line}
              at={[12, 20 + i * 14]}
              size={11.5}
              anchor="end"
              fill={ink.nightText}
            >
              {line}
            </Label>
          ))}
        </Move>
      </Half>

      <Move
        to={closed ? [COMMENT[0], COMMENT[1] + 14] : COMMENT}
        show={!closed}
      >
        <Comment
          text={w.comment}
          script={w.script}
          burglar={closed ? "hidden" : "out"}
          mood={at === 1 ? "sad" : at === 3 ? "smile" : "flat"}
          open
        />
      </Move>
      <Reach to={at === 1 ? 228 : null} />
      <Move
        to={[222, 98]}
        scale={at === 1 ? 1 : 0.8}
        show={at === 1}
        delay={at === 1 ? 300 : 0}
        ease="pop"
      >
        <circle r={10} fill={ink.red} />
        <path
          d="M-4-4 4 4M4-4-4 4"
          stroke={ink.paper}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      </Move>

      <Trail
        from={wide ? [206, 52] : [140, 184]}
        to={wide ? [320, 42] : [132, 198]}
        show={at === 2}
        fill={ink.red}
      />
      <Move to={wide ? [240, 49] : [141, 186]} show={at === 2}>
        <Tag fill={ink.red}>{w.script}</Tag>
      </Move>
      <Trail
        from={wide ? [294, 104] : [226, 152]}
        to={wide ? [368, 62] : [180, 216]}
        show={at === 2}
        delay={420}
        fill={ink.teal}
      />
      <Move
        to={wide ? [317, 89] : [204, 186]}
        show={at === 2}
        delay={at === 2 ? 420 : 0}
      >
        <Tag fill={ink.teal}>{t.browser}</Tag>
      </Move>
      <Move
        to={post}
        scale={at < 2 ? 0.6 : 1}
        show={sent}
        ms={700}
        ease="inOut"
      >
        <Envelope />
        <Move to={[0, 0]} show={at === 2} delay={at === 2 ? 480 : 0}>
          {t.request.map((line, i) => (
            <Label
              key={line}
              at={[wide ? 50 : -31, i * 14]}
              size={11.5}
              anchor={wide ? "start" : "end"}
              mono
            >
              {line}
            </Label>
          ))}
        </Move>
      </Move>
      <Move
        to={
          at < 2 ? [STORAGE[0], STORAGE[1] + 10] : [post[0] + 25, post[1] + 6]
        }
        scale={at < 2 ? 1 : 0.6}
        show={sent}
        delay={at === 2 ? 520 : 0}
        ms={700}
        ease="inOut"
      >
        <LockedBox />
      </Move>
    </>
  )
}

// The site's server, a machine with a slot for requests and a screen that answers.
const Server = ({
  name,
  yes,
  delay,
  says,
}: {
  name: string
  yes: boolean
  delay: number
  says: string
}) => (
  <g transform={`translate(${SERVER.x} ${SERVER.y})`}>
    <rect width={SERVER.w} height={SERVER.h} rx={10} fill={ink.dark} />
    <Label at={[14, 21]} anchor="start" fill={ink.nightText}>
      {name}
    </Label>
    {[150, 160].map((x) => (
      <circle key={x} cx={x} cy={17} r={3} fill={ink.gold} />
    ))}
    <rect
      x={10}
      y={32}
      width={78}
      height={68}
      rx={6}
      fill={ink.nightBar}
      stroke={ink.nightLine}
      strokeWidth={1.5}
    />
    <rect x={94} y={32} width={72} height={68} rx={6} fill={ink.nightWindow} />
    <Label at={[130, 71]} size={16} fill={ink.nightText}>
      {yes ? "" : "···"}
    </Label>
    <Move to={[94, 32]} show={yes} delay={delay}>
      <rect width={72} height={68} rx={6} fill={ink.paper} />
      <g transform="translate(28 32) scale(.62)">
        <AnaHead />
      </g>
      <circle cx={54} cy={28} r={9} fill={ink.green} />
      <path
        d="M50 28 53 31 58 25"
        fill="none"
        stroke={ink.paper}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Label at={[36, 60]} size={12}>
        {says}
      </Label>
    </Move>
  </g>
)

export const Steal = () => (
  <SceneFigure scene={StealScene} text={useUi().figures.steal} />
)

export const HttpOnly = () => (
  <SceneFigure scene={HttpOnlyScene} text={useUi().figures.httpOnly} />
)
