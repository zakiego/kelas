import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/web"
import {
  Badge as Sign,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"
import {
  along,
  at0,
  Bear,
  Board,
  Browser,
  Cable,
  Cake,
  Car,
  Coin,
  Envelope,
  Field,
  Fox,
  Hut,
  ink,
  Lock,
  Mast,
  Owl,
  Page,
  Receipt,
  Says,
  Slip,
  Stand,
  Tag,
  Trail,
  Valley,
} from "./web-world"

const SITE = "bakery.example"

// Where things stand in the scenes with the cable. On a phone the bakery is up on the
// mountain and the browser below, so both stay big enough to read.
const sizes = {
  narrow: [320, 340] as const,
  wide: [640, 256] as const,
}
const placeOf = (wide: boolean) =>
  wide
    ? {
        browser: [98, 206] as Point,
        left: [244, 198] as Point,
        right: [414, 184] as Point,
        hut: [540, 190] as Point,
        from: [212, 104] as Point,
        to: [436, 90] as Point,
        sag: 13,
      }
    : {
        browser: [94, 318] as Point,
        left: [168, 308] as Point,
        right: [126, 162] as Point,
        hut: [244, 168] as Point,
        from: [26, 214] as Point,
        to: [144, 60] as Point,
        sag: 8,
      }

// The valley with its cable, and who works at the other end.
function Across({
  wide,
  hut,
  front,
  children,
}: {
  wide: boolean
  hut: ReactNode
  // Stands on the browser's side, in front of everything.
  front: ReactNode
  children?: ReactNode
}) {
  const p = placeOf(wide)
  const [w, h] = wide ? sizes.wide : sizes.narrow
  return (
    <>
      <Valley w={w} h={h} left={p.left} right={p.right} sun={0.62} />
      <g transform={at0(p.to)}>
        <Mast tall={p.right[1] - p.to[1] + 2} />
      </g>
      <g transform={at0(p.hut)}>{hut}</g>
      <Cable from={p.from} to={p.to} sag={p.sag} />
      <g transform={at0(p.from)}>
        <Mast tall={p.left[1] - p.from[1] + 2} />
      </g>
      {children}
      <g transform={at0(p.browser)}>{front}</g>
    </>
  )
}

// Cable: the page isn't here. A question goes over, and an answer comes back.
function CableScene({ at, wide }: SceneProps) {
  const p = placeOf(wide)
  const way = along(p.from, p.to, p.sag)
  const back = [...way].reverse()
  const there = at === 1 || at === 2
  return (
    <Across
      wide={wide}
      hut={
        <Hut name={SITE}>
          <Move to={[0, 0]}>
            <Bear
              eyes={at === 2 ? 0 : -1}
              mood={at === 2 ? "happy" : "calm"}
              left={at === 1 ? 105 : 14}
              right={at === 2 ? -140 : -14}
              delay={at === 1 ? 700 : 0}
              inRight={
                <Move to={[0, -10]} show={at === 2} delay={at === 2 ? 200 : 0}>
                  <Sheet />
                </Move>
              }
            />
          </Move>
        </Hut>
      }
      front={
        <>
          <Browser
            eyes={at === 3 ? 0 : 1}
            mood={at === 3 ? "happy" : "calm"}
            right={at === 1 ? -120 : -14}
          >
            <Move to={[0, 0]} show={at < 3}>
              <Label at={[0, 6]} size={17} fill={ink.gap} mono>
                ...
              </Label>
            </Move>
            <Move to={[0, 0]} show={at === 3} delay={at === 3 ? 900 : 0}>
              <Page />
            </Move>
          </Browser>
          <Move to={wide ? [26, -112] : [34, -112]} show={at === 0}>
            <Says w={156} tail={wide ? -26 : -34}>
              {`${SITE}/menu`}
            </Says>
          </Move>
        </>
      }
    >
      <Move
        to={there ? p.to : p.from}
        via={at === 1 ? way : at === 3 ? back : undefined}
        ms={900}
      >
        <Car>
          <Move to={[0, 0]} show={at === 1}>
            <Envelope />
          </Move>
        </Car>
      </Move>
      {/* It gets out when the car arrives, so there aren't two of it. */}
      <Move to={p.from} via={at === 3 ? back : undefined} show={false} ms={900}>
        <g transform="translate(0 29.500)">
          <Page s={0.55} />
        </g>
      </Move>
      {(["browser", "server"] as const).map((who) => {
        const [x, y] = who === "browser" ? p.browser : p.hut
        return (
          <Label
            key={who}
            at={[x, y + (who === "server" ? 32 : wide ? 34 : 17)]}
            size={13}
            fill={ink.paper}
            mono
          >
            {who}
          </Label>
        )
      })}
    </Across>
  )
}

// A page in someone's hand.
const Sheet = ({ accent }: { accent?: string }) => (
  <>
    <rect
      x={-20}
      y={-26}
      width={40}
      height={31}
      rx={2}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <g transform="translate(0 -10.500)">
      <Page s={0.66} accent={accent} />
    </g>
  </>
)

// What the cars of the next scene go for: colors, a button and a photo.
const Paint = () => (
  <>
    <path
      d="M-14 1C-14-14 13-15 14-1 14 6 5 2 3 6 2 11-14 12-14 1Z"
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <circle cx={-7} cy={-3} r={3} fill={ink.red} />
    <circle cx={0} cy={-6.5} r={3} fill={ink.yellow} />
    <circle cx={7.5} cy={-3.5} r={3} fill={ink.blue} />
    <circle cx={-6} cy={4.5} r={3} fill={ink.green} />
  </>
)
// A slip that asks for one of them.
const Wish = ({ children }: { children: ReactNode }) => (
  <>
    <rect
      x={-17}
      y={-11}
      width={34}
      height={22}
      rx={2}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <g transform="translate(-6 0) scale(0.66)">{children}</g>
    <Label at={[10, 5]} size={14} fill={ink.dark} mono>
      ?
    </Label>
  </>
)
const Press = () => (
  <>
    <rect
      x={-15}
      y={-8}
      width={30}
      height={16}
      rx={8}
      fill={ink.blue}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <Label at={[0, 4]} size={11} fill={ink.paper}>
      OK
    </Label>
  </>
)
const Photo = () => (
  <>
    <rect
      x={-12}
      y={-10}
      width={24}
      height={20}
      rx={2}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <g transform="translate(0 8) scale(0.56)">
      <Cake />
    </g>
  </>
)
const Cross = ({ s = 1 }: { s?: number }) => (
  <path
    d="M-7-7L7 7M7-7L-7 7"
    transform={`scale(${s})`}
    stroke={ink.red}
    strokeWidth={4}
    strokeLinecap="round"
  />
)

// Parts: the first answer is words and a list. Everything on the list is a trip of its
// own, and one of them can fail alone.
function PartsScene({ at, wide }: SceneProps) {
  const p = placeOf(wide)
  const spot = (t: number) => along(p.from, p.to, p.sag, 20)[Math.round(t * 20)]
  const cars = [
    { part: <Paint />, out: 0.8, home: 0.2 },
    { part: <Press />, out: 0.5, home: 0.5 },
    { part: <Photo />, out: 0.2, home: 0.8 },
  ]
  return (
    <Across
      wide={wide}
      hut={
        <Hut name={SITE}>
          <Bear
            eyes={-1}
            mood={at === 3 ? "oh" : "calm"}
            left={at === 3 ? 60 : 14}
            right={at === 3 ? -60 : -14}
          />
        </Hut>
      }
      front={
        <Browser
          eyes={at === 3 ? 0 : 1}
          mood={at === 2 ? "happy" : "calm"}
          right={at === 1 ? -120 : -14}
        >
          <Page
            colors={at > 1}
            button={at > 1}
            photo={at === 3 ? "broken" : false}
          />
        </Browser>
      }
    >
      {cars.map(({ part, out, home }, i) => {
        // The photo's car waits at the bakery, then comes home with nothing.
        const late = i === 2
        const t = at < 2 ? out : late && at === 3 ? 0.4 : home
        return (
          <Move
            key={i}
            to={at === 0 ? p.from : spot(t)}
            show={at > 0 && !(at === 3 && !late)}
            ms={800}
          >
            <Car color={at > 1 && !late ? ink.green : ink.yellow}>
              <Move to={[0, 0]} show={!(late && at === 3)}>
                {at === 1 ? <Wish>{part}</Wish> : part}
              </Move>
              <Move to={[0, 0]} show={late && at === 3}>
                <Cross />
              </Move>
            </Car>
          </Move>
        )
      })}
    </Across>
  )
}

const OLD = "203.0.113.7"
const NEW = "198.51.100.4"

// Moved: DNS only has the number. Whoever wrote down the old one goes to the wrong
// place for a while.
function MovedScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 304] : [320, 420]
  const floor = wide ? 172 : 158
  const first: Point = wide ? [394, 180] : [80, 166]
  const second: Point = wide ? [556, 180] : [240, 166]
  const owl: Point = wide ? [222, 176] : [160, 268]
  const budi: Point = wide ? [84, 284] : [50, 400]
  const ana: Point = wide ? [452, 284] : [270, 400]
  const moved = at > 1
  const note = at === 1 || at === 2 || at === 3
  const says = (from: Point, show: boolean, shift: number) => (
    <Move to={[from[0] + shift, from[1] - 110]} show={show}>
      <Says w={126} tail={-shift}>
        {`${SITE}?`}
      </Says>
    </Move>
  )
  // From a note to the counter with that number.
  const way = ([x, y]: Point, [hx, hy]: Point) =>
    wide
      ? `M${x + 58} ${y - 4}Q${hx - (hx - x) * 0.12} ${y - 2} ${hx} ${hy + 10}`
      : `M${x} ${y - 98}Q${x + (hx - x) * 0.1} ${hy + 60} ${hx} ${hy + 10}`
  return (
    <>
      <Field w={w} h={h} floor={floor} sun={wide ? 0.36 : 0.5} />
      <g transform={at0(first)}>
        <Hut name={SITE} number={OLD} open={!moved}>
          <Move to={[0, 0]} show={!moved}>
            <Bear mood={at === 1 ? "happy" : "calm"} eyes={-0.5} />
          </Move>
        </Hut>
      </g>
      <Move to={moved ? second : [second[0], second[1] + 20]} show={moved}>
        <Hut name={SITE} number={NEW} roof={ink.green}>
          <Bear mood="happy" eyes={-0.5} />
        </Hut>
      </Move>
      {/* The owl with the book. */}
      <g transform={at0(owl)}>
        <g transform="translate(0 -48)">
          <Owl eyes={at === 0 || at === 4 ? -1 : at === 3 ? 0 : 0.4} />
        </g>
        <path
          d="M-66-50Q-34-58 0-49 34-58 66-50V-4Q34-12 0-3-34-12-66-4Z"
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <Label at={[0, -34]} size={12} fill={ink.dark} mono>
          {SITE}
        </Label>
        {[OLD, NEW].map((n, i) => (
          <Move key={n} to={[0, -17]} show={moved === !!i}>
            <Label at={[0, 0]} size={13} fill={i ? ink.green : ink.red} mono>
              {n}
            </Label>
          </Move>
        ))}
        <path d="M-40-3V8M40-3V8" stroke={ink.plank} strokeWidth={6} />
        <Label at={[wide ? -52 : -56, -74]} size={13} fill={ink.dark} mono>
          DNS
        </Label>
      </g>
      <Move to={[0, 0]} show={at === 1 || at === 3} delay={at === 1 ? 500 : 0}>
        <Trail d={way(budi, first)} />
      </Move>
      <Move to={[0, 0]} show={at === 4} delay={400}>
        <Trail
          d={
            wide
              ? way(budi, second)
              : `M${budi[0] + 56} ${budi[1] - 14}Q${second[0] - 6} ${budi[1] - 20} ${second[0]} ${second[1] + 10}`
          }
        />
      </Move>
      <Move to={[0, 0]} show={at === 3} delay={400}>
        <Trail d={way(ana, second)} />
      </Move>
      <g transform={at0(budi)}>
        <Browser
          color={ink.green}
          eyes={at === 0 ? 1 : 0.6}
          mood={at === 3 ? "sad" : at === 1 || at === 4 ? "happy" : "calm"}
        >
          <Move to={[0, 0]} show={at === 3}>
            <Label at={[0, 9]} size={26} fill={ink.gap}>
              ?
            </Label>
          </Move>
          <Move to={[0, 0]} show={at === 1 || at === 4} delay={600}>
            <Page />
          </Move>
        </Browser>
        <Move
          to={[wide ? 8 : 4, 8]}
          show={note || at === 4}
          delay={at === 1 ? 300 : 0}
        >
          <Slip w={96}>{at === 4 ? NEW : OLD}</Slip>
        </Move>
        <Label at={[42, -68]} size={13} fill={ink.dark} anchor="start">
          Budi
        </Label>
      </g>
      <Move to={at === 3 ? ana : [ana[0], ana[1] + 24]} show={at === 3}>
        <Browser color={ink.blue} eyes={0.6} mood="happy">
          <Move to={[0, 0]} show={at > 2} delay={600}>
            <Page />
          </Move>
        </Browser>
        <Move to={[0, 8]} show={at > 2} delay={300}>
          <Slip w={96}>{NEW}</Slip>
        </Move>
        <Label at={[-42, -68]} size={13} fill={ink.dark} anchor="end">
          Ana
        </Label>
      </Move>
      {says(budi, at === 0 || at === 4, wide ? 24 : 34)}
    </>
  )
}

