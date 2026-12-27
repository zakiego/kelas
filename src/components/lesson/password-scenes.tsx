import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { sha256 } from "@/lib/sha256"
import {
  AnaStanding,
  Attacker,
  AttackerArm,
  Bubble,
  Clerk,
  Envelope,
  Label,
  Light,
  Mark,
  Move,
  SceneFigure,
  Shadow,
  TokenKey,
  Trail,
  at0,
  ink,
  type Point,
  type SceneProps,
} from "./auth-world"
import { words } from "./figures/words/passwords"
import { Print } from "./hash-world"

// The password scenes play in the auth world, with the fingerprints of the hashing
// scenes. The prints are real SHA-256 of what the picture says went in, so equal
// ones look equal. Real sites use a slow hash, and the slow lock is about that.

const cork = "oklch(0.55 0.06 62)"
const corkLight = "oklch(0.62 0.065 65)"

// --- The board the thief works at, and the site's own wall ---

const BOARD = { wide: [720, 312], narrow: [320, 476] } as const

// The site's cards hang at `site`, the thief's copies at `mine` and what the thief
// brings along at `own`, for each of three columns.
const spotsOf = (wide: boolean) =>
  wide
    ? {
        site: [44, 122, 200].map((x): Point => [x, 74]),
        siteScale: 0.94,
        mine: [420, 530, 640].map((x): Point => [x, 94]),
        own: [420, 530, 640].map((x): Point => [x, 232]),
        cardScale: 1.06,
        clerk: [122, 206] as Point,
        thief: [312, 312] as Point,
        board: { x: 364, y: 14, w: 342, h: 284 },
      }
    : {
        site: [40, 112, 184].map((x): Point => [x, 64]),
        siteScale: 0.86,
        mine: [62, 160, 258].map((x): Point => [x, 226]),
        own: [62, 160, 258].map((x): Point => [x, 338]),
        cardScale: 0.98,
        clerk: [270, 90] as Point,
        thief: [160, 476] as Point,
        board: { x: 12, y: 154, w: 296, h: 238 },
      }

// The site by day, and a thief's room with a cork board by night.
function Rooms({ wide, site }: { wide: boolean; site: string }) {
  const s = spotsOf(wide)
  const [w, h] = wide ? BOARD.wide : BOARD.narrow
  const day = wide ? { w: 244, h } : { w, h: 142 }
  const { x, y, w: bw, h: bh } = s.board
  return (
    <>
      <rect width={w} height={h} fill={ink.night} />
      <rect width={day.w} height={day.h} fill={ink.day} />
      {wide ? (
        <rect x={day.w} width={7} height={h} fill={ink.woodDark} />
      ) : (
        <rect y={day.h} width={w} height={6} fill={ink.woodDark} />
      )}
      {/* The rail the site's cards hang on. */}
      <path
        d={wide ? `M8 ${s.site[0][1] - 48}H236` : `M6 ${s.site[0][1] - 45}H218`}
        stroke={ink.woodDark}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <g transform={at0(s.clerk)}>
        <Clerk mood="smile" />
      </g>
      <Counter wide={wide} name={site} />

      <rect
        x={x}
        y={y}
        width={bw}
        height={bh}
        rx={6}
        fill={cork}
        stroke={ink.woodDark}
        strokeWidth={7}
      />
      {/* Specks, so it reads as cork. */}
      {Array.from({ length: 46 }, (_, i) => (
        <circle
          key={i}
          cx={x + 12 + ((i * 73) % (bw - 24))}
          cy={y + 12 + ((i * 47) % (bh - 24))}
          r={1.5}
          fill={corkLight}
        />
      ))}
    </>
  )
}

const Counter = ({ wide, name }: { wide: boolean; name: string }) => {
  const [x, y, w, h] = wide ? [0, 238, 244, 74] : [218, 108, 102, 34]
  return (
    <>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill={ink.wood}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      <rect
        x={x}
        y={y - 6}
        width={w}
        height={10}
        fill={ink.woodLight}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      <rect
        x={x + w / 2 - 44}
        y={y + (wide ? 22 : 9)}
        width={88}
        height={wide ? 28 : 20}
        rx={4}
        fill={ink.paper}
      />
      <Label at={[x + w / 2, y + (wide ? 41 : 23.5)]} size={wide ? 14 : 12.5}>
        {name}
      </Label>
    </>
  )
}

