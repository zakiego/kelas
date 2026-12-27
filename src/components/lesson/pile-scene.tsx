import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/tables"
import {
  Bag,
  bagFill,
  Door,
  ink,
  Locker,
  Octopus,
  Reach,
  Ticket,
} from "./locker-world"
import { ANA, Person } from "./program-world"
import {
  Badge,
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// Pile: the same bags twice. Searching a pile takes a look at every bag until Ana's
// turns up, a ticket leads to one locker. Then there are six times as many bags.

const MINE = "ana"
// From the top of the pile to the bottom, the names of the lesson's next step.
const FEW = ["eka", "budi", "cici", "dodi", MINE]
const MANY = [
  ..."adi ayu bayu dewi eko fani gita hana ika indra joko lala lina nina oki putri rani rudi sari tono umar vina wati yudi wawan".split(
    " "
  ),
  ...FEW,
]
const sumOf = (name: string) =>
  [...name].reduce((sum, c) => sum + c.charCodeAt(0), 0)
// Every bag has a locker's worth of room, so more bags means more lockers.
const lockerOf = (name: string, bags: readonly string[]) =>
  sumOf(name) % bags.length
const looksInPile = (bags: readonly string[]) => bags.indexOf(MINE) + 1
const looksInLocker = (bags: readonly string[]) =>
  looksInPile(bags.filter((b) => lockerOf(b, bags) === lockerOf(MINE, bags)))

const W = 320
const H = 186
const FLOOR = 150

// How many bags someone looked at. The boards lie on top of each other, and the next
// one shows up when a bag is out of the pile.
const Count = ({
  to,
  label,
  start,
  every,
}: {
  to: number
  label: (n: number) => string
  start: number
  every: number
}) => (
  <g transform="translate(248 8)">
    {Array.from({ length: MANY.length + 1 }, (_, n) => (
      <g
        key={n}
        className="motion-reduce:delay-0!"
        style={{
          opacity: n <= to ? 1 : 0,
          transition: `opacity 0s ${n > 0 && n <= to ? start + (n - 1) * every : 0}ms`,
        }}
      >
        <rect width={64} height={50} rx={7} fill={ink.dark} />
        <Label at={[32, 29]} size={25} fill={ink.sun} mono>
          {n}
        </Label>
        <Label at={[32, 43]} size={11.5} fill={ink.paper}>
          {label(n)}
        </Label>
      </g>
    ))}
  </g>
)

// A pile with this many bags in each row, from the top row down.
const heap = (rows: number[], [x, y]: Point, w: number, h: number): Point[] =>
  rows.flatMap((n, row) =>
    Array.from({ length: n }, (_, i): Point => [
      x + (i - (n - 1) / 2) * w,
      y - (rows.length - 1 - row) * h,
    ])
  )

const Mini = ({ name }: { name: string }) => (
  <>
    <path
      d="M-3-12V-14.500H3V-12"
      fill="none"
      stroke={ink.edge}
      strokeWidth={1.8}
    />
    <rect
      x={-7}
      y={-12.5}
      width={14}
      height={12.5}
      rx={3}
      fill={bagFill(name)}
    />
  </>
)

const SETS = [
  {
    bags: FEW,
    // The step that searches this pile, how long a bag takes, and their size.
    search: 1,
    every: 280,
    from: heap([1, 2, 2], [116, 172], 37, 33),
    to: heap([2, 2], [232, 172], 37, 33),
    draw: (name: string) => (
      <g transform="scale(.8)">
        <Bag name={name} />
      </g>
    ),
  },
  {
    bags: MANY,
    search: 4,
    every: 62,
    from: heap([4, 5, 6, 7, 8], [136, 174], 17.5, 17),
    to: heap([4, 5, 6, 7, 7], [250, 174], 17.5, 17),
    draw: (name: string) => (
      <g transform="scale(1.14)">
        <Mini name={name} />
      </g>
    ),
  },
]

// Ana's own bag, once she has it.
const Found = ({ show, delay }: { show: boolean; delay: number }) => (
  <Move
    to={[64, 176]}
    show={show}
    scale={show ? 0.86 : 0.5}
    delay={show ? delay : 0}
    ease="pop"
    ms={360}
  >
    <Bag name={MINE} mood="happy" />
    <g transform="translate(20 -42) scale(.72)">
      <Badge kind="yes" fill={ink.green} line={ink.paper} />
    </g>
  </Move>
)

function Room({ wall, children }: { wall: string; children: ReactNode }) {
  return (
    <>
      <rect width={W} height={H} fill={wall} />
      <rect y={FLOOR} width={W} height={H - FLOOR} fill={ink.cream} />
      <rect y={FLOOR} width={W} height={4} fill={ink.edge} />
      {children}
    </>
  )
}

function PileScene({ at, wide }: SceneProps) {
  const t = useWords(words).pile
  const big = at >= 3 ? 1 : 0
  const now = SETS[big]
  const searching = at === now.search
  const searched = at === 1 || at === 2 || at === 4
  const pileLooks = searched ? looksInPile(now.bags) : 0
  const pileDone = 120 + (pileLooks - 1) * now.every
  const opened = at === 2 || at === 4
  const mine = lockerOf(MINE, now.bags)
  const cols = FEW.length
  const x = (b: number) => 34 + (b % cols) * 43

  return (
    <>
      <Room wall={ink.wall}>
        {SETS.map(({ bags, from, to, every, draw }, s) =>
          bags.map((name, i) => {
            const here = s === big
            const own = name === MINE
            const out = here && searched
            const delay = out && searching ? 120 + i * every : 0
            // The new pile grows from the floor up.
            const target = own ? from[i] : out ? to[to.length - 1 - i] : from[i]
            return (
              <Move
                key={`${s}-${name}`}
                to={here ? target : [from[i][0], from[i][1] - 60]}
                via={
                  out && searching && !own
                    ? hop(from[i], to[to.length - 1 - i], 26)
                    : undefined
                }
                show={here && !(own && out)}
                delay={at === 3 && here ? (bags.length - i) * 14 : delay}
                ms={at === 3 ? 380 : 300}
              >
                {draw(name)}
              </Move>
            )
          })
        )}
        <g transform="translate(26 178) scale(.8)">
          <Person
            look={ANA}
            eyes={1}
            mood={searched ? "happy" : "calm"}
            moodDelay={searching ? pileDone : 0}
            right={searching ? -62 : -8}
          />
        </g>
        <Found show={searched} delay={searching ? pileDone : 0} />
        <Count
          to={pileLooks}
          label={t.looks}
          start={searching ? 120 : 0}
          every={searching ? now.every : 0}
        />
      </Room>

      <g transform={wide ? `translate(${W} 0)` : `translate(0 ${H})`}>
        <Room wall={ink.shade}>
          <Move to={[0, big ? -14 : 0]} show={!big}>
            {FEW.map((_, b) => (
              <g key={b} transform={`translate(${x(b)} 106)`}>
                <Locker
                  n={b}
                  w={36}
                  h={72}
                  hot={at === 2 && b === mine}
                  delay={at === 2 ? 320 : 0}
                >
                  {b === mine && (
                    <Move to={[0, 0]} show={at < 2} delay={at === 2 ? 900 : 0}>
                      <g transform="scale(.76)">
                        <Bag name={MINE} />
                      </g>
                    </Move>
                  )}
                  <Door
                    w={36}
                    h={72}
                    open={at === 2 && b === mine}
                    delay={at === 2 ? 620 : 0}
                  />
                </Locker>
              </g>
            ))}
          </Move>
          <Move to={[0, big ? 0 : 14]} show={!!big} delay={at === 3 ? 160 : 0}>
            <rect
              x={11}
              y={4}
              width={218}
              height={106}
              rx={5}
              fill={ink.steel}
            />
            {MANY.map((_, b) => (
              <SmallLocker
                key={b}
                n={b}
                at={[x(b), 7 + Math.floor(b / cols) * 17]}
                open={at === 4 && b === mine}
              />
            ))}
          </Move>
          <g transform={`translate(272 ${FLOOR + 2}) scale(.9)`}>
            <Octopus
              look={opened ? [-1, -0.8] : [-1, 0.4]}
              delay={opened ? 320 : 0}
              mood={opened ? "happy" : "calm"}
              moodDelay={opened ? 900 : 0}
            />
          </g>
          <Reach
            d={`M252 ${FLOOR - 12}Q${x(mine) + 1} ${FLOOR - 10} ${x(mine)} 114`}
            show={at === 2}
            delay={at === 2 ? 320 : 0}
          />
          <Reach
            d={`M246 ${FLOOR - 20}Q214 118 ${x(mine) + 24} ${15 + Math.floor(mine / cols) * 17}`}
            show={at === 4}
            delay={at === 4 ? 320 : 0}
          />
          <g transform="translate(26 178) scale(.8)">
            <Person
              look={ANA}
              eyes={1}
              mood={opened ? "happy" : "calm"}
              moodDelay={opened ? 1000 : 0}
            />
          </g>
          <Found show={opened} delay={1000} />
          <g transform={`translate(152 ${FLOOR + 19}) scale(.84)`}>
            <Ticket
              word={MINE}
              number={mine}
              known={opened}
              delay={opened ? 120 : 0}
            />
          </g>
          <Count
            to={opened ? looksInLocker(now.bags) : 0}
            label={t.looks}
            start={1000}
            every={0}
          />
        </Room>
      </g>
      <path
        d={wide ? `M${W} 0V${H}` : `M0 ${H}H${W}`}
        stroke={ink.paper}
        strokeWidth={5}
      />
    </>
  )
}

// One of many, 38 wide and 14 tall, with its number on the door.
const SmallLocker = ({
  n,
  at: [x, y],
  open,
}: {
  n: number
  at: Point
  open: boolean
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-19.5} width={39} height={14.5} rx={2} fill={ink.steelDark} />
    <circle cx={14} cy={7.2} r={1.8} fill={ink.sun} />
    <Move to={[0, 0]} show={open} delay={open ? 620 : 0}>
      <rect x={-19.5} width={39} height={14.5} rx={2} fill={ink.deep} />
      <rect x={-19.5} width={17} height={14.5} rx={2} fill={ink.sun} />
      <Label at={[-11, 11.5]} size={12} fill={ink.dark} mono>
        {n}
      </Label>
    </Move>
    <Move to={[0, 0]} show={!open} delay={open ? 620 : 0}>
      <Label at={[0, 11.5]} size={11} fill={ink.paper} mono>
        {n}
      </Label>
    </Move>
  </g>
)

export function Pile() {
  const t = useWords(words).pile
  const [few, many] = [FEW, MANY].map((bags) => ({
    bags: bags.length,
    inPile: looksInPile(bags),
    locker: lockerOf(MINE, bags),
    inLocker: looksInLocker(bags),
  }))
  return (
    <SceneFigure
      scene={PileScene}
      text={{
        captions: t.captions(few, many),
        actions: t.actions(many.bags - few.bags),
        alt: t.alt(few, many),
      }}
      narrow={[W, H * 2]}
      wide={[W * 2, H]}
    />
  )
}
