import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/api"
import {
  at0,
  Bubbles,
  Capsule,
  Coin,
  Counter,
  Fish,
  ink,
  Octo,
  Pike,
  Porthole,
  Ring,
  Room,
  Sea,
  Sheet,
  Stamp,
  Tentacle,
  Tube,
  Weed,
} from "./reef-world"
import {
  Badge,
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

const Sign = ({ ok }: { ok: boolean }) => (
  <Badge
    kind={ok ? "yes" : "no"}
    fill={ok ? ink.green : ink.red}
    line={ink.paper}
  />
)

// --- Tube: the clerk only knows what's in the capsule ---

function TubeScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? TUBE.wide : TUBE.narrow
  const top = wide ? 192 : 268
  const pipe: Point = wide ? [150, top - 30] : [62, top - 30]
  const octo: Point = wide ? [330, top] : [190, top]
  const slip: Point = wide ? [226, 92] : [86, 118]
  const answer: Point = wide ? [470, 100] : [250, 118]
  const away: Point = [pipe[0], wide ? 50 : 76]
  return (
    <>
      <rect width={w} height={h} fill={ink.wall} />
      <path
        d={`M0 0H${w}V13${Array.from({ length: wide ? 10 : 5 }, () => `q${-w / (wide ? 20 : 10)} 17 ${-w / (wide ? 10 : 5)} 0`).join("")}Z`}
        fill={ink.coral}
      />
      <g transform={at0(wide ? [566, 92] : [270, 56])}>
        <g transform={wide ? undefined : "scale(0.8)"}>
          <Porthole />
        </g>
      </g>
      <Tube d={`M${pipe[0]} -30V${top - 62}`} />
      <Move
        to={at === 3 ? away : pipe}
        via={
          at === 0
            ? [[pipe[0], -40], [pipe[0], pipe[1] - 60], pipe]
            : at === 3
              ? [pipe, [pipe[0], pipe[1] - 60], away]
              : undefined
        }
        ms={800}
      >
        <Capsule empty={at === 1 || at === 2} />
      </Move>
      <Move to={[pipe[0] + 42, away[1]]} show={at === 3}>
        <path
          d="M0 20V-14M-9-6L0-16 9-6"
          fill="none"
          stroke={ink.dark}
          strokeWidth={3.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Move>
      <g transform={at0([pipe[0], top - 62])}>
        <Ring />
      </g>
      <g transform={at0(octo)}>
        <Octo
          mood={at === 0 ? "oh" : at === 1 ? "calm" : "happy"}
          eyes={
            at === 0
              ? [-1, 0.3]
              : at === 1
                ? [-0.9, -0.7]
                : at === 2
                  ? [0.9, -0.6]
                  : [-0.8, -0.9]
          }
        />
      </g>
      <Move to={[0, 0]} show={at === 1 || at === 2} delay={at === 1 ? 300 : 0}>
        <Tentacle
          from={[octo[0] - 30, top - 14]}
          to={[slip[0] + 8, slip[1] + 21]}
          bend={-6}
        />
      </Move>
      <Move
        to={at === 0 ? [pipe[0], pipe[1]] : slip}
        scale={at === 0 ? 0.3 : 1}
        show={at === 1 || at === 2}
        delay={at === 1 ? 250 : 0}
      >
        <Sheet w={104} lines={["GET /hours"]} />
      </Move>
      <Move to={[0, 0]} show={at === 2} delay={at === 2 ? 200 : 0}>
        <Tentacle
          from={[octo[0] + 30, top - 14]}
          to={[answer[0] - 4, answer[1] + 32]}
          bend={-4}
        />
      </Move>
      <Move
        to={at === 3 ? [pipe[0], pipe[1]] : answer}
        scale={at === 3 ? 0.3 : 1}
        show={at === 2}
        delay={at === 2 ? 200 : 0}
      >
        <Sheet w={92} lines={["200", "18:00"]} color={ink.green} />
      </Move>
      <g transform={at0([w / 2, top])}>
        <Counter w={wide ? 560 : 312} h={h - top + 4} />
      </g>
      {/* Waves at whoever it was. */}
      <Move to={[0, 0]} show={at === 3} delay={at === 3 ? 300 : 0}>
        <Tentacle
          from={[octo[0] - 28, top - 16]}
          to={[octo[0] - 66, top - 82]}
          bend={0}
        />
      </Move>
    </>
  )
}
const TUBE = { narrow: [320, 316], wide: [640, 256] } as const

// --- Side door: the form is one way in, and the tube is open to everyone ---

function SideDoorScene({ at, wide }: SceneProps) {
  const { form } = useWords(words).sideDoor
  const [w, h] = wide ? SIDE.wide : SIDE.narrow
  const floor = wide ? 226 : 176
  // The form, the end of the tube that's open to anyone, and where a capsule comes out.
  const booth: Point = wide ? [76, floor] : [58, floor]
  const open: Point = wide ? [252, 90] : [186, 72]
  const tray: Point = wide ? [410, 166] : [66, 328]
  const [bx] = booth
  const [ox] = open
  // The form has a pipe of its own that ends in the same tube.
  const d = wide
    ? `M${bx} 126V54Q${bx} 38 ${bx + 16} 38H394Q410 38 410 54V128M${ox} 38V90`
    : `M${bx} 76V44Q${bx} 28 ${bx + 16} 28H282Q298 28 298 44V190Q298 206 282 206H82Q66 206 66 222V290M${ox} 28V72`
  const pike = at > 0
  const start: Point[] = pike
    ? [open, [ox, wide ? 38 : 28]]
    : [
        [bx, 110],
        [bx, wide ? 38 : 28],
      ]
  const ride: Point[] = wide
    ? [...start, [330, 38], [410, 38], [410, 100], tray]
    : [...start, [298, 28], [298, 206], [180, 206], [66, 206], tray]
  const octo: Point = wide ? [510, 190] : [200, 352]
  return (
    <>
      <Sea w={w} h={wide ? h : 200} floor={floor}>
        <Bubbles at={wide ? [226, 60] : [250, 120]} />
        <g transform={at0([wide ? 24 : 300, floor + 4])}>
          <Weed s={wide ? 0.9 : 0.7} />
        </g>
      </Sea>
      {wide ? (
        <Room x={368} y={24} w={262} h={222} />
      ) : (
        <Room x={12} y={222} w={296} h={h - 232} />
      )}
      <Tube d={d} />
      {/* The form: it only lets you pick a number that's fine. */}
      <g transform={at0(booth)}>
        <rect
          x={-46}
          y={-104}
          width={92}
          height={104}
          rx={8}
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2.2}
        />
        <path
          d="M-46-84V-96Q-46-104-38-104H38Q46-104 46-96V-84Z"
          fill={ink.blue}
          stroke={ink.dark}
          strokeWidth={2.2}
        />
        <Label at={[0, -89]} size={12.5} fill={ink.paper}>
          {form}
        </Label>
        <rect
          x={-32}
          y={-70}
          width={64}
          height={28}
          rx={5}
          fill={ink.glass}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <Label at={[0, -50.5]} size={16} fill={ink.dark} mono>
          2
        </Label>
        <Label at={[0, -20]} size={13} fill={ink.dark} mono>
          1 - 10
        </Label>
      </g>
      <Move
        to={
          pike
            ? [bx, floor + 90]
            : [bx + (wide ? 92 : 84), floor - (wide ? 50 : 36)]
        }
        show={!pike}
      >
        <Fish color={ink.blue} mood="happy" turn />
      </Move>
      <Move
        to={
          wide
            ? pike
              ? [214, 168]
              : [180, 300]
            : pike
              ? [180, 138]
              : [180, 240]
        }
        show={pike}
      >
        <Pike happy={at !== 3} />
      </Move>
      <Move
        to={at === 3 ? [ox, open[1] + 34] : tray}
        via={at < 2 ? ride : at === 3 ? [...ride].reverse() : undefined}
        ms={1100}
        delay={at === 1 ? 300 : 0}
      >
        <Capsule color={pike ? ink.red : ink.blue} />
      </Move>
      {[open, [tray[0], tray[1] - 36] as Point].map((p, i) => (
        <g key={i} transform={at0(p)}>
          <Ring />
        </g>
      ))}
      <g transform={at0(octo)}>
        <g transform={wide ? undefined : "scale(0.95)"}>
          <Octo
            mood={
              at === 0
                ? "happy"
                : at === 1
                  ? "calm"
                  : at === 2
                    ? "sad"
                    : "happy"
            }
            eyes={at === 3 ? [-0.5, -0.9] : [-1, 0]}
          />
        </g>
      </g>
      {/* What the slip in the capsule says, and later what it's held against. */}
      {(
        [
          ["count: 2", at === 0],
          ["count: -3", pike],
        ] as const
      ).map(([text, here], i) => (
        <Move
          key={text}
          to={wide ? [at === 3 ? 478 : 500, 62] : [at === 3 ? 154 : 212, 246]}
          show={here}
          delay={at < 2 ? 1100 : 0}
        >
          <Sheet w={94} lines={[text]} color={i ? ink.red : undefined} />
        </Move>
      ))}
      <Move to={wide ? [578, 62] : [254, 246]} show={at === 3}>
        <Sheet w={74} lines={["1 - 10"]} />
        <g transform="translate(-45 0) scale(0.85)">
          <Sign ok={false} />
        </g>
      </Move>
      <g transform={at0(wide ? [499, 190] : [160, 352])}>
        <Counter w={wide ? 250 : 288} h={wide ? 44 : 30} />
      </g>
      {/* Minus three packs, so the shop pays. */}
      {[0, 1, 2].map((i) => {
        const from: Point = [octo[0] + 46, octo[1] - 12]
        const to: Point = [tray[0] + 32 + i * 21, octo[1] - 13]
        return (
          <Move
            key={i}
            to={at === 2 ? to : from}
            via={at === 2 ? hop(from, to, 40) : undefined}
            show={at === 2}
            delay={at === 2 ? i * 160 : 0}
          >
            <Coin />
          </Move>
        )
      })}
      <Move
        to={wide ? [590, 118] : [272, 304]}
        scale={at === 3 ? 1 : 0.5}
        show={at === 3}
        ease="pop"
      >
        <Stamp color={ink.red}>400</Stamp>
      </Move>
    </>
  )
}
const SIDE = { narrow: [320, 390], wide: [640, 256] } as const

