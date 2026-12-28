import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import {
  add,
  AnaHead,
  AnaMask,
  AnaStanding,
  at0,
  Attacker,
  AttackerArm,
  BrowserWindow,
  Burglar,
  Cat,
  Clerk,
  ink,
  Label,
  Mark,
  Move,
  SceneFigure,
  Shadow,
  type Mood,
  type Point,
  type SceneProps,
} from "./auth-world"
import { words, type Line } from "./figures/words/attacks"

// Attacks on a cat shelter, in the auth world: the attacker, the burglar who is a bad
// script, and Ana. New here are the shelter's cages, its guest book and its curtain.

const coats = [ink.shirt, ink.goldDark, ink.gray]

// The wall and the floor of the shelter.
export const Hall = ({
  w,
  h,
  floor,
}: {
  w: number
  h: number
  floor: number
}) => (
  <>
    <rect width={w} height={h} fill={ink.day} />
    <path d={`M0 26H${w}`} stroke={ink.mid} strokeWidth={6} />
    <rect y={floor} width={w} height={h - floor} fill={ink.floor} />
    <path d={`M0 ${floor}H${w}`} stroke={ink.mid} strokeWidth={2.5} />
  </>
)

// A cage of 62 by 60 on 0,0, with its door open or shut. The cat is drawn apart.
const Cage = () => (
  <>
    <rect
      x={-31}
      y={-60}
      width={62}
      height={60}
      rx={5}
      fill={ink.nightWindow}
      stroke={ink.dark}
      strokeWidth={2.4}
    />
    <rect
      x={-31}
      y={-7}
      width={62}
      height={7}
      rx={2}
      fill={ink.wood}
      stroke={ink.dark}
      strokeWidth={1.8}
    />
  </>
)
const Bars = ({ open }: { open: boolean }) => (
  <g
    style={{
      transform: `scaleX(${open ? -0.3 : 1})`,
      transformOrigin: "-31px 0",
      transition: "transform 420ms ease",
    }}
  >
    <rect
      x={-31}
      y={-60}
      width={62}
      height={54}
      rx={4}
      fill="none"
      stroke={ink.gray}
      strokeWidth={3.4}
    />
    <path
      d="M-18-59V-7M-6-59V-7M6-59V-7M18-59V-7"
      stroke={ink.gray}
      strokeWidth={3}
    />
  </g>
)

// A sheet of paper with lines of writing, from its top left corner.
export const Note = ({
  w,
  lines,
  rows = lines.length,
}: {
  w: number
  lines: readonly Line[]
  // How many it has room for.
  rows?: number
}) => (
  <>
    <rect
      width={w}
      height={rows * 18 + 14}
      rx={4}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={2}
    />
    {lines.map(({ ours, theirs }, i) => (
      <Label key={i} at={[10, 21 + i * 18]} size={13.5} anchor="start">
        {ours}
        <tspan fill={ink.red} fontStyle="italic">
          {theirs}
        </tspan>
      </Label>
    ))}
  </>
)

// --- Blank note: whoever fills in the blank writes a part of the order ---

const NOTE = { narrow: [320, 380], wide: [640, 250] } as const

