import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import {
  at0,
  Awning,
  Book,
  Counter,
  ink,
  Name,
  Night,
  Penguin,
  Rabbit,
  Room,
  Sign,
  Trail,
  Turns,
  Turtle,
} from "./fair-world"
import { words } from "./figures/words/fair-grow"
import {
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The drawings of System design Intermediate, at the same fair. Rabbits are visitors,
// penguins are servers, and the turtle with the big book is the database.

const COATS = [ink.blue, ink.green, ink.violet, ink.orange, ink.lamp, ink.red]

// A window with a clerk in it, its feet on 0,0 in the middle.
const Window = ({
  w = 96,
  h = 112,
  children,
}: {
  w?: number
  h?: number
  children: ReactNode
}) => (
  <>
    <g transform={at0([-w / 2, -h])}>
      <Room w={w} h={h} />
      <g transform="translate(-6 -4)">
        <Awning w={w + 12} />
      </g>
    </g>
    <g transform="translate(0 -14)">{children}</g>
    <Counter w={w - 4} />
  </>
)

const Shutter = ({ w = 90 }: { w?: number }) => (
  <>
    <rect x={-w / 2} y={-86} width={w} height={58} rx={3} fill={ink.plank} />
    <path
      d={[-74, -60, -46]
        .map((y) => `M${-w / 2 + 8} ${y}H${w / 2 - 8}`)
        .join("")}
      stroke={ink.wood}
      strokeWidth={3}
    />
  </>
)

// A page with a few words on it, 0,0 in the middle.
const Note = ({
  w = 46,
  h = 32,
  size = 14,
  fill = ink.dark,
  children,
}: {
  w?: number
  h?: number
  size?: number
  fill?: string
  children?: ReactNode
}) => (
  <>
    <rect
      x={-w / 2}
      y={-h / 2}
      width={w}
      height={h}
      rx={3}
      fill={ink.white}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <Label at={[0, size * 0.36]} size={size} fill={fill}>
      {children}
    </Label>
  </>
)

const Bubble = ({ children }: { children: ReactNode }) => (
  <>
    <circle r={13} fill={ink.white} />
    <path d="M-4 10-7 19 5 11Z" fill={ink.white} />
    <Label at={[0, 6.5]} size={18} fill={ink.dark}>
      {children}
    </Label>
  </>
)

// Notebooks: what one clerk wrote down for herself, the other one doesn't know.
function NotebooksScene({ at, wide }: SceneProps) {
  const t = useWords(words).notebooks
  const [w, h] = wide ? [640, 280] : [320, 356]
  const y = wide ? 214 : 232
  const left: Point = [wide ? 150 : 74, y]
  const right: Point = [wide ? 470 : 246, y]
  const book: Point = [wide ? 310 : 160, wide ? 150 : 76]
  const shared = at > 1
  const second = at === 1 || at === 3
  const budi: Point = second
    ? [right[0] - (wide ? 78 : 26), wide ? 250 : 320]
    : [left[0] + (wide ? 78 : 26), wide ? 250 : 320]

  return (
    <>
      <Night w={w} h={h} floor={wide ? 206 : 226} lamps={wide} />
      {[left, right].map((spot, i) => (
        <g key={i} transform={at0(spot)}>
          <Window>
            <g
              transform={shared ? undefined : "translate(-20 0)"}
              style={{ transition: "transform 300ms ease" }}
            >
              <Penguin
                left={i === 1}
                mood={i === 1 && at === 1 ? "sad" : at > 1 ? "happy" : "calm"}
              />
            </g>
          </Window>
          {/* Her own notebook, on the counter. */}
          <Move to={[23, -43]} show={!shared}>
            <Note
              w={44}
              h={28}
              size={i ? 18 : 14}
              fill={i ? ink.red : ink.dark}
            >
              {i ? "?" : "Budi"}
            </Note>
          </Move>
        </g>
      ))}
      <Move to={left} show={at === 3} delay={200}>
        <Shutter />
      </Move>
      <Move to={book} show={shared} delay={at === 2 ? 250 : 0}>
        <Book lines={false} stand={wide ? 30 : 132}>
          <Label at={[-19, 3]} size={14} fill={ink.dark}>
            Budi
          </Label>
          <path
            d="M10-6H28M10 1H24M10 8H28"
            stroke={ink.gray}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
        </Book>
      </Move>
      {/* What she wrote for herself goes in there. */}
      <Move to={[0, 0]} show={at === 2} delay={450}>
        <Trail
          from={[left[0] + 34, y - 62]}
          to={[book[0] - 42, book[1] + (wide ? 2 : 18)]}
          bend={wide ? 22 : 4}
        />
      </Move>
      <Move to={[0, 0]} show={at === 3} delay={600}>
        <Trail
          from={[right[0] - 30, y - 72]}
          to={[book[0] + 40, book[1] + 14]}
          bend={wide ? 18 : 6}
        />
      </Move>
      <Move to={budi} ms={800}>
        <Rabbit
          scarf={ink.green}
          mood={at === 1 ? "sad" : "happy"}
          delay={at ? 700 : 0}
          left={!second}
        />
        <Name at={[0, 19]}>Budi</Name>
      </Move>
      <Move
        to={[budi[0] + (wide ? 0 : -2), budi[1] - 84]}
        show={at === 1}
        delay={700}
      >
        <Bubble>?</Bubble>
      </Move>
      <Move to={[left[0], y + (wide ? 22 : 18)]} show={at === 3} delay={200}>
        <Name at={[0, 0]}>{t.closed}</Name>
      </Move>
    </>
  )
}

const Hat = () => (
  <path
    d="M-13-52Q-24-58-17-67-10-76 0-71 10-76 17-67 24-58 13-52V-46H-13Z"
    fill={ink.white}
    stroke={ink.dark}
    strokeWidth={1.4}
  />
)

// A cook takes slips off the line. She's a worker.
const Cook = ({
  busy,
  mood,
  second,
}: {
  busy?: boolean
  mood?: "calm" | "happy"
  // Somebody else, with a band around her hat.
  second?: boolean
}) => (
  <>
    <Penguin mood={mood} tired={busy}>
      <path
        d="M0 2 8-4M6-6H26Q25 4 16 4 7 4 6-6Z"
        fill={ink.dark}
        stroke={ink.dark}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path d="M10-7Q16-13 22-7Z" fill={ink.orange} />
    </Penguin>
    <Hat />
    {second && <path d="M-13-50H13" stroke={ink.violet} strokeWidth={5} />}
  </>
)

// How many slips hang there, and how many cooks there are.
const KITCHEN = [
  { slips: 0, cooks: 0 },
  { slips: 1, cooks: 1 },
  { slips: 6, cooks: 1 },
  { slips: 2, cooks: 3 },
]

// Slips on a line: she doesn't cook anymore, she hangs it up and helps the next one.
function SlipsScene({ at, wide }: SceneProps) {
  const t = useWords(words)["slips-line"]
  const [w, h] = wide ? [640, 302] : [320, 388]
  const { slips, cooks } = KITCHEN[at]
  const room: Point = wide ? [192, 48] : [10, 48]
  const [rw, rh] = wide ? [436, 188] : [300, 184]
  const floor = room[1] + rh - 7
  const rope = room[1] + 52
  const slot = (i: number): Point => [
    room[0] + (wide ? 122 : 84) + i * (wide ? 46 : 34),
    rope + 24,
  ]
  const clerk: Point = [room[0] + (wide ? 44 : 38), floor]
  const line: Point[] = wide
    ? [
        [150, 268],
        [98, 268],
        [46, 268],
      ]
    : [
        [64, 346],
        [124, 346],
        [184, 346],
      ]

  return (
    <>
      <Night w={w} h={h} floor={wide ? 226 : 248} />
      <g transform={at0(room)}>
        <Room w={rw} h={rh} />
      </g>
      <g transform={at0([room[0] - 6, room[1] - 4])}>
        <Awning w={rw + 12} h={20} />
      </g>
      <path
        d={`M${room[0] + (wide ? 90 : 62)} ${rope}Q${room[0] + rw * 0.6} ${rope + 14} ${room[0] + rw - 14} ${rope}`}
        fill="none"
        stroke={ink.plank}
        strokeWidth={3}
      />
      {/* What she used to do between two visitors. */}
      <Move to={[room[0] + (wide ? 210 : 176), floor]} show={at === 0}>
        <rect x={-34} y={-26} width={68} height={26} rx={3} fill={ink.gray} />
        <path d="M-20-28H20L16-44H-16Z" fill={ink.dark} />
        <path
          d="M-8-50q-5-6 0-12M8-50q-5-6 0-12"
          fill="none"
          stroke={ink.white}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </Move>
      <Move
        to={at === 0 ? [room[0] + (wide ? 150 : 124), floor] : clerk}
        ms={700}
      >
        <Penguin
          left={at > 0}
          tired={at === 0}
          mood={at === 0 ? "sad" : "happy"}
        />
      </Move>
      <g transform={at0([clerk[0] - (wide ? 6 : 0), floor])}>
        <Counter w={wide ? 70 : 62} />
      </g>
      {[0, 1, 2].map((i) => (
        <Move
          key={i}
          to={[room[0] + (wide ? 210 : 138) + i * (wide ? 86 : 62), floor]}
          show={i < cooks}
          delay={at === 3 ? i * 180 : 0}
        >
          <g transform={wide ? undefined : "scale(.86)"}>
            <Cook busy={at === 2} mood={at === 2 ? "calm" : "happy"} />
          </g>
        </Move>
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <Move
          key={i}
          to={i < slips ? slot(i) : [clerk[0], floor - 60]}
          show={i < slips}
          ms={600}
          delay={at < 3 ? i * 140 : 0}
        >
          <path d="M0-24V-14" stroke={ink.red} strokeWidth={5} />
          <Note w={wide ? 30 : 25} h={34} />
          <path
            d="M-8-7H8M-8 0H5M-8 7H7"
            stroke={ink.gray}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
        </Move>
      ))}
      {line.map((to, i) => (
        <g key={i} transform={at0(to)}>
          <Rabbit
            scarf={COATS[i]}
            fur={i % 2 ? ink.cream : ink.fur}
            mood={at === 0 ? "sad" : "happy"}
          />
        </g>
      ))}
      <g transform={at0(wide ? [w - 140, h - 42] : [160, h - 34])}>
        <Sign w={wide ? 244 : 288} h={28}>
          <Turns at={at} of={t.signs} y={19} size={14} />
        </Sign>
      </g>
    </>
  )
}

const Jar = ({ n, bad }: { n: number; bad?: boolean }) => (
  <>
    <rect
      x={-26}
      y={-52}
      width={52}
      height={52}
      rx={9}
      fill={ink.cream}
      opacity={0.9}
    />
    {Array.from({ length: 2 }, (_, i) => (
      <Move
        key={i}
        to={[0, -11 - i * 13]}
        show={i < n / 20}
        delay={i ? 500 : 0}
      >
        <ellipse
          rx={18}
          ry={7}
          fill={ink.lamp}
          stroke={ink.dark}
          strokeWidth={1.6}
        />
      </Move>
    ))}
    <rect
      x={-26}
      y={-52}
      width={52}
      height={52}
      rx={9}
      fill="none"
      stroke={bad ? ink.red : ink.dark}
      strokeWidth={bad ? 4 : 2.4}
    />
    <rect x={-20} y={-60} width={40} height={9} rx={3} fill={ink.plank} />
  </>
)

// Slip twice: nobody can see how far she got, so the slip goes to the next one.
function TwiceScene({ at, wide }: SceneProps) {
  const t = useWords(words)["slip-twice"]
  const [w, h] = wide ? [640, 280] : [320, 356]
  const room: Point = wide ? [150, 44] : [10, 46]
  const [rw, rh] = wide ? [478, 178] : [300, 190]
  const floor = room[1] + rh - 7
  const slip: Point = [room[0] + (wide ? 150 : 74), room[1] + 74]
  const first: Point = [room[0] + (wide ? 90 : 42), floor]
  const second: Point = [room[0] + (wide ? 228 : 142), floor]
  const jar: Point = [room[0] + (wide ? 424 : 262), floor]
  const list: Point = [room[0] + (wide ? 330 : 202), room[1] + 74]
  const paid = [20, 20, 40, 20][at]
  const dark = at === 1

  return (
    <>
      <Night w={w} h={h} floor={wide ? 214 : 250} lamps={!dark} />
      <g transform={at0(room)}>
        <Room w={rw} h={rh} />
      </g>
      <g transform={at0([room[0] - 6, room[1] - 4])}>
        <Awning w={rw + 12} h={20} />
      </g>
      <path
        d={`M${room[0] + 14} ${slip[1] - 26}H${room[0] + (wide ? 250 : 160)}`}
        stroke={ink.plank}
        strokeWidth={3}
      />
      {[0, 2].map((step) => (
        <Move key={step} to={[0, 0]} show={at === step} delay={300}>
          <Trail
            from={wide ? [90, 196] : [62, 262]}
            to={[jar[0] - 14, jar[1] - 64]}
            bend={wide ? 26 : 10}
          />
        </Move>
      ))}
      <Move to={first} show={at < 2} delay={0}>
        <Cook mood="happy" />
      </Move>
      <Move to={second} show={at > 1} delay={200}>
        <Cook second mood={at === 2 ? "calm" : "happy"} />
      </Move>
      <g transform={at0(slip)}>
        <path d="M0-28V-18" stroke={ink.red} strokeWidth={5} />
        <Note w={58} h={42} />
        <Label at={[0, -3]} size={13} fill={ink.dark}>
          {t.slip}
        </Label>
        <Label at={[0, 13]} size={13} fill={ink.dark}>
          Budi 20
        </Label>
        {/* Nothing left to do. */}
        <Move to={[0, 0]} show={at === 3} delay={500}>
          <path
            d="M-34 24 34-24"
            stroke={ink.red}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </Move>
      </g>
      {/* In the last picture there's a list to look at first. */}
      <Move to={list} show={at === 3}>
        <Note w={86} h={52} />
        <Label at={[0, -8]} size={13} fill={ink.dark}>
          {t.done}
        </Label>
        <Label at={[-10, 14]} size={13} fill={ink.dark}>
          {t.slip}
        </Label>
        <path
          d="M20 9l5 5 9-11"
          fill="none"
          stroke={ink.shell}
          strokeWidth={3.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Move>
      <g transform={at0(jar)}>
        <Jar n={paid} bad={at === 2} />
      </g>
      <Move to={[jar[0], jar[1] - 76]}>
        <Label at={[0, 0]} size={17} fill={at === 2 ? ink.red : ink.dark}>
          {String(paid)}
        </Label>
      </Move>
      {/* The power is gone. What matters can still be seen. */}
      <rect
        width={w}
        height={h}
        fill={ink.dark}
        style={{
          opacity: dark ? 0.62 : 0,
          transition: "opacity 180ms ease",
        }}
      />
      <Move to={[slip[0], slip[1]]} show={dark}>
        <circle r={42} fill={ink.lamp} opacity={0.16} />
        <Note w={58} h={42} />
        <Label at={[0, -3]} size={13} fill={ink.dark}>
          {t.slip}
        </Label>
        <Label at={[0, 13]} size={13} fill={ink.dark}>
          Budi 20
        </Label>
      </Move>
      <g transform={at0(wide ? [72, 248] : [50, 326])}>
        <Rabbit
          scarf={ink.green}
          mood={at === 2 ? "sad" : at === 1 ? "calm" : "happy"}
          delay={at === 2 ? 700 : 0}
        />
        <Name at={[0, 19]}>Budi</Name>
      </g>
      <g transform={at0(wide ? [w - 210, h - 42] : [204, h - 52])}>
        <Sign w={wide ? 330 : 212} h={wide ? 28 : 30} other={at === 3}>
          <Turns at={at} of={t.signs} y={wide ? 19 : 20} size={14} />
        </Sign>
      </g>
    </>
  )
}

const Token = () => (
  <>
    <circle r={10} fill={ink.lamp} stroke={ink.dark} strokeWidth={1.8} />
    <circle r={5} fill="none" stroke={ink.wood} strokeWidth={1.8} />
  </>
)

// Tokens: three can go at once, and after that as fast as new ones drop in.
function TokensScene({ at, wide }: SceneProps) {
  const t = useWords(words).tokens
  const [w, h] = wide ? [640, 280] : [320, 366]
  const bowl: Point = wide ? [300, 214] : [206, 256]
  // How high new ones hang above it.
  const drop = wide ? 0 : 34
  const inBowl = [3, 0, 0, 0][at]
  const spots: Point[] = wide
    ? [
        [230, 252],
        [176, 252],
        [122, 252],
        [68, 252],
      ]
    : [
        [162, 346],
        [124, 346],
        [82, 346],
        [42, 346],
      ]
  const cars: Point[] = wide
    ? [
        [432, 170],
        [532, 196],
        [444, 236],
        [560, 246],
      ]
    : [
        [62, 112],
        [150, 128],
        [238, 110],
        [272, 158],
      ]
  const rides = (i: number) => (i < 3 ? at > 0 : at === 3)

  return (
    <>
      <Night
        w={w}
        h={h}
        floor={wide ? 190 : 176}
        wheel={wide ? 90 : undefined}
      />
      {/* The floor of the bumper cars. */}
      <rect
        x={wide ? 372 : 12}
        y={wide ? 92 : 52}
        width={wide ? 256 : 296}
        height={wide ? 172 : 122}
        rx={16}
        fill={ink.wall}
        stroke={ink.plank}
        strokeWidth={5}
      />
      <g transform={at0(wide ? [366, 62] : [8, 40])}>
        <Awning w={wide ? 268 : 304} h={22} />
      </g>
      {cars.map(([x, y], i) => (
        <Move key={i} to={[x, y]} turn={[-6, 5, 4, -5][i]}>
          <g transform={wide ? undefined : "scale(.84)"}>
            <path
              d="M-30 0Q-32-16-18-18H18Q32-16 30 0Q0 9-30 0Z"
              fill={[ink.blue, ink.red, ink.green, ink.violet][i]}
              stroke={ink.dark}
              strokeWidth={1.8}
            />
            <path
              d="M-24-16V-58"
              stroke={ink.dark}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
            <circle cx={-24} cy={-60} r={4} fill={ink.lamp} />
            <path
              d="M-32 0H32"
              stroke={ink.dark}
              strokeWidth={5}
              strokeLinecap="round"
            />
          </g>
        </Move>
      ))}
      {spots.map((spot, i) => {
        const on = rides(i)
        const to: Point = on ? [cars[i][0], cars[i][1] - 12] : spot
        return (
          <Move
            key={i}
            to={to}
            via={on && at === (i < 3 ? 1 : 3) ? hop(spot, to, 40) : undefined}
            scale={on ? (wide ? 0.62 : 0.5) : 1}
            ms={900}
            delay={on ? (i % 3) * 200 : 0}
          >
            <Rabbit
              scarf={COATS[i]}
              fur={i % 2 ? ink.cream : ink.fur}
              mood={on ? "happy" : at === 2 ? "sad" : "calm"}
            />
          </Move>
        )
      })}
      {/* On top of the riders, so they sit in it. */}
      {cars.map(([x, y], i) => (
        <Move
          key={i}
          to={[x, y]}
          turn={[-6, 5, 4, -5][i]}
          show={rides(i)}
          delay={600}
        >
          <g transform={wide ? undefined : "scale(.84)"}>
            <path
              d="M-30 0Q-31-9-24-10H24Q31-9 30 0Q0 9-30 0Z"
              fill={[ink.blue, ink.red, ink.green, ink.violet][i]}
              stroke={ink.dark}
              strokeWidth={1.8}
            />
            {/* The token it took. */}
            <g transform="translate(16 -3) scale(.62)">
              <Token />
            </g>
          </g>
        </Move>
      ))}
      <g transform={at0(bowl)}>
        <path
          d={`M26 26V${-96 + drop}H8`}
          fill="none"
          stroke={ink.plank}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path
          d="M0 0V26M-18 26H26"
          stroke={ink.plank}
          strokeWidth={7}
          strokeLinecap="round"
        />
        {/* Where new ones come from. */}
        <path
          d="M-16-104H16L7-84H-7Z"
          transform={at0([0, drop])}
          fill={ink.gray}
          stroke={ink.dark}
          strokeWidth={1.8}
        />
        {[0, 1, 2].map((i) => (
          <Move
            key={i}
            to={[-15 + i * 15, -14 - (i % 2) * 5]}
            show={i < inBowl}
            delay={at ? i * 120 : 0}
          >
            <Token />
          </Move>
        ))}
        <Move to={[0, at === 3 ? -18 : -66 + drop]} show={at === 2} ms={600}>
          <Token />
        </Move>
        <path
          d="M-34-20Q-32 6 0 6Q32 6 34-20Z"
          fill={ink.cream}
          fillOpacity={0.55}
          stroke={ink.dark}
          strokeWidth={2.4}
        />
      </g>
      <Move
        to={[spots[3][0] + (wide ? 6 : 8), spots[3][1] - 97]}
        show={at === 2}
        delay={200}
      >
        <g transform={wide ? undefined : "translate(16 0)"}>
          <Sign w={wide ? 118 : 116} h={26}>
            <Label at={[0, 18]} size={14} fill={ink.dark}>
              {t.back}
            </Label>
          </Sign>
        </g>
      </Move>
      <g transform={at0([wide ? 160 : 160, wide ? 40 : 8])}>
        <Sign w={wide ? 270 : 290} h={28}>
          <Turns at={at} of={t.signs} y={19} size={14} />
        </Sign>
      </g>
    </>
  )
}

// Behind: the copy hears it a moment later, and whoever looks there in between sees the
// old one.
function BehindScene({ at, wide }: SceneProps) {
  const t = useWords(words).behind
  const [w, h] = wide ? [640, 280] : [320, 372]
  const main: Point = wide ? [190, 128] : [82, 126]
  const copy: Point = wide ? [452, 128] : [240, 126]
  const names = ["Ana", "Anita"]
  const mainName = at > 0 ? 1 : 0
  // The last picture is the same moment as the second one, done another way.
  const copyName = at === 2 ? 1 : 0
  const floor = wide ? 200 : 196
  const ana: Point =
    at === 1
      ? [copy[0] - (wide ? 84 : 10), wide ? 246 : 320]
      : at === 3
        ? [main[0] + (wide ? 84 : 38), wide ? 246 : 320]
        : [(main[0] + copy[0]) / 2, wide ? 246 : 320]

  return (
    <>
      <Night w={w} h={h} floor={floor} wheel={wide ? 570 : undefined} />
      {[
        { spot: main, name: mainName, title: t.main },
        { spot: copy, name: copyName, title: t.copy },
      ].map(({ spot, name, title }, i) => (
        <g key={i} transform={at0(spot)}>
          <path
            d={`M0 38V${floor - spot[1] + 6}M-18 ${floor - spot[1] + 6}H18`}
            stroke={ink.plank}
            strokeWidth={7}
            strokeLinecap="round"
          />
          <rect x={-46} y={-36} width={92} height={76} rx={6} fill={ink.red} />
          <rect
            x={-39}
            y={-30}
            width={78}
            height={64}
            rx={2}
            fill={ink.white}
          />
          {names.map((text, k) => (
            <Move
              key={text}
              to={[0, 9]}
              show={name === k}
              delay={name === k && at ? 300 : 0}
            >
              <Label at={[0, 0]} size={21} fill={k ? ink.shellDark : ink.dark}>
                {text}
              </Label>
            </Move>
          ))}
          <Name at={[0, -46]}>{title}</Name>
        </g>
      ))}
      <g
        transform={at0(
          wide ? [main[0] - 90, floor + 2] : [main[0] - 42, floor + 46]
        )}
      >
        <g transform={wide ? undefined : "scale(.8)"}>
          <Turtle right mood="happy" />
        </g>
      </g>
      <g
        transform={at0(
          wide ? [copy[0] + 78, floor + 2] : [copy[0] + 48, floor + 46]
        )}
      >
        <g transform={wide ? undefined : "scale(.86)"}>
          <Penguin left mood={at === 1 ? "calm" : "happy"} />
        </g>
      </g>
      <Move
        to={[(main[0] + copy[0]) / 2, main[1]]}
        show={at !== 1 && at !== 3}
        delay={at === 2 ? 100 : 0}
      >
        <path
          d={wide ? "M-46 0H40M28-11 41 0 28 11" : "M-20 0H16M8-8 17 0 8 8"}
          fill="none"
          stroke={ink.lamp}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Move>
      {/* Not there yet. */}
      <Move to={[(main[0] + copy[0]) / 2, main[1]]} show={at === 1 || at === 3}>
        <circle r={15} fill={ink.cream} stroke={ink.dark} strokeWidth={2} />
        <path
          d="M0-8V0L6 4"
          fill="none"
          stroke={ink.dark}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      </Move>
      <Move to={ana} ms={700}>
        <Rabbit
          scarf={ink.blue}
          mood={at === 1 ? "sad" : "happy"}
          delay={at === 1 ? 600 : 0}
          left={at === 3}
        />
      </Move>
      {[1, 3].map((step) => {
        const spot = step === 1 ? copy : main
        const from: Point = [
          spot[0] + (step === 1 ? (wide ? -84 : -10) : wide ? 84 : 38),
          (wide ? 246 : 320) - 68,
        ]
        return (
          <Move key={step} to={[0, 0]} show={at === step} delay={600}>
            <Trail
              from={from}
              to={[
                spot[0] + (step === 1 ? -1 : 1) * (wide ? 50 : 0),
                spot[1] + (wide ? 10 : 46),
              ]}
              bend={wide ? 16 : 0}
            />
          </Move>
        )
      })}
      <g transform={at0([w / 2, wide ? h - 32 : h - 34])}>
        <Sign w={wide ? 330 : 296} h={27} other={at === 3}>
          <Turns at={at} of={t.signs} y={18.5} size={14} />
        </Sign>
      </g>
    </>
  )
}

// Wiped: with the board empty, everybody runs for the same page. Or one goes.
function WipedScene({ at, wide }: SceneProps) {
  const t = useWords(words).wiped
  const [w, h] = wide ? [640, 280] : [320, 372]
  const floor = wide ? 238 : 214
  const book: Point = wide ? [574, floor - 44] : [270, floor - 44]
  const turtle: Point = wide ? [486, floor] : [192, floor]
  const board: Point = wide ? [96, 118] : [160, 268]
  // In the end one of them writes it down for all.
  const writer = at === 4
  const full = at === 0 || at === 4
  const all = at === 2
  const one = at === 3
  // Where each clerk is: at the board, or in front of the turtle.
  const place = (i: number): Point => {
    if (all || (one && i === 0))
      return wide ? [414 - i * 50, floor] : [122 - i * 34, floor - 0]
    if (writer && i === 3) return wide ? [186, floor] : [266, 326]
    const at0Board = writer ? 236 : 192
    return wide
      ? [at0Board + i * 50, floor]
      : [writer ? 60 + i * 56 : 60 + i * 66, 362]
  }

  return (
    <>
      <Night w={w} h={h} floor={wide ? 200 : 176} />
      <g transform={at0(turtle)}>
        <g transform={wide ? undefined : "scale(.9)"}>
          <Turtle
            right
            tired={all}
            mood={all ? "sad" : at === 4 ? "happy" : "calm"}
          />
        </g>
      </g>
      <g transform={at0(book)}>
        <g transform={wide ? undefined : "scale(.92)"}>
          <Book />
        </g>
      </g>
      <g transform={at0(board)}>
        <path
          d={wide ? "M-32 40-38 122M32 40 38 122" : "M-32 36-36 62M32 36 36 62"}
          stroke={ink.plank}
          strokeWidth={7}
          strokeLinecap="round"
        />
        <rect
          x={-62}
          y={-42}
          width={124}
          height={84}
          rx={6}
          fill={ink.board}
          stroke={ink.wood}
          strokeWidth={6}
        />
        <Move to={[0, 0]} show={full} delay={at === 4 ? 300 : 0}>
          <Label at={[0, -12]} size={16} fill={ink.white}>
            {t.show}
          </Label>
          <Label at={[0, 22]} size={29} fill={ink.lamp}>
            9:00
          </Label>
        </Move>
        <Move to={[0, 0]} show={!full}>
          <path
            d="M-44-18Q-14-30 6-14T44-20M-40 14Q-8 2 12 16T44 8"
            fill="none"
            stroke={ink.white}
            strokeWidth={5}
            strokeLinecap="round"
            opacity={0.22}
          />
        </Move>
      </g>
      {[0, 1, 2, 3].map((i) => (
        <Move key={i} to={place(i)} ms={700} delay={all ? i * 90 : 0}>
          <g transform={`scale(${wide ? 0.9 : 0.78})`}>
            <Penguin
              left={(wide && !(all || (one && i === 0))) || (writer && i === 3)}
              mood={full ? "happy" : all ? "sad" : "calm"}
            >
              {writer && i === 3 && (
                <path
                  d="M2 4-9-12"
                  stroke={ink.white}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
              )}
            </Penguin>
          </g>
          <Move to={[4, wide ? -72 : -64]} show={all || (one && i === 0)}>
            <g transform="scale(.8)">
              <Bubble>?</Bubble>
            </g>
          </Move>
        </Move>
      ))}
      <g transform={at0([wide ? 384 : 160, wide ? 44 : 40])}>
        <Sign w={wide ? 330 : 296} h={28} other={at === 3}>
          <Turns at={at} of={t.signs} y={19} size={14} />
        </Sign>
      </g>
    </>
  )
}

export const scenes = {
  notebooks: {
    scene: NotebooksScene,
    narrow: [320, 356],
    wide: [640, 280],
  },
  "slips-line": { scene: SlipsScene, narrow: [320, 388], wide: [640, 302] },
  "slip-twice": { scene: TwiceScene, narrow: [320, 356], wide: [640, 280] },
  tokens: { scene: TokensScene, narrow: [320, 366], wide: [640, 280] },
  behind: { scene: BehindScene, narrow: [320, 372], wide: [640, 280] },
  wiped: { scene: WipedScene, narrow: [320, 372], wide: [640, 280] },
} as const

const figure = (name: keyof typeof scenes) => () => (
  <SceneFigure {...scenes[name]} text={useWords(words)[name]} />
)

export const Notebooks = figure("notebooks")
export const SlipsLine = figure("slips-line")
export const SlipTwice = figure("slip-twice")
export const Tokens = figure("tokens")
export const Behind = figure("behind")
export const Wiped = figure("wiped")
