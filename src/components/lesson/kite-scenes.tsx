import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/pages"
import {
  at0,
  BudiListens,
  Cloud,
  Diamond,
  ink,
  Pole,
  Tag,
  Tail,
  Tarno,
  Yard,
} from "./kite-world"
import {
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// Mobile: a page is a tree. Parts hang from the part they're in, so moving one moves
// everything in it.

const Hanging = ({ long, children }: { long: number; children: ReactNode }) => (
  <>
    <path d={`M0 0V${long}`} stroke={ink.string} strokeWidth={1.6} />
    <g transform={`translate(0 ${long})`}>{children}</g>
  </>
)

const SMALL = [
  { a: ink.red, b: ink.yellow },
  { a: ink.blue, b: ink.paper },
  { a: ink.green, b: ink.yellow },
]

const Small = ({ i }: { i: number }) => (
  <>
    <g transform="translate(0 20) scale(.56)">
      <Diamond {...SMALL[i]} />
    </g>
    <g transform="translate(0 54)">
      <Tag w={24}>li</Tag>
    </g>
  </>
)

function MobileScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 262] : [320, 316]
  const ground = h - 34
  const x = wide
    ? { h1: 96, list: [[300, 34] as Point, [410, 34] as Point], p: [470, 212] }
    : { h1: 52, list: [[172, 34] as Point, [222, 34] as Point], p: [276, 124] }
  const moved = at > 0
  const gap = wide ? 52 : 44
  const taken = 2
  const hand: Point = wide ? [556, ground - 78] : [226, ground - 80]
  const list = x.list[moved ? 1 : 0]
  return (
    <Yard w={w} h={h} ground={ground}>
      <Cloud at={[w * 0.2, h * 0.5]} />
      <Cloud at={[w * 0.86, h * 0.3]} s={0.8} />
      <path
        d={`M22 ${ground}V22M${w - 22} ${ground}V22`}
        stroke={ink.bamboo}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <g transform="translate(12 30)">
        <Pole long={w - 24} thick={9} />
      </g>
      <g transform={`translate(${wide ? 156 : 100} 30)`}>
        <Tag w={42}>body</Tag>
      </g>

      <g transform={`translate(${x.h1} 34)`}>
        <Hanging long={wide ? 34 : 40}>
          <g transform={`translate(0 34) scale(${wide ? 1.15 : 0.95})`}>
            <Diamond a={ink.orange} b={ink.plum} />
            <g transform="translate(0 42)">
              <Tail color={ink.orange} />
            </g>
          </g>
          <g transform="translate(0 28)">
            <Tag w={28}>h1</Tag>
          </g>
        </Hanging>
      </g>

      <Move to={[x.p[moved ? 1 : 0], 34]} delay={at === 1 ? 120 : 0} ms={700}>
        <Hanging long={40}>
          <path
            d="M-13 0H13V52L6 46 0 52-6 46-13 52Z"
            fill={ink.paper}
            stroke={ink.dark}
            strokeWidth={1.4}
          />
          <path
            d="M-7 24H7M-7 31H7M-7 38H3"
            stroke={ink.string}
            strokeWidth={2}
          />
          <g transform="translate(0 10)">
            <Tag w={20}>p</Tag>
          </g>
        </Hanging>
      </Move>

      <Move to={list} ms={700}>
        <Hanging long={28}>
          {/* Spread out, or the middle kite seems to hang from the pole above. */}
          <path
            d={`M${-gap} 18 0 0 ${gap} 18`}
            fill="none"
            stroke={ink.string}
            strokeWidth={1.6}
          />
        </Hanging>
        <g transform="translate(0 46)">
          <g transform={`translate(${-gap - 16} 0)`}>
            <Pole long={gap * 2 + 32} thick={7} />
          </g>
          <g transform={`translate(${-gap / 2} 0)`}>
            <Tag w={30}>ul</Tag>
          </g>
          {SMALL.map((_, i) => (
            <Move
              key={i}
              to={[(i - 1) * gap, 3]}
              show={!(i === taken && at === 2)}
              ms={200}
            >
              <Hanging long={i === 1 ? 26 : 16}>
                <Small i={i} />
              </Hanging>
            </Move>
          ))}
        </g>
      </Move>

      <g transform={at0(wide ? [584, ground + 16] : [264, ground + 18])}>
        <Tarno
          mood={at ? "happy" : "calm"}
          eyes={-1}
          left={at === 2 ? 128 : at === 1 ? 118 : 10}
        />
      </g>
      <Move
        to={at === 2 ? hand : [list[0] + gap, 98]}
        show={at === 2}
        delay={at === 2 ? 60 : 0}
        ms={620}
      >
        <g transform="translate(0 -20)">
          <Small i={taken} />
        </g>
      </Move>
    </Yard>
  )
}

