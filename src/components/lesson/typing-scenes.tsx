import { useWords } from "@/i18n"
import { words } from "./figures/words/typing"
import { ANA, BUDI, Person } from "./program-world"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"
import {
  Belt,
  BOX,
  Depot,
  ink,
  Parcel,
  Pot,
  Sticker,
  Tick,
} from "./typing-world"

const at0 = ([x, y]: Point) => `translate(${x} ${y})`

// Blank: a machine hands a pot on. With `any` the label comes off on the way, and the
// next one finds out by tasting. With `<T>` the machine copies the label it gets.
function BlankScene({ at, wide }: SceneProps) {
  const t = useWords(words).blank
  const floor = wide ? 196 : 206
  const top = floor - 30
  const [left, mid, right, ana] = wide
    ? [150, 320, 462, 560]
    : [34, 126, 222, 285]
  const start: Point = [left, top]
  const end: Point = [right, top]
  const hot = at === 2
  const kinds = [t.chili, t.chili, t.tea]
  // Which pot already left the start of the belt.
  const ghost = [-1, 0, 0, 1, 2][at]
  // The first pot goes through `any`, the other two through `<T>`.
  const pots = [
    { goes: 1, stays: 2, kept: false },
    { goes: 3, stays: 3, kept: true },
    { goes: 4, stays: 4, kept: true },
  ]

  return (
    <>
      <Depot
        w={wide ? 640 : 320}
        h={wide ? 246 : 262}
        floor={floor}
        shelf={wide ? [80, 74] : undefined}
        window={wide ? [546, 60] : [268, 58]}
      />
      <g transform={at0([0, top])}>
        <Belt from={left - 30} to={right + 32} />
      </g>
      {/* Where the pot came from, so a still shows both ends. */}
      {kinds.map((kind, i) => (
        <Move key={i} to={start} show={ghost === i}>
          <g opacity={0.4}>
            <Pot>
              <g transform="translate(0 -20)">
                <Sticker>{kind}</Sticker>
              </g>
            </Pot>
          </g>
        </Move>
      ))}
      {pots.map(({ goes, stays, kept }, i) => {
        const out = at >= goes
        const here = i === 0 ? at <= stays : at === goes
        return (
          <Move
            key={i}
            to={out ? end : start}
            via={i > 0 && at === goes ? [start, [mid, top]] : undefined}
            show={here}
            ms={1100}
          >
            <Pot>
              <Move
                to={[0, -20]}
                show={kept || !out}
                delay={at === goes ? 500 : 0}
              >
                <Sticker>{kinds[i]}</Sticker>
              </Move>
              <Move
                to={[0, -20]}
                show={!kept && out}
                delay={at === goes ? 500 : 0}
              >
                <Label at={[0, 9]} size={25} fill={ink.dark}>
                  ?
                </Label>
              </Move>
            </Pot>
          </Move>
        )
      })}
      {/* The machine hides the pot while it's in there. */}
      <g transform={at0([mid, top])}>
        <path
          d="M-38 12V32M38 12V32"
          stroke={ink.dark}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <rect
          x={-50}
          y={-88}
          width={100}
          height={104}
          rx={12}
          fill={ink.steel}
          stroke={ink.dark}
          strokeWidth={2.5}
        />
        <path
          d="M34-86.500H38Q48.500-86.500 48.500-76V4Q48.500 14.500 38 14.500H34Z"
          fill={ink.metal}
        />
        <rect x={-36} y={-116} width={72} height={36} rx={8} fill={ink.dark} />
        <Move to={[0, -91]} show={at < 3}>
          <Label at={[0, 0]} size={21} fill={ink.orange} mono>
            any
          </Label>
        </Move>
        <Move to={[0, -91]} show={at > 2}>
          <Label at={[0, 0]} size={21} fill={ink.lamp} mono>
            {"<T>"}
          </Label>
        </Move>
        {/* `any` has a slot for torn labels, `<T>` has the blank it fills in. */}
        <Move to={[-4, -34]} show={at < 3}>
          <rect x={-30} y={-8} width={60} height={16} rx={8} fill={ink.dark} />
        </Move>
        <Move to={[-4, -34]} show={at > 2}>
          <Label at={[0, -17]} size={13} fill={ink.dark} mono>
            T =
          </Label>
          <Sticker w={56} size={14} dashed />
          {[3, 4].map((step) => (
            <Move
              key={step}
              to={[0, 0]}
              show={at === step}
              delay={at === step ? 350 : 0}
            >
              <Label at={[0, 4.8]} size={14} fill={ink.dark} mono>
                {kinds[step - 2]}
              </Label>
            </Move>
          ))}
        </Move>
      </g>
      {/* The label that came off, half out of the slot and then on the floor. */}
      <Move
        to={at ? [mid - 26, floor + 22] : [mid, top - 34]}
        turn={at ? -14 : 0}
        show={at === 1 || at === 2}
        delay={at === 1 ? 500 : 0}
        ms={600}
      >
        <path
          d="M-22-10H20L15-4L21 2L16 9H-22Z"
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <Label at={[-3, 4]} size={12} fill={ink.dark} mono>
          {t.chili}
        </Label>
      </Move>
      <g transform={at0([ana, floor + 30])}>
        <Person
          look={ANA}
          eyes={-1}
          mood={hot ? "oh" : at === 4 ? "happy" : "calm"}
          left={at === 1 ? 70 : hot ? 28 : at === 4 ? 100 : 8}
          right={hot ? -150 : -8}
          delay={at === 1 ? 900 : at === 4 ? 1000 : 0}
          inLeft={
            <Move to={[-2, 0]} show={at === 4} delay={at === 4 ? 1000 : 0}>
              <path
                d="M-10-14H9V-4Q9 3 2 3H-3Q-10 3-10-4ZM9-11Q16-11 15-6T9-2"
                fill={ink.paper}
                stroke={ink.dark}
                strokeWidth={1.8}
              />
              <path
                d="M-4-19Q-8-24-4-28M3-19Q-1-24 3-28"
                fill="none"
                stroke={ink.paper}
                strokeWidth={2}
                strokeLinecap="round"
              />
            </Move>
          }
          inRight={
            <Move to={[0, 0]} show={hot}>
              <path
                d="M0 6V-14"
                stroke={ink.steel}
                strokeWidth={3.4}
                strokeLinecap="round"
              />
              <ellipse cy={-17} rx={4.5} ry={6} fill={ink.steel} />
              <circle cy={-18} r={3} fill={ink.red} />
            </Move>
          }
        />
        {/* She found out. */}
        <Move
          to={hot ? [-13, -61] : [-4, -61]}
          scale={hot ? 1 : 0.2}
          show={hot}
          delay={hot ? 350 : 0}
          ease="pop"
        >
          <path
            d="M0-5Q-14-19-29-13Q-24-9-42-4Q-29 0-35 9Q-17 11 0 4Z"
            fill={ink.red}
          />
          <path d="M0-3Q-10-11-19-7Q-17-4-28-1Q-15 5 0 2Z" fill={ink.lamp} />
        </Move>
      </g>
    </>
  )
}

