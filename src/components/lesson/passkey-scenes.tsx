import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import {
  Printer,
  Runner,
  Says,
  Sign,
  Slip,
  Stall,
  Town,
  awning,
} from "./auth-street"
import {
  AnaStanding,
  Attacker,
  Cat,
  Clerk,
  Label,
  Light,
  Move,
  SceneFigure,
  Shadow,
  Trail,
  add,
  at0,
  ink,
  type Point,
  type SceneProps,
} from "./auth-world"
import { words } from "./figures/words/passkeys"

// Passkeys on the street of the auth world. The private key is a stamp that never
// leaves Ana's side, the public key is a picture of the mark it makes. Ana's mark is a
// cat, so everybody sees when a mark isn't hers.

// --- Parts ---

// A mark in wax: Ana's cat, or whatever someone else has.
const Wax = ({ mine = true }: { mine?: boolean }) => (
  <>
    {Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2
      return (
        <circle
          key={i}
          cx={+(Math.cos(a) * 14).toFixed(1)}
          cy={+(Math.sin(a) * 14).toFixed(1)}
          r={5.5}
          fill={ink.red}
          stroke={ink.dark}
          strokeWidth={1.4}
        />
      )
    })}
    <circle r={16} fill={ink.red} />
    {mine ? (
      <g transform="translate(0 -1) scale(.72)">
        <Cat fill={ink.dark} />
      </g>
    ) : (
      <path
        d="M-9-3Q-4-9 0-3T9-3M-9 5Q-4-1 0 5T9 5"
        fill="none"
        stroke={ink.dark}
        strokeWidth={3}
        strokeLinecap="round"
      />
    )}
  </>
)

// The private key: a stamp with its handle up. The mark is on its foot, at 0,0.
const Stamp = () => (
  <g stroke={ink.dark} strokeWidth={1.8} strokeLinejoin="round">
    <path d="M-6-14Q-3-26-9-34A12 12 0 1 1 9-34Q3-26 6-14Z" fill={ink.wood} />
    <rect x={-20} y={-15} width={40} height={11} rx={3} fill={ink.gold} />
    <path d="M-17-4H17V1H-17Z" fill={ink.red} />
  </g>
)

// The public key: a framed picture of the mark. `empty` is the frame without it.
const Portrait = ({ empty }: { empty?: boolean }) => (
  <>
    <rect
      x={-27}
      y={-30}
      width={54}
      height={60}
      rx={4}
      fill={empty ? "none" : ink.paper}
      stroke={empty ? ink.gray : ink.dark}
      strokeWidth={empty ? 2 : 1.8}
      strokeDasharray={empty ? "5 4" : undefined}
    />
    {!empty && (
      <g fill="none" stroke={ink.dark} strokeWidth={1.8}>
        <circle r={19} />
        <g transform="translate(0 -1)" strokeLinejoin="round">
          <path d="M-11 9V-8L-5.500-3.500H5.500L11-8V9Z" />
          <circle cx={-4} cy={2} r={1} />
          <circle cx={4} cy={2} r={1} />
        </g>
      </g>
    )}
  </>
)

// A slip with a number, and a mark on it once it's signed.
const Signed = ({
  text,
  wax,
  mine,
}: {
  text: string
  wax: boolean
  mine?: boolean
}) => (
  <>
    <rect
      x={-33}
      y={-24}
      width={66}
      height={48}
      rx={3}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.7}
    />
    <Label at={[wax ? -13 : 0, 5]} size={15} mono>
      {text}
    </Label>
    <Move to={[17, 6]} show={wax} scale={wax ? 0.78 : 1.2} ease="pop" ms={320}>
      <Wax mine={mine} />
    </Move>
  </>
)