// --- Open wall: what broke is for the team, not for whoever stands outside ---

function OpenWallScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? WALL.wide : WALL.narrow
  const floor = wide ? 226 : 172
  const open = at === 1
  const crab = at === 3
  // The room behind the wall, with everything nobody outside should see.
  const room = wide
    ? { x: 300, y: 30, w: 330, h: 216 }
    : { x: 12, y: 208, w: 296, h: 164 }
  const back: Point = [room.x, room.y + room.h - 12]
  const hatch: Point = wide ? [300, 122] : [210, 208]
  const visitor: Point = wide ? [176, 128] : [214, 96]
  return (
    <>
      <Sea w={w} h={wide ? h : 212} floor={floor}>
        <Bubbles at={wide ? [60, 74] : [40, 90]} />
        <g transform={at0([wide ? 34 : 24, floor + 4])}>
          <Weed s={0.9} />
        </g>
      </Sea>
      <Room {...room} />
      {/* A cupboard with the names of the tables, and the safe with its key in it. */}
      <g transform={at0([back[0] + (wide ? 92 : 70), back[1]])}>
        <rect
          x={-46}
          y={-86}
          width={92}
          height={86}
          rx={3}
          fill={ink.wood}
          stroke={ink.dark}
          strokeWidth={2.2}
        />
        {["customers", "orders", "cards"].map((name, i) => (
          <g key={name} transform={at0([0, -71 + i * 27])}>
            <rect
              x={-41}
              y={-11}
              width={82}
              height={23}
              rx={3}
              fill={ink.brass}
              stroke={ink.dark}
              strokeWidth={1.6}
            />
            <Label at={[0, 5]} size={12} fill={ink.dark} mono>
              {name}
            </Label>
          </g>
        ))}
      </g>
      {/* The pipe that broke. */}
      <g transform={at0([back[0] + (wide ? 276 : 246), back[1]])}>
        <path
          d="M0 0V-84Q0-98 14-98H40"
          fill="none"
          stroke={ink.dark}
          strokeWidth={17}
        />
        <path
          d="M0 0V-84Q0-98 14-98H40"
          fill="none"
          stroke={ink.grey}
          strokeWidth={12.5}
        />
        <Move to={[0, 0]} show={!crab}>
          <path
            d="M-9-52L4-46-5-40 9-34"
            fill="none"
            stroke={ink.dark}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <path
            d="M-12-46Q-26-52-32-42M-12-38Q-28-36-34-26M-12-55Q-20-66-31-62"
            fill="none"
            stroke={ink.blue}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </Move>
        <Move to={[0, 0]} show={crab} delay={crab ? 500 : 0}>
          <rect
            x={-12}
            y={-56}
            width={24}
            height={25}
            rx={4}
            fill={ink.brass}
            stroke={ink.dark}
            strokeWidth={2}
          />
        </Move>
      </g>
      <g transform={at0([back[0] + (wide ? 190 : 162), back[1]])}>
        <g transform={wide ? "scale(0.94)" : "scale(0.84)"}>
          <Octo
            mood={at === 0 || open ? "oh" : "happy"}
            eyes={at === 3 ? [1, 0.2] : at === 2 ? [-1, -0.3] : [1, 0.2]}
          />
        </g>
      </g>
      {/* The hatch in the wall. Shut, nobody outside sees a thing. */}
      <Move to={[0, 0]} show={open}>
        <path
          d={
            wide
              ? `M${visitor[0] + 24} ${visitor[1] - 4}L300 68V178Z`
              : `M${visitor[0] - 12} ${visitor[1] + 4}L132 224H288Z`
          }
          fill={ink.paper}
          opacity={0.55}
        />
      </Move>
      <g transform={at0(hatch)}>
        <g transform={wide ? undefined : "rotate(90)"}>
          <rect
            x={-10}
            y={-58}
            width={20}
            height={116}
            rx={4}
            fill={open ? ink.glass : ink.coral}
            stroke={ink.dark}
            strokeWidth={2.4}
          />
          {!open && (
            <path
              d="M-9-38H9M-9-19H9M-9 0H9M-9 19H9M-9 38H9"
              stroke={ink.dark}
              strokeWidth={2}
            />
          )}
        </g>
      </g>
      <Move to={visitor}>
        <Fish color={ink.blue} mood={open ? "oh" : "calm"} />
      </Move>
      <Move
        to={
          open
            ? wide
              ? [92, 186]
              : [100, 140]
            : wide
              ? [-70, 200]
              : [-70, 150]
        }
        show={open}
        delay={open ? 400 : 0}
      >
        <Pike />
      </Move>
      <Move
        to={at < 2 ? hatch : wide ? [196, 62] : [96, 58]}
        scale={at < 2 ? 0.4 : 1}
        show={at > 1}
        delay={at === 2 ? 200 : 0}
      >
        <Sheet w={64} lines={["500", "8c1f"]} color={ink.red} />
      </Move>
      {/* The log: the same number, and the whole story. */}
      <Move to={wide ? [502, 62] : [172, 238]}>
        <Sheet
          w={wide ? 226 : 206}
          lines={[`${at > 1 ? "8c1f: " : ""}no column "totl"`]}
        />
      </Move>
      <Move
        to={[back[0] + (wide ? 244 : 218) + (crab ? 0 : 40), back[1]]}
        show={crab}
        delay={crab ? 200 : 0}
      >
        <Crab />
      </Move>
    </>
  )
}
const WALL = { narrow: [320, 380], wide: [640, 256] } as const