function BlankNoteScene({ at, wide }: SceneProps) {
  const t = useWords(words).blankNote
  const [w, h] = wide ? NOTE.wide : NOTE.narrow
  const floor = wide ? 214 : 344
  const cages: Point[] = [0, 1, 2].map((i) =>
    wide ? [446 + i * 76, floor] : [76 + i * 84, floor]
  )
  const helper: Point = wide ? [342, floor - 60] : [256, 196]
  const who: Point = wide ? [70, floor] : [60, 232]
  const note: Point = wide ? [112, 44] : [104, 44]
  const zed = at > 1
  // Whose cat goes where: with Ana, or all over the place.
  const spot = (i: number): Point => {
    if (at === 1 && i === 0) return add(who, wide ? 54 : 52, -14)
    if (at === 2)
      return wide
        ? ([
            [404, floor + 17],
            [258, floor + 12],
            [166, floor + 19],
          ][i] as unknown as Point)
        : ([
            [38, 262],
            [150, 262],
            [214, 262],
          ][i] as unknown as Point)
    return add(cages[i], 0, -20)
  }
  return (
    <>
      <Hall w={w} h={h} floor={floor} />
      {!wide && <path d="M0 246H320" stroke={ink.mid} strokeWidth={2.5} />}
      {cages.map((p, i) => (
        <g key={i} transform={at0(p)}>
          <Cage />
        </g>
      ))}
      {cages.map((_, i) => {
        const [x, y] = spot(i)
        const out = at === 2 || (at === 1 && i === 0)
        return (
          <Move key={i} to={[x, y]} delay={out ? 350 + i * 120 : 0} ms={600}>
            <Cat fill={coats[i]} />
          </Move>
        )
      })}
      {cages.map((p, i) => (
        <g key={i} transform={at0(p)}>
          <Bars open={at === 2 || (at === 1 && i === 0)} />
        </g>
      ))}
      {/* The helper does what the note says. */}
      <g transform={at0(helper)}>
        <Clerk mood={at === 2 ? "oh" : at === 3 ? "flat" : "smile"} />
        {/* A cap, so nobody takes him for the boss. */}
        <path
          d="M-18-32Q-18-48 0-48T18-32H27Q28-28 23-28H-18Z"
          fill={ink.green}
          stroke={ink.dark}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </g>
      <g transform={at0(add(helper, 0, 34))}>
        <rect
          x={-46}
          y={-4}
          width={92}
          height={wide ? 30 : 20}
          rx={3}
          fill={ink.wood}
          stroke={ink.dark}
          strokeWidth={2}
        />
      </g>
      <Move to={zed ? [-60, who[1]] : who} show={!zed}>
        <AnaStanding />
      </Move>
      <Move to={zed ? add(who, 0, wide ? 0 : 14) : [-60, who[1]]} show={zed}>
        <Attacker name="Zed" mood={at === 3 ? "flat" : "smile"} />
      </Move>
      <Move to={note}>
        <Note
          w={wide ? 200 : 208}
          rows={at === 3 ? 4 : 2}
          lines={
            at === 0 ? t.blank : at === 1 ? t.ana : at === 2 ? t.zed : t.boxed
          }
        />
      </Move>
      {/* The name apart from the note: whatever is in there, it's a name. */}
      <Move to={add(note, 10, 30)} show={at === 3} delay={at === 3 ? 200 : 0}>
        <rect
          width={wide ? 180 : 188}
          height={40}
          rx={5}
          fill={ink.goldLight}
          stroke={ink.goldDark}
          strokeWidth={2.4}
        />
        {t.name.map((line, i) => (
          <Label
            key={i}
            at={[8, 16 + i * 16]}
            size={12.5}
            fill={ink.red}
            anchor="start"
          >
            {line}
          </Label>
        ))}
      </Move>
      {/* Zed at work, and later a helper who looks for somebody with that name. */}
      <Move
        to={wide ? add(who, 30, -34) : add(who, 26, -20)}
        turn={-48}
        show={at === 2}
      >
        <AttackerArm />
      </Move>
      <Move
        to={add(helper, 40, -26)}
        show={at === 3}
        delay={at === 3 ? 500 : 0}
      >
        <Label at={[0, 0]} size={27} fill={ink.teal}>
          ?
        </Label>
      </Move>
    </>
  )
}

// --- Guest book: one line in it, and it happens in every browser that opens it ---

const BOOK = { narrow: [320, 420], wide: [640, 280] } as const

const Face = ({ who }: { who: "ana" | "budi" | "boss" }) =>
  who === "ana" ? (
    <g transform="scale(.5)">
      <AnaHead />
    </g>
  ) : who === "budi" ? (
    <g transform="scale(.5)">
      <ellipse rx={16} ry={18} fill={ink.skin} />
      <path
        d="M-17-2C-19-22-8-22 0-22S19-22 17-2C14-10 8-12 0-12S-14-10-17-2Z"
        fill={ink.hair}
      />
      <circle cx={-5} cy={1} r={2} fill={ink.dark} />
      <circle cx={6} cy={1} r={2} fill={ink.dark} />
      <path d="M-5 8Q0 12 5 8" fill="none" stroke={ink.dark} strokeWidth={2} />
    </g>
  ) : (
    <g transform="scale(.5)">
      <ellipse rx={16} ry={18} fill={ink.pale} />
      <path
        d="M-17 0C-20-22-6-22 0-20 8-24 20-18 17 0 13-10 8-11 0-11S-13-10-17 0Z"
        fill={ink.gray}
      />
      <g fill={ink.paper} stroke={ink.dark} strokeWidth={1.6}>
        <circle cx={-7} r={5.5} />
        <circle cx={7} r={5.5} />
      </g>
      <path d="M-5 9Q0 12 5 9" fill="none" stroke={ink.dark} strokeWidth={2} />
    </g>
  )