// Everyone at the bakery's counter, for the scenes about one ask and one answer.
const COUNTER = { narrow: [320, 250], wide: [640, 250] } as const
function Counter({
  wide,
  browser,
  says,
  hut,
  children,
}: {
  wide: boolean
  browser: ReactNode
  says: ReactNode
  hut: ReactNode
  children?: ReactNode
}) {
  const [w, h] = wide ? COUNTER.wide : COUNTER.narrow
  return (
    <>
      <Field w={w} h={h} floor={196} sun={0.44} />
      <g transform={at0([wide ? 452 : 242, 210])}>{hut}</g>
      {children}
      <g transform={at0([wide ? 170 : 48, 224])}>{browser}</g>
      <g transform={at0([wide ? 170 : 62, 112])}>{says}</g>
    </>
  )
}

const Shelf = ({ children }: { children?: ReactNode }) => (
  <g transform="translate(-42 -62)">
    <path d="M-17 1H17" stroke={ink.plank} strokeWidth={4} />
    {children}
  </g>
)

// Twice: looking changes nothing, however often. An order that's sent again is one
// more cake.
function TwiceScene({ at, wide }: SceneProps) {
  const cakes = Math.max(0, at - 1)
  const x = wide ? 296 : 122
  return (
    <Counter
      wide={wide}
      hut={
        <Hut
          name={SITE}
          back={
            <g transform="translate(-37 -70)">
              <rect
                x={-18}
                y={-26}
                width={36}
                height={58}
                rx={2}
                fill={ink.paper}
                stroke={ink.dark}
                strokeWidth={1.8}
              />
              <circle cy={-26} r={3} fill={ink.red} />
              {[0, 1].map((i) => (
                <Move
                  key={i}
                  to={[0, -9 + i * 22]}
                  show={cakes > i}
                  delay={cakes === i + 1 ? 300 : 0}
                >
                  <g transform="translate(-5 6) scale(0.5)">
                    <Cake />
                  </g>
                  <Label at={[9, 5]} size={12} fill={ink.dark} mono>
                    1
                  </Label>
                </Move>
              ))}
            </g>
          }
        >
          <g transform="translate(22 0)">
            <Bear
              eyes={-1}
              mood={at === 3 ? "happy" : "calm"}
              left={at > 1 ? 80 : 14}
            />
          </g>
        </Hut>
      }
      browser={
        <Browser
          eyes={at === 3 ? 0.4 : 1}
          mood={at === 3 ? "oh" : at === 2 ? "happy" : "calm"}
          right={at > 1 ? -80 : -14}
        >
          <Page />
        </Browser>
      }
      says={
        <>
          <Move to={[0, 0]} show={at < 2}>
            <Says w={92} tail={wide ? 0 : -14}>
              GET /cakes
            </Says>
          </Move>
          {[1, 2].map((i) => (
            <Move
              key={i}
              to={[i * 5, at === 1 ? -26 * i : 0]}
              show={at === 1}
              delay={at === 1 ? i * 200 : 0}
            >
              <Says w={92} tail={wide ? 0 : -14}>
                GET /cakes
              </Says>
            </Move>
          ))}
          <Move to={[0, 0]} show={at > 1}>
            <Says w={104} tail={wide ? 0 : -14} color={ink.red}>
              POST /orders
            </Says>
          </Move>
          <Move
            to={[5, at === 3 ? -28 : 0]}
            show={at === 3}
            delay={at === 3 ? 200 : 0}
          >
            <Says w={104} tail={wide ? 0 : -14} color={ink.red}>
              POST /orders
            </Says>
          </Move>
        </>
      }
    >
      {[0, 1].map((i) => (
        <Move
          key={i}
          to={cakes > i ? [x, 232 - i * 34] : [wide ? 380 : 180, 200]}
          show={cakes > i}
          delay={cakes === i + 1 ? 400 : 0}
          ms={600}
        >
          <rect
            x={-19}
            y={-8}
            width={38}
            height={8}
            rx={2}
            fill={ink.blue}
            stroke={ink.dark}
            strokeWidth={1.8}
          />
          <g transform="translate(0 -8)">
            <Cake />
          </g>
        </Move>
      ))}
    </Counter>
  )
}

