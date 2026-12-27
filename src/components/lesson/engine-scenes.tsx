import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/program"
import {
  ANA,
  Bowl,
  BUDI,
  COOK,
  COURIER,
  House,
  ink,
  Person,
  Says,
  Stall,
  Street,
} from "./program-world"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The JavaScript Advanced scenes: what happens inside while code runs. They play on
// the same street as the ones in program-scenes.tsx.

// Someone in line looks at the stall.
const facing = (left: boolean) => ({
  ...COURIER,
  cut: left ? ("cap-left" as const) : COURIER.cut,
})

const at0 = ([x, y]: Point) => `translate(${x} ${y})`

// --- One cook ---

// A round alarm clock, for a timer that went off.
const Alarm = () => (
  <g transform="translate(0 -11)">
    <path
      d="M-8-11L-13-15M8-11L13-15M-6 11L-9 15M6 11L9 15"
      stroke={ink.dark}
      strokeWidth={3}
      strokeLinecap="round"
    />
    <circle r={13} fill={ink.paper} stroke={ink.dark} strokeWidth={3} />
    <path
      d="M0-7V0L5 3"
      fill="none"
      stroke={ink.red}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
)

// The arrow of a mouse, for a click.
const Pointer = () => (
  <path
    d="M-6-26V0L0-5L4 5L9 3L5-7H13Z"
    fill={ink.paper}
    stroke={ink.dark}
    strokeWidth={2}
    strokeLinejoin="round"
  />
)

// The order in his hands: plates to fill, one after the other.
const Plates = ({ left }: { left: number }) => (
  <>
    {Array.from({ length: 7 }, (_, i) => (
      <Move key={i} to={[0, -5 - i * 7]} show={i < left}>
        <ellipse
          rx={21}
          ry={5}
          fill={i % 2 ? ink.shade : ink.paper}
          stroke={ink.dark}
          strokeWidth={1.6}
        />
      </Move>
    ))}
  </>
)

// A paper on the front of the counter that says what he's working on.
const Tag = ({ children }: { children: string }) => (
  <>
    <rect
      x={-29}
      y={-11}
      width={58}
      height={22}
      rx={2.5}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <Label at={[0, 4.5]} size={13} fill={ink.dark} mono>
      {children}
    </Label>
  </>
)

const Name = ({ children }: { children: string }) => (
  <Label at={[0, 18]} size={13} fill={ink.dark} mono>
    {children}
  </Label>
)

function OneCookScene({ at, wide }: SceneProps) {
  const floor = wide ? 190 : 172
  const near = wide ? 222 : 262
  const stall: Point = wide ? [130, floor + 8] : [96, floor + 6]
  const front: Point = wide ? [290, near] : [196, near]
  const second: Point = wide ? [390, near] : [276, near]
  const gone: Point = wide ? [560, near] : [44, near]
  const busy = at < 3
  const timer = at < 3 ? front : gone
  const click = at < 3 ? second : front

  return (
    <>
      <Street
        w={wide ? 640 : 320}
        h={wide ? 252 : 290}
        floor={floor}
        sun={0.82}
      />
      <g transform={at0(stall)}>
        <Stall
          behind={
            <>
              {/* The clock on his wall shows how long it takes. */}
              <g transform="translate(-52 -88)">
                <circle
                  r={15}
                  fill={ink.paper}
                  stroke={ink.dark}
                  strokeWidth={2.4}
                />
                <path
                  d="M0-11V-8M11 0H8M0 11V8M-11 0H-8"
                  stroke={ink.dark}
                  strokeWidth={1.6}
                />
                <Move to={[0, 0]} turn={[0, 60, 270, 300, 330][at]} ms={900}>
                  <path
                    d="M0 2V-9"
                    stroke={ink.red}
                    strokeWidth={2.6}
                    strokeLinecap="round"
                  />
                </Move>
              </g>
              <Move to={[-4, -20]}>
                <Person
                  look={COOK}
                  eyes={1}
                  mood={at > 2 ? "happy" : "calm"}
                  right={busy ? -62 : -80}
                  left={at > 2 ? 20 : 8}
                />
              </Move>
            </>
          }
        >
          <g transform="translate(44 -46)">
            <Plates left={[7, 6, 2, 0, 0][at]} />
          </g>
          <Move to={[40, -18]} show={busy}>
            <Tag>loop</Tag>
          </Move>
        </Stall>
      </g>
      <Move
        to={at ? timer : [timer[0] + 60, timer[1]]}
        show={at > 0}
        ms={at === 3 ? 900 : 600}
        delay={at === 3 ? 500 : 0}
      >
        <Person
          look={facing(at < 3)}
          eyes={at > 2 ? 0.5 : -1}
          mood={at === 2 ? "sad" : at > 2 ? "happy" : "calm"}
          left={at > 2 ? 8 : 95}
          right={at > 2 ? -80 : -8}
          inLeft={
            <Move to={[0, 0]} show={at < 3}>
              <Alarm />
            </Move>
          }
          inRight={
            <Move to={[0, 0]} show={at > 2} delay={at === 3 ? 200 : 0}>
              <Bowl />
            </Move>
          }
        />
        <Name>timer</Name>
      </Move>
      <Move
        to={at ? click : [click[0] + 40, click[1]]}
        show={at > 0}
        ms={600}
        delay={at === 1 ? 350 : at === 3 ? 1100 : 0}
      >
        <Person
          look={ANA}
          eyes={-1}
          mood={at === 2 ? "sad" : at === 4 ? "happy" : "calm"}
          left={at === 4 ? 8 : 95}
          right={at === 4 ? -80 : -8}
          inLeft={
            <Move to={[0, 0]} show={at < 4}>
              <Pointer />
            </Move>
          }
          inRight={
            <Move to={[0, 0]} show={at === 4}>
              <Bowl />
            </Move>
          }
        />
        <Name>click</Name>
      </Move>
    </>
  )
}