function GuestBookScene({ at, wide }: SceneProps) {
  const t = useWords(words).guestBook
  const [w, h] = wide ? BOOK.wide : BOOK.narrow
  const floor = wide ? 244 : 178
  const book: Point = wide ? [76, 78] : [98, 30]
  const zed: Point = wide ? [50, floor + 2] : [46, floor + 2]
  const windows: Point[] = [0, 1, 2].map((i) =>
    wide
      ? [286 + i * 116, 46 + (i % 2) * 22]
      : [10 + i * 103, 218 + (i % 2) * 12]
  )
  const [ww, wh] = wide ? [106, 158] : [96, 160]
  const open = at > 0
  const loose = at === 1 || at === 2
  const people = ["ana", "budi", "boss"] as const
  return (
    <>
      <Hall w={w} h={h} floor={floor} />
      {!wide && <rect y={floor + 26} width={w} height={h} fill={ink.mid} />}
      {/* The book on its stand. */}
      <g transform={at0(book)}>
        <path
          d="M84 104V166M58 166H110"
          stroke={ink.woodDark}
          strokeWidth={9}
          strokeLinecap="round"
          transform={wide ? undefined : "translate(0 -22)"}
        />
        <path
          d="M84 8Q44-8 0 4V104Q44 92 84 108Q124 92 168 104V4Q124-8 84 8Z"
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <path d="M84 8V108" stroke={ink.line} strokeWidth={3} />
        <path
          d="M12 26H70M12 42H58M12 58H66M100 26H154"
          stroke={ink.line}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <Label at={[127, 52]} size={13}>
          {t.hi}
        </Label>
        <Move to={[127, 72]}>
          <g transform="scale(.3)">
            <Burglar name="" />
          </g>
        </Move>
      </g>
      <Move to={zed}>
        <Attacker name="Zed" mood={at === 3 ? "flat" : "smile"} />
      </Move>
      <Move to={add(zed, 22, -30)} show={at === 0} turn={-34}>
        <AttackerArm />
      </Move>
      {windows.map((p, i) => {
        const here = open && (i === 0 || at > 1)
        const boss = people[i] === "boss"
        const bad = loose && here
        return (
          <g key={i} transform={at0(p)}>
            <BrowserWindow w={ww} h={wh}>
              <g transform="translate(20 38)">
                <Face who={people[i]} />
              </g>
              <Label at={[36, 42]} size={12.5} anchor="start">
                {t[people[i]]}
              </Label>
              <Move to={[0, 0]} show={here}>
                <Label at={[ww / 2, 70]} size={13}>
                  {t.hi}
                </Label>
              </Move>
              <Move
                to={[ww / 2 - (wide ? 18 : 16), bad ? 106 : 150]}
                show={bad}
                ease="pop"
                delay={bad ? 300 + i * 150 : 0}
              >
                <g transform="scale(.62)">
                  <Burglar name="script" />
                </g>
              </Move>
              {/* What he does there, with that person's login. */}
              <Move
                to={[ww - 26, 118]}
                show={bad}
                delay={bad ? 700 + i * 150 : 0}
              >
                {boss ? (
                  <g>
                    <Cat fill={ink.shirt} />
                    <path
                      d="M-19-15 19 17M19-15-19 17"
                      stroke={ink.red}
                      strokeWidth={4.5}
                      strokeLinecap="round"
                    />
                  </g>
                ) : people[i] === "ana" ? (
                  <g transform="scale(.5)">
                    <AnaMask />
                  </g>
                ) : (
                  <Mark ok={false} />
                )}
              </Move>
              <Move
                to={[ww / 2, 90]}
                show={at === 3}
                delay={at === 3 ? 300 : 0}
              >
                <Label at={[0, 0]} size={11.5} mono>
                  {"<script>"}
                </Label>
              </Move>
              <Move
                to={[ww / 2, 122]}
                show={at === 3}
                delay={at === 3 ? 500 : 0}
              >
                <Mark ok />
              </Move>
            </BrowserWindow>
          </g>
        )
      })}
    </>
  )
}

// --- Curtain: a door nobody sees still opens ---

const CURTAIN = { narrow: [320, 300], wide: [640, 270] } as const

const Drape = ({ w, up }: { w: number; up: boolean }) => (
  <g
    style={{
      transform: `scaleX(${up ? 0.3 : 1})`,
      transition: "transform 420ms ease",
    }}
  >
    <path
      d={`M0 0H${w}V146Q${w * 0.92} 152 ${w * 0.84} 146T${w * 0.68} 146T${w * 0.5} 146T${w * 0.34} 146T${w * 0.17} 146T0 146Z`}
      fill={ink.chair}
      stroke={ink.dark}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    {[0.17, 0.34, 0.5, 0.68, 0.84].map((k) => (
      <path
        key={k}
        d={`M${w * k} 4V142`}
        stroke={ink.suit}
        strokeWidth={2.4}
        opacity={0.55}
      />
    ))}
  </g>
)