const Smoke = () => (
  <g fill={ink.night} opacity={0.85}>
    <circle cx={-4} cy={-2} r={7} />
    <circle cx={5} cy={-11} r={9} />
    <circle cx={-3} cy={-23} r={8} />
  </g>
)

// Signs: four answers. In the second the bear is right there, in the last nobody is.
function SignsScene({ at, wide }: SceneProps) {
  const signs = [
    { code: "200", color: ink.green },
    { code: "404", color: ink.fox },
    { code: "500", color: ink.red },
  ]
  return (
    <Counter
      wide={wide}
      hut={
        <Hut
          name={SITE}
          open={at < 3}
          back={
            <>
              <Shelf>
                <Move to={[0, -1]} show={at === 0}>
                  <Cake />
                </Move>
              </Shelf>
              <Move to={[-40, -34]} show={at === 2}>
                <rect
                  x={-18}
                  y={-24}
                  width={36}
                  height={28}
                  rx={3}
                  fill={ink.night}
                  stroke={ink.dark}
                  strokeWidth={2}
                />
                <path d="M-10-6L-4-14 1-6 6-15 11-6Z" fill={ink.fox} />
                <g transform="translate(0 -26)">
                  <Smoke />
                </g>
              </Move>
            </>
          }
        >
          <Move to={[-2, 0]} show={at < 3}>
            <Bear
              eyes={at === 1 ? -1 : -0.4}
              mood={at === 0 ? "happy" : at === 1 ? "calm" : "sad"}
              left={at === 1 ? 70 : 14}
              right={-150}
              inRight={signs.map(({ code, color }, i) => (
                <Move key={code} to={[18, 6]} show={at === i}>
                  <Board color={color}>{code}</Board>
                </Move>
              ))}
            />
          </Move>
        </Hut>
      }
      browser={
        <Browser
          eyes={1}
          mood={at === 0 ? "happy" : at === 3 ? "oh" : "sad"}
          left={at === 3 ? 60 : 14}
          right={at === 3 ? -60 : -14}
        >
          <Move to={[0, 0]} show={at === 0}>
            <Page />
          </Move>
          {["404", "500"].map((code, i) => (
            <Move key={code} to={[0, 0]} show={at === i + 1}>
              <Label at={[0, 6]} size={19} fill={ink.dark} mono>
                {code}
              </Label>
            </Move>
          ))}
          <Move to={[0, 0]} show={at === 3}>
            <Label at={[0, 9]} size={26} fill={ink.red}>
              ?
            </Label>
          </Move>
        </Browser>
      }
      says={
        <>
          {["/cakes", "/pizza", "/cakes", "/cakes"].map((path, i) => (
            <Move key={i} to={[0, 0]} show={at === i}>
              <Says w={70} tail={wide ? 0 : -14}>
                {path}
              </Says>
            </Move>
          ))}
        </>
      }
    />
  )
}