// --- Notes ---

// A note he sticks on his own board.
const Sticky = ({ children }: { children: string }) => (
  <>
    <path d="M-29-10H29V7L25 11H-29Z" fill={ink.yellow} />
    <path d="M29 7H25V11Z" fill={ink.edge} />
    <Label at={[0, 4.5]} size={12.5} fill={ink.dark} mono>
      {children}
    </Label>
  </>
)

// The board that shows what got printed, in order.
const Printed = ({ lines, shown }: { lines: string[]; shown: number }) => (
  <>
    <path
      d="M-34 0L-28-20M34 0L28-20"
      stroke={ink.roof}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <rect
      x={-42}
      y={-116}
      width={84}
      height={106}
      rx={5}
      fill={ink.dark}
      stroke={ink.roof}
      strokeWidth={4}
    />
    <path d="M-42-94H42" stroke={ink.roof} strokeWidth={2} />
    <Label at={[0, -101]} size={13} fill={ink.yellow} mono>
      console
    </Label>
    {lines.map((line, i) => (
      <Move
        key={line}
        to={[0, -77 + i * 18]}
        show={i < shown}
        delay={i === shown - 1 ? 700 : 0}
      >
        <Label at={[-33, 0]} size={13.5} fill={ink.paper} anchor="start" mono>
          {line}
        </Label>
      </Move>
    ))}
  </>
)