// A card on a wall: a name or a word on top, and the print below it. 76 wide, 92 tall.
const Card = ({
  title,
  mono,
  text,
  fill = ink.paper,
  children,
}: {
  title: string
  mono?: boolean
  // Hashed for the print. Without it there's an empty place for one.
  text?: string
  fill?: string
  children?: ReactNode
}) => (
  <>
    <rect
      x={-38}
      y={-46}
      width={76}
      height={92}
      rx={5}
      fill={fill}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <Label at={[0, -29]} size={mono ? 12 : 13.5} mono={mono}>
      {title}
    </Label>
    {text ? (
      <g transform="translate(0 12)">
        <Print hash={sha256(text)} size={0.98} dark={ink.dark} />
      </g>
    ) : (
      children
    )}
  </>
)

const Pin = ({ fill = ink.red }: { fill?: string }) => (
  <circle cy={-45} r={5} fill={fill} stroke={ink.dark} strokeWidth={1.5} />
)

// A thread from pin to pin on the board, hanging a little.
const Thread = ({
  from,
  to,
  show,
  delay = 0,
  sag = 14,
}: {
  from: Point
  to: Point
  show: boolean
  delay?: number
  sag?: number
}) => (
  <Move to={[0, 0]} show={show} delay={show ? delay : 0}>
    <path
      d={`M${from.join(" ")}Q${(from[0] + to[0]) / 2} ${(from[1] + to[1]) / 2 + sag} ${to.join(" ")}`}
      fill="none"
      stroke={ink.dark}
      strokeWidth={5}
      strokeLinecap="round"
    />
    <path
      d={`M${from.join(" ")}Q${(from[0] + to[0]) / 2} ${(from[1] + to[1]) / 2 + sag} ${to.join(" ")}`}
      fill="none"
      stroke={ink.red}
      strokeWidth={3}
      strokeLinecap="round"
    />
  </Move>
)

// "Is the same" or "isn't", as a round sign.
const Equal = ({ not }: { not?: boolean }) => (
  <>
    <circle
      r={14}
      fill={not ? ink.dark : ink.red}
      stroke={ink.paper}
      strokeWidth={2.4}
    />
    <path
      d={
        not
          ? "M-6-3.500H6M-6 3.500H6M4-8.500-4 8.500"
          : "M-6-3.500H6M-6 3.500H6"
      }
      stroke={ink.paper}
      strokeWidth={2.8}
      strokeLinecap="round"
    />
  </>
)

const SAME = "sunflower"
const USERS = [
  { who: "ana", word: SAME },
  { who: "siti", word: SAME },
  { who: "budi", word: "river candle" },
] as const
const LIST = ["qwerty", SAME, "123456"]

// Same print: a stolen list shows who shares a password, and one ready-made list
// fits everybody.
function SamePrintScene({ at, wide }: SceneProps) {
  const t = useWords(words)
  const s = spotsOf(wide)
  const pin = ([x, y]: Point): Point => [x, y - 45 * s.cardScale]
  const [ana, siti] = s.mine
  return (
    <>
      <Rooms wide={wide} site={t.site} />
      {USERS.map(({ who, word }, i) => (
        <g key={who} transform={`${at0(s.site[i])} scale(${s.siteScale})`}>
          <Card title={t.names[who]} text={word} />
        </g>
      ))}
      <Trail
        from={wide ? [250, 60] : [112, 112]}
        to={wide ? [372, 62] : [112, 164]}
        show={at === 1}
        delay={200}
        fill={ink.red}
      />
      {USERS.map(({ who, word }, i) => (
        <Move
          key={who}
          to={at ? s.mine[i] : s.site[i]}
          scale={at ? s.cardScale : s.siteScale}
          show={at > 0}
          delay={at === 1 ? 150 + i * 120 : 0}
          ms={800}
        >
          <Card title={t.names[who]} text={word} />
          <Pin />
        </Move>
      ))}
      {LIST.map((word, i) => (
        <Move
          key={word}
          to={at === 3 ? s.own[i] : [s.own[i][0], s.own[i][1] + 40]}
          scale={s.cardScale}
          show={at === 3}
          delay={at === 3 ? i * 110 : 0}
        >
          <Card title={word} mono text={word} fill={ink.goldLight} />
          <Pin fill={ink.gold} />
        </Move>
      ))}
      {/* Behind the sign, over the cards. */}
      <Thread from={pin(ana)} to={pin(siti)} show={at >= 2} sag={-10} />
      <Move
        to={[(ana[0] + siti[0]) / 2, ana[1] - 50 * s.cardScale]}
        show={at >= 2}
        scale={at >= 2 ? 1 : 0.7}
        delay={at === 2 ? 250 : 0}
        ease="pop"
        ms={320}
      >
        <Equal />
      </Move>
      <Thread
        from={pin(s.own[1])}
        to={[ana[0] + 24, ana[1] + 46]}
        show={at === 3}
        delay={550}
        sag={4}
      />
      <Thread
        from={pin(s.own[1])}
        to={[siti[0], siti[1] + 47]}
        show={at === 3}
        delay={550}
        sag={0}
      />
      <g transform={at0(s.thief)}>
        <Attacker name={t.names.thief} mood={at === 0 ? "flat" : "smile"} />
      </g>
      <Move
        to={wide ? [s.thief[0] + 26, s.thief[1] - 26] : [s.thief[0] + 30, 452]}
        turn={wide ? -46 : -62}
        show={at >= 2}
      >
        <AttackerArm />
      </Move>
    </>
  )
}