const Badge = () => (
  <g transform="translate(0 -4)">
    <rect
      x={-24}
      y={-15}
      width={48}
      height={28}
      rx={4}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <circle cx={-12} cy={-1} r={6.5} fill={ink.bear} />
    <circle cx={-17} cy={-7} r={2.6} fill={ink.bear} />
    <circle cx={-7} cy={-7} r={2.6} fill={ink.bear} />
    <circle cx={11} cy={-1} r={8} fill={ink.green} />
    <path
      d="M7-1L10 2.500L15-4"
      fill="none"
      stroke={ink.paper}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
)

const Binoculars = () => (
  <g transform="translate(0 -4)" fill={ink.dark}>
    <rect x={-13} y={-5} width={11} height={10} rx={2} />
    <rect x={2} y={-5} width={11} height={10} rx={2} />
    <rect x={-4} y={-3} width={8} height={5} />
    <circle cx={-7.5} cy={0} r={3} fill={ink.sky} />
    <circle cx={7.5} cy={0} r={3} fill={ink.sky} />
  </g>
)

// Postcard: an open postcard, a badge, a locked box, and a fox with a lock of his own.
function PostcardScene({ at, wide }: SceneProps) {
  const p = placeOf(wide)
  const mid = along(p.from, p.to, p.sag)[5]
  const own = at === 3
  const fox: Point = wide ? [318, 246] : [262, 322]
  const [w, h] = wide ? sizes.wide : sizes.narrow
  return (
    <>
      <Valley
        w={w}
        h={h}
        left={wide ? p.left : [330, 308]}
        right={p.right}
        sun={0.62}
      />
      {wide && (
        <>
          <path d="M274 256L284 238H350L362 256Z" fill={ink.rock} />
          <path d="M282 243Q286 235 318 235T352 243Z" fill={ink.snow} />
        </>
      )}
      <g transform={at0(p.to)}>
        <Mast tall={p.right[1] - p.to[1] + 2} />
      </g>
      <g transform={at0(p.hut)}>
        <Hut
          name={own ? "bakery-win.example" : SITE}
          roof={own ? ink.fox : ink.red}
        >
          <Move to={[0, 0]} show={!own}>
            <Bear
              eyes={-1}
              mood={at ? "happy" : "calm"}
              left={at === 1 ? 110 : 14}
              inLeft={
                <Move to={[0, 0]} show={at === 1}>
                  <Badge />
                </Move>
              }
            />
          </Move>
          <Move to={own ? [0, -20] : [0, 20]} show={own} delay={own ? 200 : 0}>
            <Fox
              mood="happy"
              eyes={-1}
              right={-130}
              inRight={
                <g transform="translate(2 -8)">
                  <circle r={5} fill="none" stroke={ink.dark} strokeWidth={3} />
                  <path
                    d="M0 5V18M0 12H5M0 17H5"
                    stroke={ink.dark}
                    strokeWidth={3}
                  />
                </g>
              }
            />
          </Move>
        </Hut>
      </g>
      <Cable from={p.from} to={p.to} sag={p.sag} />
      <g transform={at0(p.from)}>
        <Mast tall={p.left[1] - p.from[1] + 2} />
      </g>
      <Move to={at === 1 ? p.from : mid} ms={700}>
        <Car color={at > 1 ? ink.green : ink.yellow}>
          <Move to={[0, 0]} show={at === 0}>
            <Card />
          </Move>
          <Move to={[0, 1]} show={at > 1}>
            <rect
              x={-18}
              y={-13.5}
              width={36}
              height={25}
              rx={4}
              fill={ink.green}
            />
            <Lock />
          </Move>
        </Car>
      </Move>
      <Move to={own ? [fox[0], fox[1] + 30] : fox} show={!own}>
        <g transform={wide ? "scale(-1 1)" : undefined}>
          <Fox
            mood={at === 0 ? "happy" : at === 2 ? "sad" : "calm"}
            eyes={wide ? 0 : -1}
            left={at === 1 ? 14 : 150}
            inLeft={
              <Move to={[0, 0]} show={at !== 1}>
                <Binoculars />
              </Move>
            }
          />
        </g>
      </Move>
      <g transform={at0(p.browser)}>
        <Browser eyes={1} mood={at === 1 || at === 2 ? "happy" : "calm"}>
          <Move to={[0, 0]} show={at !== 1}>
            <Label at={[0, -4]} size={11} fill={ink.dark}>
              password
            </Label>
            <rect
              x={-24}
              y={3}
              width={48}
              height={13}
              rx={3}
              fill={ink.soft}
              stroke={ink.dark}
              strokeWidth={1.4}
            />
            <Label at={[0, 13]} size={11} fill={ink.dark}>
              ••••••
            </Label>
          </Move>
          <Move to={[0, 4]} show={at === 1}>
            <Badge />
          </Move>
        </Browser>
      </g>
      {/* What he got out of it. */}
      {["lemon-cake7", `${SITE} ???`].map((found, i) => (
        <Move
          key={found}
          to={wide ? [i ? 424 : 402, 236] : [fox[0] - 26, fox[1] - 78]}
          show={at === i * 2}
        >
          <Slip w={i ? 138 : 94}>{found}</Slip>
        </Move>
      ))}
    </>
  )
}