function NotesScene({ at, wide }: SceneProps) {
  const floor = wide ? 190 : 172
  const near = wide ? 222 : 276
  const stall: Point = wide ? [236, floor + 8] : [96, floor + 6]
  const chalk: Point = wide ? [68, near + 10] : [54, near + 27]
  const front: Point = wide ? [400, near] : [170, near]
  const gone: Point = wide ? [560, near] : [250, near]
  // Where a note hangs, and where he works on it.
  const board: Point = [stall[0] - 41, stall[1] - 87]
  const hands: Point = [stall[0] + 44, stall[1] - 18]
  const done = at === 5

  return (
    <>
      <Street
        w={wide ? 640 : 320}
        h={wide ? 252 : 310}
        floor={floor}
        sun={0.82}
      />
      <g transform={at0(stall)}>
        <Stall
          behind={
            <>
              <rect
                x={-75}
                y={-108}
                width={68}
                height={58}
                rx={3}
                fill={ink.wood}
                stroke={ink.roof}
                strokeWidth={3}
              />
              <Move to={[24, -20]}>
                <Person
                  look={COOK}
                  eyes={at === 1 || at === 3 ? -1 : 1}
                  mood={at > 1 ? "happy" : "calm"}
                  left={at === 1 || at === 3 ? 105 : 8}
                  right={-50}
                  delay={at === 3 ? 700 : 0}
                />
              </Move>
            </>
          }
        />
      </g>
      <g transform={at0(chalk)}>
        <Printed
          lines={["now", "promise", "again", "timer"]}
          shown={[0, 0, 1, 2, 3, 4][at]}
        />
      </g>
      <Move to={hands} show={at < 2}>
        <Tag>now</Tag>
      </Move>
      <Move
        to={at > 2 ? hands : board}
        show={at > 0 && at < 4}
        ms={at === 3 ? 700 : 500}
      >
        <Sticky>promise</Sticky>
      </Move>
      <Move
        to={at > 3 ? hands : board}
        show={at > 2 && at < 5}
        delay={at === 3 ? 900 : 0}
        ms={at === 4 ? 700 : 500}
      >
        <Sticky>again</Sticky>
      </Move>
      <Move to={done ? gone : front} ms={900} delay={done ? 300 : 0}>
        <Person
          look={facing(!done)}
          eyes={done ? 0.5 : -1}
          mood={done ? "happy" : at > 2 ? "sad" : "calm"}
          left={done ? 8 : 95}
          right={done ? -80 : -8}
          inLeft={
            <Move to={[0, 0]} show={!done}>
              <Alarm />
            </Move>
          }
          inRight={
            <Move to={[0, 0]} show={done}>
              <Bowl />
            </Move>
          }
        />
        <Name>timer</Name>
      </Move>
    </>
  )
}

// --- Play ---

// The one page of the play, on a stand. Whoever stands behind it is the I.
const Script = ({ glued }: { glued: boolean }) => (
  <>
    <path
      d="M0 0V-34M-16 2L0-8L16 2"
      fill="none"
      stroke={ink.dark}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect
      x={-42}
      y={-52}
      width={84}
      height={32}
      rx={3}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={2.2}
    />
    <Label at={[-4, -31.5]} size={15} fill={ink.dark} mono>
      I'm ___
    </Label>
    {/* Her picture, glued on the empty spot. */}
    <Move to={[20, -36]} show={glued} scale={glued ? 1 : 1.8}>
      <rect
        x={-15}
        y={-13}
        width={30}
        height={26}
        rx={2}
        fill={ink.sky}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      <g transform="translate(0 34) scale(0.5)">
        <circle cy={-68} r={12.5} fill={ANA.skin} />
        <path
          d="M-15-58C-17-82-8-88 1-88S18-81 15-58Q15-50 11-50V-66Q3-68-2-76-6-68-11-66V-50Q-15-50-15-58Z"
          fill={ANA.hair}
        />
        <circle cx={-4.5} cy={-66} r={1.9} fill={ink.dark} />
        <circle cx={4.5} cy={-66} r={1.9} fill={ink.dark} />
      </g>
    </Move>
  </>
)

// A loudspeaker that reads the line when nobody stands there.
const Speaker = () => (
  <>
    <path d="M0 30V6" stroke={ink.dark} strokeWidth={5} />
    <path
      d="M-24-9H-12L16-24V16L-12 1H-24Z"
      fill={ink.gray}
      stroke={ink.dark}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    <ellipse
      cx={16}
      cy={-4}
      rx={6}
      ry={20}
      fill={ink.cloud}
      stroke={ink.dark}
      strokeWidth={2.2}
    />
    <path
      d="M31-14Q36-4 31 6M39-20Q47-4 39 12"
      fill="none"
      stroke={ink.sun}
      strokeWidth={3}
      strokeLinecap="round"
    />
  </>
)

function PlayScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 256] : [320, 268]
  const floor = wide ? 206 : 214
  const mid: Point = [w / 2, floor + 8]
  const left: Point = wide ? [150, floor + 6] : [58, floor + 6]
  const right: Point = wide ? [490, floor + 6] : [262, floor + 6]
  const back: Point = [mid[0], floor - 14]
  const alone = at > 1

  return (
    <>
      <rect width={w} height={h} fill={ink.plum} />
      <path
        d={Array.from(
          { length: wide ? 12 : 6 },
          (_, i) => `M${26 + i * 53} 0V${floor}`
        ).join("")}
        stroke={ink.dark}
        strokeWidth={9}
        opacity={0.16}
      />
      {/* The light falls on whoever may speak. */}
      <path
        d={`M${mid[0] - 16} 0H${mid[0] + 16}L${mid[0] + 76} ${floor + 16}H${mid[0] - 76}Z`}
        fill={ink.sun}
        opacity={0.3}
      />
      <rect y={floor - 6} width={w} height={h} fill={ink.wood} />
      <rect y={floor - 6} width={w} height={5} fill={ink.roof} />
      <ellipse
        cx={mid[0]}
        cy={floor + 10}
        rx={78}
        ry={10}
        fill={ink.sun}
        opacity={0.55}
      />
      {/* The curtains. */}
      <path
        d={`M0 0H${wide ? 62 : 18}Q${wide ? 44 : 10} ${floor / 2} ${wide ? 30 : 8} ${floor}H0Z`}
        fill={ink.red}
      />
      <path
        d={`M${w} 0H${w - (wide ? 62 : 18)}Q${w - (wide ? 44 : 10)} ${floor / 2} ${w - (wide ? 30 : 8)} ${floor}H${w}Z`}
        fill={ink.red}
      />
      {/* The first row of people watching. */}
      {Array.from({ length: wide ? 11 : 6 }, (_, i) => (
        <circle
          key={i}
          cx={30 + i * (wide ? 58 : 52)}
          cy={h + 6}
          r={18}
          fill={ink.dark}
        />
      ))}
      <Move to={at === 0 ? back : left} ms={700}>
        <Person
          look={ANA}
          eyes={at === 0 ? 0 : 1}
          mood={at === 0 || at === 3 ? "happy" : at === 2 ? "oh" : "calm"}
        />
      </Move>
      <Move to={at === 1 ? back : right} ms={700}>
        <Person
          look={BUDI}
          eyes={at === 1 ? 0 : -1}
          mood={at === 1 || at === 3 ? "happy" : at === 2 ? "oh" : "calm"}
        />
      </Move>
      <Move to={[mid[0], floor - 62]} show={alone} delay={at === 2 ? 500 : 0}>
        <Speaker />
      </Move>
      <g transform={at0(mid)}>
        <Script glued={at === 3} />
      </g>
      <Move to={[mid[0], floor - 124]} show={at === 0}>
        <Says w={82} answer>
          I'm Ana
        </Says>
      </Move>
      <Move to={[mid[0], floor - 124]} show={at === 1} delay={600}>
        <Says w={90} answer>
          I'm Budi
        </Says>
      </Move>
      <Move to={[mid[0], floor - 108]} show={at === 2} delay={900}>
        <Says w={82}>I'm ???</Says>
      </Move>
      <Move to={[mid[0], floor - 108]} show={at === 3} delay={600}>
        <Says w={82} answer>
          I'm Ana
        </Says>
      </Move>
    </>
  )
}

// --- Balloons ---

const Balloon = () => (
  <>
    <path d="M-5 34L0 26L5 34Z" fill={ink.blue} />
    <path
      d="M0 29C-18 24-27 10-27-5A27 27 0 0 1 27-5C27 10 18 24 0 29Z"
      fill={ink.blue}
    />
    <path
      d="M-16-10Q-14-21-4-23"
      fill="none"
      stroke={ink.paper}
      strokeWidth={3.5}
      strokeLinecap="round"
      opacity={0.75}
    />
    <Label at={[0, 4]} size={14} fill={ink.paper} mono>
      rows
    </Label>
  </>
)

const Scissors = () => (
  <g transform="rotate(20) translate(0 -8) scale(1.35)">
    <path
      d="M-3 0L7-20M3 0L-7-20"
      stroke={ink.dark}
      strokeWidth={3.4}
      strokeLinecap="round"
    />
    <circle
      cx={-5}
      cy={5}
      r={4.5}
      fill="none"
      stroke={ink.red}
      strokeWidth={3}
    />
    <circle
      cx={5}
      cy={5}
      r={4.5}
      fill="none"
      stroke={ink.red}
      strokeWidth={3}
    />
  </g>
)