function CurtainScene({ at, wide }: SceneProps) {
  const t = useWords(words).curtain
  const [w, h] = wide ? CURTAIN.wide : CURTAIN.narrow
  const floor = wide ? 232 : 262
  const door: Point = wide ? [288, floor] : [146, floor]
  const zed = at > 0
  const lifted = at === 2
  const guarded = at === 3
  const left: Point = wide ? [150, floor] : [44, floor]
  const cat: Point = wide ? [500, floor - 40] : [264, floor - 40]
  const says = at === 3 ? t.whose : undefined
  const mood: Mood = at === 3 ? "flat" : "smile"
  return (
    <>
      <Hall w={w} h={h} floor={floor} />
      {/* The cat's place, with whose it is. */}
      <g transform={at0(add(cat, 0, 40))}>
        <Cage />
      </g>
      <Move to={add(cat, 0, 20)} show={at !== 2} delay={at === 2 ? 700 : 0}>
        <Cat fill={ink.shirt} />
      </Move>
      <g transform={at0(add(cat, 0, -34))}>
        <rect
          x={-40}
          y={-13}
          width={80}
          height={24}
          rx={5}
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <Label at={[0, 4]} size={13}>
          {t.anas}
        </Label>
        <Move to={[0, 0]} show={at === 2} delay={at === 2 ? 800 : 0}>
          <path
            d="M-32 5 32-8"
            stroke={ink.red}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </Move>
      </g>
      {/* The door to it, with what it does on it. */}
      <g transform={at0(door)}>
        <rect
          x={-42}
          y={-142}
          width={84}
          height={142}
          fill={ink.nightWindow}
          stroke={ink.dark}
          strokeWidth={2.4}
        />
        <g
          style={{
            transform: `skewY(${lifted ? -8 : 0}deg) scaleX(${lifted ? 0.4 : 1})`,
            transformOrigin: "-42px 0",
            transition: `transform 420ms ease ${lifted ? 350 : 0}ms`,
          }}
        >
          <rect
            x={-42}
            y={-142}
            width={84}
            height={142}
            rx={2}
            fill={ink.wood}
            stroke={ink.dark}
            strokeWidth={2.4}
          />
          <circle
            cx={30}
            cy={-66}
            r={4.5}
            fill={ink.gold}
            stroke={ink.dark}
            strokeWidth={1.6}
          />
          <rect x={-34} y={-136} width={68} height={26} rx={5} fill={ink.red} />
          <Label at={[0, -118.5]} size={14} fill={ink.paper}>
            {t.remove}
          </Label>
        </g>
      </g>
      <g transform={at0(add(door, -52, -152))}>
        <path
          d="M-8-3H112"
          stroke={ink.woodDark}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <Move to={[0, 0]} show={at === 1 || lifted}>
          <Drape w={104} up={lifted} />
        </Move>
      </g>
      {/* The one who asks, at the door and not at the button. */}
      <Move
        to={guarded ? add(door, 0, -60) : add(door, 0, -20)}
        show={guarded}
        delay={guarded ? 150 : 0}
      >
        <Clerk mood="flat" />
        <rect
          x={-46}
          y={34}
          width={92}
          height={26}
          rx={3}
          fill={ink.wood}
          stroke={ink.dark}
          strokeWidth={2}
        />
      </Move>
      <Move to={zed ? [-60, floor] : left} show={!zed}>
        <AnaStanding right={at === 0 ? 74 : 6} />
      </Move>
      <Move to={zed ? add(left, wide ? 6 : 0, 2) : [-60, floor]} show={zed}>
        <Shadow rx={34} />
        <Attacker name="Zed" mood={mood} />
      </Move>
      <Move to={add(left, wide ? 32 : 20, -36)} show={lifted}>
        <AttackerArm />
      </Move>
      {says && (
        <Move to={add(door, 0, wide ? -168 : -166)}>
          <path
            d="M-49-24H49a9 9 0 0 1 9 9V-5a9 9 0 0 1-9 9H-12L-24 17-28 4H-49a9 9 0 0 1-9-9V-15a9 9 0 0 1 9-9Z"
            fill={ink.paper}
            stroke={ink.dark}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <Label at={[0, -5]} size={13}>
            {says}
          </Label>
        </Move>
      )}
      <Move
        to={add(left, wide ? 44 : 26, -96)}
        show={guarded}
        delay={guarded ? 500 : 0}
        scale={1.2}
      >
        <Mark ok={false} />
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
  function AttackFigure() {
    return (
      <SceneFigure scene={scene} size={size} text={useWords(words)[name]} />
    )
  }

export const BlankNote = figure("blankNote", BlankNoteScene, NOTE)
export const GuestBook = figure("guestBook", GuestBookScene, BOOK)
export const Curtain = figure("curtain", CurtainScene, CURTAIN)