const Card = () => (
  <>
    <rect
      x={-16}
      y={-10}
      width={32}
      height={20}
      rx={2}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <path
      d="M-11-4H-1M-11 1H-3M-11 6H-1M4 1H11M4 6H11"
      stroke={ink.dark}
      strokeWidth={1.8}
      strokeLinecap="round"
    />
    <rect x={5} y={-7} width={7} height={5} fill={ink.red} />
  </>
)

// Says what the cable car did in this step, so a still picture tells it too: there and
// back, or asleep because nothing was sent.
function Trip({
  from,
  to,
  sag,
  went,
  delay = 0,
}: {
  from: Point
  to: Point
  sag: number
  went: boolean
  delay?: number
}) {
  const steep = Math.abs(to[1] - from[1]) > 80
  const [a, b]: Point[] = steep
    ? [
        [from[0] + 6, from[1] - 40],
        [to[0] - 36, to[1] - 4],
      ]
    : [
        [from[0] + 34, from[1] - 14],
        [to[0] - 26, to[1] - 14],
      ]
  const mid: Point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (steep ? 0 : sag)]
  const turn = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI
  return (
    <>
      <Move to={[0, 0]} show={went} delay={went ? delay : 0}>
        <path
          d={`M${a.join(" ")}Q${mid.join(" ")} ${b.join(" ")}`}
          fill="none"
          stroke={ink.dark}
          strokeWidth={2.6}
          strokeLinecap="round"
          strokeDasharray="7 6"
        />
        {[
          { at: a, turn: turn + 180 },
          { at: b, turn },
        ].map((end, k) => (
          <g key={k} transform={`${at0(end.at)} rotate(${end.turn})`}>
            <path d="M-3-6L8 0L-3 6Z" fill={ink.dark} />
          </g>
        ))}
      </Move>
      <Move to={from} show={!went}>
        {[0, 1, 2].map((k) => (
          <Label
            key={k}
            // Next to the cable, which climbs to the right.
            at={
              steep ? [k * 4 - 14, -12 - k * 14] : [14 + k * 11, -10 - k * 11]
            }
            size={12 + k * 3}
            fill={ink.dark}
          >
            z
          </Label>
        ))}
      </Move>
    </>
  )
}

// Shelf: the page comes with a date. Until then the browser opens its own copy, also
// when the bakery already has a new one.
function ShelfScene({ at, wide }: SceneProps) {
  const p = placeOf(wide)
  const way = along(p.from, p.to, p.sag)
  const back = [...way].reverse()
  const [old, fresh] = [ink.red, ink.green]
  const times = ["10:00", "10:05", "10:07", "10:12"]
  const comes = at === 0 || at === 3
  return (
    <Across
      wide={wide}
      hut={
        <Hut name={SITE}>
          <Bear
            eyes={-1}
            mood={at === 2 ? "happy" : "calm"}
            right={-140}
            inRight={
              <Move to={[0, -10]}>
                <Sheet accent={at < 2 ? old : fresh} />
              </Move>
            }
          />
        </Hut>
      }
      front={
        <>
          <Browser eyes={at === 1 ? 0 : 1} mood={at === 2 ? "calm" : "happy"}>
            <Page accent={at < 3 ? old : fresh} />
          </Browser>
          <Move to={[wide ? 58 : 60, -42]}>
            <Tag>{at < 3 ? "10:10" : "10:22"}</Tag>
          </Move>
        </>
      }
    >
      <Move
        to={p.from}
        via={at === 3 ? [...way, ...back] : undefined}
        ms={1400}
      >
        <Car />
      </Move>
      {comes && (
        <Move
          to={p.from}
          via={at === 3 ? back : undefined}
          show={false}
          ms={700}
          delay={700}
        >
          <g transform="translate(0 29.500)">
            <Page s={0.55} accent={fresh} />
          </g>
        </Move>
      )}
      <Trip {...p} went={comes} delay={at === 3 ? 1400 : 0} />
      <Clock at={wide ? [324, 34] : [48, 34]} times={times} now={at} />
    </Across>
  )
}

const Clock = ({
  at,
  times,
  now,
}: {
  at: Point
  times: string[]
  now: number
}) => (
  <g transform={at0(at)}>
    <rect
      x={-36}
      y={-18}
      width={72}
      height={36}
      rx={8}
      fill={ink.dark}
      stroke={ink.paper}
      strokeWidth={2}
    />
    {times.map((time, i) => (
      <Move key={time} to={[0, 0]} show={i === now}>
        <Label at={[0, 6.5]} size={19} fill={ink.yellow} mono>
          {time}
        </Label>
      </Move>
    ))}
  </g>
)

// A page that's made for one person.
const Hello = ({ name, s = 1 }: { name: string; s?: number }) => (
  <g transform={`scale(${s})`}>
    <rect
      x={-27}
      y={-20}
      width={54}
      height={40}
      rx={2}
      fill={name === "Ana" ? ink.blue : ink.green}
    />
    <Label at={[0, 5]} size={13} fill={ink.paper}>
      {`Hi ${name}`}
    </Label>
  </g>
)