const SALTED = [
  { who: "ana", salt: "k3v9" },
  { who: "siti", salt: "p7qz" },
] as const

// A salt shaker with the salt written on it. Its lid is on top.
const Shaker = ({ salt, fill }: { salt: string; fill: string }) => (
  <g strokeLinejoin="round">
    <path
      d="M-15 18-19-10H19L15 18Q15 21 12 21H-12Q-15 21-15 18Z"
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <path d="M-18.400-6H18.400L16.500 9H-16.500Z" fill={fill} />
    <path
      d="M-19-10Q-19-25 0-25T19-10Z"
      fill={ink.gray}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    {[-7, 0, 7].map((x) => (
      <circle key={x} cx={x} cy={-17 - (x ? 0 : 2)} r={1.7} fill={ink.dark} />
    ))}
    <Label at={[0, 5.5]} size={12} mono fill={ink.paper}>
      {salt}
    </Label>
  </g>
)

const Grains = () => (
  <g fill={ink.dark}>
    {[
      [-9, 0],
      [-2, 5],
      [5, 1],
      [-13, 7],
      [2, 10],
      [10, 8],
    ].map(([x, y]) => (
      <rect
        key={`${x}${y}`}
        x={x}
        y={y}
        width={3.4}
        height={3.4}
        rx={0.6}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={0.9}
      />
    ))}
  </g>
)

// A pile of guesses, `n` cards high, with its foot at 0,0.
const Pile = ({ n, salt, fill }: { n: number; salt: string; fill: string }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <rect
        key={i}
        x={-33 + ((i * 5) % 7) - 3}
        y={-8 - i * 7}
        width={66}
        height={8}
        rx={2}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={1.4}
      />
    ))}
    {/* The one being tried: a guess, with this person's salt in it. */}
    <g transform={`translate(0 ${-n * 7 - 20}) rotate(-3)`}>
      <rect
        x={-36}
        y={-19}
        width={72}
        height={38}
        rx={3}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={1.6}
      />
      <rect x={-22} y={-15} width={44} height={16} rx={4} fill={fill} />
      <Label at={[0, -3]} size={11.5} mono fill={ink.paper}>
        {salt}
      </Label>
      <Label at={[0, 13]} size={11.5} mono>
        qwerty?
      </Label>
    </g>
  </>
)