const STATES = ["loading", "failed", "done"] as const

// Dial: three switches can all be on, and the page shows everything on top of each
// other. A dial points at one thing.
function DialScene({ at, wide }: SceneProps) {
  const t = useWords(words).dial
  const floor = wide ? 196 : 226
  const near = floor + (wide ? 30 : 34)
  const screen: Point = wide ? [212, 96] : [160, 78]
  const desk: Point = wide ? [448, near - 8] : [160, near + 10]
  const ana: Point = wide ? [62, near] : [30, near + 12]
  const budi: Point = wide ? [580, near] : [292, near + 12]
  const dial = at > 1
  // Which one the dial points at.
  const points = Math.max(0, at - 2)
  const on = (i: number) => (dial ? points === i : at === 1 || i === 0)
  const mess = at === 1

  return (
    <>
      <Depot
        w={wide ? 640 : 320}
        h={wide ? 246 : 288}
        floor={floor}
        window={wide ? [448, 52] : undefined}
      />
      {/* The page, on a screen on the wall. */}
      <g transform={at0(screen)}>
        <g transform={wide ? "scale(1.25)" : undefined}>
          <rect
            x={-96}
            y={-66}
            width={192}
            height={132}
            rx={10}
            fill={ink.dark}
          />
          <rect
            x={-89}
            y={-59}
            width={178}
            height={118}
            rx={5}
            fill={ink.paper}
          />
          <path
            d="M-89-54A5 5 0 0 1-84-59H84A5 5 0 0 1 89-54V-44H-89Z"
            fill={ink.steel}
          />
          {[-80, -71, -62].map((x) => (
            <circle key={x} cx={x} cy={-51.5} r={2.6} fill={ink.metal} />
          ))}
          <Move to={[0, 0]} show={on(2)} delay={at === 1 ? 100 : 0}>
            {[0, 1, 2].map((row) => (
              <g key={row} transform={`translate(-64 ${-26 + row * 27})`}>
                <circle r={9} fill={[ink.red, ink.green, ink.blue][row]} />
                <rect
                  x={17}
                  y={-7}
                  width={[62, 84, 52][row]}
                  height={6}
                  rx={3}
                  fill={ink.dark}
                />
                <rect
                  x={17}
                  y={3}
                  width={[96, 60, 88][row]}
                  height={4.5}
                  rx={2.2}
                  fill={ink.faint}
                />
              </g>
            ))}
          </Move>
          <Move
            to={mess ? [14, 22] : [0, 6]}
            turn={mess ? -5 : 0}
            show={on(1)}
            delay={mess ? 250 : 0}
          >
            <rect
              x={-68}
              y={-19}
              width={136}
              height={38}
              rx={7}
              fill={ink.red}
            />
            <path
              d="M-46-11L-35 9H-57Z"
              fill={ink.paper}
              stroke={ink.paper}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <path
              d="M-46-4V2M-46 5.500h.1"
              stroke={ink.red}
              strokeWidth={2.6}
              strokeLinecap="round"
            />
            <Label at={[-27, 4.5]} size={12.5} fill={ink.paper} anchor="start">
              {t.failed}
            </Label>
          </Move>
          <Move
            to={mess ? [52, -9] : [0, 6]}
            show={on(0)}
            scale={mess ? 1.15 : 1}
          >
            <circle r={29} fill={ink.paper} />
            {Array.from({ length: 8 }, (_, i) => (
              <path
                key={i}
                d="M0-13V-23"
                transform={`rotate(${i * 45})`}
                stroke={ink.blue}
                strokeWidth={5.5}
                strokeLinecap="round"
                opacity={0.3 + i * 0.1}
              />
            ))}
          </Move>
        </g>
      </g>
      <g transform={at0(ana)}>
        <Person
          look={ANA}
          eyes={wide ? 1 : 0.8}
          mood={mess ? "oh" : at === 4 ? "happy" : "calm"}
          right={mess ? -150 : -8}
          left={mess ? 150 : 8}
          delay={mess ? 300 : 0}
        />
      </g>
      {/* The desk with the switches, or with the dial. */}
      <g transform={at0(desk)}>
        <path d="M-98 0L-90-78H90L98 0Z" fill={ink.metal} />
        <path
          d="M-98 0L-90-78H90L98 0Z"
          fill="none"
          stroke={ink.dark}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <path d="M-98 0H98" stroke={ink.dark} strokeWidth={6} />
        <Move to={[0, 0]} show={!dial}>
          {STATES.map((name, i) => {
            const x = (i - 1) * 54
            return (
              <g key={name} transform={`translate(${x} -44)`}>
                <rect
                  x={-10}
                  y={-24}
                  width={20}
                  height={40}
                  rx={10}
                  fill={on(i) ? ink.green : ink.dark}
                  style={{
                    transition: `fill 200ms ease ${at === 1 ? i * 180 : 0}ms`,
                  }}
                />
                <Move
                  to={[0, on(i) ? -14 : 6]}
                  ms={250}
                  delay={at === 1 ? i * 180 : 0}
                >
                  <circle
                    r={8}
                    fill={ink.paper}
                    stroke={ink.dark}
                    strokeWidth={1.6}
                  />
                </Move>
                <Label at={[0, 34]} size={12} fill={ink.dark} mono>
                  {name}
                </Label>
              </g>
            )
          })}
        </Move>
        <Move to={[0, -29]} show={dial}>
          <circle r={26} fill={ink.paper} stroke={ink.dark} strokeWidth={2.5} />
          <Move
            to={[0, 0]}
            turn={(points - 1) * 78}
            ms={600}
            ease="pop"
            delay={at === 2 ? 0 : 100}
          >
            <path d="M-8 5L0-24L8 5Q0 12-8 5Z" fill={ink.red} />
            <circle r={4} fill={ink.dark} />
          </Move>
          {STATES.map((name, i) => (
            <Label
              key={name}
              at={
                [
                  [-32, -3],
                  [0, -33],
                  [32, -3],
                ][i] as unknown as Point
              }
              size={12.5}
              fill={points === i ? ink.dark : ink.edge}
              anchor={(["end", "middle", "start"] as const)[i]}
              mono
            >
              {name}
            </Label>
          ))}
        </Move>
      </g>
      <g transform={at0(budi)}>
        <Person
          look={BUDI}
          eyes={mess ? -1 : -0.6}
          mood={mess ? "sad" : at > 2 ? "happy" : "calm"}
          left={at === 1 ? 8 : 78}
        />
      </g>
    </>
  )
}