function BalloonsScene({ at, wide }: SceneProps) {
  const floor = wide ? 206 : 220
  const near = floor + 30
  const post: Point = wide ? [430, near - 4] : [222, near - 4]
  const top: Point = [post[0], post[1] - 78]
  const ana: Point = wide ? [150, near] : [52, near]
  const cutting: Point = [post[0] - (wide ? 84 : 78), near + 4]
  // Ana's own, and the ones that closed panels leave behind.
  const all: Point[] = wide
    ? [
        [290, 78],
        [366, 46],
        [446, 58],
        [520, 84],
      ]
    : [
        [118, 112],
        [160, 46],
        [224, 60],
        [284, 92],
      ]
  const [mine] = all
  const hand: Point = [ana[0] + 33, ana[1] - 60]
  const thread = ([x, y]: Point, [bx, by]: Point) =>
    `M${x} ${y}Q${(x + bx) / 2} ${(y + by + 30) / 2 + 22} ${bx} ${by + 32}`
  const line = (d: string, show: boolean, delay = 0) => (
    <Move to={[0, 0]} show={show} delay={delay}>
      <path d={d} fill="none" stroke={ink.dark} strokeWidth={2.2} />
    </Move>
  )

  return (
    <>
      <Street
        w={wide ? 640 : 320}
        h={wide ? 262 : 276}
        floor={floor}
        sun={wide ? 0.1 : 0.14}
      />
      {all.map((b, i) =>
        i ? <g key={i}>{line(thread(top, b), at === 3, i * 200)}</g> : null
      )}
      {line(thread(hand, mine), at < 2)}
      {line(thread(top, mine), at > 0 && at < 4, at === 1 ? 300 : 0)}
      {all.map((b, i) => (
        <Move
          key={i}
          to={at === 4 ? [b[0] + (wide ? 14 : 4), b[1] / 3 + 4] : b}
          show={i === 0 ? at < 5 : at > 2}
          ms={at === 4 ? 1500 : 500}
          delay={at === 3 ? i * 200 : at === 4 ? 400 + i * 120 : 0}
        >
          <Balloon />
          {/* The end of a cut string. */}
          <Move to={[0, 0]} show={at === 4}>
            <path
              d="M0 33Q-9 44 0 53T-2 72"
              fill="none"
              stroke={ink.dark}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          </Move>
        </Move>
      ))}
      {/* The page's list of listeners is a post, with a bell for the resize. */}
      <g transform={at0(post)}>
        <ellipse rx={16} ry={4} fill={ink.dark} opacity={0.16} />
        <path
          d="M0 0V-80"
          stroke={ink.roof}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <circle cy={-78} r={7} fill={ink.dark} />
        <Move to={[0, -78]} show={at === 4} delay={at === 4 ? 400 : 0}>
          <path
            d="M0 0Q-10-6-16 4M0 0Q-4-14-13-13M0 0Q6-14 14-9M0 0Q12-2 16 9"
            fill="none"
            stroke={ink.dark}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
        </Move>
        <rect
          x={-34}
          y={-56}
          width={68}
          height={24}
          rx={4}
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <Label at={[0, -39.5]} size={13.5} fill={ink.dark} mono>
          resize
        </Label>
      </g>
      <Move to={at === 4 ? cutting : ana} ms={700}>
        <Person
          look={ANA}
          eyes={1}
          mood={at === 3 ? "oh" : at === 4 ? "happy" : "calm"}
          right={at < 2 ? -120 : at === 4 ? -130 : -8}
          inRight={
            <Move to={[0, 0]} show={at === 4}>
              <Scissors />
            </Move>
          }
        />
      </Move>
    </>
  )
}

// --- Late answer ---

const Tent = () => (
  <>
    <path d="M-30 18L0-22L30 18Z" fill={ink.green} />
    <path d="M-10 18L0-8L10 18Z" fill={ink.dark} />
    <path
      d="M0-22L5-29M0-22L-5-29"
      stroke={ink.dark}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
  </>
)

const Cup = () => (
  <>
    <path
      d="M-8-14Q-13-20-8-26M4-14Q-1-20 4-26"
      fill="none"
      stroke={ink.wood}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
    <path
      d="M18-5H24Q30-5 30 2T22 9H16"
      fill="none"
      stroke={ink.red}
      strokeWidth={4.5}
    />
    <path d="M-22-9H20V2Q20 16 6 16H-8Q-22 16-22 2Z" fill={ink.red} />
    <path
      d="M-28 19H26"
      stroke={ink.dark}
      strokeWidth={3}
      strokeLinecap="round"
    />
  </>
)