// Salted: the same two people and the same thief, so what's different is the salt.
function SaltedScene({ at, wide }: SceneProps) {
  const t = useWords(words)
  const s = spotsOf(wide)
  const colors = [ink.teal, ink.shirt]
  const site: Point[] = wide
    ? [
        [66, 118],
        [178, 118],
      ]
    : [
        [56, 88],
        [160, 88],
      ]
  const siteScale = wide ? 0.94 : 0.82
  const mine: Point[] = wide
    ? [
        [430, 106],
        [560, 106],
      ]
    : [
        [66, 238],
        [178, 238],
      ]
  const own: Point = wide ? [656, 106] : [268, 238]
  const pile: Point[] = wide
    ? [
        [430, 288],
        [560, 288],
      ]
    : [
        [66, 382],
        [178, 382],
      ]
  const middle = (a: readonly Point[], dy: number): Point => [
    (a[0][0] + a[1][0]) / 2,
    a[0][1] + dy,
  ]
  return (
    <>
      <Rooms wide={wide} site={t.site} />
      {SALTED.map(({ who, salt }, i) => (
        <g key={who}>
          <g transform={`${at0(site[i])} scale(${siteScale})`}>
            <Card title={t.names[who]}>
              <Move to={[0, 0]} show={at === 0}>
                <rect
                  x={-34}
                  y={0}
                  width={68}
                  height={24}
                  rx={5}
                  fill={ink.goldLight}
                />
                <Label at={[0, 16]} size={11.5} mono>
                  {SAME}
                </Label>
              </Move>
              <Move to={[0, 12]} show={at > 0} delay={at === 1 ? 600 : 0}>
                <Print hash={sha256(salt + SAME)} size={0.98} dark={ink.dark} />
              </Move>
            </Card>
          </g>
          <Move
            to={[
              site[i][0] + (at === 1 ? 23 : 0),
              site[i][1] - (wide ? 72 : 57),
            ]}
            turn={at === 1 ? -128 : 0}
            scale={wide ? 0.95 : 0.8}
            ease="pop"
          >
            <Shaker salt={salt} fill={colors[i]} />
          </Move>
          <Move
            to={[site[i][0] - 7, site[i][1] - (wide ? 60 : 50)]}
            show={at === 1}
            delay={at === 1 ? 300 : 0}
          >
            <Grains />
          </Move>
        </g>
      ))}
      <Move
        to={middle(site, 10)}
        show={at >= 1}
        scale={at >= 1 ? (wide ? 0.95 : 0.85) : 0.6}
        delay={at === 1 ? 800 : 0}
        ease="pop"
        ms={320}
      >
        <Equal not />
      </Move>
      <Trail
        from={wide ? [252, 60] : [108, 132]}
        to={wide ? [372, 62] : [108, 176]}
        show={at === 2}
        delay={150}
        fill={ink.red}
      />
      {SALTED.map(({ who, salt }, i) => (
        <Move
          key={who}
          to={at >= 2 ? mine[i] : site[i]}
          scale={at >= 2 ? (wide ? 0.96 : 0.9) : siteScale}
          show={at >= 2}
          delay={at === 2 ? 150 + i * 140 : 0}
          ms={800}
        >
          <Card title={t.names[who]} text={salt + SAME} />
          <g transform="translate(37 -62) rotate(14) scale(.86)">
            <Shaker salt={salt} fill={colors[i]} />
          </g>
          <Pin />
        </Move>
      ))}
      <Move
        to={own}
        scale={wide ? 0.96 : 0.9}
        show={at >= 2}
        delay={at === 2 ? 900 : 0}
      >
        <g opacity={at === 3 ? 0.45 : 1}>
          <Card title={SAME} mono text={SAME} fill={ink.goldLight} />
          <Pin fill={ink.gold} />
        </g>
        <Move
          to={[26, 34]}
          show={at >= 2}
          scale={at >= 2 ? 1.5 : 1}
          delay={at === 2 ? 1250 : 0}
          ease="pop"
          ms={300}
        >
          <circle r={11.5} fill={ink.paper} />
          <Mark ok={false} />
        </Move>
      </Move>
      {SALTED.map(({ salt }, i) => (
        <Move
          key={salt}
          to={at === 3 ? pile[i] : [pile[i][0], pile[i][1] + 30]}
          show={at === 3}
          delay={at === 3 ? i * 350 : 0}
        >
          <Pile n={wide ? 11 : 9} salt={salt} fill={colors[i]} />
        </Move>
      ))}
      <g transform={at0(s.thief)}>
        <Attacker
          name={t.names.thief}
          mood={at === 3 ? "sad" : at === 2 ? "oh" : "flat"}
          delay={at === 2 ? 1250 : 0}
        />
      </g>
    </>
  )
}

// --- Two locks ---

const DOORS = { wide: [720, 300], narrow: [320, 470] } as const

// A cart full of keys, or an empty one. Its wheels stand on 0,0.
const Cart = ({ full }: { full: number }) => (
  <>
    <Shadow rx={56} />
    {Array.from({ length: full }, (_, i) => (
      <g
        key={i}
        transform={`translate(${-36 + (i % 7) * 12} ${-66 - Math.floor(i / 7) * 13 - ((i * 7) % 5)}) rotate(${((i * 47) % 140) - 70}) scale(.62)`}
      >
        <TokenKey />
      </g>
    ))}
    <path
      d="M-52-58H52L42-18H-42Z"
      fill={ink.wood}
      stroke={ink.dark}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <path d="M-49-45H49M-45-31H45" stroke={ink.woodDark} strokeWidth={2} />
    {[-26, 26].map((x) => (
      <g key={x} transform={`translate(${x} -11)`}>
        <circle r={11} fill={ink.woodDark} stroke={ink.dark} strokeWidth={2} />
        <circle r={3} fill={ink.gold} />
      </g>
    ))}
  </>
)

const Heap = ({ n }: { n: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      // Rows that get shorter to the top, so it looks like a heap.
      const row = i < 9 ? 0 : i < 16 ? 1 : i < 21 ? 2 : 3
      const first = [0, 9, 16, 21][row]
      return (
        <g
          key={i}
          transform={`translate(${(row * 11 + (i - first) * 11 - 44).toFixed()} ${-9 - row * 9}) rotate(${60 + ((i * 53) % 70)}) scale(.6)`}
        >
          <TokenKey />
        </g>
      )
    })}
  </>
)