// Sealed: a parcel from a server. A label that says what's in it doesn't change what's
// in it. Looking first does.
function SealedScene({ at, wide }: SceneProps) {
  const t = useWords(words).sealed
  const floor = wide ? 190 : 200
  const near = floor + 34
  const table = near - 40
  const [hatch, place, budi, ana] = wide
    ? [90, 300, 210, 440]
    : [40, 150, 70, 262]
  const spot: Point = [place, table]
  const from: Point = [hatch + 6, table - 34]
  // The first parcel only gets a label. The second is opened and looked at.
  const first = at < 3
  const looks = at === 3

  const card = (
    <>
      <rect
        x={-24}
        y={-17}
        width={48}
        height={34}
        rx={4}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      <Label at={[0, -3]} size={11} fill={ink.blue} mono>
        name
      </Label>
      <Label at={[0, 11]} size={12.5} fill={ink.dark} mono>
        Ana
      </Label>
    </>
  )

  return (
    <>
      <Depot
        w={wide ? 640 : 320}
        h={wide ? 246 : 262}
        floor={floor}
        shelf={wide ? [560, 82] : [266, 62]}
      />
      {/* The hatch where parcels from the server come in. */}
      <g transform={at0([hatch, table - 62])}>
        <rect
          x={-34}
          y={-34}
          width={68}
          height={64}
          rx={5}
          fill={ink.night}
          stroke={ink.metal}
          strokeWidth={5}
        />
        <path d="M-34-20H34M-34-8H34" stroke={ink.metal} strokeWidth={3} />
        <rect x={-30} y={-58} width={60} height={20} rx={5} fill={ink.dark} />
        <Label at={[0, -44]} size={12.5} fill={ink.lamp} mono>
          server
        </Label>
      </g>
      {/* The table everything lands on. */}
      <g transform={at0([place, table])}>
        <rect
          x={-64}
          width={128}
          height={10}
          rx={3}
          fill={ink.metal}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <path
          d="M-50 10V44M50 10V44"
          stroke={ink.dark}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </g>
      <Move
        to={first ? spot : [place, near + 4]}
        scale={first ? 1 : 0.62}
        ms={600}
      >
        <Parcel
          open={at > 1}
          inside={
            // Nothing in it but a moth.
            <Move
              to={at === 2 ? [6, -BOX.h - 34] : [0, -BOX.h + 14]}
              show={at === 2}
              ms={800}
              delay={at === 2 ? 350 : 0}
            >
              <path
                d="M0 0Q-15-14-17-2Q-15 7 0 2Q15 7 17-2Q15-14 0 0Z"
                fill={ink.shade}
                stroke={ink.dark}
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
              <path
                d="M0-4V6"
                stroke={ink.dark}
                strokeWidth={3.4}
                strokeLinecap="round"
              />
              <path
                d="M-16 14Q-8 20-12 26T-2 38"
                fill="none"
                stroke={ink.paper}
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray="0.1 6"
              />
            </Move>
          }
        >
          <Move to={[0, -24]} show={at === 0}>
            <Label at={[0, 10]} size={30} fill={ink.dark}>
              ?
            </Label>
          </Move>
          <Move
            to={at ? [0, -23] : [-30, -40]}
            show={at > 0}
            delay={at === 1 ? 200 : 0}
          >
            <Sticker w={62} size={13}>
              User
            </Sticker>
          </Move>
        </Parcel>
      </Move>
      <Move
        to={first ? from : spot}
        show={!first}
        via={looks ? [from] : undefined}
        ms={600}
      >
        <Parcel
          tape={ink.blue}
          open={!first}
          delay={looks ? 500 : 0}
          inside={
            <Move
              to={looks ? [0, -BOX.h - 18] : [0, -BOX.h + 20]}
              show={looks}
              ms={500}
              delay={looks ? 900 : 0}
            >
              {card}
            </Move>
          }
        >
          <Move to={[0, -24]} show={looks}>
            <Label at={[0, 10]} size={30} fill={ink.dark}>
              ?
            </Label>
          </Move>
          <Move to={[0, -23]} show={at === 4}>
            <Sticker w={62} size={13}>
              User
            </Sticker>
            <g transform="translate(31 -9)">
              <Tick ok />
            </g>
          </Move>
        </Parcel>
      </Move>
      <g transform={at0([budi, near - 6])}>
        <Person
          look={BUDI}
          eyes={at === 1 ? -1 : 1}
          mood={looks || at === 4 ? "happy" : at === 2 ? "oh" : "calm"}
          right={at === 1 ? -78 : looks ? -112 : -8}
          delay={looks ? 700 : 0}
          inRight={
            <Move to={[0, 0]} show={looks} delay={looks ? 700 : 0}>
              <path
                d="M0 2L8-8"
                stroke={ink.dark}
                strokeWidth={4.5}
                strokeLinecap="round"
              />
              <circle
                cx={15}
                cy={-16}
                r={10}
                fill={ink.steel}
                fillOpacity={0.55}
                stroke={ink.dark}
                strokeWidth={3}
              />
            </Move>
          }
        />
      </g>
      {/* What he looks for. */}
      <Move
        to={wide ? [place + 118, 66] : [place + 6, 42]}
        show={at > 2}
        delay={looks ? 1000 : 0}
      >
        <rect
          x={-54}
          y={-27}
          width={108}
          height={54}
          rx={5}
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2}
        />
        {[t.there, t.text].map((line, i) => (
          <g key={line} transform={`translate(-38 ${-11 + i * 23})`}>
            <Tick ok />
            <Label at={[15, 4.5]} size={12.5} fill={ink.dark} anchor="start">
              {line}
            </Label>
          </g>
        ))}
      </Move>
      <g transform={at0([ana, near + 6])}>
        <Person
          look={ANA}
          eyes={-1}
          mood={at === 2 ? "sad" : at === 4 ? "happy" : "calm"}
          left={at === 2 ? 82 : at === 4 ? 95 : 8}
          delay={at === 4 ? 200 : 0}
          inLeft={
            <Move to={[-6, -14]} show={at === 4} delay={at === 4 ? 300 : 0}>
              {card}
            </Move>
          }
        />
      </g>
      <Move
        to={[ana - (wide ? 0 : 6), near - 106]}
        show={at === 2}
        delay={at === 2 ? 700 : 0}
      >
        <path d="M-1 8L6 19L13 8Z" fill={ink.dark} />
        <rect x={-46} y={-15} width={92} height={26} rx={13} fill={ink.dark} />
        <Label at={[0, 3.5]} size={13} fill={ink.paper} mono>
          undefined
        </Label>
      </Move>
    </>
  )
}