export function Mobile() {
  return (
    <SceneFigure
      scene={MobileScene}
      narrow={[320, 316]}
      wide={[640, 262]}
      text={useWords(words).mobile}
    />
  )
}

// Market: headings are signs. With them Budi jumps, without them he passes everything.

const CLOTH = [ink.red, ink.blue, ink.plum]

// A stall of 92 wide. The ground is 0,0.
function Stall({
  color,
  word,
  painted,
  things,
}: {
  color: string
  word: string
  painted: boolean
  things: ReactNode
}) {
  return (
    <>
      <path
        d="M-40 0V-74M40 0V-74"
        stroke={ink.knot}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <rect x={-44} y={-34} width={88} height={34} rx={3} fill={ink.cream} />
      <rect x={-44} y={-34} width={88} height={5} rx={2} fill={ink.bamboo} />
      <g transform="translate(0 -34)">{things}</g>
      <path
        d="M-48-94H48L44-66Q33-58 22-66 11-58 0-66-11-58-22-66-33-58-44-66Z"
        fill={color}
      />
      <g style={{ opacity: painted ? 1 : 0, transition: "opacity 200ms ease" }}>
        <Label at={[0, -75]} size={17} fill={ink.paper}>
          {word}
        </Label>
      </g>
    </>
  )
}

// The sign above a stall, on two strings.
const Sign = ({ word }: { word: string }) => (
  <>
    <path d="M-30 14V36M30 14V36" stroke={ink.string} strokeWidth={2} />
    <rect
      x={-43}
      y={-11}
      width={86}
      height={27}
      rx={5}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <Label at={[7, 7]} size={13} fill={ink.dark}>
      {word}
    </Label>
    <g transform="translate(-40 -8) rotate(-6)">
      <Tag w={26}>h2</Tag>
    </g>
  </>
)

const THINGS = [
  <g key="kites">
    {[-26, 0, 26].map((x, i) => (
      <g key={x} transform={`translate(${x} -13) scale(.3)`}>
        <Diamond {...SMALL[i]} />
      </g>
    ))}
  </g>,
  <g key="prices">
    {[-28, -2, 24].map((x, i) => (
      <g key={x} transform={`translate(${x} -8)`}>
        <path
          d="M-9-7H7L13 0 7 7H-9Z"
          fill={ink.yellow}
          stroke={ink.dark}
          strokeWidth={1.3}
        />
        <Label at={[0, 4]} size={11} fill={ink.dark}>
          {["$12", "$15", "$30"][i]}
        </Label>
      </g>
    ))}
  </g>,
  <g key="clock" transform="translate(0 -14)">
    <circle r={13} fill={ink.paper} stroke={ink.dark} strokeWidth={2} />
    <path
      d="M0 0V-8M0 0 6 3"
      stroke={ink.dark}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </g>,
]