// The door that opens after one light turn.
const QuickDoor = ({ open, name }: { open: boolean; name: string }) => (
  <>
    <rect x={-50} y={-156} width={100} height={156} rx={3} fill={ink.dark} />
    <Light d="M-44-150H44V0H-44Z" strength={0.9} />
    <g
      style={{
        transform: `translateX(-44px) scaleX(${open ? 0.34 : 1})`,
        transition: "transform 450ms cubic-bezier(.77,0,.175,1)",
      }}
    >
      <rect
        y={-150}
        width={88}
        height={150}
        fill={ink.woodLight}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <path
        d="M12-136H76V-84H12ZM12-68H76V-14H12Z"
        fill="none"
        stroke={ink.woodDark}
        strokeWidth={2.4}
      />
      <circle
        cx={76}
        cy={-75}
        r={5.5}
        fill={ink.gold}
        stroke={ink.dark}
        strokeWidth={1.6}
      />
    </g>
    <Plate>{name}</Plate>
  </>
)

const cog = (r: number, teeth: number) =>
  Array.from({ length: teeth }, (_, i) => {
    const a = (i / teeth) * Math.PI * 2
    const w = (Math.PI / teeth) * 0.55
    const p = (radius: number, angle: number) =>
      `${(Math.cos(angle) * radius).toFixed(1)} ${(Math.sin(angle) * radius).toFixed(1)}`
    return `${i ? "L" : "M"}${p(r, a - w * 1.5)}L${p(r + 5, a - w)}L${p(r + 5, a + w)}L${p(r, a + w * 1.5)}`
  }).join("") + "Z"

const Cog = ({
  r,
  teeth,
  fill,
}: {
  r: number
  teeth: number
  fill: string
}) => (
  <>
    <path
      d={cog(r, teeth)}
      fill={fill}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <circle r={r * 0.36} fill={ink.dark} />
  </>
)

// A vault: every try turns a whole row of cogwheels.
const SlowDoor = ({
  open,
  turned,
  name,
}: {
  open: boolean
  turned: number
  name: string
}) => (
  <>
    <rect
      x={-66}
      y={-160}
      width={132}
      height={160}
      rx={6}
      fill={ink.gray}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <rect x={-54} y={-148} width={108} height={148} rx={4} fill={ink.dark} />
    <Light d="M-52-146H52V0H-52Z" strength={0.9} />
    <g
      style={{
        transform: `translateX(-52px) scaleX(${open ? 0.42 : 1})`,
        transition: "transform 900ms cubic-bezier(.77,0,.175,1) 250ms",
      }}
    >
      <rect
        y={-146}
        width={104}
        height={146}
        rx={3}
        fill={ink.nightLine}
        stroke={ink.dark}
        strokeWidth={2}
      />
      {[
        [34, -98, 20, 12, ink.gold],
        [71, -76, 15, 9, ink.goldLight],
        [38, -46, 17, 10, ink.gray],
        [74, -34, 11, 8, ink.gold],
      ].map(([x, y, r, teeth, fill], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <Move
            to={[0, 0]}
            turn={turned * (i % 2 ? -1 : 1) * 60}
            ms={1300}
            ease="inOut"
          >
            <Cog
              r={r as number}
              teeth={teeth as number}
              fill={fill as string}
            />
          </Move>
        </g>
      ))}
    </g>
    <Plate>{name}</Plate>
  </>
)

const Plate = ({ children }: { children: string }) => (
  <g transform="translate(0 -178)">
    <rect x={-48} y={-13} width={96} height={24} rx={5} fill={ink.dark} />
    <Label at={[0, 4]} size={14} mono fill={ink.paper}>
      {children}
    </Label>
  </g>
)

const Beard = () => (
  <path
    d="M-15-50Q-17-20-8 6-3 18 1 26 5 16 10 6 17-20 15-50 8-38 0-38T-15-50Z"
    fill={ink.gray}
    stroke={ink.dark}
    strokeWidth={1.6}
    strokeLinejoin="round"
  />
)

const Spider = () => (
  <>
    <path d="M0-60V0" stroke={ink.dark} strokeWidth={1.4} />
    <path
      d="M-4 2-13-4M-4 5H-14M-4 8-12 14M4 2 13-4M4 5H14M4 8 12 14"
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
    <circle cy={5} r={6.5} fill={ink.dark} />
    <circle cx={-2.2} cy={6} r={1.4} fill={ink.paper} />
    <circle cx={2.2} cy={6} r={1.4} fill={ink.paper} />
  </>
)

// A tear-off calendar that says how long it has been.
const Calendar = ({ children }: { children: string }) => (
  <>
    <rect
      x={-33}
      y={-24}
      width={66}
      height={48}
      rx={4}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <rect x={-33} y={-24} width={66} height={14} rx={4} fill={ink.red} />
    <path
      d="M-16-29V-19M16-29V-19"
      stroke={ink.dark}
      strokeWidth={2.6}
      strokeLinecap="round"
    />
    <Label at={[0, 11]} size={14}>
      {children}
    </Label>
  </>
)