const PARTS = ["string", "number", "boolean"] as const

const Crate = ({ name }: { name: string }) => (
  <>
    <rect
      x={-33}
      y={-34}
      width={66}
      height={34}
      rx={2}
      fill={ink.card}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <rect x={22} y={-33} width={10} height={32} fill={ink.fold} opacity={0.6} />
    <g transform="translate(0 -17)">
      <Sticker w={56}>{name}</Sticker>
    </g>
  </>
)

// Gate: a union goes through one at a time. Text drops into never, the rest goes on,
// and what's left is a union again.
function GateScene({ at, wide }: SceneProps) {
  const t = useWords(words).gate
  const floor = wide ? 186 : 206
  const [left, gate, right, ana] = wide
    ? [120, 300, 450, 560]
    : [40, 134, 222, 288]
  const pit: Point = [gate, floor + 47]
  const spot = (i: number): Point => {
    if (i === at - 1 && i > 0) return [right, floor - (i - 1) * 34]
    if (i === 0 && at > 0) return pit
    if (i < at) return [right, floor - (i - 1) * 34]
    // What still waits is piled up, the next one at the bottom.
    return [left, floor - (i - at) * 34]
  }

  return (
    <>
      <Depot
        w={wide ? 640 : 320}
        h={wide ? 246 : 270}
        floor={floor}
        shelf={wide ? [582, 66] : undefined}
        window={wide ? [100, 48] : undefined}
      />
      {/* The hole under the gate. */}
      <g transform={at0([gate, floor])}>
        <rect
          x={-42}
          y={0}
          width={84}
          height={54}
          rx={3}
          fill={ink.night}
          stroke={ink.edge}
          strokeWidth={3}
        />
        <rect x={-42} y={-1} width={84} height={5} fill={ink.metal} />
        {[-1, 1].map((side) => (
          <Move
            key={side}
            to={[side * 40, 2]}
            turn={at === 1 ? side * 74 : 0}
            ms={300}
          >
            <rect
              x={side < 0 ? 0 : -40}
              y={-3}
              width={40}
              height={6}
              fill={ink.steel}
              stroke={ink.dark}
              strokeWidth={1.6}
            />
          </Move>
        ))}
      </g>
      {PARTS.map((name, i) => {
        const to = spot(i)
        const moving = at === i + 1
        const from: Point = [left, floor]
        const over: Point = [gate, floor]
        return (
          <Move
            key={name}
            to={to}
            via={moving ? [from, over, ...(i ? [] : [over])] : undefined}
            ms={moving ? 1000 : 400}
            delay={moving ? 0 : at > 0 && i > at - 1 ? 300 : 0}
          >
            <g
              opacity={i === 0 && at > 1 ? 0.45 : 1}
              style={{ transition: "opacity 300ms ease" }}
            >
              <Crate name={name} />
            </g>
          </Move>
        )
      })}
      {/* The gate stands in front of whoever goes through. */}
      <g transform={at0([gate, floor])}>
        <path
          d="M-46 0V-84Q-46-96-34-96H34Q46-96 46-84V0"
          fill="none"
          stroke={ink.dark}
          strokeWidth={13}
        />
        <path
          d="M-46 0V-84Q-46-96-34-96H34Q46-96 46-84V0"
          fill="none"
          stroke={ink.metal}
          strokeWidth={8}
        />
        <rect x={-48} y={-134} width={96} height={32} rx={8} fill={ink.dark} />
        <Label at={[0, -113]} size={15} fill={ink.lamp} mono>
          string?
        </Label>
        {/* Its answer. */}
        <Move
          to={[0, -146]}
          show={at > 0 && at < 4}
          delay={at > 0 && at < 4 ? 400 : 0}
        >
          <rect
            x={-25}
            y={-15}
            width={50}
            height={24}
            rx={12}
            fill={at === 1 ? ink.green : ink.orange}
            stroke={ink.dark}
            strokeWidth={2}
          />
          <Label at={[0, 2.5]} size={13} fill={ink.dark}>
            {at === 1 ? t.yes : t.no}
          </Label>
        </Move>
      </g>
      <g transform={at0([gate - 74, floor + 38])}>
        <Move to={[0, 0]} show={at > 0} delay={at === 1 ? 700 : 0}>
          <path
            d="M24-7L32-2.500L24 2"
            fill="none"
            stroke={ink.lamp}
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Label at={[-2, 2]} size={13.5} fill={ink.lamp} mono>
            never
          </Label>
        </Move>
      </g>
      {/* What's left, tied together again. */}
      <Move to={[right, floor]} show={at === 4} delay={at === 4 ? 200 : 0}>
        <path
          d="M0-68V0"
          stroke={ink.red}
          strokeWidth={4}
          transform="translate(27 0)"
        />
        <g transform="translate(27 -70)">
          <path
            d="M0 0Q-13-13-13-3T0 0Q13-13 13-3T0 0Z"
            fill="none"
            stroke={ink.red}
            strokeWidth={3.4}
            strokeLinejoin="round"
          />
        </g>
      </Move>
      <Move
        to={[wide ? right : right + 27, floor - 104]}
        show={at === 4}
        delay={at === 4 ? 350 : 0}
      >
        <rect
          x={-61}
          y={-15}
          width={122}
          height={27}
          rx={6}
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <Label at={[0, 2.5]} size={11.5} fill={ink.dark} mono>
          number | boolean
        </Label>
      </Move>
      <g transform={at0([ana, floor + 30])}>
        <Person
          look={ANA}
          eyes={-1}
          mood={at === 4 ? "happy" : at === 1 ? "oh" : "calm"}
          left={at === 4 ? 105 : 8}
        />
      </g>
    </>
  )
}

