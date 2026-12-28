import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { Hall, Note } from "./attack-scenes"
import {
  add,
  at0,
  Attacker,
  AttackerArm,
  BrowserWindow,
  Bubble,
  Burglar,
  Clerk,
  Helper,
  HelperArm,
  ink,
  Label,
  Mark,
  Move,
  SceneFigure,
  Shadow,
  Tag,
  TokenKey,
  Trail,
  type Point,
  type SceneProps,
} from "./auth-world"
import { words } from "./figures/words/damage"

// What helps when there's a hole somebody missed, in the auth world. The browser is the
// helper with a window for a head, the bad script is the burglar, and Zed sends him.

// --- Guest list: the browser only lets in who's on it ---

const LIST = { narrow: [320, 330], wide: [640, 260] } as const

// Somebody who belongs here: a cook, with what he is on his shirt.
const Cook = ({ name }: { name: string }) => (
  <>
    <path
      d="M-24 70V22C-24 6-14 2 0 2S24 6 24 22V70Z"
      fill={ink.teal}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
    <rect x={-24} y={16} width={48} height={18} fill={ink.paper} />
    <Label at={[0, 29]} size={11.5} mono>
      {name}
    </Label>
    <g transform="translate(0 -12)">
      <ellipse rx={16} ry={17} fill={ink.skin} />
      <path
        d="M-17-4V-14Q-26-16-24-25-20-33-12-29-6-38 2-32 12-38 17-28 27-26 24-17 21-13 17-13V-4Z"
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <circle cx={-5} cy={2} r={2} fill={ink.dark} />
      <circle cx={6} cy={2} r={2} fill={ink.dark} />
      <path
        d="M-5 8Q0 12 6 8"
        fill="none"
        stroke={ink.dark}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </g>
  </>
)

function GuestListScene({ at, wide }: SceneProps) {
  const t = useWords(words).guestList
  const [w, h] = wide ? LIST.wide : LIST.narrow
  const floor = wide ? 226 : 290
  // The page is a room behind a door. The hole is a missing brick in its wall.
  const page: Point = wide ? [360, 26] : [150, 26]
  const [pw, ph] = wide ? [262, floor - 26] : [160, floor - 26]
  const door: Point = wide ? [300, floor] : [116, floor]
  const listed = at > 1
  const inside = at === 1
  const ours: Point =
    at === 0 ? add(door, -74, -70) : add(page, wide ? 74 : 44, ph - 70)
  const zeds: Point = inside
    ? add(page, wide ? 190 : 118, ph - 70)
    : at === 0
      ? wide
        ? [70, floor - 70]
        : [-60, floor - 70]
      : wide
        ? [142, floor - 70]
        : [34, floor - 70]
  return (
    <>
      <Hall w={w} h={h} floor={floor} />
      <g transform={at0(page)}>
        <BrowserWindow w={pw} h={ph}>
          <path
            d={`M14 42H${pw * 0.52}M14 58H${pw * 0.4}`}
            stroke={ink.line}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </BrowserWindow>
      </g>
      {/* Where nobody escaped. */}
      <g transform={at0(add(page, pw - 48, 34))}>
        <rect
          width={36}
          height={30}
          rx={4}
          fill={ink.nightWindow}
          stroke={ink.red}
          strokeWidth={3}
          strokeDasharray="6 4"
        />
      </g>
      <Move to={ours} ms={650} delay={at === 1 ? 100 : 0}>
        <Cook name="app.js" />
      </Move>
      <Move to={zeds} ms={650} delay={at === 1 ? 500 : 0} show={at > 0 || wide}>
        <Burglar name="script" mood={listed ? "flat" : "smile"} />
      </Move>
      <Move
        to={add(page, wide ? 226 : 134, ph - 106)}
        show={inside}
        delay={inside ? 900 : 0}
      >
        <path
          d="M0-14 15 12H-15Z"
          fill={ink.gold}
          stroke={ink.dark}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <path
          d="M0-5V3M0 7V8"
          stroke={ink.dark}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </Move>
      {/* The browser at the door, with the list in his hand. */}
      <g transform={at0(add(door, 0, -54))}>
        <Helper
          look={listed ? -5 : 0}
          strict={listed}
          mood={inside ? "oh" : "smile"}
        />
        <Move to={[-24, 12]} turn={listed ? 74 : 8}>
          <HelperArm />
        </Move>
        <Move to={[24, 12]} turn={listed ? -118 : -8}>
          <g transform="scale(-1 1)">
            <HelperArm />
          </g>
        </Move>
      </g>
      <Move
        to={add(door, wide ? -62 : -70, wide ? -178 : -190)}
        show={listed}
        delay={at === 2 ? 200 : 0}
      >
        <Note w={wide ? 124 : 116} lines={t.list} />
        {/* It's the server that sends it. */}
        <g transform="translate(30 -3)">
          <Tag fill={ink.teal}>server</Tag>
        </g>
      </Move>
      <Move
        to={wide ? [142, 110] : [40, 176]}
        show={listed}
        delay={at === 2 ? 700 : 0}
        scale={1.25}
      >
        <Mark ok={false} />
      </Move>
      <Move
        to={add(page, wide ? 74 : 44, ph - 122)}
        show={listed}
        delay={at === 2 ? 500 : 0}
      >
        <Mark ok />
      </Move>
    </>
  )
}