function SlowLockScene({ at, wide }: SceneProps) {
  const t = useWords(words)
  const s = t.slowLock
  const [w, h] = wide ? DOORS.wide : DOORS.narrow
  // On a phone the slow door is one floor down.
  const floor = wide ? [264, 264] : [214, 448]
  const quick: Point = wide ? [96, floor[0]] : [70, floor[0]]
  const slow: Point = wide ? [468, floor[1]] : [82, floor[1]]
  const thief: Point[] = wide
    ? [
        [252, floor[0]],
        [628, floor[1]],
      ]
    : [
        [226, floor[0]],
        [244, floor[1]],
      ]
  const ana: Point = wide ? [316, 268] : [226, floor[0] + 2]
  const walls = wide
    ? [
        { x: 0, y: 0, w: 362, h, floor: floor[0] - 12 },
        { x: 362, y: 0, w: 358, h, floor: floor[1] - 12 },
      ]
    : [
        { x: 0, y: 0, w, h: 236, floor: floor[0] - 10 },
        { x: 0, y: 236, w, h: 234, floor: floor[1] - 10 },
      ]
  return (
    <>
      {walls.map((r, i) => (
        <g key={i}>
          <rect
            x={r.x}
            y={r.y}
            width={r.w}
            height={r.h}
            fill={i ? ink.mid : ink.day}
          />
          <rect
            x={r.x}
            y={r.floor}
            width={r.w}
            height={r.y + r.h - r.floor}
            fill={i ? ink.nightLine : ink.floor}
          />
        </g>
      ))}
      <g transform={at0(quick)}>
        <QuickDoor open={at === 1 || at >= 2} name="SHA-256" />
      </g>
      <g transform={at0(slow)}>
        <SlowDoor
          open={at === 1}
          turned={at === 0 ? 0 : at === 1 ? 1 : at === 2 ? 0 : 3}
          name="Argon2id"
        />
      </g>
      {[quick, slow].map(([x, y], i) => (
        <Move
          key={x}
          to={[x + (i ? 40 : 30), y - 92]}
          show={at === 1}
          scale={at === 1 ? 1.4 : 1}
          delay={at === 1 ? 500 + i * 800 : 0}
          ease="pop"
          ms={300}
        >
          <circle r={11.5} fill={ink.paper} />
          <Mark ok />
        </Move>
      ))}

      {/* Ana, with her one key. */}
      <Move to={ana} show={at < 2} scale={wide ? 1 : 0.92}>
        <AnaStanding right={at === 1 ? 150 : 100} left={8} />
        <Move to={at === 1 ? [40, -136] : [62, -88]} turn={at === 1 ? 180 : 0}>
          <TokenKey />
        </Move>
        <Label at={[0, 14]} size={13}>
          {t.names.ana}
        </Label>
      </Move>

      {/* The thief at the quick lock: the whole cart is done. */}
      <Move to={thief[0]} show={at >= 2}>
        <Move to={[10, -34]} show={at === 2}>
          {" "}
          <Attacker name="" mood="smile" />{" "}
        </Move>
        <g transform="translate(10 0)">
          <Cart full={0} />
        </g>
        <g transform="translate(-72 4)">
          <Heap n={23} />
        </g>
      </Move>
      <Move to={[thief[0][0] + 10, thief[0][1] - 150]} show={at >= 2}>
        <Calendar>{s.day(1)}</Calendar>
      </Move>

      {/* The same thief at the slow one. */}
      <Move to={thief[1]} show={at === 3}>
        <g transform="translate(4 -66)">
          {" "}
          <Attacker name="" mood="sad" />{" "}
        </g>
        <g transform="translate(4 0)">
          <Cart full={20} />{" "}
          <g transform="translate(0 -66)">
            {" "}
            <Beard />{" "}
          </g>{" "}
        </g>
        <g transform="translate(-60 3) scale(.6)">
          <path d="M0 0" />
          {[0, 1, 2].map((i) => (
            <g
              key={i}
              transform={`translate(${i * 20 - 14} -8) rotate(${70 + i * 34})`}
            >
              <TokenKey />
            </g>
          ))}
        </g>
      </Move>
      <Move
        to={[thief[1][0] + (wide ? 4 : 4), thief[1][1] - (wide ? 190 : 184)]}
        show={at === 3}
      >
        <Calendar>{s.day(200)}</Calendar>
      </Move>
      <Move
        to={wide ? [566, 92] : [172, 320]}
        show={at === 3}
        delay={at === 3 ? 300 : 0}
      >
        <Spider />
      </Move>
    </>
  )
}

// --- The spare key ---

const STREET = { wide: [680, 300], narrow: [320, 400] } as const