function MarketScene({ at, wide }: SceneProps) {
  const t = useWords(words).market
  const [w, h] = wide ? [640, 262] : [320, 276]
  const ground = wide ? 196 : 200
  const xs = wide ? [170, 330, 490] : [54, 160, 266]
  const signs = at < 2
  // Below the stalls on a phone, because there's no room next to them.
  const y = wide ? ground + 46 : ground + 62
  const spots: Point[] = [
    [xs[0], y],
    [xs[2], y],
    [xs[0], y],
    [xs[1], y],
  ]
  const top = ground - 128
  const jumps = [0, 1].map(
    (i) =>
      `M${xs[i] + 10} ${top - 14}Q${(xs[i] + xs[i + 1]) / 2} ${top - 58} ${xs[i + 1] - 10} ${top - 14}`
  )
  // From thing to thing, at both stalls.
  const stops = [-46, -26, 0, 26]
    .map((dx) => xs[0] + dx)
    .concat([-28, -2, 24].map((dx) => xs[1] + dx))
  const crawl = stops
    .slice(1)
    .map(
      (x, i) =>
        `M${stops[i] + 3} ${ground - 60}Q${(stops[i] + x) / 2} ${ground - 82} ${x - 3} ${ground - 60}`
    )
    .join("")
  return (
    <Yard w={w} h={h} ground={ground - 6}>
      <Cloud at={[w * 0.1, 40]} />
      <Cloud at={[w * 0.62, 26]} s={0.8} />
      {xs.map((x, i) => (
        <g key={x} transform={`translate(${x} ${ground})`}>
          <Stall
            color={CLOTH[i]}
            word={t.signs[i]}
            painted={!signs}
            things={THINGS[i]}
          />
        </g>
      ))}
      {xs.map((x, i) => (
        <Move
          key={x}
          to={[x, signs ? top : top - 40]}
          show={signs}
          delay={i * 60}
        >
          <Sign word={t.signs[i]} />
        </Move>
      ))}
      {jumps.map((d, i) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={ink.dark}
          strokeWidth={3.4}
          strokeLinecap="round"
          strokeDasharray="1 8"
          style={{
            opacity: at === 1 ? 1 : 0,
            transition: `opacity 200ms ease ${at === 1 ? i * 260 : 0}ms`,
          }}
        />
      ))}
      <path
        d={crawl}
        fill="none"
        stroke={ink.dark}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray="1 5.500"
        style={{
          opacity: at === 3 ? 1 : 0,
          transition: "opacity 300ms ease",
        }}
      />
      <Move
        to={spots[at]}
        via={at === 1 ? hop(spots[0], spots[1], 30) : undefined}
        ms={at === 1 ? 700 : at === 3 ? 1400 : 400}
      >
        <g transform={wide ? "scale(.98)" : "scale(.86)"}>
          <BudiListens
            mood={(["calm", "happy", "oh", "sad"] as const)[at]}
            moodDelay={at === 1 ? 600 : at === 3 ? 900 : 0}
          />
        </g>
      </Move>
      {t.says.map((s, i) => {
        const long = s.length * 6.6 + 24
        const left = !wide && (i === 1 || i === 3)
        return (
          <Move
            key={i}
            to={[
              spots[i][0] + (left ? -1 : 1) * ((wide ? 40 : 32) + long / 2),
              y - (wide ? 12 : 8),
            ]}
            show={i === at}
            delay={i === at ? [0, 640, 0, 1300][i] : 0}
            ms={0}
          >
            <SaysBox w={long} left={!left}>
              {s}
            </SaysBox>
          </Move>
        )
      })}
    </Yard>
  )
}

// What the phone says, next to Budi, with its point to him.
const SaysBox = ({
  w,
  left,
  children,
}: {
  w: number
  left: boolean
  children: ReactNode
}) => (
  <>
    <rect x={-w / 2} y={-14} width={w} height={26} rx={13} fill={ink.dark} />
    <path
      d={left ? `M${-w / 2 + 4}-6l-11 6 12 5Z` : `M${w / 2 - 4}-6l11 6-12 5Z`}
      fill={ink.dark}
    />
    <Label at={[0, 3.5]} size={12.5} fill={ink.paper}>
      {children}
    </Label>
  </>
)

export function Market() {
  return (
    <SceneFigure
      scene={MarketScene}
      narrow={[320, 276]}
      wide={[640, 262]}
      text={useWords(words).market}
    />
  )
}

// Twins: they look the same, and only one of them is what it looks like.

function TwinsScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 280] : [320, 300]
  const ground = h - 40
  const xs = wide ? [170, 470] : [72, 248]
  const stand = ground - 86
  const s = wide ? 1.35 : 1.2
  const wind = at === 2
  const kite = (back: "bamboo" | "tape") => (
    <>
      {/* The front, and then its back once it's turned. */}
      {[false, true].map((turned) => (
        <g
          key={String(turned)}
          style={{
            transform: `scaleX(${turned === at > 0 ? 1 : 0})`,
            transition: `transform 220ms ease-in-out ${turned === at > 0 ? 220 : 0}ms`,
          }}
          className="motion-reduce:transition-none!"
        >
          <Diamond
            a={ink.red}
            b={ink.yellow}
            back={turned ? back : undefined}
          />
        </g>
      ))}
    </>
  )
  return (
    <Yard w={w} h={h} ground={ground - 10}>
      <Cloud at={[w * 0.5, 34]} />
      <Cloud at={[w * 0.9, 62]} s={0.8} />
      {/* The wind, from the left. */}
      <g
        fill="none"
        stroke={ink.paper}
        strokeWidth={4}
        strokeLinecap="round"
        style={{ opacity: wind ? 1 : 0, transition: "opacity 250ms ease" }}
      >
        {(wide
          ? [
              [250, 90],
              [300, 128],
              [360, 78],
            ]
          : [
              [118, 74],
              [142, 112],
              [186, 60],
            ]
        ).map(([x, y]) => (
          <path key={x} d={`M${x} ${y}h40q14 0 12-10t-13-3`} />
        ))}
      </g>
      {xs.map((x, i) => (
        <g key={x} transform={`translate(${x} ${ground})`}>
          <ellipse rx={34} ry={5} fill={ink.dark} opacity={0.16} />
          <path
            d="M0 0V-46M-22 0 0-14 22 0"
            fill="none"
            stroke={ink.knot}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <g transform="translate(0 16)">
            <Tag w={i ? 40 : 60}>{i ? "div" : "button"}</Tag>
          </g>
        </g>
      ))}

      <path
        d={`M${xs[0]} ${ground - 46}Q${xs[0] - 6} ${ground - 110} ${xs[0] - (wide ? 40 : 20)} 84`}
        fill="none"
        stroke={ink.string}
        strokeWidth={1.8}
        style={{
          opacity: wind ? 1 : 0,
          transition: `opacity 200ms ease ${wind ? 500 : 0}ms`,
        }}
      />
      <Move
        to={wind ? [xs[0] - (wide ? 40 : 20), 50] : [xs[0], stand]}
        turn={wind ? 14 : 0}
        scale={wind ? s * 0.82 : s}
        ms={900}
      >
        {kite("bamboo")}
        <g
          transform="translate(0 42)"
          style={{ opacity: wind ? 1 : 0, transition: "opacity 200ms ease" }}
        >
          <Tail color={ink.red} />
        </g>
      </Move>

      <Move to={[xs[1], stand]} show={!wind} scale={s} ms={300}>
        {kite("tape")}
      </Move>
      {/* What's left of the other one: folded paper on the grass. */}
      <Move
        to={wind ? [xs[1] + 4, ground - 12] : [xs[1], stand]}
        show={wind}
        turn={wind ? 8 : 0}
        ms={620}
      >
        <path
          d="M-38 4-20-16-6-6 6-24 22-8 40 6Z"
          fill={ink.red}
          stroke={ink.dark}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <path d="M-20-16-6-6-12 4H-38ZM6-24 22-8 10 5Z" fill={ink.yellow} />
        <path d="M-6-6 10 5" stroke={ink.dark} strokeWidth={1.2} />
      </Move>

      <g transform={`translate(${w / 2} ${ground + 24})`}>
        <Tarno
          mood={wind ? "oh" : at ? "calm" : "happy"}
          moodDelay={wind ? 500 : 0}
          eyes={wind ? 1 : 0}
          left={at === 1 ? 64 : 12}
          right={at === 1 ? -64 : wind ? -58 : -12}
        />
      </g>
    </Yard>
  )
}

export function Twins() {
  return (
    <SceneFigure
      scene={TwinsScene}
      narrow={[320, 300]}
      wide={[640, 280]}
      text={useWords(words).twins}
    />
  )
}