const Cat = ({ happy }: { happy: boolean }) => (
  <>
    <ellipse rx={20} ry={4} fill={ink.dark} opacity={0.2} />
    <path
      d="M13-6Q30-6 27-22Q26-30 20-28"
      fill="none"
      stroke={ink.orange}
      strokeWidth={6}
      strokeLinecap="round"
    />
    <path d="M-15 0Q-17-26 0-28T15 0Z" fill={ink.orange} />
    <path d="M-13-46V-32Q-13-20 0-20T13-32V-46L5-39H-5Z" fill={ink.orange} />
    <path d="M-10 0V-8M10 0V-8" stroke={ink.fold} strokeWidth={2} />
    {[-5, 5].map((x) =>
      happy ? (
        <path
          key={x}
          d={`M${x - 3}-31q3-4 6 0`}
          fill="none"
          stroke={ink.dark}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      ) : (
        <circle key={x} cx={x} cy={-31.5} r={1.9} fill={ink.dark} />
      )
    )}
    <path
      d="M-2-27.500H2L0-25.500ZM-8-26L-17-28M-8-24L-17-23M8-26L17-28M8-24L17-23"
      fill={ink.dark}
      stroke={ink.dark}
      strokeWidth={1.1}
      strokeLinecap="round"
    />
  </>
)