const SnappedKey = () => (
  <>
    <g transform="translate(-9 0) rotate(68)">
      <circle cy={4} r={7} fill="none" stroke={ink.goldDark} strokeWidth={8} />
      <circle cy={4} r={7} fill="none" stroke={ink.gold} strokeWidth={4.5} />
      <path
        d="M0 11V19"
        stroke={ink.goldDark}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <path
        d="M0 11V19"
        stroke={ink.gold}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
    </g>
    <g
      transform="translate(17 -3) rotate(112)"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M0-6V10M0 9H7M0 1H6" stroke={ink.goldDark} strokeWidth={8} />
      <path d="M0-6V10M0 9H7M0 1H6" stroke={ink.gold} strokeWidth={4.5} />
    </g>
  </>
)

const Mailbox = ({ open }: { open: boolean }) => (
  <>
    <Shadow rx={24} />
    <path
      d="M0 0V-62"
      stroke={ink.woodDark}
      strokeWidth={10}
      strokeLinecap="round"
    />
    <path
      d="M-34-58V-86A18 18 0 0 1-16-104H18A18 18 0 0 1 36-86V-58Z"
      fill={ink.teal}
      stroke={ink.dark}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <path
      d="M-34-58V-86A17 17 0 0 1 0-86V-58Z"
      fill={open ? ink.dark : ink.uniform}
      stroke={ink.dark}
      strokeWidth={2}
    />
    {open && (
      <path
        d="M-34-58H0L-6-42H-42Z"
        fill={ink.uniform}
        stroke={ink.dark}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    )}
    <path
      d="M22-88V-118H34V-108H22"
      fill={ink.red}
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
  </>
)

// The site as a house: a door to an account, and a window where the clerk sits.
const House = ({
  open,
  clerk,
  name,
  who,
  inside,
}: {
  open: boolean
  clerk: boolean
  name: string
  who: string
  inside?: ReactNode
}) => (
  <>
    <rect
      x={-110}
      y={-190}
      width={232}
      height={190}
      fill={ink.pale}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <path
      d="M-126-186 6-246 138-186Z"
      fill={ink.shirt}
      stroke={ink.dark}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <Label at={[6, -199]} size={15} fill={ink.paper}>
      {name}
    </Label>
    {/* Window */}
    <rect
      x={26}
      y={-158}
      width={78}
      height={76}
      fill={clerk ? ink.light : ink.night}
      stroke={ink.dark}
      strokeWidth={2}
    />
    {clerk && (
      <g transform="translate(65 -108) scale(.86)">
        <Clerk mood="smile" />
      </g>
    )}
    <rect
      x={18}
      y={-84}
      width={94}
      height={11}
      rx={2}
      fill={ink.woodLight}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <rect x={26} y={-73} width={78} height={26} fill={ink.pale} />
    {/* Door */}
    <rect x={-92} y={-146} width={86} height={146} fill={ink.dark} />
    <Light d="M-88-142H-10V0H-88Z" strength={0.9} />
    {inside}
    <g
      style={{
        transform: `translateX(-90px) scaleX(${open ? 0.26 : 1})`,
        transition: "transform 500ms cubic-bezier(.77,0,.175,1)",
      }}
    >
      <rect
        y={-144}
        width={82}
        height={144}
        fill={ink.teal}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <path
        d="M12-130H70V-78H12ZM12-60H70V-14H12Z"
        fill="none"
        stroke={ink.dark}
        strokeWidth={1.8}
        opacity={0.5}
      />
      <circle
        cx={71}
        cy={-69}
        r={5}
        fill={ink.gold}
        stroke={ink.dark}
        strokeWidth={1.6}
      />
    </g>
    <rect
      x={-80}
      y={-170}
      width={62}
      height={20}
      rx={4}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <Label at={[-49, -155.5]} size={13}>
      {who}
    </Label>
  </>
)

