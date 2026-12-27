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