const Dog = () => (
  <>
    <ellipse rx={30} ry={5} fill={ink.dark} opacity={0.2} />
    <path
      d="M-24-26Q-36-32-34-44"
      fill="none"
      stroke={ink.shade}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <path
      d="M-20-2V-16M-9-2V-16M11-2V-16M21-2V-16"
      stroke={ink.shade}
      strokeWidth={8}
      strokeLinecap="round"
    />
    <rect x={-26} y={-36} width={52} height={24} rx={11} fill={ink.shade} />
    <path d="M-12-36Q-2-24 8-36Z" fill={ink.fold} />
    <path
      d="M10-34V-54Q10-64 22-64Q34-64 35-54L46-50Q48-40 38-39H30Q24-26 10-34Z"
      fill={ink.shade}
    />
    <path d="M12-62Q2-60 5-42Q14-38 16-50Z" fill={ink.fold} />
    <circle cx={27} cy={-53} r={2.1} fill={ink.dark} />
    <circle cx={45} cy={-49} r={3.2} fill={ink.dark} />
    <path
      d="M36-39Q38-30 33-30T32-39Z"
      fill={ink.red}
      stroke={ink.dark}
      strokeWidth={1}
    />
  </>
)

const CITRA = {
  ...ANA,
  shirt: ink.blue,
  skin: BUDI.skin,
  hair: ink.red,
}

