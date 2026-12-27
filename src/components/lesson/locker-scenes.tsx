import { useWords } from "@/i18n"
import { words } from "./figures/words/tables"
import {
  Ask,
  Bag,
  Door,
  Hall,
  ink,
  Locker,
  Octopus,
  Reach,
  Sum,
  Ticket,
} from "./locker-world"
import { ANA, Person } from "./program-world"
import {
  Badge,
  hop,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

const BOXES = [0, 1, 2, 3, 4]
// The lesson's own hash: the letters added up, then what's left after dividing by 5.
const numbersOf = (key: string) => [...key].map((c) => c.charCodeAt(0))
const lockerOf = (key: string) =>
  numbersOf(key).reduce((a, b) => a + b, 0) % BOXES.length

const FLOOR = 228
// The floor inside a locker.
const FEET = 150
const HEIGHT = 118
const SHELF = -57

// Where things stand. Both sizes are equally high, a wide one only has more room.
const place = (wide: boolean) => {
  const [left, gap, w, clerk] = wide ? [120, 100, 84, 470] : [38, 61, 52, 238]
  const x = (b: number) => left + b * gap
  return {
    x,
    w,
    clerk,
    size: [wide ? 640 : 320, 302] as const,
    // An arm from the octopus up into a locker.
    arm: (b: number) => {
      const side = x(b) < clerk ? -1 : 1
      const from = clerk + side * 24
      return `M${from} ${FLOOR - 13}Q${x(b)} ${FLOOR - 10} ${x(b)} ${FEET + 8}`
    },
  }
}

// Collide: act gets the number of a locker that cat is already in, so they share it.
function CollideScene({ at, wide }: SceneProps) {
  const { x, w, clerk, size, arm } = place(wide)
  const [cat, act] = [lockerOf("cat"), lockerOf("act")]
  const shared = at === 2
  const wait: Point = [x(1) - (wide ? 20 : 27), FLOOR]
  const ask: Point = [x(act) - 36, FLOOR]
  const inside: Point = [x(act), FEET + SHELF]
  // First the sum, then the number, then the locker, and only then a surprise.
  const react = at === 1 ? 800 : shared ? 640 : 0

  return (
    <>
      <Hall w={size[0]} h={size[1]} floor={FLOOR} />
      {BOXES.map((b) => (
        <g key={b} transform={`translate(${x(b)} ${FEET})`}>
          <Locker
            n={b}
            w={w}
            h={HEIGHT}
            hot={at > 0 && b === act}
            delay={at === 1 ? 420 : 0}
          >
            {b === lockerOf("dog") && <Bag name="dog" />}
            {b === cat && (
              <>
                <Bag
                  name="cat"
                  mood={at === 1 ? "oh" : shared ? "happy" : "calm"}
                  moodDelay={react}
                />
                <Move to={[shared ? 0 : -14, SHELF]} show={shared} ms={320}>
                  <rect x={-w / 2} width={w} height={5} fill={ink.sun} />
                </Move>
              </>
            )}
          </Locker>
        </g>
      ))}
      <g transform={`translate(${clerk} ${FLOOR + 2})`}>
        <Octopus
          look={at === 0 ? [-1, 0.3] : [-1, -0.8]}
          mood={shared ? "happy" : "calm"}
          moodDelay={react}
          delay={at === 1 ? 420 : 0}
        />
      </g>
      <Reach d={arm(act)} show={at === 1} delay={at === 1 ? 420 : 0} />
      <Move
        to={at === 0 ? wait : at === 1 ? ask : inside}
        via={
          at === 1
            ? hop(wait, ask, 24)
            : shared
              ? hop(ask, inside, 18)
              : undefined
        }
        ms={at === 1 ? 420 : 520}
        delay={at === 1 ? 420 : shared ? 280 : 0}
      >
        <Bag
          name="act"
          mood={shared ? "happy" : at === 1 ? "oh" : "calm"}
          moodDelay={react}
        />
      </Move>
      <Move to={[wait[0], FLOOR + 40]}>
        <Ticket
          word="act"
          number={act}
          known={at > 0}
          delay={at === 1 ? 260 : 0}
        />
      </Move>
      <Move to={[clerk, FLOOR + 40]} show={at > 0}>
        <Sum numbers={numbersOf("act")} size={BOXES.length} />
      </Move>
    </>
  )
}

// Look up: only the locker the hash gives is opened, whether the bag is there or not.
function LookUpScene({ at, wide }: SceneProps) {
  const { x, w, clerk, size, arm } = place(wide)
  const wanted = at === 3 ? "zoe" : "act"
  const open = at === 0 ? -1 : lockerOf(wanted)
  const bags = [
    { name: "cat", up: 0, found: false },
    { name: "act", up: SHELF, found: true },
    { name: "dog", up: 0, found: false },
  ]
  const person: Point = [wide ? 90 : 34, FLOOR + 62]

  return (
    <>
      <Hall w={size[0]} h={size[1]} floor={FLOOR} />
      {BOXES.map((b) => {
        const isOpen = b === open
        const opening = isOpen && (at === 1 || at === 3)
        const inside = bags.filter((bag) => lockerOf(bag.name) === b)
        return (
          <g key={b} transform={`translate(${x(b)} ${FEET})`}>
            <Locker
              n={b}
              w={w}
              h={HEIGHT}
              hot={isOpen}
              delay={opening ? 260 : 0}
            >
              {inside.length > 1 && (
                <rect
                  x={-w / 2}
                  y={SHELF}
                  width={w}
                  height={5}
                  fill={ink.sun}
                />
              )}
              {inside.map(({ name, up, found }, i) => {
                // The labels are read one by one, from the bottom up.
                const read = isOpen && at > 1
                const delay = read ? (at === 3 ? 1150 : i * 420) : 0
                return (
                  <g key={name} transform={`translate(0 ${up})`}>
                    <Bag
                      name={name}
                      mood={found && read ? "happy" : "calm"}
                      moodDelay={delay}
                    />
                    <Move
                      to={[wide ? 31 : 16, -40]}
                      show={read}
                      scale={read ? 0.74 : 0.4}
                      delay={delay}
                      ms={300}
                      ease="pop"
                    >
                      <Badge
                        kind={found ? "yes" : "no"}
                        fill={found ? ink.green : ink.rust}
                        line={ink.paper}
                      />
                    </Move>
                  </g>
                )
              })}
              <Door w={w} h={HEIGHT} open={isOpen} delay={opening ? 620 : 0} />
            </Locker>
          </g>
        )
      })}
      <g transform={`translate(${clerk} ${FLOOR + 2})`}>
        <Octopus
          look={at === 0 ? [-1, 0.5] : at === 3 ? [1, -0.8] : [-1, -0.8]}
          mood={at === 2 ? "happy" : "calm"}
          moodDelay={at === 2 ? 560 : 0}
          delay={at === 3 ? 260 : 0}
        />
      </g>
      {[lockerOf("act"), lockerOf("zoe")].map((b) => {
        const reaching = open === b
        return (
          <Reach
            key={b}
            d={arm(b)}
            show={reaching}
            delay={reaching && at !== 2 ? 320 : 0}
          />
        )
      })}
      <g transform={`translate(${person.join(" ")})`}>
        <Person
          look={ANA}
          eyes={1}
          mood={at === 2 ? "happy" : at === 3 ? "sad" : "calm"}
          moodDelay={at === 2 ? 560 : at === 3 ? 1300 : 0}
        />
      </g>
      {["act", "zoe"].map((key) => (
        <Move
          key={key}
          to={[person[0] + 6, person[1] - 92]}
          show={key === wanted}
          delay={key === "zoe" && at === 3 ? 160 : 0}
        >
          <Ask>{`${key}?`}</Ask>
        </Move>
      ))}
      {["act", "zoe"].map((key) => {
        const now = key === wanted
        return (
          <Move
            key={key}
            to={[wide ? 210 : 116, FLOOR + (now ? 40 : 55)]}
            show={now}
            delay={now && at === 3 ? 160 : 0}
          >
            <Ticket
              word={key}
              number={lockerOf(key)}
              known={key === "act" ? at > 0 : now}
              delay={at === 1 ? 200 : at === 3 ? 320 : 0}
            />
          </Move>
        )
      })}
      {["act", "zoe"].map((key) => (
        <Move
          key={key}
          to={[clerk, FLOOR + 40]}
          show={key === wanted && at > 0}
          delay={key === "zoe" && at === 3 ? 160 : 0}
        >
          <Sum numbers={numbersOf(key)} size={BOXES.length} />
        </Move>
      ))}
    </>
  )
}

export function Collide() {
  const t = useWords(words).collide
  const args = [lockerOf("cat"), lockerOf("dog"), lockerOf("act")] as const
  return (
    <SceneFigure
      scene={CollideScene}
      text={{ ...t, captions: t.captions(...args), alt: t.alt(...args) }}
      narrow={place(false).size}
      wide={place(true).size}
    />
  )
}

export function LookUp() {
  const t = useWords(words).lookUp
  const args = [lockerOf("act"), lockerOf("zoe")] as const
  return (
    <SceneFigure
      scene={LookUpScene}
      text={{ ...t, captions: t.captions(...args), alt: t.alt(...args) }}
      narrow={place(false).size}
      wide={place(true).size}
    />
  )
}
