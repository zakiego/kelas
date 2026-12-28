import { useWords } from "@/i18n"
import { words } from "./figures/words/harbor"
import { Crate, Flag, Harbor, ink, Pelican, Strip } from "./harbor-world"
import { ink as street, Person, type Mood } from "./program-world"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The harbor scene of Go Basic: someone asks for a crate, and gets two things back.

const NAMES = ["Ana", "Budi"]
// Whoever asks has no crate here, so nobody mixes the two up.
const GUEST = {
  shirt: ink.plum,
  skin: street.tan,
  hair: street.dark,
  cut: "long",
} as const

function TwoHandsScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 300] : [320, 400]
  const quay = wide ? 178 : 118
  const floor = wide ? 246 : 318
  const shelf: Point = wide ? [500, floor - 6] : [238, 206]
  const ana: Point = wide ? [70, floor] : [44, floor]
  const home: Point = wide
    ? [at === 5 ? 250 : 190, floor]
    : [at === 5 ? 226 : 170, floor]
  const there: Point = wide ? [398, floor] : [126, 210]
  // Asks, brings, asks, brings, and what happens without looking at the flag.
  const away = at === 1 || at === 3
  const none = at > 2
  const fooled = at === 5
  const mood: Mood =
    at === 2 ? "happy" : at === 4 ? "oh" : fooled ? "sad" : "calm"
  const want = at < 3 ? "Budi" : "Citra"
  const slot = (i: number): Point => [shelf[0] - 32 + i * 64, shelf[1] - 34]

  return (
    <>
      <Harbor w={w} h={h} quay={quay} ship={wide ? 0.36 : 0.3} />
      {/* The shelf, with the number of each place. */}
      <g transform={`translate(${shelf.join()})`}>
        <path
          d="M-70 8V-66M70 8V-66"
          stroke={ink.plank}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <rect x={-74} y={-14} width={148} height={8} rx={2} fill={ink.plank} />
        <rect x={-74} y={-72} width={148} height={8} rx={2} fill={ink.plank} />
        {NAMES.map((_, i) => (
          <Label key={i} at={[-32 + i * 64, 7]} size={14} fill={ink.dark} mono>
            {i}
          </Label>
        ))}
      </g>
      {NAMES.map((name, i) => {
        const [x, y] = slot(i)
        return (
          <g key={name} transform={`translate(${x} ${y + 2})`}>
            <Crate name={name} size={12.5} />
          </g>
        )
      })}
      {/* Place 0 stays as it is. What they get is a copy. */}
      <Move
        to={fooled ? [ana[0] + 48, ana[1] - 26] : [slot(0)[0], slot(0)[1] + 2]}
        show={fooled}
        ms={800}
      >
        <Crate name={NAMES[0]} size={12.5} />
      </Move>
      {/* Found it. */}
      <Move to={[slot(1)[0], slot(1)[1] + 2]} show={at === 1} delay={500}>
        <rect
          x={-25}
          y={-23}
          width={50}
          height={46}
          rx={6}
          fill="none"
          stroke={ink.green}
          strokeWidth={4.5}
        />
      </Move>
      <g transform={`translate(${ana.join()})`}>
        <Person
          look={GUEST}
          eyes={0.8}
          mood={mood}
          right={fooled ? -70 : -52}
        />
      </g>
      {/* What she asks for. */}
      <Move
        to={wide ? [118, floor - 128] : [58, floor - 116]}
        show={at === 0 || at === 1 || at === 3}
      >
        <path d="M-30 14L-42 34-12 14Z" fill={ink.paper} />
        <rect x={-40} y={-17} width={80} height={33} rx={10} fill={ink.paper} />
        <Label at={[0, 5]} size={15} fill={ink.dark}>
          {want}?
        </Label>
      </Move>
      {/* Looked everywhere, and nobody has that name. */}
      <Move to={[there[0] - 14, there[1] - 100]} show={at === 3} delay={600}>
        <circle r={16} fill={ink.paper} stroke={ink.dark} strokeWidth={2} />
        <Label at={[0, 7]} size={20} fill={ink.red}>
          ?
        </Label>
      </Move>
      <Move to={away ? there : home} ms={700}>
        <Pelican
          cap={ink.blue}
          left={!away}
          mood={at > 2 ? "oh" : "calm"}
          wing={at === 2 || at > 3 ? 24 : 0}
          holds={
            !away && at > 0 && !fooled ? (
              <g transform="translate(0 17)">
                <Crate name={none ? 0 : 1} size={17} />
              </g>
            ) : undefined
          }
        />
        <Move to={[26, -24]} show={at === 2 || at > 3} ms={0}>
          <Flag ok={!none} />
        </Move>
      </Move>
      <Move
        to={wide ? [300, 34] : [160, h - 30]}
        show={at === 2 || at > 3}
        delay={at === 5 ? 0 : 200}
      >
        <Strip
          w={wide ? 210 : 230}
          size={16}
          lines={[
            fooled
              ? "names[0]"
              : none
                ? "at, ok = 0, false"
                : "at, ok = 1, true",
          ]}
        />
      </Move>
    </>
  )
}

export function TwoHandsFigure() {
  return (
    <SceneFigure
      scene={TwoHandsScene}
      narrow={[320, 400]}
      wide={[640, 300]}
      text={useWords(words)["two-hands"]}
    />
  )
}