// Vet: whoever only knows cats can't stand where every animal comes in. Whoever knows
// every animal can stand where only cats do.
function VetScene({ at, wide }: SceneProps) {
  const t = useWords(words).vet
  const floor = wide ? 186 : 204
  const near = floor + 32
  const [desk, patient] = wide ? [250, 420] : [98, 226]
  const cats = at > 1
  return (
    <>
      <Depot
        w={wide ? 640 : 320}
        h={wide ? 246 : 270}
        floor={floor}
        shelf={wide ? [90, 80] : undefined}
        window={wide ? [560, 60] : [278, 50]}
      />
      {/* The sign says who's needed at this desk. */}
      <g transform={at0([desk, wide ? 38 : 44])}>
        <path d="M-46-14V-44M46-14V-44" stroke={ink.dark} strokeWidth={2.5} />
        <rect
          x={-76}
          y={-20}
          width={152}
          height={46}
          rx={7}
          fill={cats ? ink.lamp : ink.paper}
          style={{ transition: "fill 300ms ease" }}
          stroke={ink.dark}
          strokeWidth={2.5}
        />
        <Label at={[0, -3]} size={12.5} fill={ink.edge}>
          {t.wanted}
        </Label>
        {["Vet<Animal>", "Vet<Cat>"].map((name, i) => (
          <Move key={name} to={[0, 17]} show={cats === (i === 1)}>
            <Label at={[0, 0]} size={16} fill={ink.dark} mono>
              {name}
            </Label>
          </Move>
        ))}
      </g>
      <Move to={cats ? [desk - 60, near - 14] : [desk, near - 14]} show={!cats}>
        <Person
          look={BUDI}
          eyes={1}
          mood={at === 1 ? "oh" : "happy"}
          left={at === 1 ? 150 : 8}
          right={at === 1 ? -150 : -70}
          delay={at === 1 ? 500 : 0}
        />
      </Move>
      <Move to={cats ? [desk, near - 14] : [desk - 60, near - 14]} show={cats}>
        <Person
          look={CITRA}
          eyes={1}
          mood="happy"
          left={8}
          right={at === 3 ? -92 : -60}
          delay={at === 3 ? 400 : 0}
        />
      </Move>
      {/* The table between them. */}
      <g transform={at0([desk, near])}>
        <rect
          x={-58}
          y={-34}
          width={116}
          height={36}
          rx={4}
          fill={ink.metal}
          stroke={ink.dark}
          strokeWidth={2.5}
        />
        <rect
          x={-64}
          y={-40}
          width={128}
          height={9}
          rx={3}
          fill={ink.steel}
          stroke={ink.dark}
          strokeWidth={2}
        />
        {/* What whoever stands there knows. */}
        {[t.cats, t.all].map((text, i) => (
          <Move key={text} to={[0, -11]} show={cats === (i === 1)}>
            <Label at={[0, 0]} size={14} fill={ink.dark}>
              {text}
            </Label>
          </Move>
        ))}
      </g>
      <Move
        to={at === 0 ? [patient, near] : [patient + 110, near]}
        show={at === 0}
      >
        <Cat happy />
      </Move>
      <Move
        to={at === 1 ? [patient, near + 2] : [patient + 130, near + 2]}
        show={at === 1}
        ms={700}
      >
        <g transform="scale(-1.150 1.150)">
          <Dog />
        </g>
      </Move>
      <Move
        to={cats ? [patient, near] : [patient + 110, near]}
        show={cats}
        ms={700}
        delay={at === 2 ? 200 : 0}
      >
        <Cat happy={at === 3} />
        <Move to={[0, -34]} show={at === 3} delay={at === 3 ? 500 : 0}>
          <path d="M-9-14L9-6" stroke={ink.paper} strokeWidth={7} />
        </Move>
      </Move>
      <Move
        to={[patient - (wide ? 0 : 4), near - 100]}
        show={at === 1 || at === 3}
        delay={at === 1 ? 700 : at === 3 ? 600 : 0}
        scale={1.5}
        ease="pop"
      >
        <Tick ok={at === 3} />
      </Move>
    </>
  )
}

const Key = () => (
  <>
    <circle cy={-2} r={9} fill="none" stroke={ink.dark} strokeWidth={8.5} />
    <circle cy={-2} r={9} fill="none" stroke={ink.lamp} strokeWidth={5} />
    <path
      d="M0 7V34M0 21H9M0 31H11"
      stroke={ink.dark}
      strokeWidth={8.5}
      strokeLinecap="square"
    />
    <path
      d="M0 7V34M0 21H9M0 31H11"
      stroke={ink.lamp}
      strokeWidth={5}
      strokeLinecap="square"
    />
  </>
)

const Tag = ({ of }: { of: "user" | "order" }) => (
  <>
    <path d="M0 0V14" stroke={ink.paper} strokeWidth={2} />
    {of === "order" ? (
      <rect
        x={-9}
        y={13}
        width={18}
        height={18}
        rx={2}
        fill={ink.orange}
        stroke={ink.dark}
        strokeWidth={2}
      />
    ) : (
      <circle
        cy={23}
        r={10}
        fill={ink.blue}
        stroke={ink.dark}
        strokeWidth={2}
      />
    )}
  </>
)