// Ana's phone, as big as she is, because the stamp in it is what this is about.
const Phone = ({
  open,
  name,
  children,
}: {
  open: boolean
  name: string
  children?: ReactNode
}) => (
  <>
    <Shadow rx={46} />
    <rect x={-42} y={-150} width={84} height={150} rx={13} fill={ink.dark} />
    <rect
      x={-36}
      y={-140}
      width={72}
      height={126}
      rx={6}
      fill={open ? ink.light : ink.nightWindow}
      style={{ transition: "fill 250ms ease" }}
    />
    <rect
      x={-12}
      y={-146}
      width={24}
      height={3}
      rx={1.5}
      fill={ink.nightLine}
    />
    <g transform="translate(0 -52)">{children}</g>
    {/* Where the finger goes. */}
    <circle
      cy={-28}
      r={9}
      fill={open ? ink.green : ink.nightBar}
      stroke={open ? ink.paper : ink.nightLine}
      strokeWidth={1.8}
    />
    <path
      d="M-4-25V-29A4 4 0 0 1 4-29V-25M0-29V-24"
      fill="none"
      stroke={ink.paper}
      strokeWidth={1.5}
      strokeLinecap="round"
    />
    <Label at={[0, 15]} size={12.5}>
      {name}
    </Label>
  </>
)

// What the site compares with, on its back wall.
const wallOf = (stall: Point, scale: number): Point =>
  add(stall, 38 * scale, -112 * scale)

// --- The stamp and its picture ---

const STAMP = { wide: [720, 312], narrow: [320, 474] } as const

const spotsOf = (wide: boolean) =>
  wide
    ? {
        ground: 236,
        front: 288,
        ana: [62, 288] as Point,
        phone: [168, 288] as Point,
        stall: [592, 236] as Point,
        scale: 1,
        // In front of the counter, for whoever brings something.
        desk: [462, 236] as Point,
        thief: [336, 312] as Point,
      }
    : {
        ground: 196,
        front: 446,
        ana: [62, 446] as Point,
        phone: [160, 446] as Point,
        stall: [222, 196] as Point,
        scale: 0.94,
        desk: [98, 170] as Point,
        thief: [262, 474] as Point,
      }

function StampScene({ at, wide }: SceneProps) {
  const t = useWords(words)
  const s = spotsOf(wide)
  const [w, h] = wide ? STAMP.wide : STAMP.narrow
  const wall = wallOf(s.stall, s.scale)
  const signing = at === 2
  const letter: Point = signing ? s.desk : add(s.phone, 0, -96)
  return (
    <>
      <Town w={w} h={h} ground={s.ground - 6} />
      <g transform={`${at0(s.stall)} scale(${s.scale})`}>
        <Stall name={t.world.shop} color={awning.shop}>
          <g transform="translate(-34 -104)">
            <Printer
              mood={at === 3 ? "flat" : "smile"}
              delay={at === 3 ? 700 : 0}
            />
          </g>
        </Stall>
      </g>
      <g transform={`${at0(wall)} scale(${s.scale * 0.92})`}>
        <Portrait empty />
      </g>
      <g transform={at0(s.ana)}>
        <AnaStanding right={signing ? 62 : 12} />
        <Label at={[0, 15]} size={12.5}>
          {t.world.ana}
        </Label>
      </g>
      <g transform={at0(s.phone)}>
        <Phone open={signing || at === 1} name={t.world.phone}>
          <Move to={[0, signing ? -8 : 0]} ms={300}>
            <Stamp />
          </Move>
        </Phone>
      </g>

      {/* Only the picture leaves. */}
      <Move
        to={at === 0 ? add(s.phone, 0, -100) : wall}
        show={at > 0}
        ms={1000}
        ease="inOut"
        scale={s.scale * 0.92}
      >
        <Portrait />
      </Move>
      <Trail
        from={wide ? [222, 176] : [182, 286]}
        to={wide ? [628, 88] : [252, 128]}
        bend={wide ? -78 : -22}
        show={at === 1}
        delay={200}
        fill={ink.teal}
      />

      <Move
        to={letter}
        show={signing}
        delay={signing ? 250 : 0}
        ms={900}
        ease="inOut"
      >
        <Signed text={t.stamp.me} wax />
      </Move>
      <Trail
        from={wide ? [222, 190] : [150, 282]}
        to={wide ? [418, 226] : [108, 204]}
        bend={wide ? -26 : 14}
        show={signing}
        delay={350}
        fill={ink.gold}
        edge={ink.goldDark}
      />
      <Sign
        at={add(s.desk, 32, -28)}
        ok
        show={signing}
        delay={1100}
        size={1.2}
      />

      {/* A thief with a copy of the picture can still only look at it. */}

      <Move to={s.thief} show={at === 3} ms={600}>
        <Attacker name={t.world.thief} mood="sad" />
      </Move>
      <Move
        to={wide ? [268, 262] : [240, 344]}
        show={at === 3}
        scale={0.92}
        delay={at === 3 ? 150 : 0}
      >
        <Portrait />
      </Move>
      <Move
        to={at === 3 ? s.desk : s.thief}
        show={at === 3}
        ms={900}
        delay={at === 3 ? 300 : 0}
        ease="inOut"
      >
        <Signed text={t.stamp.me} wax mine={false} />
      </Move>
      <Trail
        from={wide ? [508, 112] : [222, 150]}
        to={wide ? [272, 224] : [238, 306]}
        bend={wide ? 46 : 30}
        show={at === 3}
        delay={100}
        fill={ink.red}
      />
      <Sign
        at={add(s.desk, 32, -28)}
        ok={false}
        show={at === 3}
        delay={1100}
        size={1.2}
      />
    </>
  )
}