// A small card with the word someone looks for, or a picture of what was found.
const Slip = ({ text }: { text: string }) => (
  <g transform="translate(0 -8)">
    <rect
      x={-19}
      y={-12}
      width={38}
      height={24}
      rx={3}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <Label at={[0, 5]} size={14} fill={ink.dark} mono>
      {text}
    </Label>
  </g>
)

const Found = ({ children }: { children: ReactNode }) => (
  <g transform="translate(0 -14)">
    <circle r={20} fill={ink.paper} stroke={ink.dark} strokeWidth={2} />
    <g transform="scale(0.5) translate(0 2)">{children}</g>
  </g>
)

// The page: a search box with what she typed, and the picture of the result.
const Page = ({
  typed,
  found,
  wrong,
  delay,
}: {
  typed: string
  found?: "tent" | "cup"
  wrong: boolean
  delay: number
}) => (
  <>
    <path
      d="M-30 0V-22M30 0V-22"
      stroke={ink.roof}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <rect
      x={-50}
      y={-136}
      width={100}
      height={118}
      rx={8}
      fill={ink.wall}
      stroke={ink.dark}
      strokeWidth={3}
    />
    <rect
      x={-41}
      y={-127}
      width={82}
      height={26}
      rx={13}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <circle
      cx={26}
      cy={-115}
      r={4.5}
      fill="none"
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path d="M29-111L33-107" stroke={ink.dark} strokeWidth={2.4} />
    {["te", "tea"].map((t) => (
      <Move key={t} to={[0, 0]} show={t === typed}>
        <Label at={[-31, -109]} size={16} fill={ink.dark} anchor="start" mono>
          {t}
        </Label>
      </Move>
    ))}
    <Move to={[0, -58]} show={found === "tent"} delay={delay}>
      <Tent />
    </Move>
    <Move to={[0, -58]} show={found === "cup"} delay={delay}>
      <Cup />
    </Move>
    <Move to={[38, -28]} show={!!found} delay={delay}>
      <circle r={11} fill={wrong ? ink.red : ink.green} />
      <path
        d={wrong ? "M-4-4L4 4M4-4L-4 4" : "M-5 0L-1.500 4L5-4"}
        fill="none"
        stroke={ink.paper}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Move>
  </>
)

const Scooter = () => (
  <>
    <circle cx={-20} cy={-7} r={8} fill={ink.dark} />
    <circle cx={22} cy={-7} r={8} fill={ink.dark} />
    <circle cx={-20} cy={-7} r={3} fill={ink.gray} />
    <circle cx={22} cy={-7} r={3} fill={ink.gray} />
    <path
      d="M-30-14H-6Q0-14 4-10H14L20-38H14"
      fill="none"
      stroke={ink.red}
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
)

const StopSign = () => (
  <>
    <path d="M0 0V-34" stroke={ink.roof} strokeWidth={5} />
    <path
      d="M-8-68H8L19-57V-41L8-30H-8L-19-41V-57Z"
      fill={ink.red}
      stroke={ink.paper}
      strokeWidth={3}
    />
    <rect
      x={-33}
      y={-24}
      width={66}
      height={22}
      rx={3}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <Label at={[0, -8.5]} size={13} fill={ink.dark} mono>
      abort()
    </Label>
    <path
      d="M-8-49H8"
      stroke={ink.paper}
      strokeWidth={5}
      strokeLinecap="round"
    />
  </>
)