// Fixes things. Stands on 0,0, about 34 tall.
const Crab = () => (
  <>
    <path
      d="M-14-6L-22 0M-8-3L-11 1M8-3L11 1M14-6L22 0"
      stroke={ink.dark}
      strokeWidth={3.5}
      strokeLinecap="round"
    />
    <path
      d="M-17-16L-25-27M17-16L27-30"
      stroke={ink.dark}
      strokeWidth={4}
      strokeLinecap="round"
    />
    {[-25, 27].map((x, i) => (
      <path
        key={x}
        d="M0 4Q-9-1-6-9L0-4 6-9Q9-1 0 4Z"
        transform={at0([x, i ? -33 : -30])}
        fill={ink.red}
        stroke={ink.dark}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    ))}
    <ellipse
      cy={-13}
      rx={19}
      ry={12}
      fill={ink.red}
      stroke={ink.dark}
      strokeWidth={2.2}
    />
    {[-6, 6].map((x) => (
      <g key={x}>
        <path d={`M${x}-23V-29`} stroke={ink.dark} strokeWidth={2.4} />
        <circle
          cx={x}
          cy={-31}
          r={4}
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={1.6}
        />
        <circle cx={x + 1} cy={-31} r={1.7} fill={ink.dark} />
      </g>
    ))}
    <path
      d="M-5-10Q0-6 5-10"
      fill="none"
      stroke={ink.dark}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </>
)