function SpareKeyScene({ at, wide }: SceneProps) {
  const t = useWords(words)
  const [w, h] = wide ? STREET.wide : STREET.narrow
  const ground = wide ? 268 : 372
  const night = at >= 2
  const house: Point = wide ? [520, ground] : [190, ground - 96]
  const houseScale = wide ? 1 : 0.76
  const box: Point = wide ? [92, ground] : [58, ground]
  const window: Point = [house[0] + 48 * houseScale, house[1] - 92 * houseScale]
  const drop: Point = [box[0] + 2, box[1] - 116]
  const outside: Point = wide ? [250, ground + 4] : [180, ground + 4]
  const door: Point = [house[0] - 100 * houseScale, house[1] - 74 * houseScale]
  return (
    <>
      <rect width={w} height={h} fill={night ? ink.night : ink.day} />
      <Move to={[wide ? 300 : 40, wide ? 56 : 44]} show={!night}>
        <circle r={20} fill={ink.goldLight} />
      </Move>
      <Move to={[wide ? 300 : 40, wide ? 56 : 44]} show={night}>
        <path d="M8-18A20 20 0 1 0 18 10 17 17 0 0 1 8-18Z" fill={ink.light} />
      </Move>
      {/* A row of roofs far away. */}
      <path
        d={
          wide
            ? "M0 268V178L40 150 80 178V196H120V160H176V186L214 158 252 186V200H330V170H400V268Z"
            : "M0 300V210L34 186 68 210V230H110V300Z"
        }
        fill={night ? ink.nightWindow : ink.mid}
      />
      <rect
        y={ground - (wide ? 12 : 100)}
        width={w}
        height={h}
        fill={night ? ink.nightFloor : ink.floor}
      />
      <g transform={`${at0(house)} scale(${houseScale})`}>
        <House
          open={at === 1 || at === 3}
          clerk={!night || at === 3}
          name={t.site}
          who={t.names.ana}
          inside={
            <Move
              to={[-46, 12]}
              show={at === 1}
              delay={at === 1 ? 350 : 0}
              scale={0.98}
            >
              <AnaStanding left={-6} right={150} />
            </Move>
          }
        />
      </g>
      <Move
        to={add(door, 26 * houseScale, 0)}
        show={at === 2}
        scale={at === 2 ? 1.7 : 1.2}
        delay={at === 2 ? 700 : 0}
        ease="pop"
        ms={300}
      >
        <circle r={11.5} fill={ink.paper} />
        <Mark ok={false} />
      </Move>

      <g transform={at0(box)}>
        <Mailbox open={at >= 2} />
        <Label at={[0, 18]} size={13} fill={night ? ink.nightText : ink.dark}>
          {t.spareKey.mailbox}
        </Label>
      </g>

      {/* The mail with the key in it. */}
      <Trail
        from={[window[0] - 34, window[1] - 6]}
        to={[drop[0] + 34, drop[1] - 4]}
        bend={wide ? 60 : 34}
        show={at === 0 || at === 3}
        delay={at === 3 ? 100 : 0}
        fill={ink.teal}
      />
      <Move to={[drop[0] + 8, drop[1] - 16]} show={at === 0} ease="pop">
        <Envelope />
        <g transform="translate(-13 1) rotate(-90) scale(.56)">
          <TokenKey />
        </g>
      </Move>

      <Move to={outside} show={at === 0}>
        <AnaStanding mood="oh" left={8} right={118} />
        <Label at={[34, -134]} size={24}>
          ?
        </Label>
      </Move>
      <Move
        to={wide ? [360, ground + 6] : [212, ground - 34]}
        show={at === 1}
        delay={at === 1 ? 700 : 0}
        scale={1.2}
      >
        <SnappedKey />
      </Move>

      <Move to={wide ? [218, ground + 14] : [170, ground + 26]} show={at >= 2}>
        <Attacker
          name={t.names.thief}
          mood={at === 3 ? "smile" : "sad"}
          delay={at === 3 ? 500 : 0}
        />
      </Move>
      <Move
        to={wide ? [232, ground - 78] : [178, ground - 66]}
        show={at === 3}
        scale={at === 3 ? 1 : 0.9}
        delay={at === 3 ? 100 : 0}
        ms={300}
      >
        <Bubble w={wide ? 158 : 150}>
          <Label at={[0, -19]} size={13}>
            {t.spareKey.lie}
          </Label>
        </Bubble>
      </Move>
      <Move
        to={wide ? [240, ground - 14] : [192, ground - 6]}
        turn={at === 3 ? -34 : 14}
        show={at >= 2}
      >
        <AttackerArm />
        <Move to={[62, -2]} show={at === 2} turn={0}>
          <g transform="translate(6 -2) scale(1.1)">
            <SnappedKey />
          </g>
        </Move>
        <Move to={[56, 0]} show={at === 3} turn={-56} scale={1.1}>
          <TokenKey />
        </Move>
      </Move>
    </>
  )
}

const add = ([x, y]: Point, dx: number, dy: number): Point => [x + dx, y + dy]

export const SamePrint = () => (
  <SceneFigure
    scene={SamePrintScene}
    size={BOARD}
    text={useWords(words).samePrint}
  />
)
export const Salted = () => (
  <SceneFigure scene={SaltedScene} size={BOARD} text={useWords(words).salted} />
)
export const SlowLock = () => (
  <SceneFigure
    scene={SlowLockScene}
    size={DOORS}
    text={useWords(words).slowLock}
  />
)
export const SpareKey = () => (
  <SceneFigure
    scene={SpareKeyScene}
    size={STREET}
    text={useWords(words).spareKey}
  />
)