function LateScene({ at, wide }: SceneProps) {
  const floor = wide ? 172 : 158
  const [far, close] = wide
    ? [floor + 34, floor + 76]
    : [floor + 66, floor + 134]
  const page: Point = wide ? [146, floor + 14] : [68, floor + 8]
  const ana: Point = wide ? [52, floor + 34] : [146, floor + 14]
  const shop: Point = wide ? [576, floor + 6] : [254, floor + 4]
  const x = wide ? [262, 390, 500, 252, 372] : [70, 198, 262, 70, 172]
  const home = wide ? 252 : 70
  const walker: Point = [x[at], far]
  const rider: Point = [[home, home, home, wide ? 400 : 200, home][at], close]
  const wrong = at === 3

  return (
    <>
      <Street
        w={wide ? 640 : 320}
        h={wide ? 268 : 316}
        floor={floor}
        sun={0.5}
      />
      {/* The last step is another evening, or it looks like the next moment. */}
      <Move to={[0, 0]} show={at === 4}>
        <rect width={wide ? 640 : 320} height={floor} fill={ink.dusk} />
        <path
          d={`M${wide ? 330 : 176} 22A17 17 0 1 0 ${wide ? 346 : 192} 50A20 20 0 0 1 ${wide ? 330 : 176} 22Z`}
          fill={ink.sun}
        />
      </Move>
      <g transform={at0(shop)}>
        <House number={1} door={ink.yellow} />
        <rect x={-22} y={-74} width={60} height={25} rx={4} fill={ink.dark} />
        <Label at={[8, -56.5]} size={15} fill={ink.paper} mono>
          shop
        </Label>
      </g>
      <g transform={at0(page)}>
        <Page
          typed={at ? "tea" : "te"}
          found={at < 2 ? undefined : wrong ? "tent" : "cup"}
          wrong={wrong}
          delay={at === 2 || at === 3 ? 700 : 0}
        />
      </g>
      <g transform={at0(ana)}>
        <Person
          look={ANA}
          eyes={wide ? 1 : -1}
          mood={wrong ? "oh" : at > 1 ? "happy" : "calm"}
          delay={wrong ? 700 : 0}
        />
      </g>
      <Move
        to={walker}
        ms={900}
        via={
          at === 3
            ? [
                [wide ? 500 : 262, far],
                [home, far],
              ]
            : undefined
        }
      >
        <Person
          look={{ ...facing(wrong), shirt: ink.green, skin: ink.tan }}
          eyes={wrong ? -1 : 1}
          mood={at === 4 ? "oh" : "calm"}
          right={-85}
          inRight={
            <>
              <Move to={[0, 0]} show={at < 2 || at === 4}>
                <Slip text="te" />
              </Move>
              <Move to={[0, 0]} show={at === 2 || at === 3}>
                <Found>
                  <Tent />
                </Found>
              </Move>
            </>
          }
        />
      </Move>
      <Move
        to={[walker[0] + (wide ? 96 : 84), far + 3]}
        show={at === 4}
        delay={400}
      >
        <StopSign />
      </Move>
      <Move
        to={at ? rider : [home - 40, close]}
        show={at > 0}
        ms={700}
        via={
          at === 2
            ? [
                [home, close],
                [wide ? 520 : 256, close],
                [home, close],
              ]
            : undefined
        }
      >
        <g transform="translate(0 -9)">
          <Person
            look={facing(at !== 1)}
            eyes={at === 1 ? 1 : -1}
            mood={at === 2 || at === 4 ? "happy" : "calm"}
            left={8}
            right={at === 3 ? -40 : -85}
            inRight={
              <>
                <Move to={[0, 0]} show={at === 1}>
                  <Slip text="tea" />
                </Move>
                <Move to={[0, 0]} show={at === 2 || at === 4}>
                  <Found>
                    <Cup />
                  </Found>
                </Move>
              </>
            }
          />
        </g>
        <Scooter />
      </Move>
    </>
  )
}

export function OneCook() {
  return (
    <SceneFigure
      scene={OneCookScene}
      narrow={[320, 290]}
      wide={[640, 252]}
      text={useWords(words).oneCook}
    />
  )
}

export function Notes() {
  return (
    <SceneFigure
      scene={NotesScene}
      narrow={[320, 310]}
      wide={[640, 252]}
      text={useWords(words).notes}
    />
  )
}

export function Play() {
  return (
    <SceneFigure
      scene={PlayScene}
      narrow={[320, 268]}
      wide={[640, 256]}
      text={useWords(words).play}
    />
  )
}

export function Balloons() {
  return (
    <SceneFigure
      scene={BalloonsScene}
      narrow={[320, 276]}
      wide={[640, 262]}
      text={useWords(words).balloons}
    />
  )
}

export function LateAnswer() {
  return (
    <SceneFigure
      scene={LateScene}
      narrow={[320, 316]}
      wide={[640, 268]}
      text={useWords(words).lateAnswer}
    />
  )
}