// --- Wrong invoice: a login says who you are, not what's yours ---

function WrongInvoiceScene({ at, wide }: SceneProps) {
  const t = useWords(words).wrongInvoice
  const [w, h] = wide ? INVOICE.wide : INVOICE.narrow
  const floor = wide ? 226 : 166
  const ana = at === 3
  const asked = at === 0 ? 42 : 41
  const room = wide
    ? { x: 236, y: 24, w: 394, h: 222 }
    : { x: 12, y: 200, w: 296, h: 188 }
  const desk = wide ? 196 : 346
  const octo: Point = wide ? [474, desk] : [178, desk]
  const who: Point = wide ? [74, 116] : [82, 84]
  const slip: Point = wide ? [172, 70] : [206, 66]
  const cabinet: Point = wide ? [298, desk] : [66, desk]
  const paper: Point = wide ? [390, 98] : [128, 256]
  // The invoice out in the water, when it's given.
  const given: Point = wide ? [168, 168] : [214, 128]
  const refused = at === 2
  return (
    <>
      <Sea w={w} h={wide ? h : 196} floor={floor}>
        <Bubbles at={wide ? [30, 60] : [292, 90]} />
        <g transform={at0([wide ? 206 : 26, floor + 4])}>
          <Weed s={0.8} />
        </g>
      </Sea>
      <Room {...room} />
      {/* Two drawers, each with a number and whose it is. */}
      <g transform={at0(cabinet)}>
        <rect
          x={-46}
          y={-104}
          width={92}
          height={104}
          rx={3}
          fill={ink.plank}
          stroke={ink.dark}
          strokeWidth={2.2}
        />
        {(
          [
            [41, t.ana, ink.blue],
            [42, t.budi, ink.green],
          ] as const
        ).map(([n, name, color], i) => (
          <g key={n} transform={at0([0, -76 + i * 49])}>
            <rect
              x={-40}
              y={-20}
              width={80}
              height={42}
              rx={3}
              fill={n === asked ? ink.paper : ink.wood}
              stroke={ink.dark}
              strokeWidth={2}
            />
            <Label at={[0, -3]} size={15} fill={ink.dark} mono>
              {n}
            </Label>
            <circle
              cx={-22}
              cy={10}
              r={5}
              fill={color}
              stroke={ink.dark}
              strokeWidth={1.6}
            />
            <Label at={[6, 14.5]} size={12.5} fill={ink.dark}>
              {name}
            </Label>
          </g>
        ))}
      </g>
      <g transform={at0(octo)}>
        <g transform={wide ? undefined : "scale(0.95)"}>
          <Octo
            mood={refused ? "calm" : "happy"}
            eyes={refused || ana ? [-0.9, -0.5] : [-1, -0.2]}
          />
        </g>
      </g>
      {(["budi", "ana"] as const).map((key) => {
        const mine = key === "ana"
        return (
          <Move
            key={key}
            to={mine === ana ? who : [who[0] - 30, who[1]]}
            show={mine === ana}
          >
            <Fish
              color={mine ? ink.blue : ink.green}
              mood={refused ? "sad" : "happy"}
            />
            <Label at={[-2, 38]} size={13} fill={ink.dark}>
              {t[key]}
            </Label>
          </Move>
        )
      })}
      <Move
        to={wide ? [76, 194] : [274, 150]}
        show={at === 1}
        delay={at === 1 ? 700 : 0}
      >
        <g transform="scale(0.72)">
          <Fish color={ink.blue} mood="sad" turn={!wide} />
        </g>
        <Label at={[-2, 29]} size={13} fill={ink.dark}>
          {t.ana}
        </Label>
      </Move>
      {/* What they ask for, and the login that goes with it. */}
      <Move to={slip}>
        <Sheet w={114} lines={[`/invoices/${asked}`]} />
        <g transform="translate(-42 22)">
          <circle
            r={9}
            fill={ana ? ink.blue : ink.green}
            stroke={ink.dark}
            strokeWidth={2}
          />
        </g>
      </Move>
      {/* The invoice, with whose it is on it. */}
      <Move
        to={refused ? paper : given}
        via={at === 1 || at === 3 ? hop(paper, given, 30) : undefined}
        ms={700}
      >
        <Invoice color={at === 0 ? ink.green : ink.blue} n={asked} />
      </Move>
      <Move to={[0, 0]} show={refused} delay={refused ? 150 : 0}>
        <Tentacle
          from={[octo[0] - 28, desk - 16]}
          to={[paper[0] + 14, paper[1] + 30]}
          bend={-6}
        />
      </Move>
      {/* Two questions. The second one is what was missing. */}
      <Questions
        at={wide ? [572, 88] : [266, 256]}
        second={at > 1}
        same={ana}
        who={ana ? ink.blue : ink.green}
      />
      <g transform={at0(wide ? [433, desk] : [160, desk])}>
        <Counter w={wide ? 376 : 288} h={wide ? 38 : 30} />
      </g>
      <Move
        to={wide ? [204, 134] : [214, 128]}
        show={refused}
        scale={refused ? 1 : 0.5}
        ease="pop"
        delay={refused ? 400 : 0}
      >
        <Stamp color={ink.red}>403</Stamp>
      </Move>
    </>
  )
}
const INVOICE = { narrow: [320, 398], wide: [640, 256] } as const