// --- Today's number ---

const NOW = "41"
const LATER = "87"

// What the bank is waiting for, on a board on its wall.
const Board = ({ number }: { number: string }) => (
  <>
    <rect
      x={-30}
      y={-22}
      width={60}
      height={44}
      rx={4}
      fill={ink.dark}
      stroke={ink.gold}
      strokeWidth={2.4}
    />
    <Label at={[0, 8]} size={22} mono fill={ink.goldLight}>
      {number}
    </Label>
  </>
)

function FreshNumberScene({ at, wide }: SceneProps) {
  const t = useWords(words)
  const n = t.freshNumber
  const s = spotsOf(wide)
  const [w, h] = wide ? STAMP.wide : STAMP.narrow
  const wall = wallOf(s.stall, s.scale)
  const screen = add(s.phone, wide ? 74 : 0, wide ? -92 : -186)
  const old = at === 3
  return (
    <>
      <Town w={w} h={h} ground={s.ground - 6} />
      <g transform={`${at0(s.stall)} scale(${s.scale})`}>
        <Stall name={t.world.bank} color={awning.site}>
          <g transform="translate(-34 -104)">
            <Clerk mood={old ? "flat" : "smile"} delay={old ? 700 : 0} />
          </g>
        </Stall>
      </g>
      {[NOW, LATER].map((number, i) => (
        <Move key={number} to={wall} show={old === (i === 1)} scale={s.scale}>
          <Board number={number} />
        </Move>
      ))}
      <g transform={at0(s.ana)}>
        <AnaStanding right={at === 1 ? 62 : 12} />
        <Label at={[0, 15]} size={12.5}>
          {t.world.ana}
        </Label>
      </g>
      <g transform={at0(s.phone)}>
        <Phone open={at === 1} name={t.world.phone}>
          <Move to={[0, at === 1 ? -8 : 0]} ms={300}>
            <Stamp />
          </Move>
        </Phone>
      </g>

      {/* The number goes over, gets the mark, and comes back. */}
      <Move to={at < 2 ? screen : s.desk} show={at < 3} ms={900} ease="inOut">
        <Signed text={NOW} wax={at > 0} />
      </Move>
      <Trail
        from={wide ? [598, 90] : [230, 126]}
        to={wide ? [284, 178] : [184, 230]}
        bend={wide ? 54 : 18}
        show={at === 0}
        delay={200}
        fill={ink.teal}
      />
      <Trail
        from={wide ? [290, 196] : [150, 272]}
        to={wide ? [420, 226] : [106, 204]}
        bend={wide ? -14 : 14}
        show={at === 2}
        delay={150}
        fill={ink.gold}
        edge={ink.goldDark}
      />
      <Sign
        at={add(s.desk, 34, -28)}
        ok
        show={at === 2}
        delay={800}
        size={1.2}
      />
      <Says
        at={add(s.stall, wide ? -20 : -20, wide ? -190 : -146)}
        show={at === 2}
        w={78}
        delay={1000}
      >
        {t.world.hello}
      </Says>

      {/* A copy of the signed slip. */}
      <Move to={s.thief} show={at > 0} ms={600}>
        <Attacker
          name={t.world.thief}
          mood={old ? "sad" : "smile"}
          delay={old ? 900 : 0}
        />
      </Move>
      <Trail
        from={wide ? [278, 208] : [184, 270]}
        to={wide ? [392, 254] : [236, 326]}
        bend={wide ? -22 : -14}
        show={at === 1}
        delay={300}
        fill={ink.red}
      />
      <Move
        to={old ? s.desk : wide ? [404, 286] : [276, 352]}
        show={at > 0}
        delay={at === 1 ? 500 : 0}
        ms={900}
        ease="inOut"
        scale={old ? 1 : 0.9}
      >
        <Signed text={NOW} wax />
      </Move>
      <Trail
        from={wide ? [392, 286] : [246, 340]}
        to={wide ? [432, 262] : [112, 206]}
        bend={wide ? 0 : -26}
        show={old}
        delay={150}
        fill={ink.red}
      />
      <Sign
        at={add(s.desk, 34, -28)}
        ok={false}
        show={old}
        delay={900}
        size={1.2}
      />
      <Says
        at={add(s.stall, wide ? -14 : -30, wide ? -190 : -146)}
        show={old}
        w={wide ? 128 : 124}
        delay={1000}
      >
        {n.old}
      </Says>
    </>
  )
}

