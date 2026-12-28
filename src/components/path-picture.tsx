import type { CSSProperties, ReactNode } from "react"
import type { LessonTexts } from "@/lessons/all"
import { sha256 } from "@/lib/sha256"
import { cn } from "@/lib/utils"

// Every path has one picture from its own subject, drawn twice: a wide scene for
// the lesson on the stage and a square mark for small places. It's all plain
// shapes and code, so both languages share it and it renders on the server.

type Slug = keyof LessonTexts["paths"]
type Art = { hue: number; scene: ReactNode; mark: ReactNode }

const card = "fill-(--pic-card) stroke-(--pic-line)"
const soft = "fill-(--pic-soft)"
const mid = "fill-(--pic-mid)"
const ink = "fill-(--pic-ink)"
const line = "fill-none stroke-(--pic-ink)"

function Text({
  x,
  y,
  size = 15,
  className,
  children,
}: {
  x: number
  y: number
  size?: number
  className?: string
  children: ReactNode
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor="middle"
      dominantBaseline="central"
      className={cn("font-mono", className ?? ink)}
    >
      {children}
    </text>
  )
}

function Chip({
  x,
  y,
  w,
  children,
}: {
  x: number
  y: number
  w: number
  children: ReactNode
}) {
  return (
    <>
      <rect
        x={x - w / 2}
        y={y - 16}
        width={w}
        height={32}
        rx={9}
        strokeWidth={1.5}
        className={card}
      />
      <Text x={x} y={y}>
        {children}
      </Text>
    </>
  )
}

const Key = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g
    transform={`translate(${x} ${y}) scale(${s})`}
    strokeWidth={6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={line}
  >
    <circle cx={-16} cy={0} r={11} className="fill-(--pic-card)" />
    <path d="M-5 0H26M16 0v9M26 0v11" />
  </g>
)

// The 64 characters of a real hash, darker for higher values.
const HELLO = [...sha256("hello")].map((c) => parseInt(c, 16))
const shade = (v: number) => 0.12 + (v / 15) * 0.88

// Letters added up and divided by 5, the way the lesson builds its buckets.
const bucket = (w: string) =>
  [...w].reduce((n, c) => n + c.charCodeAt(0), 0) % 5
const KEYS = ["dog", "cat", "act"].map((k, i, all) => ({
  k,
  b: bucket(k),
  above: all.slice(0, i).filter((o) => bucket(o) === bucket(k)).length,
}))

// A round wax seal with a scalloped edge.
const seal = (cx: number, cy: number, r: number) =>
  Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2
    return (
      <circle
        key={i}
        cx={(cx + Math.cos(a) * r).toFixed(1)}
        cy={(cy + Math.sin(a) * r).toFixed(1)}
        r={(r * 0.3).toFixed(1)}
      />
    )
  })

// Which of 16 slots are left after each look for the one in slot 10, all the way down
// to that one.
const HALVES = [16, 8, 4, 2, 1].map((n) => {
  const from = Math.floor(10 / n) * n
  return Array.from({ length: n }, (_, i) => from + i)
})

