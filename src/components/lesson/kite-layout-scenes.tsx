import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/layout"
import {
  BudiListens,
  Cloud,
  Diamond,
  ink,
  Pole,
  Tag,
  Tarno,
  Yard,
} from "./kite-world"
import { ANA, Person } from "./program-world"
import { Label, Move, SceneFigure, type SceneProps } from "./scene-kit"

// The scenes of HTML and CSS Intermediate, in Pak Tarno's yard.

const fade = (on: boolean, delay = 0) => ({
  opacity: on ? 1 : 0,
  transition: `opacity 260ms ease ${on ? delay : 0}ms`,
})

// Notes: two rules for one kite, and the more exact one wins.

const Paper = ({
  w,
  h,
  color = ink.paper,
  children,
}: {
  w: number
  h: number
  color?: string
  children: ReactNode
}) => (
  <>
    <rect
      x={-w / 2}
      y={0}
      width={w}
      height={h}
      rx={3}
      fill={color}
      stroke={ink.dark}
      strokeWidth={1.6}
    />
    <circle cy={6} r={3.4} fill={ink.red} />
    {children}
  </>
)

const Rule = ({
  selector,
  paint,
  w,
}: {
  selector: string
  paint: string
  w: number
}) => (
  <Paper w={w} h={50}>
    <Label at={[-9, 32]} size={13} fill={ink.dark} mono>
      {selector}
    </Label>
    <circle
      cx={w / 2 - 15}
      cy={27.5}
      r={8}
      fill={paint}
      stroke={ink.dark}
      strokeWidth={1.4}
    />
  </Paper>
)

// A kite that gets new paper: the new color fades in over the old one.
const Painted = ({ red, delay }: { red: boolean; delay: number }) => (
  <>
    <Diamond a={ink.blue} b={ink.blue} />
    <g style={fade(red, delay)}>
      <Diamond a={ink.red} b={ink.red} />
    </g>
  </>
)

function NotesScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 270] : [320, 300]
  const ground = h - 30
  const x0 = wide ? 170 : 60
  const step = wide ? 120 : 92
  const hang = wide ? 104 : 110
  return (
    <Yard w={w} h={h} ground={ground}>
      <Cloud at={[w * 0.12, 64]} s={0.8} />
      <Cloud at={[w * 0.93, 92]} s={0.7} />
      <g transform={`translate(12 ${hang - 32})`}>
        <Pole long={w - 24} thick={8} />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${x0 + i * step} ${hang - 28})`}>
          <path d="M0 0V24" stroke={ink.string} strokeWidth={1.6} />
          <g transform="translate(0 56)">
            <Painted red={i === 1 && at >= 1} delay={500} />
          </g>
          {i === 1 && (
            <g transform="translate(0 112)">
              <Tag w={44}>.sale</Tag>
            </g>
          )}
        </g>
      ))}

      {/* The note for every kite. In the last step another one like it comes, later. */}
      <g transform={`translate(${wide ? 90 : 62} 8)`}>
        <Rule selector="p" paint={ink.blue} w={wide ? 78 : 70} />
      </g>
      <Move to={[wide ? 290 : 152, at >= 1 ? 8 : -70]} show={at >= 1} ms={520}>
        <Rule selector=".sale" paint={ink.red} w={wide ? 104 : 94} />
      </Move>
      <Move to={[wide ? 470 : 252, at >= 2 ? 8 : -70]} show={at >= 2} ms={520}>
        <Rule selector="p" paint={ink.blue} w={wide ? 78 : 70} />
      </Move>

      <g
        transform={`translate(${wide ? 560 : 288} ${ground + 16}) scale(${wide ? 1 : 0.86})`}
      >
        <Tarno
          mood={at === 2 ? "calm" : "happy"}
          eyes={-1}
          left={at === 1 ? 118 : 12}
          right={at === 2 ? -70 : -10}
        />
      </g>
    </Yard>
  )
}

export function Notes() {
  return (
    <SceneFigure
      scene={NotesScene}
      narrow={[320, 300]}
      wide={[640, 270]}
      text={useWords(words).notes}
    />
  )
}

// String: the eye sees the kites from left to right, the ear follows the string.

const KITES = [
  { a: ink.red, b: ink.yellow },
  { a: ink.blue, b: ink.paper },
  { a: ink.green, b: ink.yellow },
]

function StringScene({ at, wide }: SceneProps) {
  const t = useWords(words).string
  const [w, h] = wide ? [640, 280] : [320, 300]
  const ground = h - 34
  const slots = wide ? [220, 350, 480] : [82, 172, 262]
  const y = wide ? 86 : 92
  // Where each kite flies. The number on it is its place on the string.
  const place = at === 0 ? [0, 1, 2] : [2, 0, 1]
  const spots = place.map((p) => [slots[p], y + (p === 1 ? -14 : 0)] as const)
  const budi = [wide ? 74 : 42, ground + 14] as const
  const line = (i: number) => {
    const [bx, by] = i ? spots[i - 1] : [budi[0] + 10, budi[1] - 62]
    const [ex, ey] = spots[i]
    const low = Math.max(by, ey) + (i ? 74 : 20)
    return `M${bx} ${by + (i ? 46 : 0)}Q${(bx + ex) / 2} ${low} ${ex} ${ey + 46}`
  }
  // How far the voice has come.
  const heard = at === 2 ? 0 : -1
  return (
    <Yard w={w} h={h} ground={ground}>
      <Cloud at={[w * 0.72, 30]} s={0.8} />
      {[0, 1, 2].map((i) => (
        <path
          key={`${at > 0}-${i}`}
          d={line(i)}
          fill="none"
          stroke={ink.string}
          strokeWidth={2}
          strokeLinecap="round"
          className="animate-in duration-300 fade-in"
        />
      ))}
      {KITES.map((colors, i) => (
        <Move key={i} to={spots[i]} ms={700}>
          <circle
            r={48}
            cy={4}
            fill={ink.yellow}
            stroke={ink.dark}
            strokeWidth={2.4}
            style={fade(heard === i, 400)}
          />
          <Diamond {...colors} />
          <circle r={11} fill={ink.paper} stroke={ink.dark} strokeWidth={1.6} />
          <Label at={[0, 5]} size={14} fill={ink.dark} mono>
            {i + 1}
          </Label>
        </Move>
      ))}
      <g
        transform={`translate(${budi[0]} ${budi[1]}) scale(${wide ? 1 : 0.9})`}
      >
        <BudiListens mood={at === 2 ? "happy" : "calm"} />
      </g>
      <g
        transform={`translate(${wide ? 580 : 286} ${ground + 14}) scale(${wide ? 1 : 0.9})`}
      >
        <Person
          look={ANA}
          mood={at === 2 ? "oh" : "happy"}
          moodDelay={at === 2 ? 500 : 0}
          eyes={-1}
          left={at === 2 ? 122 : 10}
        />
      </g>
      {/* What each of them says is the first one. */}
      <Move
        to={[wide ? 160 : 116, ground - 14]}
        show={at === 2}
        delay={at === 2 ? 400 : 0}
        ms={0}
      >
        <Bubble w={46} left>
          {t.one}
        </Bubble>
      </Move>
      <Move
        to={[wide ? 494 : 212, ground - 14]}
        show={at === 2}
        delay={at === 2 ? 700 : 0}
        ms={0}
      >
        <Bubble w={46}>{t.two}</Bubble>
      </Move>
    </Yard>
  )
}

const Bubble = ({
  w,
  left,
  children,
}: {
  w: number
  left?: boolean
  children: string
}) => (
  <>
    <rect x={-w / 2} y={-14} width={w} height={27} rx={13} fill={ink.dark} />
    <path
      d={left ? `M${-w / 2 + 5}-6l-12 5 13 6Z` : `M${w / 2 - 5}-6l12 5-13 6Z`}
      fill={ink.dark}
    />
    <Label at={[0, 4.5]} size={14} fill={ink.paper} mono>
      {children}
    </Label>
  </>
)

export function OneString() {
  return (
    <SceneFigure
      scene={StringScene}
      narrow={[320, 300]}
      wide={[640, 280]}
      text={useWords(words).string}
    />
  )
}

// Sign: a board that was sawn for one word, and one that grows.

function SignScene({ at, wide }: SceneProps) {
  const t = useWords(words).sign
  const [w, h] = wide ? [640, 280] : [320, 290]
  const ground = h - 36
  const cx = wide ? 290 : 134
  const board = wide ? 230 : 190
  const top = 56
  const line = 27
  const lines = at === 0 ? 1 : 4
  // The board is as high as one line, until the last step.
  const high = at === 2 ? 26 + lines * line : 26 + line
  return (
    <Yard w={w} h={h} ground={ground}>
      <Cloud at={[w * 0.86, 40]} s={0.8} />
      <path
        d={`M${cx - board / 2 + 18} ${ground + 4}V${top - 14}M${cx + board / 2 - 18} ${ground + 4}V${top - 14}`}
        stroke={ink.bamboo}
        strokeWidth={9}
        strokeLinecap="round"
      />
      {/* Grown with a transform, so it slides like everything else. */}
      <g transform={`translate(${cx} ${top})`}>
        <Move to={[0, 0]} ms={0}>
          <rect
            x={-board / 2}
            width={board}
            height={high}
            rx={6}
            fill={ink.paper}
            stroke={ink.dark}
            strokeWidth={2.4}
            style={{ transition: "height 500ms cubic-bezier(.23,1,.32,1)" }}
            className="motion-reduce:transition-none!"
          />
        </Move>
        <g style={fade(at === 0)}>
          <Label at={[0, 33]} size={22} fill={ink.dark}>
            {t.short}
          </Label>
        </g>
        {t.long.map((words, i) => (
          <g key={words} style={fade(at > 0, i * 90)}>
            <Label
              at={[0, 33 + i * line]}
              size={wide ? 21 : 19}
              // What's below the board lands on the grass and the poles.
              fill={at === 1 && i > 0 ? ink.red : ink.dark}
            >
              {words}
            </Label>
          </g>
        ))}
      </g>
      <g
        transform={`translate(${wide ? 520 : 278} ${ground + 18}) scale(${wide ? 1 : 0.92})`}
      >
        <Tarno
          mood={(["happy", "sad", "happy"] as const)[at]}
          eyes={-1}
          left={[14, 60, 118][at]}
          right={at === 1 ? -60 : -10}
        />
      </g>
    </Yard>
  )
}

export function Sign() {
  return (
    <SceneFigure
      scene={SignScene}
      narrow={[320, 290]}
      wide={[640, 280]}
      text={useWords(words).sign}
    />
  )
}