// Stand: one long trip for the whole city. But it hands the same thing to everybody,
// so a page for one person may not stay there.
function StandScene({ at, wide }: SceneProps) {
  const [w, h] = STAND[wide ? "wide" : "narrow"]
  const far = placeOf(wide)
  const from: Point = wide ? [286, 104] : [18, 250]
  const to = far.to
  const left: Point = wide ? [312, 198] : [330, 356]
  const stand: Point = wide ? [216, 206] : [82, 366]
  const ana: Point = wide ? [44, 208] : [172, 370]
  const budi: Point = wide ? [128, 208] : [268, 370]
  const way = along(from, to, far.sag)
  const back = [...way].reverse()
  const trip = at === 1 || at === 3 || at === 4
  const small = (place: Point, who: ReactNode) => (
    <g transform={`${at0(place)} scale(0.88)`}>{who}</g>
  )
  const empty = (show: boolean) => (
    <Move to={[0, 0]} show={show}>
      <Label at={[0, 6]} size={17} fill={ink.gap} mono>
        ...
      </Label>
    </Move>
  )
  return (
    <>
      <Valley w={w} h={h} left={left} right={far.right} sun={0.62} />
      <g transform={at0(to)}>
        <Mast tall={far.right[1] - to[1] + 2} />
      </g>
      <g transform={at0(far.hut)}>
        <Hut name={SITE}>
          <Bear eyes={-1} />
        </Hut>
      </g>
      <Cable from={from} to={to} sag={far.sag} />
      <g transform={at0(from)}>
        <Mast tall={left[1] - from[1] + 2} />
      </g>
      <Move
        to={from}
        via={trip ? [...way, ...back] : undefined}
        ms={trip ? 1500 : 500}
      >
        <Car />
      </Move>
      <Trip
        from={from}
        to={to}
        sag={far.sag}
        went={trip}
        delay={trip ? 1300 : 0}
      />
      <g transform={at0(stand)}>
        <Stand
          eyes={wide ? -1 : 1}
          left={wide && at > 0 ? 80 : 14}
          right={!wide && at > 0 ? -80 : -14}
        >
          <Move
            to={[0, 0]}
            show={at === 1 || at === 2}
            delay={at === 1 ? 1300 : 0}
          >
            <Page s={0.5} />
          </Move>
          <Move to={[0, 0]} show={at === 3} delay={at === 3 ? 1000 : 0}>
            <Hello name="Ana" s={0.5} />
          </Move>
        </Stand>
      </g>
      {small(
        ana,
        <Browser eyes={wide ? 1 : -1} mood={at === 0 ? "calm" : "happy"}>
          {empty(at === 0)}
          <Move
            to={[0, 0]}
            show={at === 1 || at === 2}
            delay={at === 1 ? 1300 : 0}
          >
            <Page />
          </Move>
          <Move to={[0, 0]} show={at > 2} delay={at === 3 ? 1000 : 0}>
            <Hello name="Ana" />
          </Move>
        </Browser>
      )}
      {small(
        budi,
        <Browser
          color={ink.green}
          eyes={wide ? 1 : -1}
          mood={at === 3 ? "oh" : at === 2 || at === 4 ? "happy" : "calm"}
        >
          {empty(at < 2)}
          <Move to={[0, 0]} show={at === 2} delay={at === 2 ? 300 : 0}>
            <Page />
          </Move>
          <Move to={[0, 0]} show={at === 3} delay={at === 3 ? 1500 : 0}>
            <Hello name="Ana" />
          </Move>
          <Move to={[0, 0]} show={at === 4} delay={at === 4 ? 1300 : 0}>
            <Hello name="Budi" />
          </Move>
        </Browser>
      )}
      {(["Ana", "Budi"] as const).map((name) => {
        const [x, y] = name === "Ana" ? ana : budi
        return (
          <Label
            key={name}
            at={[x, y + (wide ? 36 : 24)]}
            size={13}
            fill={ink.paper}
          >
            {name}
          </Label>
        )
      })}
    </>
  )
}
const STAND = { narrow: [320, 404], wide: [640, 256] } as const

// Receipt: the money arrives and the proof gets lost. Sending it again takes the money
// again, unless the bakery can see that it's the same payment.
function ReceiptScene({ at, wide }: SceneProps) {
  const p = placeOf(wide)
  const way = along(p.from, p.to, p.sag)
  const back = [...way].reverse()
  const middle = way[5]
  const coins = at === 2 ? 2 : 1
  // Another day, with a key: it gets lost once more, and then it's found again.
  const keyed = at > 2
  const lost = at === 1 || at === 3
  const paid = at === 4
  const says = (
    show: boolean,
    children: ReactNode,
    w: number,
    color?: string
  ) => (
    <Move to={wide ? [0, -112] : [34, -112]} show={show}>
      <Says w={w} tail={wide ? 0 : -34} color={color}>
        {children}
      </Says>
    </Move>
  )
  return (
    <Across
      wide={wide}
      hut={
        <Hut
          name={SITE}
          back={
            <>
              {/* What's in the till. */}
              <g transform="translate(-37 -44)">
                <path
                  d="M-17-28H17V8Q17 14 11 14H-11Q-17 14-17 8Z"
                  fill={ink.sky}
                  stroke={ink.dark}
                  strokeWidth={2}
                />
                <path d="M-20-30H20" stroke={ink.dark} strokeWidth={4} />
                {[0, 1].map((i) => (
                  <Move
                    key={i}
                    to={[0, 2 - i * 19 + (coins > i ? 0 : -20)]}
                    show={coins > i}
                    delay={(at === 0 || at === 2) && coins === i + 1 ? 800 : 0}
                  >
                    <Coin />
                  </Move>
                ))}
              </g>
              <Move to={[38, -84]} show={keyed} delay={at === 3 ? 500 : 0}>
                <Slip w={34}>#7</Slip>
              </Move>
            </>
          }
        >
          <g transform="translate(10 0)">
            <Bear
              eyes={-1}
              mood={at === 1 ? "calm" : "happy"}
              left={at === 1 || paid ? 14 : 80}
              right={paid ? -150 : -14}
              delay={paid ? 500 : 0}
            />
          </g>
        </Hut>
      }
      front={
        <>
          <Browser
            eyes={lost ? 0 : 1}
            mood={
              at === 1 ? "oh" : at === 2 ? "sad" : at === 3 ? "happy" : "calm"
            }
            left={lost ? 55 : 14}
            right={lost ? -55 : at === 0 || at === 2 ? -120 : -14}
          >
            <Move to={[0, 0]} show={at === 0 || at === 2}>
              <Label at={[0, 6]} size={17} fill={ink.gap} mono>
                ...
              </Label>
            </Move>
            <Move to={[0, 0]} show={lost}>
              <Label at={[0, 9]} size={26} fill={ink.red}>
                ?
              </Label>
            </Move>
            <Move to={[0, 0]} show={paid} delay={paid ? 1500 : 0}>
              <Receipt s={1.4} />
            </Move>
          </Browser>
          {says(at === 0, "POST /payments", 118, ink.red)}
          {says(at === 2, "POST /payments", 118, ink.red)}
          {says(keyed, "POST /payments #7", 142, ink.red)}
        </>
      }
    >
      <Move
        to={lost ? middle : paid ? p.from : p.to}
        via={
          at === 1
            ? back.slice(0, 6)
            : at === 3
              ? [...way, ...back.slice(0, 6)]
              : paid
                ? [...way, ...back]
                : way
        }
        turn={lost ? 24 : 0}
        ms={at > 2 ? 1500 : 800}
      >
        <Car>
          <Move to={[0, 0]} show={at === 0 || at === 2}>
            <Coin />
          </Move>
        </Car>
      </Move>
      {/* The receipt falls into the valley. */}
      <Move
        to={
          at === 1
            ? [middle[0] + (wide ? 14 : 92), middle[1] + (wide ? 108 : 112)]
            : [middle[0], middle[1] + 26]
        }
        turn={lost ? 50 : 0}
        show={lost}
        delay={at === 1 ? 600 : at === 3 ? 1300 : 0}
        ms={700}
      >
        <Receipt />
      </Move>
    </Across>
  )
}