const ART: Record<Slug, Art> = {
  // A list: values in numbered slots, one more on its way in.
  javascript: {
    hue: 88,
    scene: (
      <>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect
              x={34 + i * 85}
              y={112}
              width={77}
              height={77}
              rx={14}
              strokeWidth={i === 3 ? 2 : 1.5}
              strokeDasharray={i === 3 ? "6 6" : undefined}
              className={i === 3 ? "fill-none stroke-(--pic-mid)" : card}
            />
            <Text x={72.5 + i * 85} y={210} size={14}>
              {i}
            </Text>
          </g>
        ))}
        {['"pen"', '"cup"', '"key"'].map((t, i) => (
          <Text key={t} x={72.5 + i * 85} y={150.5} size={17}>
            {t}
          </Text>
        ))}
        <path
          d="M327.500 88v12m-6-5 6 6 6-6"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
        <Chip x={327.5} y={60} w={70}>
          {'"hat"'}
        </Chip>
      </>
    ),
    mark: (
      <>
        <rect x={7} y={19} width={15} height={15} rx={4} className={ink} />
        <rect x={26} y={19} width={15} height={15} rx={4} className={mid} />
        <rect x={26} y={7} width={15} height={6} rx={3} className={ink} />
        <path
          d="M7 40h34"
          strokeWidth={3}
          strokeLinecap="round"
          className="stroke-(--pic-mid)"
        />
      </>
    ),
  },

  // A program: how far in a line starts says what it belongs to.
  python: {
    hue: 270,
    scene: (
      <>
        <rect
          x={44}
          y={30}
          width={312}
          height={200}
          rx={20}
          strokeWidth={1.5}
          className={card}
        />
        {[
          { in: 0, w: 128, tone: ink },
          { in: 1, w: 176, tone: mid },
          { in: 1, w: 120, tone: mid },
          { in: 2, w: 132, tone: soft },
          { in: 0, w: 96, tone: ink },
        ].map((l, i) => (
          <g key={i}>
            {Array.from({ length: l.in * 4 }, (_, n) => (
              <circle
                key={n}
                cx={76 + n * 12}
                cy={62 + i * 34}
                r={2.5}
                className={ink}
              />
            ))}
            <rect
              x={70 + l.in * 48}
              y={53 + i * 34}
              width={l.w}
              height={18}
              rx={9}
              className={l.tone}
            />
          </g>
        ))}
        {[
          [212, 62],
          [252, 130],
        ].map(([x, y]) => (
          <g key={y} className={ink}>
            <circle cx={x} cy={y - 5} r={3} />
            <circle cx={x} cy={y + 5} r={3} />
          </g>
        ))}
      </>
    ),
    mark: (
      <>
        <rect x={6} y={8} width={24} height={8} rx={4} className={ink} />
        <rect x={16} y={20} width={26} height={8} rx={4} className={mid} />
        <rect x={16} y={32} width={18} height={8} rx={4} className={mid} />
        <path
          d="M8 22v16"
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray="0.1 6"
          className={line}
        />
      </>
    ),
  },

  // Each value only fits the hole of its own type.
  typescript: {
    hue: 245,
    scene: (
      <>
        <rect
          x={36}
          y={96}
          width={328}
          height={108}
          rx={20}
          strokeWidth={1.5}
          className={card}
        />
        <circle cx={96} cy={141} r={27} className={mid} />
        <rect x={173} y={114} width={54} height={54} rx={8} className={soft} />
        <path d="M304 113l30 54h-60z" className={soft} />
        <Text x={96} y={141} size={14}>
          {'"Ana"'}
        </Text>
        <Text x={96} y={186} size={14}>
          string
        </Text>
        <Text x={200} y={186} size={14}>
          number
        </Text>
        <Text x={304} y={186} size={14}>
          boolean
        </Text>
        <rect x={173} y={26} width={54} height={54} rx={8} className={ink} />
        <Text x={200} y={53} size={18} className="fill-(--pic-card)">
          30
        </Text>
      </>
    ),
    mark: (
      <>
        <circle cx={15} cy={15} r={8.5} className={mid} />
        <rect x={25} y={7} width={16} height={16} rx={3.5} className={ink} />
        <path
          d="M15 25.500l9 15.500H6z"
          strokeWidth={2}
          strokeLinejoin="round"
          className={cn(ink, "stroke-(--pic-ink)")}
        />
        <rect x={26} y={26} width={14} height={14} rx={3.5} className={mid} />
      </>
    ),
  },

  // A painting on an easel: a card with a tick, and the brush that just made it.
  react: {
    hue: 170,
    scene: (
      <>
        <path
          d="M150 178 122 232M250 178l28 54M200 178v44M200 40V22"
          strokeWidth={7}
          strokeLinecap="round"
          className="fill-none stroke-(--pic-mid)"
        />
        <rect
          x={112}
          y={38}
          width={176}
          height={142}
          rx={10}
          strokeWidth={1.5}
          className={card}
        />
        <rect x={96} y={176} width={208} height={12} rx={6} className={mid} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x={134}
              y={60 + i * 36}
              width={22}
              height={22}
              rx={7}
              strokeWidth={2}
              className={i < 2 ? "fill-(--pic-mid) stroke-none" : card}
            />
            {i < 2 && (
              <path
                d={`M139.500 ${71.5 + i * 36}l4 4 7.500-8`}
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="fill-none stroke-(--pic-card)"
              />
            )}
            <rect
              x={168}
              y={66 + i * 36}
              width={[84, 60, 72][i]}
              height={10}
              rx={5}
              className={i < 2 ? ink : soft}
            />
          </g>
        ))}
        <g transform="rotate(38 292 96)">
          <rect x={287} y={14} width={10} height={64} rx={5} className={mid} />
          <rect x={285} y={74} width={14} height={14} className={soft} />
          <path d="M285 88h14q2 16-7 28-9-12-7-28Z" className={ink} />
        </g>
      </>
    ),
    mark: (
      <g transform="scale(.48)">
        <path
          d="M34 66 26 88M66 66l8 22M50 22V12"
          strokeWidth={5}
          strokeLinecap="round"
          className="fill-none stroke-(--pic-mid)"
        />
        <rect
          x={18}
          y={20}
          width={64}
          height={48}
          rx={6}
          strokeWidth={3}
          className="fill-(--pic-card) stroke-(--pic-ink)"
        />
        <path
          d="M34 44l10 10 20-21"
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-none stroke-(--pic-ink)"
        />
      </g>
    ),
  },

  // A table, and the one row a question picks out of it.
  sql: {
    hue: 38,
    scene: (
      <>
        <rect
          x={58}
          y={30}
          width={250}
          height={200}
          rx={16}
          strokeWidth={1.5}
          className={card}
        />
        <path
          d="M58 46a16 16 0 0 1 16-16H292a16 16 0 0 1 16 16V70H58Z"
          className={soft}
        />
        {[86, 152, 246].map((x, i) => (
          <rect
            key={x}
            x={x}
            y={45}
            width={[22, 58, 34][i]}
            height={10}
            rx={5}
            className={ink}
          />
        ))}
        {[0, 1, 3].map((row) =>
          [86, 152, 246].map((x, i) => (
            <rect
              key={`${row}-${x}`}
              x={x}
              y={86 + row * 40}
              width={[14, [72, 48, 0, 62][row], 26][i]}
              height={9}
              rx={4.5}
              className={mid}
              opacity={0.55}
            />
          ))
        )}
        <rect
          x={82}
          y={148}
          width={272}
          height={44}
          rx={12}
          strokeWidth={2.5}
          className="fill-(--pic-card) stroke-(--pic-ink)"
        />
        <Text x={108} y={170} size={16}>
          3
        </Text>
        <rect x={136} y={164} width={92} height={12} rx={6} className={ink} />
        <rect x={262} y={164} width={36} height={12} rx={6} className={mid} />
        <path
          d="M320 170l7 7 13-14"
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
      </>
    ),
    mark: (
      <>
        <rect x={7} y={8} width={34} height={8} rx={3} className={mid} />
        <rect x={7} y={20} width={34} height={9} rx={3} className={ink} />
        <rect x={7} y={33} width={34} height={8} rx={3} className={mid} />
      </>
    ),
  },

  // A dialog with a switch in focus and the key that presses it.
  "ui-sdk": {
    hue: 20,
    scene: (
      <>
        <rect
          x={62}
          y={42}
          width={276}
          height={150}
          rx={18}
          strokeWidth={1.5}
          className={card}
        />
        <rect x={86} y={66} width={104} height={12} rx={6} className={ink} />
        <path
          d="M304 66l12 12m0-12-12 12"
          strokeWidth={3}
          strokeLinecap="round"
          className="stroke-(--pic-mid)"
        />
        <rect x={86} y={118} width={92} height={10} rx={5} className={soft} />
        <rect x={86} y={138} width={64} height={10} rx={5} className={soft} />
        <rect
          x={240}
          y={110}
          width={82}
          height={48}
          rx={24}
          strokeWidth={3}
          className="fill-none stroke-(--pic-mid)"
        />
        <rect x={247} y={117} width={68} height={34} rx={17} className={ink} />
        <circle cx={298} cy={134} r={13} className="fill-(--pic-card)" />
        <path
          d="M281 170v22"
          strokeWidth={2.5}
          strokeDasharray="2 6"
          strokeLinecap="round"
          className={line}
        />
        <rect x={228} y={202} width={106} height={34} rx={9} className={mid} />
        <rect
          x={228}
          y={198}
          width={106}
          height={34}
          rx={9}
          strokeWidth={1.5}
          className={card}
        />
        <Text x={281} y={215} size={14}>
          Space
        </Text>
      </>
    ),
    mark: (
      <>
        <rect x={5} y={13} width={38} height={22} rx={11} className={ink} />
        <circle cx={32} cy={24} r={7.5} className="fill-(--pic-card)" />
      </>
    ),
  },

  // A test truck on the bridge, before anyone else may cross.
  testing: {
    hue: 38,
    scene: (
      <>
        <path
          d="M0 150H92L84 196L98 260H0ZM400 150H308L318 190L304 260H400Z"
          className={mid}
        />
        <path
          d="M88 206Q200 132 312 206"
          strokeWidth={8}
          strokeLinecap="round"
          className={line}
        />
        {Array.from({ length: 6 }, (_, i) => (
          <rect
            key={i}
            x={90 + i * 37}
            y={146}
            width={34}
            height={14}
            rx={3}
            strokeWidth={1.5}
            className={card}
          />
        ))}
        <rect
          x={134}
          y={66}
          width={92}
          height={66}
          rx={8}
          strokeWidth={1.5}
          className={card}
        />
        <path d="M230 86H252Q258 86 261 92L270 110V132H230Z" className={ink} />
        <circle cx={158} cy={134} r={12} className={ink} />
        <circle cx={246} cy={134} r={12} className={ink} />
        <path
          d="M164 98l11 12 22-25"
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
      </>
    ),
    mark: (
      <>
        <path
          d="M5 41Q24 22 43 41"
          strokeWidth={4.5}
          strokeLinecap="round"
          className="fill-none stroke-(--pic-mid)"
        />
        <rect x={4} y={26} width={40} height={6} rx={3} className={mid} />
        <path
          d="M14 13l7 7 13-14"
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
      </>
    ),
  },

  // A word and the fingerprint it always gets.
  hashing: {
    hue: 190,
    scene: (
      <>
        <Chip x={92} y={130} w={84}>
          hello
        </Chip>
        <path
          d="M146 130h28m-8-8 8 8-8 8"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
        {HELLO.map((v, i) => (
          <rect
            key={i}
            x={194 + (i % 8) * 21}
            y={47 + Math.floor(i / 8) * 21}
            width={18}
            height={18}
            rx={4}
            opacity={shade(v)}
            className={ink}
          />
        ))}
      </>
    ),
    mark: HELLO.slice(0, 16).map((v, i) => (
      <rect
        key={i}
        x={6 + (i % 4) * 9.4}
        y={6 + Math.floor(i / 4) * 9.4}
        width={7.8}
        height={7.8}
        rx={1.8}
        opacity={shade(v)}
        className={ink}
      />
    )),
  },

  // Keys in buckets. cat and act share one.
  "hash-tables": {
    hue: 150,
    scene: (
      <>
        {[0, 1, 2, 3, 4].map((b) => (
          <g key={b}>
            <path
              d={`M${38 + b * 66} 58v124a12 12 0 0 0 12 12h36a12 12 0 0 0 12-12V58`}
              strokeWidth={2.5}
              strokeLinecap="round"
              className="fill-(--pic-card) stroke-(--pic-mid)"
            />
            <Text x={68 + b * 66} y={214} size={14}>
              {b}
            </Text>
          </g>
        ))}
        {KEYS.map(({ k, b, above }) => (
          <g key={k}>
            <rect
              x={45 + b * 66}
              y={157 - above * 36}
              width={46}
              height={30}
              rx={7}
              className={above ? mid : ink}
            />
            <Text
              x={68 + b * 66}
              y={172 - above * 36}
              size={15}
              className={above ? ink : "fill-(--pic-card)"}
            >
              {k}
            </Text>
          </g>
        ))}
      </>
    ),
    mark: (
      <>
        <path
          d="M6 8v29a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V8M30 8v29a4 4 0 0 0 4 4h4a4 4 0 0 0 4-4V8"
          transform="translate(0 -1)"
          strokeWidth={2.5}
          strokeLinecap="round"
          className="fill-none stroke-(--pic-mid)"
        />
        <rect x={8.5} y={28} width={7} height={8} rx={2} className={ink} />
        <rect x={32.5} y={28} width={7} height={8} rx={2} className={ink} />
        <rect x={32.5} y={18} width={7} height={8} rx={2} className={ink} />
      </>
    ),
  },

  // A password as dots, and the salt that goes in with it.
  passwords: {
    hue: 285,
    scene: (
      <>
        <rect
          x={48}
          y={150}
          width={304}
          height={70}
          rx={20}
          strokeWidth={1.5}
          className={card}
        />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={86 + i * 34} cy={185} r={9} className={ink} />
        ))}
        <path
          d="M290 168v34"
          strokeWidth={4}
          strokeLinecap="round"
          className="stroke-(--pic-mid)"
        />
        <g transform="translate(262 78) rotate(-128)">
          <path
            d="M-26 40-32-16H32L26 40Q26 46 20 46H-20Q-26 46-26 40Z"
            strokeWidth={1.5}
            className={card}
          />
          <path d="M-30.500 2H30.500L27.500 26H-27.500Z" className={mid} />
          <path d="M-32-16Q-32-44 0-44T32-16Z" className={ink} />
        </g>
        {[
          [208, 112],
          [190, 126],
          [214, 132],
          [178, 108],
          [198, 142],
          [172, 134],
        ].map(([x, y]) => (
          <rect
            key={x}
            x={x}
            y={y}
            width={7}
            height={7}
            rx={1.5}
            className={ink}
          />
        ))}
      </>
    ),
    mark: (
      <>
        <rect x={4} y={14} width={40} height={20} rx={7} className={mid} />
        {[13, 22, 31].map((x) => (
          <circle key={x} cx={x} cy={24} r={3.2} className={ink} />
        ))}
        <path
          d="M38 19v10"
          strokeWidth={2.5}
          strokeLinecap="round"
          className={line}
        />
      </>
    ),
  },

  // A ticket in three parts, the last one sealed.
  jwt: {
    hue: 55,
    scene: (
      <>
        <rect
          x={30}
          y={78}
          width={340}
          height={104}
          rx={16}
          strokeWidth={1.5}
          className={card}
        />
        <path
          d="M134 90v80M252 90v80"
          strokeWidth={2.5}
          strokeDasharray="1 8"
          strokeLinecap="round"
          className="stroke-(--pic-mid)"
        />
        {[
          { x: 82, t: "header" },
          { x: 193, t: "payload" },
        ].map((p) => (
          <Text key={p.t} x={p.x} y={104} size={14}>
            {p.t}
          </Text>
        ))}
        <rect x={52} y={128} width={60} height={9} rx={4.5} className={soft} />
        <rect x={52} y={146} width={40} height={9} rx={4.5} className={soft} />
        <rect x={153} y={128} width={80} height={9} rx={4.5} className={mid} />
        <rect x={153} y={146} width={56} height={9} rx={4.5} className={mid} />
        <g className={ink}>
          {seal(311, 130, 32)}
          <circle cx={311} cy={130} r={33} />
        </g>
        <path
          d="M298 131l9 9 17-19"
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-none stroke-(--pic-card)"
        />
      </>
    ),
    mark: (
      <>
        <rect x={5} y={10} width={12} height={28} rx={3.5} className={mid} />
        <rect x={19.5} y={10} width={12} height={28} rx={3.5} className={mid} />
        <g className={ink}>
          {seal(36, 24, 7)}
          <circle cx={36} cy={24} r={7.5} />
        </g>
      </>
    ),
  },

  // A key kept inside a cookie that scripts can't open.
  auth: {
    hue: 350,
    scene: (
      <>
        <path
          d="M200 40a90 90 0 1 0 89 77 26 26 0 0 1-36-25 30 30 0 0 1-34-50 92 92 0 0 0-19-2z"
          strokeWidth={1.5}
          className={card}
        />
        {[
          [152, 88, 8],
          [136, 142, 6],
          [172, 192, 8],
          [238, 188, 6],
          [262, 146, 5],
          [196, 68, 5],
        ].map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} className={mid} />
        ))}
        <Key x={196} y={130} s={1.5} />
        <circle cx={300} cy={62} r={6} className={mid} />
        <circle cx={284} cy={84} r={4} className={mid} />
      </>
    ),
    mark: (
      <>
        <path
          d="M24 5a19 19 0 1 0 18.800 16 6 6 0 0 1-7.500-5.500A7 7 0 0 1 28 5.500 19 19 0 0 0 24 5z"
          className={mid}
        />
        <g
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        >
          <circle cx={17} cy={25} r={4.5} />
          <path d="M21.500 25H33M29 25v4" />
        </g>
      </>
    ),
  },

  // A page in a wall of bricks. One brick is missing, and something looks through it.
  "web-attacks": {
    hue: 97,
    scene: (
      <>
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3, 4].map((i) => {
            const x = 40 + i * 68 - (row % 2 ? 34 : 0)
            // The hole is in the middle.
            if (row === 2 && i === 2) return null
            return (
              <rect
                key={`${row}-${i}`}
                x={x}
                y={36 + row * 38}
                width={62}
                height={32}
                rx={7}
                strokeWidth={1.5}
                className={(row * 3 + i) % 4 === 1 ? mid : card}
              />
            )
          })
        )}
        <rect x={176} y={112} width={62} height={32} rx={7} className={ink} />
        {[196, 218].map((x) => (
          <g key={x}>
            <circle cx={x} cy={128} r={7.5} className="fill-(--pic-card)" />
            <circle cx={x + 2} cy={128} r={3.5} className={ink} />
          </g>
        ))}
      </>
    ),
    mark: (
      <>
        {[
          [5, 8, 17],
          [26, 8, 17],
          [5, 34, 17],
          [26, 34, 17],
        ].map(([x, y, w]) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={w}
            height={9}
            rx={2.5}
            className={mid}
          />
        ))}
        <rect x={12} y={20} width={24} height={11} rx={3} className={ink} />
        <circle cx={20} cy={25.5} r={2.6} className="fill-(--pic-card)" />
        <circle cx={28} cy={25.5} r={2.6} className="fill-(--pic-card)" />
      </>
    ),
  },

  // Two sites and the way between them: over with a question, back with a key.
  "log-in-with-another-site": {
    hue: 170,
    scene: (
      <>
        {[92, 308].map((x, i) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <rect
              x={-58}
              y={92}
              width={116}
              height={108}
              rx={12}
              strokeWidth={1.5}
              className={card}
            />
            <path d="M-68 92-54 60H54L68 92Z" className={i ? ink : mid} />
            <rect
              x={-40}
              y={150}
              width={80}
              height={12}
              rx={6}
              className={soft}
            />
            <rect
              x={-40}
              y={172}
              width={52}
              height={12}
              rx={6}
              className={soft}
            />
          </g>
        ))}
        <path
          d="M164 112h64m-9-9 9 9-9 9"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
        <path
          d="M236 196h-64m9-9-9 9 9 9"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
        <Key x={196} y={154} s={0.9} />
      </>
    ),
    mark: (
      <>
        <rect x={5} y={18} width={14} height={20} rx={3.5} className={mid} />
        <rect x={29} y={18} width={14} height={20} rx={3.5} className={ink} />
        <path
          d="M12 13q12-10 24 0m-1-6 1 6-6 0"
          strokeWidth={2.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
      </>
    ),
  },

  // Two keys that belong together: one stays in the phone, the other goes out.
  passkeys: {
    hue: 105,
    scene: (
      <>
        <rect x={62} y={34} width={112} height={192} rx={22} className={ink} />
        <rect
          x={72}
          y={50}
          width={92}
          height={160}
          rx={12}
          className="fill-(--pic-card)"
        />
        <g transform="translate(118 122) rotate(90)">
          <Key x={-4} y={0} s={1.25} />
        </g>
        <path
          d="M192 130h34m-10-10 10 10-10 10"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
        <rect
          x={246}
          y={72}
          width={96}
          height={116}
          rx={14}
          strokeWidth={1.5}
          className={card}
        />
        <g
          transform="translate(294 126) rotate(90)"
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1 9"
          className={line}
        >
          <circle cx={-20} cy={0} r={13} />
          <path d="M-6 0H30M18 0v11M30 0v13" />
        </g>
      </>
    ),
    mark: (
      <>
        <rect x={5} y={6} width={20} height={36} rx={5.5} className={ink} />
        <rect
          x={9}
          y={11}
          width={12}
          height={24}
          rx={2.5}
          className="fill-(--pic-card)"
        />
        <circle cx={35} cy={19} r={6} className={mid} />
        <path
          d="M35 25v15M35 33h5M35 39h5"
          strokeWidth={3}
          strokeLinecap="round"
          className="fill-none stroke-(--pic-mid)"
        />
      </>
    ),
  },

  // One loop, three times around.
  go: {
    hue: 220,
    scene: (
      <>
        <path
          d="M200 44a86 86 0 1 1-80.800 56.600"
          strokeWidth={16}
          strokeLinecap="round"
          className="fill-none stroke-(--pic-soft)"
        />
        <path
          d="M104 118l14-20 21 13"
          strokeWidth={9}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-none stroke-(--pic-mid)"
        />
        {[
          [200, 44],
          [284, 148],
          [152, 201],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={23} className={i === 0 ? ink : mid} />
            <Text x={x} y={y} size={18} className={i === 0 ? "fill-(--pic-card)" : ink}>
              {i}
            </Text>
          </g>
        ))}
        <Text x={200} y={130} size={26}>
          for
        </Text>
      </>
    ),
    mark: (
      <>
        <path
          d="M24 8a16 16 0 1 1-15 10.500"
          strokeWidth={5}
          strokeLinecap="round"
          className="fill-none stroke-(--pic-mid)"
        />
        <circle cx={24} cy={8} r={5.5} className={ink} />
        <circle cx={38} cy={31.5} r={5.5} className={ink} />
        <circle cx={14} cy={36.5} r={5.5} className={ink} />
      </>
    ),
  },

  // A line of blocks, one more to come, and what the model gets: their numbers.
  "how-llms-work": {
    hue: 125,
    scene: (
      <>
        {[
          { x: 76, w: 72, text: "st", id: "301" },
          { x: 162, w: 84, text: "raw", id: "1831" },
          { x: 262, w: 100, text: "berry", id: "8396" },
        ].map(({ x, w, text, id }) => (
          <g key={id}>
            <rect
              x={x - w / 2}
              y={82}
              width={w}
              height={64}
              rx={12}
              strokeWidth={1.5}
              className={card}
            />
            <Text x={x} y={114} size={22}>
              {text}
            </Text>
            <path
              d={`M${x} 154v14`}
              strokeWidth={2.5}
              strokeLinecap="round"
              className="fill-none stroke-(--pic-mid)"
            />
            <rect
              x={x - 28}
              y={176}
              width={56}
              height={28}
              rx={8}
              className={mid}
            />
            <Text x={x} y={190.5} size={14}>
              {id}
            </Text>
          </g>
        ))}
        <rect
          x={322}
          y={82}
          width={48}
          height={64}
          rx={12}
          strokeWidth={2}
          strokeDasharray="6 6"
          className="fill-none stroke-(--pic-ink)"
        />
        <Text x={346} y={114} size={24}>
          ?
        </Text>
      </>
    ),
    mark: (
      <>
        <rect x={5} y={15} width={16} height={18} rx={4} className={ink} />
        <rect x={24} y={15} width={9} height={18} rx={3.5} className={mid} />
        <rect
          x={36.5}
          y={16.5}
          width={7}
          height={15}
          rx={3}
          strokeWidth={2.5}
          strokeDasharray="3 3"
          className={line}
        />
      </>
    ),
  },

  // Cutting a list in half until one is left.
  algorithms: {
    hue: 272,
    scene: HALVES.map((left, row) =>
      left.map((slot) => (
        <rect
          key={`${row}-${slot}`}
          x={33 + slot * 21}
          y={42 + row * 38}
          width={18}
          height={28}
          rx={5}
          strokeWidth={1.5}
          className={slot === 10 ? ink : row % 2 ? soft : card}
        />
      ))
    ),
    mark: (
      <>
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={6 + i * 9.5}
            y={7}
            width={7.5}
            height={9}
            rx={2}
            className={i === 2 ? ink : mid}
          />
        ))}
        {[2, 3].map((i) => (
          <rect
            key={i}
            x={6 + i * 9.5}
            y={20}
            width={7.5}
            height={9}
            rx={2}
            className={i === 2 ? ink : mid}
          />
        ))}
        <rect x={25} y={33} width={7.5} height={9} rx={2} className={ink} />
      </>
    ),
  },

  // Houses that sold, and the line that comes closest to all of them.
  "machine-learning": {
    hue: 300,
    scene: (
      <>
        <path
          d="M52 40V214H356"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-none stroke-(--pic-mid)"
        />
        <path
          d="M52 214 340 58"
          strokeWidth={7}
          strokeLinecap="round"
          className={line}
        />
        {[
          [112, 160],
          [172, 172],
          [232, 98],
          [292, 104],
        ].map(([x, y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <path
              d="M-17-3 0-19 17-3V17H-17Z"
              strokeWidth={1.5}
              strokeLinejoin="round"
              className={card}
            />
            <rect x={-5} y={2} width={10} height={10} rx={2} className={mid} />
          </g>
        ))}
      </>
    ),
    mark: (
      <>
        <path
          d="M8 39 40 12"
          strokeWidth={5}
          strokeLinecap="round"
          className={line}
        />
        <circle cx={14} cy={23} r={4.5} className={mid} />
        <circle cx={26} cy={36} r={4.5} className={mid} />
        <circle cx={38} cy={27} r={4.5} className={mid} />
      </>
    ),
  },

  // A capsule goes down with a question, through one function, and up with an answer.
  "build-an-api": {
    hue: 70,
    scene: (
      <>
        {["stroke-(--pic-line)", "stroke-(--pic-soft)"].map((c, i) => (
          <path
            key={c}
            d="M116-20V150Q116 196 162 196H238Q284 196 284 150V-20"
            strokeWidth={i ? 61 : 64}
            className={cn("fill-none", c)}
          />
        ))}
        {[
          [116, 84, "GET", mid],
          [284, 60, "200", ink],
        ].map(([x, y, text, cap]) => (
          <g key={text} transform={`translate(${x} ${y})`}>
            <rect
              x={-24}
              y={-40}
              width={48}
              height={80}
              rx={22}
              strokeWidth={1.5}
              className={card}
            />
            {[1, -1].map((side) => (
              <path
                key={side}
                d="M-24-18Q-24-40 0-40T24-18Z"
                transform={`scale(1 ${side})`}
                className={cap as string}
              />
            ))}
            <Text x={0} y={0} size={17}>
              {text}
            </Text>
          </g>
        ))}
        <path
          d="M116 140v18m-7-7 7 8 7-8M284 158v-18m-7 7 7-8 7 8"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
        <rect
          x={150}
          y={160}
          width={100}
          height={72}
          rx={16}
          strokeWidth={1.5}
          className={card}
        />
        <Text x={200} y={196} size={26}>
          {"{ }"}
        </Text>
      </>
    ),
    mark: (
      <>
        <path
          d="M13 2V27Q13 38 24 38T35 27V2"
          strokeWidth={13}
          className="fill-none stroke-(--pic-mid)"
        />
        <rect x={8.5} y={8} width={9} height={16} rx={4.5} className={ink} />
        <rect
          x={30.5}
          y={5}
          width={9}
          height={16}
          rx={4.5}
          className="fill-(--pic-card)"
        />
        <circle cx={24} cy={38} r={6.5} className={ink} />
      </>
    ),
  },

  // A line of commits, and one that goes its own way and comes back.
  git: {
    hue: 337,
    scene: (
      <>
        <path
          d="M36 178H364"
          strokeWidth={7}
          strokeLinecap="round"
          className={line}
        />
        <path
          d="M108 178C140 178 132 92 172 92H228C268 92 260 178 292 178"
          strokeWidth={7}
          strokeLinecap="round"
          className="fill-none stroke-(--pic-mid)"
        />
        {[
          [108, 178],
          [200, 178],
          [292, 178],
        ].map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r={17}
            strokeWidth={6}
            className="fill-(--pic-card) stroke-(--pic-ink)"
          />
        ))}
        {[172, 228].map((x) => (
          <circle
            key={x}
            cx={x}
            cy={92}
            r={14}
            strokeWidth={5}
            className="fill-(--pic-card) stroke-(--pic-mid)"
          />
        ))}
        <Chip x={292} y={224} w={72}>
          main
        </Chip>
        <Chip x={200} y={44} w={80}>
          cakes
        </Chip>
      </>
    ),
    mark: (
      <>
        <path
          d="M13 12V36M13 30C13 22 34 27 34 17"
          strokeWidth={4}
          strokeLinecap="round"
          className={line}
        />
        <circle cx={13} cy={11} r={5} className={ink} />
        <circle cx={13} cy={37} r={5} className={ink} />
        <circle cx={34} cy={14} r={5} className={mid} />
      </>
    ),
  },

  // A crane puts the next box on the dock. The whole kitchen of an app is in it.
  "docker-and-deploys": {
    hue: 258,
    scene: (
      <>
        <path
          d="M40 232H360"
          strokeWidth={7}
          strokeLinecap="round"
          className={line}
        />
        <path
          d="M76 232V40H262V66"
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
        <path d="M76 84L122 40" strokeWidth={5} className={line} />
        <path
          d="M262 66L212 96M262 66L312 96"
          strokeWidth={3}
          strokeLinecap="round"
          className={line}
        />
        {[
          { x: 196, y: 96, tone: mid },
          { x: 98, y: 180, tone: soft },
          { x: 230, y: 180, tone: soft },
        ].map(({ x, y, tone }) => (
          <g key={x}>
            <rect
              x={x}
              y={y}
              width={x === 196 ? 132 : 126}
              height={52}
              rx={5}
              strokeWidth={4}
              className={cn(tone, "stroke-(--pic-ink)")}
            />
            <path
              d={[22, 44, 66, 88, 110]
                .map((n) => `M${x + n - 2} ${y + 10}V${y + 42}`)
                .join("")}
              strokeWidth={3}
              strokeLinecap="round"
              className={line}
            />
          </g>
        ))}
      </>
    ),
    mark: (
      <>
        <path
          d="M24 4V11M24 11L13 19M24 11L35 19"
          strokeWidth={3}
          strokeLinecap="round"
          className={line}
        />
        <rect x={6} y={19} width={36} height={22} rx={3} className={mid} />
        <path
          d="M15 24V36M24 24V36M33 24V36"
          strokeWidth={3}
          strokeLinecap="round"
          className={line}
        />
      </>
    ),
  },

  // Two mountains, a cable between them and an envelope on its way.
  html: {
    hue: 205,
    scene: (
      <>
        <path d="M0 214q60-26 120-8t132-6 148 8v52H0Z" className={soft} />
        <g className="fill-(--pic-card)">
          <ellipse cx={74} cy={74} rx={42} ry={12} />
          <ellipse cx={62} cy={64} rx={20} ry={13} />
          <ellipse cx={334} cy={150} rx={36} ry={10} />
          <ellipse cx={346} cy={141} rx={17} ry={11} />
        </g>
        <path d="M212 184Q190 220 118 236" strokeWidth={2.5} className={line} />
        <g transform="rotate(10 214 112)">
          <path d="M214 32 276 92 214 196 152 92Z" className={mid} />
          <path d="M214 32 276 92H214ZM214 196 152 92H214Z" className={ink} />
          <path
            d="M214 32 276 92 214 196 152 92ZM214 32V196M152 92H276"
            strokeWidth={4}
            strokeLinejoin="round"
            className="fill-none stroke-(--pic-card)"
          />
        </g>
        <Text x={318} y={70} size={34}>
          {"</>"}
        </Text>
      </>
    ),
    mark: (
      <>
        <path
          d="M23 34q-2 8-12 9"
          strokeWidth={2.8}
          strokeLinecap="round"
          className="fill-none stroke-(--pic-mid)"
        />
        <g transform="rotate(12 24 21)">
          <path d="M24 5 37 18 24 38 11 18Z" className={mid} />
          <path d="M24 5 37 18H24ZM24 38 11 18H24Z" className={ink} />
        </g>
      </>
    ),
  },
  "how-the-web-works": {
    hue: 325,
    scene: (
      <>
        <path d="M0 260V150l52-26 44 18 44 118Z" className={soft} />
        <path d="M400 260V122l-58-24-46 22-46 140Z" className={soft} />
        <path
          d="M0 150l52-26 44 18 7 19-26-9-22 13-27-14-28 15Z"
          className="fill-(--pic-card)"
        />
        <path
          d="M400 122l-58-24-46 22-7 21 26-10 24 13 28-14 33 13Z"
          className="fill-(--pic-card)"
        />
        <path d="M58 92Q200 124 336 62" strokeWidth={3} className={line} />
        <path
          d="M58 90v42m278-72v46"
          strokeWidth={6}
          strokeLinecap="round"
          className={line}
        />
        <path d="M196 104v18" strokeWidth={3} className={line} />
        <rect x={152} y={122} width={88} height={66} rx={15} className={ink} />
        <rect
          x={168}
          y={136}
          width={56}
          height={38}
          rx={5}
          strokeWidth={1.5}
          className={card}
        />
        <path
          d="M171 140l25 19 25-19"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={line}
        />
      </>
    ),
    mark: (
      <>
        <path
          d="M5 11Q24 18 43 8M24 15v6"
          strokeWidth={3}
          strokeLinecap="round"
          className="fill-none stroke-(--pic-mid)"
        />
        <rect x={8} y={20} width={32} height={22} rx={5} className={ink} />
        <path
          d="M14 27l10 7 10-7"
          strokeWidth={2.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-none stroke-(--pic-card)"
        />
      </>
    ),
  },
  // The fair at night: a wheel that carries everybody, a booth, and a line in front.
  "system-design": {
    hue: 5,
    scene: (
      <>
        <path d="M0 260v-34Q110 196 214 222T400 212v48Z" className={soft} />
        <path
          d="M118 118 84 232M118 118l34 114"
          strokeWidth={7}
          strokeLinecap="round"
          className="fill-none stroke-(--pic-mid)"
        />
        <circle
          cx={118}
          cy={118}
          r={76}
          strokeWidth={5}
          className="fill-none stroke-(--pic-mid)"
        />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4 + 0.2
          const x = (118 + Math.cos(a) * 76).toFixed(1)
          const y = (118 + Math.sin(a) * 76).toFixed(1)
          return (
            <g key={i}>
              <path
                d={`M118 118L${x} ${y}`}
                strokeWidth={2.5}
                className="fill-none stroke-(--pic-mid)"
              />
              <circle
                cx={x}
                cy={y}
                r={12}
                strokeWidth={2}
                className={i % 3 ? card : `${ink} stroke-(--pic-card)`}
              />
            </g>
          )
        })}
        <circle cx={118} cy={118} r={9} className={ink} />
        <rect
          x={286}
          y={116}
          width={90}
          height={112}
          strokeWidth={1.5}
          className={card}
        />
        <rect x={298} y={144} width={66} height={40} rx={4} className={ink} />
        <rect x={280} y={184} width={102} height={44} rx={4} className={mid} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M${276 + i * 22} 98h22v24a11 11 0 0 1-22 0Z`}
            className={i % 2 ? "fill-(--pic-card)" : ink}
          />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${254 - i * 34} 0)`}>
            <rect
              x={-10}
              y={200}
              width={20}
              height={30}
              rx={10}
              className={i ? mid : ink}
            />
            <circle cy={192} r={8.5} className={i ? mid : ink} />
          </g>
        ))}
      </>
    ),
    mark: (
      <>
        <rect x={8} y={18} width={32} height={24} rx={3} className={ink} />
        <rect
          x={14}
          y={24}
          width={20}
          height={9}
          rx={2}
          className="fill-(--pic-card)"
        />
        {[0, 1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M${4 + i * 10} 7h10v9a5 5 0 0 1-10 0Z`}
            className={
              i % 2
                ? "fill-(--pic-card) stroke-(--pic-ink)"
                : `${ink} stroke-(--pic-ink)`
            }
          />
        ))}
      </>
    ),
  },
}

const artOf = (slug: string) => ART[slug as Slug]

// The path's own color, for the surface a picture sits on.
export const pathHue = (slug: string) =>
  ({ "--pic-hue": artOf(slug).hue }) as CSSProperties

export function PathPicture({
  slug,
  className,
}: {
  slug: string
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 400 260"
      aria-hidden="true"
      style={pathHue(slug)}
      className={cn("path-art select-none", className)}
    >
      {artOf(slug).scene}
    </svg>
  )
}

// The path's mark on the step of the staircase its level is, the same three steps as in
// `LevelMark`.
export function LevelPicture({
  slug,
  step,
  className,
}: {
  slug: string
  step: number
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 240 180"
      aria-hidden="true"
      style={pathHue(slug)}
      className={cn("path-art select-none", className)}
    >
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={i * 82}
          y={140 - i * 36}
          width={76}
          height={40 + i * 36}
          rx={12}
          className={i <= step ? mid : soft}
        />
      ))}
      <svg
        x={step * 82 + 10}
        y={140 - step * 36 - 62}
        width={56}
        height={56}
        viewBox="0 0 48 48"
      >
        {artOf(slug).mark}
      </svg>
    </svg>
  )
}

export function PathMark({
  slug,
  className,
}: {
  slug: string
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      style={pathHue(slug)}
      className={cn(
        "path-art grid size-11 shrink-0 place-items-center rounded-xl bg-(--pic-bg)",
        className
      )}
    >
      <svg viewBox="0 0 48 48" className="size-[62%]">
        {artOf(slug).mark}
      </svg>
    </span>
  )
}