// --- The wrong name ---

const NAMES = { wide: [720, 326], narrow: [320, 484] } as const
const REAL = "bank.example"
const FAKE = "bank-login.example"
const DRAWERS = [REAL, "shop.example", "mail.example"]

// Where the browser keeps passkeys: one drawer for each name.
const Cabinet = ({ open }: { open: boolean }) => (
  <>
    <Shadow rx={62} />
    <rect
      x={-58}
      y={-114}
      width={116}
      height={114}
      rx={5}
      fill={ink.woodDark}
      stroke={ink.dark}
      strokeWidth={2}
    />
    <Move to={[0, open ? -112 : -84]} show={open} ease="pop">
      <Stamp />
    </Move>
    {DRAWERS.map((name, i) => (
      <Move
        key={name}
        to={[0, -94 + i * 36]}
        scale={open && i === 0 ? 1.07 : 1}
      >
        <rect
          x={-52}
          y={-15}
          width={104}
          height={31}
          rx={3}
          fill={ink.woodLight}
          stroke={ink.dark}
          strokeWidth={1.7}
        />
        <rect x={-47} y={-10} width={94} height={18} rx={3} fill={ink.paper} />
        <Label at={[0, 3.5]} size={11.5} mono>
          {name}
        </Label>
      </Move>
    ))}
  </>
)

// The name over a stall's awning, the only thing that differs.
const NameBoard = ({ name, color }: { name: string; color: string }) => (
  <g transform="translate(0 -206)">
    <rect
      x={-72}
      y={-13}
      width={144}
      height={25}
      rx={5}
      fill={color}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <Label at={[0, 4]} size={12.2} mono fill={ink.paper}>
      {name}
    </Label>
  </g>
)