// Permission: the answer arrives either way, as a cake. The browser holds it outside its
// own window until the label names the page inside. Without a browser nobody reads it.
const placeOfPermission = (wide: boolean) =>
  wide
    ? {
        browser: [120, 232] as Point,
        hut: [548, 186] as Point,
        from: [296, 68] as Point,
        to: [448, 62] as Point,
        sag: 9,
        hand: [271, 186] as Point,
        ledges: [
          [330, 226],
          [420, 180],
        ] as [Point, Point],
      }
    : {
        browser: [112, 356] as Point,
        hut: [82, 152] as Point,
        from: [262, 166] as Point,
        to: [178, 48] as Point,
        sag: 7,
        hand: [264, 296] as Point,
        // Seen in a mirror, see below.
        ledges: [
          [330, 350],
          [130, 146],
        ] as [Point, Point],
      }

// The page is somebody of its own, about 62 tall: a sheet with a green title.
const PageMan = ({
  mood,
  reach,
  delay = 0,
}: {
  mood: "calm" | "sad" | "happy"
  // Where the hands go: resting, up against the window, or around a cake.
  reach: "rest" | "glass" | "hold"
  delay?: number
}) => {
  const arms = {
    rest: ["M-21-30L-29-18", "M21-30L29-18"],
    glass: ["M-21-32L-28-40", "M21-34L36-42M21-26L36-24"],
    hold: ["M-21-28L-8-16", "M21-28L36-14"],
  }[reach]
  return (
    <>
      <path
        d="M-9-8V0M9-8V0"
        stroke={ink.dark}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <rect
        x={-22}
        y={-62}
        width={44}
        height={56}
        rx={4}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <path d="M-21-50V-57Q-21-61-17-61H17Q21-61 21-57V-50Z" fill={ink.green} />
      <circle cx={-4} cy={-37} r={2.4} fill={ink.dark} />
      <circle cx={11} cy={-37} r={2.4} fill={ink.dark} />
      <g
        style={{ transition: `opacity 0s ${delay}ms` }}
        transform="translate(3.500 -27)"
      >
        <path
          d={
            mood === "sad"
              ? "M-5 4Q0-2 5 4"
              : mood === "happy"
                ? "M-6-1Q0 9 6-1Z"
                : "M-4 0Q0 3 4 0"
          }
          fill={mood === "happy" ? ink.dark : "none"}
          stroke={ink.dark}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {arms.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={ink.dark}
          strokeWidth={4}
          strokeLinecap="round"
        />
      ))}
    </>
  )
}

// A cake on a board with a name on it. An empty board names nobody.
const Labeled = ({ name }: { name: boolean }) => (
  <>
    <rect
      x={-45}
      y={-20}
      width={90}
      height={21}
      rx={3}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <path
      d="M-34-9.500H34"
      stroke={ink.gap}
      strokeWidth={2}
      strokeDasharray="6 4"
      opacity={name ? 0 : 1}
    />
    {name && (
      <Label at={[0, -5.3]} size={12} fill={ink.dark} mono>
        app.example
      </Label>
    )}
    <g transform="translate(0 -21) scale(1.1)">
      <Cake />
    </g>
  </>
)