const Invoice = ({ color, n }: { color: string; n: number }) => (
  <>
    <rect
      x={-22}
      y={-28}
      width={44}
      height={56}
      rx={3}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <Label at={[7, -10]} size={13} fill={ink.dark} mono>
      {n}
    </Label>
    <circle
      cx={-12}
      cy={-15}
      r={5.5}
      fill={color}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <path
      d="M-14 2H14M-14 9H14M-14 16H4"
      stroke={ink.gap}
      strokeWidth={2.6}
      strokeLinecap="round"
    />
  </>
)

// A list on the wall. First: is there somebody? Then: are those two the same?
const Questions = ({
  at,
  second,
  same,
  who,
}: {
  at: Point
  second: boolean
  same: boolean
  who: string
}) => (
  <g transform={at0(at)}>
    <rect
      x={-38}
      y={-34}
      width={76}
      height={68}
      rx={5}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <circle
      cx={-18}
      cy={-16}
      r={8}
      fill={who}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <g transform="translate(20 -16) scale(0.72)">
      <Sign ok />
    </g>
    <g opacity={second ? 1 : 0.25}>
      <circle
        cx={-25}
        cy={16}
        r={7}
        fill={who}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      <path
        d="M-14 13H-8M-14 19H-8"
        stroke={ink.dark}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <circle
        cx={3}
        cy={16}
        r={7}
        fill={ink.blue}
        stroke={ink.dark}
        strokeWidth={1.8}
      />
      {second && (
        <g transform="translate(22 16) scale(0.72)">
          <Sign ok={same} />
        </g>
      )}
    </g>
  </g>
)

type Name = keyof (typeof words)["en"]
const figure = (
  name: Name,
  scene: (props: SceneProps) => ReactNode,
  { narrow, wide }: Record<"narrow" | "wide", readonly [number, number]>
) =>
  function ApiFigure() {
    return (
      <SceneFigure
        scene={scene}
        narrow={narrow}
        wide={wide}
        text={useWords(words)[name]}
      />
    )
  }

export const TubeFigure = figure("tube", TubeScene, TUBE)
export const SideDoor = figure("sideDoor", SideDoorScene, SIDE)
export const OpenWall = figure("openWall", OpenWallScene, WALL)
export const WrongInvoice = figure("wrongInvoice", WrongInvoiceScene, INVOICE)