// --- Messenger: he lives inside, so every guard lets him through ---

const TRIP = { narrow: [320, 400], wide: [640, 270] } as const

// A machine with a face in the inner yard, 58 wide.
const Machine = ({ name }: { name: string }) => (
  <>
    <rect
      x={-34}
      y={-76}
      width={68}
      height={76}
      rx={6}
      fill={ink.nightWindow}
      stroke={ink.dark}
      strokeWidth={2.4}
    />
    {[-62, -46].map((y) => (
      <g key={y}>
        <rect x={-26} y={y} width={52} height={10} rx={3} fill={ink.nightBar} />
        <circle cx={19} cy={y + 5} r={2.6} fill={ink.gold} />
      </g>
    ))}
    <rect x={-31} y={-28} width={62} height={20} rx={4} fill={ink.paper} />
    <Label at={[0, -13.5]} size={12} mono>
      {name}
    </Label>
  </>
)

function MessengerScene({ at, wide }: SceneProps) {
  const t = useWords(words).messenger
  const [w, h] = wide ? TRIP.wide : TRIP.narrow
  const floor = wide ? 236 : 188
  const wall = wide ? 246 : 206
  const zed: Point = wide ? [66, floor] : [52, 178]
  // The messenger's desk is inside. On a phone the yard is below the street.
  const home: Point = wide ? [312, floor - 54] : [66, 372 - 54]
  const machine: Point = wide ? [592, floor] : [280, 372]
  const guard: Point = wide ? [430, floor - 60] : [164, 372 - 60]
  const gone = at === 2
  const refused = at === 3
  const messenger: Point = gone
    ? wide
      ? [518, floor - 54]
      : [226, 372 - 54]
    : home
  return (
    <>
      <Hall w={w} h={h} floor={floor} />
      {wide ? (
        <>
          <rect
            x={wall}
            y={26}
            width={w - wall}
            height={h - 26}
            fill={ink.soft}
          />
          <rect
            x={wall}
            y={floor}
            width={w - wall}
            height={h - floor}
            fill={ink.floor}
          />
          <path d={`M${wall} 26V${h}`} stroke={ink.woodDark} strokeWidth={13} />
        </>
      ) : (
        <>
          <rect y={wall} width={w} height={h - wall} fill={ink.soft} />
          <rect y={372} width={w} height={28} fill={ink.floor} />
          <path d={`M0 ${wall}H${w}`} stroke={ink.woodDark} strokeWidth={13} />
        </>
      )}
      {/* The slot in the wall where a visitor can ask something. */}
      <g transform={at0(wide ? [wall, 132] : [88, wall])}>
        <rect
          x={wide ? -9 : -26}
          y={wide ? -26 : -9}
          width={wide ? 18 : 52}
          height={wide ? 52 : 18}
          rx={4}
          fill={ink.nightWindow}
          stroke={ink.dark}
          strokeWidth={2}
        />
      </g>
      <g transform={at0(machine)}>
        <Shadow rx={38} />
        <Machine name="10.0.0.5" />
      </g>
      {/* The guard in front of the machine. */}
      <Move to={guard}>
        <g transform={wide ? undefined : "scale(.88)"}>
          <Clerk mood={gone ? "smile" : "flat"} />
          <path
            d="M-22-33Q-24-50 0-50T22-33Z"
            fill={ink.jeans}
            stroke={ink.dark}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <path
            d="M-19-32H19"
            stroke={ink.dark}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <circle cy={-41} r={4} fill={ink.gold} />
          <rect
            x={-40}
            y={34}
            width={80}
            height={26}
            rx={3}
            fill={ink.wood}
            stroke={ink.dark}
            strokeWidth={2}
          />
        </g>
      </Move>
      <g transform={at0(zed)}>
        <Attacker name="Zed" mood={refused || at === 0 ? "flat" : "smile"} />
      </g>
      {/* First he goes himself, and the wall stops him. */}
      <Trail
        from={wide ? [106, 176] : [92, 150]}
        to={wide ? [226, 176] : [92, 192]}
        show={at === 0}
        fill={ink.red}
      />
      <Move to={wide ? [226, 150] : [124, 180]} show={at === 0}>
        <Mark ok={false} />
      </Move>
      <Move to={messenger} ms={700}>
        <g transform={wide ? undefined : "scale(.86)"}>
          <Helper strict={refused} />
          <Move to={[24, 12]} turn={gone ? -80 : -8}>
            <g transform="scale(-1 1)">
              <HelperArm />
            </g>
          </Move>
          <Move to={[-24, 12]} turn={8}>
            <HelperArm />
          </Move>
          <g transform="translate(0 40)">
            <Tag fill={ink.dark}>server</Tag>
          </g>
        </g>
      </Move>
      {/* What Zed asks for. It's only an address. */}
      <Move
        to={
          at === 1
            ? wide
              ? [130, 84]
              : [112, 92]
            : wide
              ? [262, 60]
              : [10, 222]
        }
        show={at > 0}
        ms={500}
      >
        <Note w={100} lines={[{ theirs: "10.0.0.5" }]} />
      </Move>
      <Move to={add(zed, 22, -34)} turn={-24} show={at === 1}>
        <AttackerArm />
      </Move>
      <Move
        to={add(guard, 0, wide ? -60 : -52)}
        show={gone}
        delay={gone ? 500 : 0}
      >
        <Bubble w={wide ? 118 : 104}>
          <Label at={[0, -20]} size={13}>
            {t.pass}
          </Label>
        </Bubble>
      </Move>
      <Trail
        from={wide ? [236, 158] : [150, 196]}
        to={wide ? [142, 158] : [128, 152]}
        show={gone}
        delay={gone ? 1000 : 0}
        fill={ink.goldDark}
      />
      <Move
        to={wide ? [122, 136] : [114, 108]}
        show={gone}
        delay={gone ? 1300 : 0}
      >
        <TokenKey />
      </Move>
      {/* What helps: he has a list of where he may go. */}
      <Move
        to={wide ? [400, 44] : [142, 218]}
        show={refused}
        delay={refused ? 200 : 0}
      >
        <Note w={wide ? 170 : 150} lines={t.allowed} />
      </Move>
      <Move
        to={wide ? [378, 76] : [126, 240]}
        show={refused}
        delay={refused ? 600 : 0}
        scale={1.2}
      >
        <Mark ok={false} />
      </Move>
    </>
  )
}