// Wall: padding is space inside the frame, margin is wall between two frames.

const Arrow = ({ long }: { long: number }) => (
  <path
    d={`M${-long / 2} 0H${long / 2}M${-long / 2 + 5}-4L${-long / 2} 0l5 4M${long / 2 - 5}-4L${long / 2} 0l-5 4`}
    fill="none"
    stroke={ink.dark}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
)

const Word = ({ children, w }: { children: string; w: number }) => (
  <>
    <rect x={-w / 2} y={-11} width={w} height={22} rx={6} fill={ink.dark} />
    <Label at={[0, 4.5]} size={13} fill={ink.paper} mono>
      {children}
    </Label>
  </>
)

function WallScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 280] : [320, 268]
  const pic = wide ? 92 : 74
  const pad = at > 0 ? (wide ? 24 : 18) : 0
  const gap = at > 1 ? (wide ? 84 : 52) : 0
  const edge = 7
  const outer = pic / 2 + pad + edge
  const y = wide ? 112 : 108
  const c = wide ? w / 2 - 40 : w / 2
  return (
    <>
      <rect width={w} height={h} fill={ink.wall} />
      {Array.from({ length: Math.ceil(w / 40) }, (_, i) => (
        <path
          key={i}
          d={`M${20 + i * 40} 0V${h - 46}`}
          stroke={ink.grass}
          strokeWidth={1}
          opacity={0.35}
        />
      ))}
      <rect y={h - 46} width={w} height={46} fill={ink.floor} />
      <rect y={h - 46} width={w} height={5} fill={ink.knot} />

      {[-1, 1].map((side) => (
        <Move key={side} to={[c + side * (outer + gap / 2), y]} ms={600}>
          <Grow to={outer / 50} color={ink.knot} />
          <Grow to={(outer - edge) / 50} color={ink.yellow} />
          <rect
            x={-pic / 2}
            y={-pic / 2}
            width={pic}
            height={pic}
            fill={ink.sky}
          />
          <g transform={`translate(0 -4) scale(${pic / 100})`}>
            <Cloud at={[-24, 26]} s={0.7} />
            <Diamond
              a={side < 0 ? ink.red : ink.blue}
              b={side < 0 ? ink.orange : ink.paper}
            />
          </g>
        </Move>
      ))}

      <Move
        to={[c - outer - gap / 2 - pic / 2 - pad / 2, y]}
        show={at > 0}
        delay={at === 1 ? 500 : 0}
        ms={600}
      >
        <Arrow long={pad} />
      </Move>
      <Move
        to={[c - outer - gap / 2, y + outer + 20]}
        show={at > 0}
        delay={at === 1 ? 500 : 0}
        ms={600}
      >
        <Word w={72}>padding</Word>
        <path
          d={`M0-11V${-20 - edge - 6}`}
          stroke={ink.dark}
          strokeWidth={2}
          strokeLinecap="round"
        />
      </Move>
      <Move to={[c, y]} show={at > 1} delay={at === 2 ? 500 : 0} ms={0}>
        <Arrow long={gap - 6} />
      </Move>
      <Move
        to={[c, y - outer - (wide ? 6 : 14)]}
        show={at > 1}
        delay={at === 2 ? 500 : 0}
        ms={0}
      >
        <Word w={64}>margin</Word>
      </Move>
      <g transform={`translate(${wide ? w - 74 : w - 40} ${h - 14})`}>
        <g transform={wide ? "" : "scale(.8)"}>
          <Tarno mood={at ? "happy" : "calm"} eyes={-1} left={at ? 104 : 12} />
        </g>
      </g>
    </>
  )
}

// A square of 100 that grows from its middle.
const Grow = ({ to, color }: { to: number; color: string }) => (
  <Move to={[0, 0]} scale={to} ms={600}>
    <rect x={-50} y={-50} width={100} height={100} rx={2} fill={color} />
  </Move>
)

export function Wall() {
  return (
    <SceneFigure
      scene={WallScene}
      narrow={[320, 268]}
      wide={[640, 280]}
      text={useWords(words).wall}
    />
  )
}
