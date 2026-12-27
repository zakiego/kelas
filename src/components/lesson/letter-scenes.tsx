import { useId, type ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/jwt"
import {
  ANAS,
  Castle,
  FAKED,
  Grid,
  HEADER,
  ink,
  Pencil,
  Say,
  Stamp,
  TIMED,
  Town,
  Wax,
} from "./letter-world"
import { ANA, BUDI, Person } from "./program-world"
import {
  Badge,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

const CHARS = 39
const LINE = 19
const SPOTS = {
  // Each strip of the token: where it is as one string, cut apart, and in the letter.
  header: [50, 20, 8],
  payload: [50 + LINE, 72, 58],
  signature: [50 + LINE * 2, 124, 118],
} as const
type Part = keyof typeof SPOTS
const PARTS = Object.keys(SPOTS) as Part[]

// Token: one long string, cut at the dots, turns out to be a letter anyone can read.
function TokenScene({ at, wide }: SceneProps) {
  const t = useWords(words).token
  const [w, h, floor] = wide ? [640, 262, 222] : [320, 306, 260]
  const [left, width, top] = wide ? [124, 340, 16] : [12, 296, 16]
  const feet = wide ? 250 : 290
  const middle = left + width / 2
  const open = at >= 2
  const changed = at === 3
  const seal: Point = [left + width - 58, top + 145]
  const note = ANAS.text.split("Ana")
  const size = 14
  const unit = size * 0.6
  const name = left + 16 + note[0].length * unit

  return (
    <>
      <rect width={w} height={h} fill={ink.sky} />
      <circle
        cx={wide ? 584 : 166}
        cy={wide ? 40 : floor - 42}
        r={20}
        fill={ink.sun}
      />
      <Town w={w} h={h} floor={floor} />
      <g transform={`translate(${wide ? 92 : 78} ${feet})`}>
        <Person
          look={ANA}
          mood={changed ? "oh" : "calm"}
          moodDelay={changed ? 560 : 0}
          left={wide ? 8 : 152}
          right={wide ? -118 : -152}
          delay={changed ? 500 : 0}
        />
      </g>

      {/* The letter comes up behind the strips when they're opened. */}
      <Move to={[0, 0]} show={open}>
        <rect x={left} y={top} width={width} height={190} fill={ink.paper} />
        <rect x={left} y={top} width={width} height={48} fill={ink.band} />
      </Move>
      {PARTS.map((part, i) => {
        const [whole, cut, inside] = SPOTS[part]
        const text = ANAS[part] + (i < 2 ? "." : "")
        const lines = [text.slice(0, CHARS), text.slice(CHARS)].filter(Boolean)
        const dot = left + 14 + (text.length - 0.5) * 6.9
        return (
          <Move
            key={part}
            to={[0, top + [whole, cut, inside][Math.min(at, 2)]]}
            delay={at === 1 ? i * 60 : 0}
          >
            <Move to={[0, 0]} show={!open}>
              <rect
                x={left}
                y={3}
                width={width}
                height={lines.length * LINE + 7}
                fill={ink.paper}
              />
              {lines.map((line, j) => (
                <Label
                  key={line}
                  at={[left + 14, 18 + j * LINE]}
                  size={11.5}
                  fill={ink.dark}
                  anchor="start"
                  mono
                >
                  {i < 2 ? line.slice(0, -1) : line}
                </Label>
              ))}
              {i < 2 && (
                <Move
                  to={at === 0 ? [dot, 17] : [dot + 4, 14]}
                  scale={at === 0 ? 0.32 : 1}
                  ease="pop"
                >
                  <circle r={5} fill={at === 0 ? ink.dark : ink.wax} />
                </Move>
              )}
            </Move>
            <Move
              to={[left + (open ? 16 : 0), open ? 9 : -6]}
              show={at > 0}
              delay={at === 1 ? 160 : 0}
            >
              <Label
                at={[0, 0]}
                size={12.5}
                fill={open ? ink.wax : ink.dark}
                anchor="start"
              >
                {part}
              </Label>
            </Move>
          </Move>
        )
      })}

      <Move to={[left + 16, top + 36]} show={open} delay={at === 2 ? 160 : 0}>
        <Label at={[0, 0]} size={size - 1} fill={ink.dark} anchor="start" mono>
          {HEADER}
        </Label>
      </Move>
      <Move to={[left + 16, top + 89]} show={open} delay={at === 2 ? 240 : 0}>
        {/* A strip of paper glued over the name. */}
        <Move
          to={[note[0].length * unit, 0]}
          show={changed}
          turn={changed ? -3 : -14}
          delay={changed ? 320 : 0}
        >
          <rect
            x={-3}
            y={-16}
            width={unit * 4 + 6}
            height={23}
            rx={2}
            fill={ink.gold}
          />
        </Move>
        <Label at={[0, 0]} size={size} fill={ink.dark} anchor="start" mono>
          {note[0]}
        </Label>
        {["Ana", "Budi"].map((who, i) => (
          <Move
            key={who}
            to={[note[0].length * unit, 0]}
            show={i === 1 ? changed : !changed}
            delay={changed ? 320 : 0}
          >
            <Label at={[0, 0]} size={size} fill={ink.dark} anchor="start" mono>
              {who}
            </Label>
          </Move>
        ))}
        <Move
          to={[(note[0].length + (changed ? 4 : 3)) * unit, 0]}
          delay={changed ? 320 : 0}
        >
          <Label at={[0, 0]} size={size} fill={ink.dark} anchor="start" mono>
            {note[1]}
          </Label>
        </Move>
      </Move>
      <Move to={[left + 16, top + 148]} show={open} delay={at === 2 ? 320 : 0}>
        <Label at={[0, 0]} size={size - 1} fill={ink.dark} anchor="start" mono>
          {`${ANAS.signature.slice(0, 8)}…`}
        </Label>
      </Move>
      <Move
        to={seal}
        scale={open ? 1 : 1.35}
        show={open}
        delay={at === 2 ? 420 : 0}
        ms={320}
      >
        <Wax hash={ANAS.hash} />
      </Move>
      {/* The seal still belongs to the note as it was. */}
      <Move to={[0, 0]} show={changed} delay={changed ? 800 : 0}>
        <path
          d={`M${name + 18} ${top + 98}Q${name + 26} ${seal[1] - 4} ${seal[0] - 38} ${seal[1]}`}
          fill="none"
          stroke={ink.wax}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray="0.1 7"
        />
      </Move>
      <Move
        to={[middle + (wide ? 4 : -4), seal[1] - 8]}
        show={changed}
        scale={changed ? 1 : 0.5}
        delay={changed ? 900 : 0}
        ease="pop"
      >
        <Badge kind="different" fill={ink.wax} line={ink.paper} />
      </Move>

      <g transform={`translate(${wide ? 540 : 262} ${feet})`}>
        <Person
          look={BUDI}
          eyes={-1}
          mood={open ? "happy" : "calm"}
          moodDelay={at === 2 ? 620 : 0}
          left={changed ? 146 : 8}
          inLeft={
            <Move to={[0, 0]} show={changed}>
              <Pencil />
            </Move>
          }
        />
      </g>
      <Move
        to={wide ? [542, feet - 94] : [240, feet - 60]}
        show={at === 2}
        delay={at === 2 ? 700 : 0}
      >
        <Say w={t.hi.length * 6.8 + 20} above={wide}>
          {t.hi}
        </Say>
      </Move>
    </>
  )
}

const LETTER = { w: 140, h: 116 }
// The letter someone holds up over their head. The bottom of it is at 0,0.
function HeldLetter({ name, fake }: { name: string; fake?: boolean }) {
  const left = -LETTER.w / 2
  const at = left + 12
  return (
    <g transform={`translate(0 ${-LETTER.h})`}>
      <rect x={left} width={LETTER.w} height={LETTER.h} fill={ink.paper} />
      <rect x={left} width={LETTER.w} height={20} fill={ink.band} />
      <Label at={[at, 14.5]} size={11.5} fill={ink.dark} anchor="start" mono>
        {'"alg":"HS256"'}
      </Label>
      {fake && (
        <rect
          x={at + 7 * 6.9 - 1}
          y={25}
          width={6 * 6.9 + 3}
          height={18}
          rx={2}
          fill={ink.gold}
          transform={`rotate(-2 ${at + 60} 34)`}
        />
      )}
      <Label at={[at, 38]} size={11.5} fill={ink.dark} anchor="start" mono>
        {`"name":"${name}"`}
      </Label>
      <Label at={[at, 54]} size={11.5} fill={ink.dark} anchor="start" mono>
        {'"exp":1767225600'}
      </Label>
      <g transform="translate(36 86) scale(.86)">
        <Wax hash={TIMED.hash} />
      </g>
    </g>
  )
}

// Check: the gatekeeper seals what the letter says again, and puts the two seals next
// to each other. Only then the time counts.
function CheckScene({ at, wide }: SceneProps) {
  const t = useWords(words).check
  const gateId = useId()
  const [w, h, floor] = wide ? [640, 284, 236] : [320, 312, 264]
  const feet = floor + 32
  const holder = wide ? 128 : 78
  const gate = wide ? 456 : 222
  const wall = wide ? 250 : 262
  const fresh: Point = [gate + 26, feet - wall + 98]
  const old: Point = [holder + 36, feet - 80 - LETTER.h + 86]
  const fake = at === 3
  const late = at === 4
  const same = at === 2 || late
  const mid: Point = [
    (old[0] + fresh[0]) / 2 + (wide ? 0 : 2),
    (old[1] + fresh[1]) / 2 + (wide ? 0 : 6),
  ]
  const seals = [
    { hash: TIMED.hash, show: at === 1 || same, delay: at === 1 || late },
    { hash: FAKED.hash, show: fake, delay: fake },
  ]
  // Someone new needs time to walk up first.
  const walk = at >= 3 ? 360 : 0

  const people: {
    name: string
    here: boolean
    away: Point
    body: ReactNode
  }[] = [
    {
      name: "Ana",
      here: !fake,
      away: [holder, feet],
      body: (
        <Person
          look={ANA}
          mood={at === 2 ? "happy" : late ? "sad" : "calm"}
          moodDelay={at === 2 ? 620 : late ? 1340 : 0}
          left={152}
          right={-152}
        />
      ),
    },
    {
      name: "Budi",
      here: fake,
      away: [-90, feet],
      body: (
        <Person
          look={BUDI}
          mood={fake ? "oh" : "calm"}
          moodDelay={fake ? 1200 : 0}
          left={152}
          right={-152}
        />
      ),
    },
  ]

  return (
    <>
      <rect width={w} height={h} fill={ink.sky} />
      <Move to={[wide ? 300 : 40, late ? floor + 30 : 44]} ms={900}>
        <circle r={20} fill={ink.sun} />
      </Move>
      <Town w={w} h={h} floor={floor} />
      <Move to={[0, 0]} show={late}>
        <rect width={w} height={h} fill={ink.night} opacity={0.38} />
      </Move>

      <g transform={`translate(${gate} ${feet - 8})`}>
        <Castle top={wall} name="server">
          <clipPath id={gateId}>
            <path d="M-33 0V-54Q0-92 33-54V0Z" />
          </clipPath>
          <g clipPath={`url(#${gateId})`}>
            <Move to={[0, at === 2 ? -58 : 0]} delay={at === 2 ? 620 : 0}>
              <Grid />
            </Move>
          </g>
        </Castle>
      </g>

      {/* How long the token still works. */}
      <g transform={`translate(${gate + 24} ${feet - wall + 37})`}>
        <rect x={-62} y={-19} width={124} height={38} rx={7} fill={ink.dark} />
        <g
          transform="translate(-46 0)"
          fill="none"
          stroke={ink.gold}
          strokeWidth={2.2}
          strokeLinecap="round"
        >
          <circle r={8} />
          <path d="M0-4.500V0H3.500" />
        </g>
        <Label at={[-30, -4]} size={12} fill={ink.gold} anchor="start" mono>
          exp
        </Label>
        {[t.left, t.late].map((text, i) => (
          <Move
            key={text}
            to={[-30, 12]}
            show={late === (i === 1)}
            delay={late ? 300 : 0}
          >
            <Label at={[0, 0]} size={12.5} fill={ink.paper} anchor="start">
              {text}
            </Label>
          </Move>
        ))}
        {(["yes", "no"] as const).map((kind) => {
          const show = kind === "yes" ? at === 2 : late
          return (
            <Move
              key={kind}
              to={[58, -17]}
              show={show}
              scale={show ? 0.86 : 0.4}
              delay={show ? (late ? 1240 : 420) : 0}
              ease="pop"
            >
              <Badge
                kind={kind}
                fill={kind === "yes" ? ink.green : ink.wax}
                line={ink.paper}
              />
            </Move>
          )
        })}
      </g>

      {/* An empty spot on the wall, for the seal that is made here. */}
      <circle
        cx={fresh[0]}
        cy={fresh[1]}
        r={29}
        fill={ink.stoneDark}
        stroke={ink.paper}
        strokeWidth={2}
        strokeDasharray="4 5"
      />
      {seals.map(({ hash, show, delay }) => (
        <Move
          key={hash}
          to={fresh}
          show={show}
          scale={show ? 0.86 : 1.2}
          delay={delay ? walk + 420 : 0}
          ms={300}
        >
          <Wax hash={hash} />
        </Move>
      ))}

      {people.map(({ name, here, away, body }) => (
        <Move
          key={name}
          to={here ? [holder, feet] : away}
          show={here}
          ms={600}
          delay={here && at >= 3 ? 160 : 0}
        >
          {body}
          <g transform="translate(0 -80)">
            <HeldLetter name={name} fake={name === "Budi"} />
          </g>
        </Move>
      ))}

      {/* What the letter says goes into the new seal. */}
      <Move to={[0, 0]} show={at === 1} delay={at === 1 ? 120 : 0}>
        {/* The heading and the note, both of them. */}
        <path
          d={`M${holder + 60} ${old[1] - 84}q7 0 7 7v12q0 7 7 7q-7 0-7 7v12q0 7-7 7`}
          fill="none"
          stroke={ink.dark}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <path
          d={`M${holder + 84} ${old[1] - 58}Q${(holder + fresh[0]) / 2 + 20} ${old[1] - 86} ${fresh[0] - 39} ${fresh[1] - 8}`}
          fill="none"
          stroke={ink.dark}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray="0.1 7"
        />
        <path
          d="M-7-6.500 4 0-7 6.500Z"
          transform={`translate(${fresh[0] - 36} ${fresh[1] - 6}) rotate(22)`}
          fill={ink.dark}
          stroke={ink.dark}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </Move>
      {/* The two seals next to each other. One line per step, because the next letter
          needs time to arrive. */}
      {[2, 3, 4].map((step) => (
        <Move
          key={step}
          to={[0, 0]}
          show={at === step}
          delay={at === step ? walk + (walk ? 640 : 100) : 0}
        >
          <path
            d={`M${old[0] + 33} ${old[1] - 7}L${fresh[0] - 34} ${fresh[1] + 9}`}
            stroke={ink.dark}
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray="0.1 7"
          />
        </Move>
      ))}
      {(["same", "different"] as const).map((kind) => {
        const show = kind === "same" ? same : fake
        return (
          <Move
            key={kind}
            to={mid}
            show={show}
            scale={show ? 1.05 : 0.5}
            delay={show ? walk + (walk ? 760 : 200) : 0}
            ease="pop"
          >
            <Badge
              kind={kind}
              fill={kind === "same" ? ink.dark : ink.wax}
              line={ink.paper}
            />
          </Move>
        )
      })}

      <g transform={`translate(${gate + (wide ? 100 : 66)} ${feet})`}>
        <Person
          look={{
            shirt: ink.plum,
            skin: ink.tan,
            hair: ink.dark,
            cut: "short",
          }}
          eyes={-1}
          mood={at === 2 ? "happy" : "calm"}
          moodDelay={at === 2 ? 620 : 0}
          left={at === 1 ? 104 : 62}
          inLeft={<Stamp name="secret" />}
        />
      </g>
    </>
  )
}

export const Token = () => (
  <SceneFigure
    scene={TokenScene}
    text={useWords(words).token}
    narrow={[320, 306]}
    wide={[640, 262]}
  />
)

export const Check = () => (
  <SceneFigure
    scene={CheckScene}
    text={useWords(words).check}
    narrow={[320, 312]}
    wide={[640, 284]}
  />
)