// Tags: two keys that look the same open each other's locker. With a tag, only the
// right one does.
function TagsScene({ at, wide }: SceneProps) {
  const t = useWords(words).tags
  const floor = wide ? 190 : 208
  const near = floor + 32
  const [hooks, order, ana] = wide ? [130, 420, 322] : [52, 256, 158]
  const tagged = at > 1
  const open = at === 1 || at === 4
  // Where the keys hang, and where one is held at the lock.
  const hang = wide ? 60 : 68
  const lock: Point = [order - 62, floor - 30]
  // Which key Ana has: the wrong one twice, then the right one.
  const users = at === 1 || at === 3
  const orders = at === 4

  return (
    <>
      <Depot
        w={wide ? 640 : 320}
        h={wide ? 246 : 272}
        floor={floor}
        shelf={wide ? [560, 82] : undefined}
      />
      {/* A board with two hooks. */}
      <g transform={at0([hooks, hang - 2])}>
        <rect
          x={-48}
          y={-40}
          width={96}
          height={122}
          rx={6}
          fill={ink.fold}
          stroke={ink.dark}
          strokeWidth={2.5}
        />
        {[
          ["user", -23],
          ["order", 23],
        ].map(([name, x]) => (
          <g key={name} transform={`translate(${x} 0)`}>
            <Label at={[0, -23]} size={12.5} fill={ink.dark} mono>
              {name}
            </Label>
            <circle cy={0} r={3.5} fill={ink.dark} />
          </g>
        ))}
      </g>
      {/* The locker with the order in it. */}
      <g transform={at0([order, floor + 8])}>
        <rect x={-46} y={-124} width={92} height={124} rx={4} fill={ink.dark} />
        <rect x={-38} y={-86} width={76} height={80} fill={ink.night} />
        <g transform="translate(4 -8) scale(0.720)">
          <Parcel open={false} />
        </g>
        {/* Someone else's order, canceled by accident. */}
        <Move to={[4, -30]} show={at === 1} delay={at === 1 ? 900 : 0}>
          <path
            d="M-24-18L24 18M24-18L-24 18"
            stroke={ink.red}
            strokeWidth={7}
            strokeLinecap="round"
          />
        </Move>
        <g
          style={{
            transform: `scaleX(${open ? 0.14 : 1})`,
            transformOrigin: "42px 0",
            transition: `transform 500ms ease ${open ? 600 : 0}ms`,
          }}
        >
          <rect
            x={-42}
            y={-90}
            width={84}
            height={86}
            rx={2}
            fill={ink.steel}
            stroke={ink.dark}
            strokeWidth={2.5}
          />
          <path
            d="M10-76H32M10-68H32M10-60H32"
            stroke={ink.metal}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <circle cx={-26} cy={-44} r={7} fill={ink.dark} />
          <path d="M-26-44V-32" stroke={ink.dark} strokeWidth={6} />
          {/* A plate that only takes a square tag. */}
          <Move to={[-22, -17]} show={tagged}>
            <rect
              x={-13}
              y={-11}
              width={24}
              height={24}
              rx={2}
              fill={ink.dark}
            />
            <rect
              x={-10}
              y={-8}
              width={18}
              height={18}
              rx={1}
              fill={ink.orange}
              opacity={0.9}
            />
          </Move>
        </g>
        <rect x={-46} y={-124} width={92} height={32} rx={4} fill={ink.dark} />
        <Label at={[0, -103]} size={13.5} fill={ink.lamp} mono>
          OrderId
        </Label>
      </g>
      <g transform={at0([ana, near])}>
        <Person
          look={ANA}
          eyes={at === 0 || at === 2 ? -1 : 1}
          mood={
            at === 1 ? "sad" : at === 3 ? "oh" : at === 4 ? "happy" : "calm"
          }
          right={at === 0 || at === 2 ? -8 : -118}
          left={8}
        />
      </g>
      {/* The two keys, on their hooks or at the lock, each with its tag. */}
      {(["user", "order"] as const).map((of, i) => {
        const held = i ? orders : users
        const home: Point = [hooks + (i ? 23 : -23), hang]
        return (
          <g key={of}>
            <Move to={held ? lock : home} turn={held ? -90 : 0} ms={700}>
              <Key />
            </Move>
            <Move
              to={held ? [lock[0], lock[1] + 7] : [home[0], home[1] + 34]}
              show={tagged}
              ms={700}
              delay={at === 2 ? i * 250 : 0}
            >
              <Tag of={of} />
            </Move>
          </g>
        )
      })}
      <Move
        to={[order, floor - 146]}
        scale={1.4}
        show={at === 3 || at === 4}
        delay={at > 2 ? 700 : 0}
        ease="pop"
      >
        <Tick ok={at === 4} />
      </Move>
      <Move
        to={[wide ? order + 4 : order - 6, floor - 146]}
        show={at === 1}
        delay={at === 1 ? 1000 : 0}
      >
        <rect x={-62} y={-15} width={124} height={27} rx={13} fill={ink.dark} />
        <Label at={[0, 3]} size={13} fill={ink.paper}>
          {t.canceled}
        </Label>
      </Move>
    </>
  )
}

export function Blank() {
  return (
    <SceneFigure
      scene={BlankScene}
      narrow={[320, 262]}
      wide={[640, 246]}
      text={useWords(words).blank}
    />
  )
}

export function Dial() {
  return (
    <SceneFigure
      scene={DialScene}
      narrow={[320, 288]}
      wide={[640, 246]}
      text={useWords(words).dial}
    />
  )
}

export function Sealed() {
  return (
    <SceneFigure
      scene={SealedScene}
      narrow={[320, 262]}
      wide={[640, 246]}
      text={useWords(words).sealed}
    />
  )
}

export function Gate() {
  return (
    <SceneFigure
      scene={GateScene}
      narrow={[320, 270]}
      wide={[640, 246]}
      text={useWords(words).gate}
    />
  )
}

export function Vet() {
  return (
    <SceneFigure
      scene={VetScene}
      narrow={[320, 270]}
      wide={[640, 246]}
      text={useWords(words).vet}
    />
  )
}

export function Tags() {
  return (
    <SceneFigure
      scene={TagsScene}
      narrow={[320, 272]}
      wide={[640, 246]}
      text={useWords(words).tags}
    />
  )
}