function OtherNameScene({ at, wide }: SceneProps) {
  const t = useWords(words)
  const n = t.otherName
  const [w, h] = wide ? NAMES.wide : NAMES.narrow
  const ground = wide ? 246 : 226
  const front = wide ? 300 : 456
  const scale = wide ? 0.96 : 0.86
  const real: Point = wide ? [634, ground] : [240, ground]
  const fake: Point = wide ? [448, ground] : [80, ground]
  const ana: Point = wide ? [48, front] : [40, front]
  const runner: Point = wide ? [140, front] : [120, front]
  const cabinet: Point = wide ? [252, front] : [246, front]
  const tricked = at > 0
  const letter = wide ? add(real, -108, 26) : add(real, -8, 22)
  return (
    <>
      <Town w={w} h={h} ground={ground - 6} />
      <g transform={`${at0(real)} scale(${scale})`}>
        <Stall name={t.world.bank} color={awning.site}>
          <g transform="translate(0 -104)">
            <Clerk mood="smile" />
          </g>
        </Stall>
        <NameBoard name={REAL} color={ink.dark} />
      </g>

      {/* The copy: same awning, same counter, held up from behind. */}
      <Move
        to={[fake[0], tricked ? fake[1] : fake[1] + 20]}
        show={tricked}
        scale={scale}
        ms={700}
      >
        <g transform="translate(66 -20)">
          <path
            d="M0-150 44 20"
            stroke={ink.woodDark}
            strokeWidth={7}
            strokeLinecap="round"
          />
        </g>
        <Stall name={t.world.bank} color={awning.site}>
          <rect x={-68} y={-160} width={136} height={104} fill={ink.night} />
          <Light d="M-68-160H68V-60H-68Z" strength={0.12} />
          <g transform="translate(36 -50)">
            <Attacker
              name=""
              mood={at === 3 ? "sad" : "smile"}
              delay={at === 3 ? 800 : 0}
            />
          </g>
          {/* A cardboard clerk, as flat as the rest of it. */}
          <g transform="translate(-20 -104)">
            <path
              d="M-33 42V14Q-33-4-14-8-24-24-19-38-8-50 2-46 18-50 21-34 24-20 14-8 33-4 33 14V42Z"
              fill={ink.paper}
              stroke={ink.dark}
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
            <Clerk mood="smile" />
          </g>
        </Stall>
        <NameBoard name={FAKE} color={ink.red} />
      </Move>

      <g transform={at0(ana)}>
        <g transform={wide ? "scale(.94)" : "scale(.86)"}>
          <AnaStanding
            right={at === 1 ? 118 : 14}
            mood={at === 3 ? "oh" : "smile"}
            delay={at === 3 ? 700 : 0}
          />
        </g>
        <Label at={[0, 15]} size={12.5}>
          {t.world.ana}
        </Label>
      </g>
      <g transform={at0(runner)}>
        <g transform={wide ? "scale(.94)" : "scale(.86)"}>
          <Runner
            look={at === 0 || at === 3 ? 5 : 3}
            right={at === 2 ? 112 : 62}
            strict={at === 3}
            mood={at === 3 ? "flat" : "smile"}
            delay={at === 3 ? 400 : 0}
          />
        </g>
        <Label at={[0, 15]} size={12.5}>
          {t.world.browser}
        </Label>
      </g>
      <g transform={at0(cabinet)}>
        <Cabinet open={at === 0} />
        <Label at={[0, 15]} size={12.5}>
          {n.keys}
        </Label>
      </g>

      <Move to={letter} show={at === 0} delay={at === 0 ? 300 : 0}>
        <Signed text={NOW} wax />
      </Move>
      <Trail
        from={wide ? [320, 190] : [204, 300]}
        to={wide ? [484, 262] : [222, 276]}
        bend={wide ? -22 : 0}
        show={at === 0}
        delay={200}
        fill={ink.gold}
        edge={ink.goldDark}
      />
      <Sign at={add(letter, 34, -26)} ok show={at === 0} size={1.1} />

      <Says
        at={add(ana, wide ? 30 : 52, wide ? -152 : -142)}
        show={at === 1}
        w={92}
      >
        {n.mine}
      </Says>

      {/* The real bank's number, passed on. */}
      <Trail
        from={wide ? [590, 214] : [214, 246]}
        to={wide ? [508, 232] : [112, 250]}
        bend={wide ? 20 : 16}
        show={at === 2}
        fill={ink.teal}
      />
      <Trail
        from={wide ? [392, 262] : [92, 276]}
        to={wide ? [214, 176] : [150, 326]}
        bend={wide ? 26 : -8}
        show={at === 2}
        delay={500}
        fill={ink.red}
      />
      <Move
        to={
          at < 2
            ? add(real, -30, 10)
            : wide
              ? at === 2
                ? [330, 176]
                : [330, 250]
              : [168, 300]
        }
        show={at === 2}
        ms={1100}
        ease="inOut"
        scale={0.92}
      >
        <Signed text={LATER} wax={false} />
      </Move>

      {/* The name on the sign, held next to the drawers: none of them fits. */}
      <Move
        to={add(cabinet, 0, wide ? -140 : -138)}
        show={at === 3}
        scale={at === 3 ? 1 : 0.9}
      >
        <Slip lines={[FAKE]} w={138} />
      </Move>
      <Sign
        at={add(cabinet, wide ? 66 : 46, wide ? -156 : -160)}
        ok={false}
        show={at === 3}
        delay={500}
        size={1.3}
      />
    </>
  )
}

export const StampAndPicture = () => (
  <SceneFigure scene={StampScene} size={STAMP} text={useWords(words).stamp} />
)
export const FreshNumber = () => (
  <SceneFigure
    scene={FreshNumberScene}
    size={STAMP}
    text={useWords(words).freshNumber}
  />
)
export const OtherName = () => (
  <SceneFigure
    scene={OtherNameScene}
    size={NAMES}
    text={useWords(words).otherName}
  />
)
