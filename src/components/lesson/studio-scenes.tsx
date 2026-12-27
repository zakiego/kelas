import { useLang } from "@/i18n"
import { words } from "./figures/words/studio"
import { Label, Move, SceneFigure, type SceneProps } from "./scene-kit"
import {
  Apple,
  at0,
  Attic,
  Balloon,
  Bell,
  Duck,
  Framed,
  ink,
  Notebook,
  Says,
  Sitter,
  Snail,
  Still,
} from "./studio-world"

// The scenes of React Basic, see studio-world.tsx.

const useWords = () => words[useLang()]

// --- State: the notebook changes first, the painting follows ---

function NotebookScene({ at, wide }: SceneProps) {
  const t = useWords().notebook
  const floor = wide ? 196 : 226
  const written = at > 0 ? 1 : 0
  const painted = at > 1 ? 1 : 0
  const [bell, book, duck, frame] = wide
    ? [70, 184, 322, 408]
    : [48, 128, 210, 192]
  return (
    <>
      <Attic w={wide ? 540 : 320} h={wide ? 236 : 262} floor={floor} />
      <g transform={at0([frame, wide ? 40 : 14])}>
        <Framed>
          <Still apples={0} />
          <Move
            to={[0, 0]}
            show={painted > 0}
            delay={at === 2 ? 700 : 0}
            ms={300}
          >
            <Still apples={1} />
          </Move>
        </Framed>
      </g>
      <g transform={at0([bell, floor + 10])}>
        <Bell pressed={at === 1}>{t.add}</Bell>
      </g>
      <g transform={at0([book, floor + 6])}>
        <Notebook pages={["0", "1"]} open={written} delay={300} />
      </g>
      <g transform={at0([duck, floor + 14])}>
        <Duck brush={at === 2 ? 20 : 0} />
      </g>
      {/* What it's about to paint. */}
      <Move
        to={[duck + 2, floor - 82]}
        show={at === 1}
        delay={at === 1 ? 700 : 0}
        scale={wide ? 1 : 0.92}
      >
        <Says w={58}>
          <g transform="translate(-13 0)">
            <Label at={[0, 5]} size={16} fill={ink.dark} mono>
              1
            </Label>
          </g>
          <g transform="translate(11 0)">
            <Apple />
          </g>
        </Says>
      </Move>
    </>
  )
}
export function NotebookFigure() {
  return (
    <SceneFigure
      scene={NotebookScene}
      narrow={[320, 262]}
      wide={[540, 236]}
      text={useWords().notebook}
    />
  )
}

// --- A snapshot: the snail left with the old picture ---

const Print = ({ apples }: { apples: number }) => (
  <g transform="translate(-36 -40) rotate(-4) scale(.54)">
    <rect
      x={-6}
      y={-6}
      width={108}
      height={86}
      fill={ink.white}
      stroke={ink.dark}
      strokeWidth={2.6}
    />
    <Still apples={apples} />
  </g>
)

function SnapshotScene({ at, wide }: SceneProps) {
  const t = useWords().snapshot
  const floor = wide ? 196 : 232
  const w = wide ? 540 : 320
  const from = wide ? 170 : 74
  const half = wide ? 280 : 128
  const end = wide ? 362 : 166
  return (
    <>
      <Attic w={w} h={wide ? 236 : 268} floor={floor} />
      <g transform={at0(wide ? [120, 26] : [16, 14])}>
        <Framed>
          <Still apples={0} />
          <Move to={[0, 0]} show={at > 0} delay={at === 1 ? 500 : 0} ms={300}>
            <Still apples={1} />
          </Move>
        </Framed>
      </g>
      <g transform={at0([wide ? 60 : 268, wide ? floor + 14 : 128])}>
        {wide ? (
          <Duck brush={at === 1 ? 20 : 0} />
        ) : (
          <g transform="scale(.8)">
            <path
              d="M-46 3H52M-28 5v16M34 5v16"
              stroke={ink.wood}
              strokeWidth={7}
              strokeLinecap="round"
            />
            <Duck left brush={at === 1 ? 20 : 0} />
          </g>
        )}
      </g>
      {/* The friend who gets the message. */}
      <g transform={at0([wide ? 494 : 286, floor + 18])}>
        <Sitter who="budi" mood={at === 2 ? "sad" : "calm"} delay={1500} />
      </g>
      <Move
        to={[at === 0 ? from : at === 1 ? half : end, floor + 26]}
        ms={at === 2 ? 1300 : 900}
      >
        <Snail mood={at === 2 ? "talk" : "calm"} delay={1300}>
          <Print apples={0} />
        </Snail>
      </Move>
      <Move
        to={[end + 44, floor - 26]}
        show={at === 2}
        delay={at === 2 ? 1300 : 0}
        ease="pop"
      >
        <Says w={86} side={wide ? 16 : 12}>
          <Label at={[0, 5]} size={13} fill={ink.dark}>
            {t.says}
          </Label>
        </Says>
      </Move>
    </>
  )
}
export function SnapshotFigure() {
  return (
    <SceneFigure
      scene={SnapshotScene}
      narrow={[320, 268]}
      wide={[540, 236]}
      text={useWords().snapshot}
    />
  )
}

// --- Keys: whose balloon is it ---

function NameTagsScene({ at, wide }: SceneProps) {
  const floor = wide ? 190 : 214
  const w = wide ? 540 : 320
  const gap = wide ? 104 : 86
  const first = wide ? 236 : 72
  const place = (n: number) => first + n * gap
  // Zul comes in at the front, and the others move over.
  const came = at === 1 || at === 3
  const tags = at > 1
  const tag = (name: string) => (tags ? name : undefined)
  const [ana, budi] = came ? [1, 2] : [0, 1]
  return (
    <>
      <Attic w={w} h={wide ? 236 : 258} floor={floor} />
      {wide && (
        <g transform={at0([72, floor + 16])}>
          <Duck brush={came ? 20 : 0} />
        </g>
      )}
      {/* The bench has a number for every place. */}
      <rect
        x={place(0) - 42}
        y={floor + 2}
        width={gap * 2 + 84}
        height={20}
        rx={4}
        fill={ink.wood}
      />
      {[0, 1, 2].map((n) => (
        <g key={n}>
          <Label at={[place(n), floor + 17]} size={13} fill={ink.white} mono>
            {n}
          </Label>
        </g>
      ))}
      <Move to={[place(ana), floor + 2]}>
        <Sitter
          who="ana"
          tag={tag("ana")}
          holds={at !== 1}
          mood={at === 1 ? "sad" : "happy"}
          delay={at === 1 ? 700 : 0}
        />
      </Move>
      <Move to={[place(budi), floor + 2]}>
        <Sitter who="budi" tag={tag("budi")} />
      </Move>
      <Move
        to={came ? [place(0), floor + 2] : [place(0), floor + 2]}
        via={
          came
            ? [
                [place(0) - 120, floor + 2],
                [place(0) - 60, floor - 16],
              ]
            : undefined
        }
        show={came}
        delay={came ? 250 : 0}
      >
        <Sitter
          who="zul"
          tag={tag("zul")}
          holds={at === 1}
          mood={at === 1 ? "happy" : "calm"}
          delay={700}
        />
      </Move>
      {/* Without a tag it belongs to a place. With one it belongs to ana. */}
      <Move to={[place(at === 3 ? 1 : 0) + 23, floor - 26]}>
        <Balloon />
      </Move>
    </>
  )
}
export function NameTagsFigure() {
  return (
    <SceneFigure
      scene={NameTagsScene}
      narrow={[320, 258]}
      wide={[540, 236]}
      text={useWords().nameTags}
    />
  )
}