// --- New cook: a package works in your kitchen with all your keys ---

const COOK = { narrow: [320, 330], wide: [640, 260] } as const

const Box = ({ name, open }: { name: string; open?: boolean }) => (
  <>
    <path
      d="M-38 0V-46H38V0Z"
      fill={ink.woodLight}
      stroke={ink.dark}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    <path
      d={open ? "M-38-46L-54-62M38-46L54-62" : "M-38-46H38M0-46V-30"}
      stroke={ink.dark}
      strokeWidth={open ? 5 : 2.2}
      strokeLinecap="round"
    />
    <rect x={-30} y={-27} width={60} height={18} rx={3} fill={ink.paper} />
    <Label at={[0, -14]} size={11.5} mono>
      {name}
    </Label>
  </>
)

const Keys = () => (
  <g strokeLinecap="round" fill="none">
    {[-1, 0, 1].map((i) => (
      <g key={i} transform={`rotate(${i * 26})`}>
        <path
          d="M0 6V30M0 28H6M0 22H5"
          stroke={ink.goldDark}
          strokeWidth={6.5}
        />
        <path d="M0 6V30M0 28H6M0 22H5" stroke={ink.gold} strokeWidth={3.4} />
      </g>
    ))}
    <circle r={7} stroke={ink.dark} strokeWidth={3.4} />
  </g>
)

function NewCookScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? COOK.wide : COOK.narrow
  const floor = wide ? 226 : 290
  const box: Point = wide ? [130, floor] : [74, floor]
  const board: Point = wide ? [470, 44] : [196, 44]
  const taken = at === 2
  const kept = at === 1
  return (
    <>
      <Hall w={w} h={h} floor={floor} />
      {/* A kitchen, with the key board on its wall. */}
      <g transform={at0(board)}>
        <rect
          x={-52}
          width={104}
          height={78}
          rx={6}
          fill={ink.wood}
          stroke={ink.dark}
          strokeWidth={2.2}
        />
        <rect x={-10} y={13} width={20} height={6} rx={3} fill={ink.woodDark} />
      </g>
      <Move
        to={taken ? (wide ? [388, 150] : [236, 214]) : add(board, 0, 24)}
        delay={taken ? 700 : 0}
        ms={600}
      >
        <Keys />
      </Move>
      <g transform={at0(box)}>
        <Box name={taken ? "2.1.1" : "2.1.0"} open />
      </g>
      {/* Out of the box comes a cook you know, or somebody dressed like him. */}
      <Move
        to={
          taken
            ? [box[0], floor - 40]
            : wide
              ? [300, floor - 70]
              : [188, floor - 70]
        }
        show={!taken}
        ms={600}
      >
        <Cook name="slides" />
      </Move>
      <Move
        to={
          taken
            ? wide
              ? [330, floor - 70]
              : [188, floor - 70]
            : [box[0], floor - 40]
        }
        show={taken}
        delay={taken ? 150 : 0}
        ms={600}
      >
        <g transform="translate(0 -28)">
          <path
            d="M-17-4V-14Q-26-16-24-25-20-33-12-29-6-38 2-32 12-38 17-28 27-26 24-17 21-13 17-13V-4Z"
            fill={ink.paper}
            stroke={ink.dark}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </g>
        <Burglar name="slides" />
      </Move>
      {/* The poisoned one waits outside until somebody looked at it. */}
      <Move
        to={kept ? (wide ? [560, floor] : [272, floor]) : [w + 60, floor]}
        show={kept}
        delay={kept ? 200 : 0}
      >
        <Box name="2.1.1" />
      </Move>
      <Move
        to={wide ? [560, floor - 74] : [272, floor - 74]}
        show={kept}
        delay={kept ? 600 : 0}
        scale={1.2}
      >
        <circle r={15} fill={ink.paper} stroke={ink.dark} strokeWidth={2} />
        <Label at={[0, 7]} size={20}>
          ?
        </Label>
      </Move>
    </>
  )
}

type Name = keyof (typeof words)["en"]
const figure = (
  name: Name,
  scene: (props: SceneProps) => ReactNode,
  size: Record<"narrow" | "wide", readonly [number, number]>
) =>
  function DamageFigure() {
    return (
      <SceneFigure scene={scene} size={size} text={useWords(words)[name]} />
    )
  }

export const GuestList = figure("guestList", GuestListScene, LIST)
export const Messenger = figure("messenger", MessengerScene, TRIP)
export const NewCook = figure("newCook", NewCookScene, COOK)