function PermissionScene({ at, wide }: SceneProps) {
  const p = placeOfPermission(wide)
  const [w, h] = wide ? PERMISSION.wide : PERMISSION.narrow
  const way = along(p.from, p.to, p.sag)
  const back = [...way].reverse()
  // What rides along stands on the floor of the car.
  const ride = (points: Point[]) => points.map(([x, y]): Point => [x, y + RIDE])
  const [bx, by] = p.browser
  const fox = at === 4
  const named = at > 2
  // It's the server that writes the name.
  const pencil = (
    <Move to={[0, 0]} show={at === 3}>
      <g transform={`rotate(${wide ? 35 : -35}) scale(1.2)`}>
        <path
          d="M-4-26H4V4L0 12-4 4Z"
          fill={ink.yellow}
          stroke={ink.dark}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path d="M-1.500 9H1.500L0 12Z" fill={ink.dark} />
        <path
          d="M-4-26H4V-20H-4Z"
          fill={ink.red}
          stroke={ink.dark}
          strokeWidth={1.8}
        />
      </g>
    </Move>
  )
  const valley = (
    <Valley w={w} h={h} left={p.ledges[0]} right={p.ledges[1]} sun={0.5} />
  )
  return (
    <>
      {/* On a phone the bakery is on the left, so there's room for the cake on the right. */}
      {wide ? (
        valley
      ) : (
        <g transform={`translate(${w} 0) scale(-1 1)`}>{valley}</g>
      )}
      <g transform={at0(p.to)}>
        <Mast tall={p.ledges[1][1] - p.to[1] + 2} />
      </g>
      <g transform={at0(p.hut)}>
        <Hut name="api.example">
          <Bear
            eyes={wide ? -1 : 1}
            mood="happy"
            left={wide && at < 4 ? 105 : 14}
            right={!wide && at < 4 ? -105 : -14}
            inLeft={wide && pencil}
            inRight={!wide && pencil}
          />
        </Hut>
      </g>
      <Cable from={p.from} to={p.to} sag={p.sag} />
      <g transform={at0(p.from)}>
        <Mast tall={p.ledges[0][1] - p.from[1] + 2} />
      </g>
      <Move
        to={at === 0 ? p.to : p.from}
        via={at === 0 ? way : at === 1 || at === 3 ? back : undefined}
        ms={800}
      >
        <Car w={102} h={58}>
          <Move to={[0, 0]} show={at === 0}>
            <Envelope s={1.4} />
          </Move>
        </Car>
      </Move>
      <Move to={fox ? [bx - 40, by] : [bx, by]} show={!fox}>
        <Window
          mood={at === 2 ? "calm" : at === 3 ? "happy" : "calm"}
          eyes={at === 3 ? 0 : 1}
          arm={at === 2 ? [p.hand[0] - bx, p.hand[1] - by] : undefined}
        >
          <Move
            to={[at === 2 ? 38 : at === 3 ? -22 : -8, 0]}
            delay={at === 2 ? 300 : 0}
          >
            <g transform="scale(1.25)">
              <PageMan
                mood={at === 2 ? "sad" : at === 3 ? "happy" : "calm"}
                reach={at === 2 ? "glass" : at === 3 ? "hold" : "rest"}
              />
            </g>
          </Move>
        </Window>
      </Move>
      <Move
        to={fox ? [bx + 14, by] : [bx + 60, by]}
        show={fox}
        delay={fox ? 200 : 0}
      >
        <g transform="scale(1.7)">
          <Fox
            mood="happy"
            eyes={1}
            left={50}
            right={-95}
            inLeft={<Envelope s={0.8} />}
          />
        </g>
      </Move>
      {/* The answer itself. It's the same cake all the way. */}
      <Move
        to={
          at === 0
            ? [p.to[0], p.to[1] + RIDE]
            : at === 1
              ? [p.from[0], p.from[1] + RIDE]
              : at === 2
                ? p.hand
                : at === 3
                  ? [bx + 38, by - 27]
                  : [bx + 94, by - 62]
        }
        via={
          at === 1 ? ride(back) : at === 3 ? [...ride(back), p.hand] : undefined
        }
        show={at > 0}
        ms={at === 3 ? 1300 : 800}
      >
        <Labeled name={named} />
      </Move>
      <Move
        to={[bx + 98, by - 78]}
        show={at === 2}
        scale={at === 2 ? 1 : 0.4}
        ease="pop"
        delay={at === 2 ? 600 : 0}
      >
        <Sign kind="no" fill={ink.red} line={ink.paper} />
      </Move>
    </>
  )
}
// How far under the cable the floor of the car is.
const RIDE = 64
const PERMISSION = { narrow: [320, 376], wide: [640, 256] } as const

// The browser as big as a shop window, 196 wide, with its eyes and the address in the
// bar. Whoever stands on 0,0 inside is behind the glass.
function Window({
  mood,
  eyes,
  arm,
  children,
}: {
  mood: "calm" | "happy"
  eyes: number
  // Where the hand is, when it holds something outside.
  arm?: Point
  children: ReactNode
}) {
  return (
    <>
      <path
        d="M-52-16V0M52-16V0"
        stroke={ink.dark}
        strokeWidth={13}
        strokeLinecap="round"
      />
      <rect
        x={-98}
        y={-172}
        width={196}
        height={160}
        rx={13}
        fill={ink.blue}
        stroke={ink.dark}
        strokeWidth={2.6}
      />
      <g transform="translate(-66 -152)">
        {[-11, 11].map((x) => (
          <g key={x}>
            <circle cx={x} r={7.5} fill={ink.paper} />
            <Move to={[x + eyes * 3, 1]}>
              <circle r={3.8} fill={ink.dark} />
            </Move>
          </g>
        ))}
        <path
          d={mood === "happy" ? "M-6 9Q0 16 6 9Z" : "M-4 11Q0 13 4 11"}
          fill={mood === "happy" ? ink.dark : "none"}
          stroke={ink.dark}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <rect
        x={-34}
        y={-162}
        width={120}
        height={21}
        rx={10.5}
        fill={ink.paper}
      />
      <Label at={[26, -147.5]} size={12.5} fill={ink.dark} mono>
        app.example
      </Label>
      <rect x={-89} y={-133} width={178} height={112} rx={6} fill={ink.sky} />
      <path d="M-89-36H89V-27Q89-21 83-21H-83Q-89-21-89-27Z" fill={ink.soft} />
      <g transform="translate(0 -25)">{children}</g>
      {arm &&
        [ink.dark, ink.blue].map((color, i) => (
          <path
            key={color}
            d={`M98-52Q${(97 + arm[0]) / 2} ${arm[1] + 24} ${arm[0]} ${arm[1] + 9}M${arm[0] - 17} ${arm[1] + 6}H${arm[0] + 17}`}
            fill="none"
            stroke={color}
            strokeWidth={i ? 10 : 14.6}
            strokeLinecap="round"
          />
        ))}
    </>
  )
}

type Name = keyof (typeof words)["en"]
const figure = (
  name: Name,
  scene: (props: SceneProps) => ReactNode,
  narrow: readonly [number, number],
  wide: readonly [number, number]
) =>
  function WebFigure() {
    return (
      <SceneFigure
        scene={scene}
        narrow={narrow}
        wide={wide}
        text={useWords(words)[name]}
      />
    )
  }

export const CableFigure = figure("cable", CableScene, sizes.narrow, sizes.wide)
export const Parts = figure("parts", PartsScene, sizes.narrow, sizes.wide)
export const Moved = figure("moved", MovedScene, [320, 420], [640, 304])
export const Twice = figure("twice", TwiceScene, COUNTER.narrow, COUNTER.wide)
export const Signs = figure("signs", SignsScene, COUNTER.narrow, COUNTER.wide)
export const Postcard = figure(
  "postcard",
  PostcardScene,
  sizes.narrow,
  sizes.wide
)
export const ShelfFigure = figure("shelf", ShelfScene, sizes.narrow, sizes.wide)
export const StandFigure = figure("stand", StandScene, STAND.narrow, STAND.wide)
export const ReceiptFigure = figure(
  "receipt",
  ReceiptScene,
  sizes.narrow,
  sizes.wide
)
export const Permission = figure(
  "permission",
  PermissionScene,
  PERMISSION.narrow,
  PERMISSION.wide
)
