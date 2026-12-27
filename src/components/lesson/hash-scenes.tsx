import { Fragment, type ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/hashing"
import { sha256 } from "@/lib/sha256"
import { cn } from "@/lib/utils"
import {
  Arm,
  Arrow,
  Book,
  Face,
  ink,
  LetterBuddy,
  Paper,
  Print,
  PrintCard,
  Room,
  short,
  Sign,
  TEXTS,
} from "./hash-world"
import {
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

const code = (letter: string) => letter.charCodeAt(0)
const sumOf = (word: string) => [...word].reduce((s, c) => s + code(c), 0)
const letterInk = [ink.coral, ink.sun, ink.mint]

// What: a tiny note, a page and a huge book each press a finger on the same card.
function WhatScene({ at, wide }: SceneProps) {
  const t = useWords(words).fingerprint
  const floor = wide ? 134 : 140
  const spots = wide ? [120, 320, 520] : [54, 160, 266]
  const bodies = [
    <Paper key="hi" w={40} h={38} face={[28, 0.8]}>
      <Label at={[0, -5]} size={13} fill={ink.dark} mono>
        hi
      </Label>
    </Paper>,
    <Paper key="sentence" w={74} h={88} face={[66, 1]}>
      {["a whole", "sentence", "of text"].map((line, i) => (
        <Label
          key={line}
          at={[0, -38 + i * 14]}
          size={11.5}
          fill={ink.dark}
          mono
        >
          {line}
        </Label>
      ))}
    </Paper>,
    <Book key="book" name={t.book} />,
  ]
  const hashes = [TEXTS.hi, TEXTS.sentence, TEXTS.book]

  return (
    <>
      <Room w={wide ? 640 : 320} h={wide ? 240 : 250} floor={floor} />
      {spots.map((x, i) => {
        const now = at === i + 1
        const shoulder = [
          [15, -19],
          [36, -22],
          [37, -15],
        ][i]
        return (
          <Fragment key={x}>
            <g transform={`translate(${x - (i === 2 ? 10 : 0)} ${floor + 2})`}>
              {bodies[i]}
            </g>
            <g transform={`translate(${x} ${floor + 62})`}>
              <PrintCard
                hash={hashes[i]}
                show={at > i}
                delay={now ? 380 : 0}
                note={t.size}
              />
            </g>
            <Move
              to={[x + shoulder[0], floor + shoulder[1]]}
              scale={now ? 1 : 0.4}
              show={now}
              ms={420}
              ease="pop"
            >
              <Arm to={[21 - shoulder[0], 39 - shoulder[1]]} />
            </Move>
          </Fragment>
        )
      })}
    </>
  )
}

const CAT = sha256("cat")

const Cake = () => (
  <>
    <path d="M-38-12V22C-38 40 38 40 38 22V-12Z" fill={ink.coral} />
    <path
      d="M-38 13C-38 31 38 31 38 13V19C38 37-38 37-38 19Z"
      fill={ink.paper}
    />
    <path
      d="M-38-14V-2Q-36 8-31 3 -27 0-25 8 -21 18-15 12 -11 8-6 14 0 22 5 14 9 8 14 13 20 18 24 8 27 0 31 4 37 8 38-2V-14Z"
      fill={ink.sun}
    />
    <ellipse cy={-14} rx={38} ry={26} fill={ink.paper} />
    <ellipse
      cy={-14}
      rx={37}
      ry={25}
      fill="none"
      stroke={ink.sun}
      strokeWidth={3}
    />
    <g transform="translate(0 -14) scale(1.05 .72)">
      <Print hash={CAT} size={0.94} />
    </g>
  </>
)

// Same: one recipe, the letters c, a and t. Every bake gives the same cake.
function SameScene({ at, wide }: SceneProps) {
  const floor = wide ? 124 : 130
  const plates = wide ? [120, 320, 520] : [56, 160, 264]
  const [chef, oven] = wide ? [150, 420] : [40, 246]
  const jars = wide ? [230, 270, 310] : [88, 120, 152]
  const cakeY = floor + 52

  return (
    <>
      <Room w={wide ? 640 : 320} h={wide ? 240 : 250} floor={floor} />
      <g transform={`translate(${chef} ${floor + 2})`}>
        <Paper w={56} h={60} face={[40, 1]}>
          <Label at={[0, -10]} size={17} fill={ink.dark} mono>
            cat
          </Label>
        </Paper>
        <path
          d="M-17-68V-80A10 10 0 0 1-12-97 13 13 0 0 1 12-97 10 10 0 0 1 17-80V-68Z"
          fill={ink.paper}
          stroke={ink.wall}
          strokeWidth={2.5}
        />
      </g>
      {jars.map((x, i) => (
        <g key={x} transform={`translate(${x} ${floor + 2})`}>
          <rect
            x={-13}
            y={-30}
            width={26}
            height={30}
            rx={5}
            fill={letterInk[i]}
          />
          <rect x={-10} y={-36} width={20} height={7} rx={2} fill={ink.dark} />
          <Label at={[0, -9]} size={16} fill={ink.dark} mono>
            {"cat"[i]}
          </Label>
        </g>
      ))}
      <Arrow
        d={`M${jars[1]} ${floor - 42}Q${jars[2]} ${floor - 92} ${oven - 58} ${floor - 70}`}
        tip={[oven - 56, floor - 69]}
        turn={24}
        show={at > 0}
      />
      <Oven x={oven} y={floor + 2} on={at > 0} />
      {plates.map((x, i) => {
        const now = at === i + 1
        return (
          <Fragment key={x}>
            <ellipse
              cx={x}
              cy={cakeY + 25}
              rx={48}
              ry={16}
              fill={ink.paper}
              stroke={ink.edge}
              strokeWidth={2.5}
            />
            {/* Each bake: the letters jump in, then the cake comes out. */}
            {jars.map((from, j) => (
              <Move
                key={from}
                to={now ? [oven, floor - 40] : [from, floor - 44]}
                via={
                  now
                    ? hop([from, floor - 44], [oven, floor - 40], 40)
                    : undefined
                }
                ms={520}
                delay={now ? j * 110 : 0}
                show={false}
              >
                <circle r={11} fill={letterInk[j]} />
                <Label at={[0, 5]} size={14} fill={ink.dark} mono>
                  {"cat"[j]}
                </Label>
              </Move>
            ))}
            <Move
              to={at > i ? [x, cakeY] : [oven, floor - 40]}
              via={now ? hop([oven, floor - 40], [x, cakeY], 34) : undefined}
              scale={at > i ? 1 : 0.3}
              show={at > i}
              ms={620}
              delay={now ? 740 : 0}
            >
              <Cake />
            </Move>
            <Move to={[x, floor + 112]} show={at > i} delay={now ? 1320 : 0}>
              <Label at={[0, 0]} size={11.5} fill={ink.dark} mono>
                {short(CAT)}
              </Label>
            </Move>
            {i > 0 && (
              <Move
                to={[(x + plates[i - 1]) / 2, cakeY]}
                scale={at > i ? 1 : 0.4}
                show={at > i}
                ease="pop"
                delay={now ? 1420 : 0}
              >
                <Sign kind="same" />
              </Move>
            )}
          </Fragment>
        )
      })}
    </>
  )
}

const Oven = ({ x, y, on }: { x: number; y: number; on: boolean }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-52} y={-104} width={104} height={104} rx={9} fill={ink.dark} />
    {[-30, -12].map((k) => (
      <circle key={k} cx={k} cy={-90} r={5} fill={ink.cream} />
    ))}
    <rect x={12} y={-94} width={28} height={8} rx={4} fill={ink.coral} />
    <rect x={-40} y={-74} width={80} height={56} rx={7} fill={ink.deep} />
    <Move to={[0, 0]} show={on}>
      <rect x={-40} y={-74} width={80} height={56} rx={7} fill={ink.sun} />
      <path
        d="M-28-18Q-32-34-22-42-20-32-14-36-14-50-4-58-2-44 6-40 10-46 10-50 24-38 20-18Z"
        fill={ink.coral}
      />
    </Move>
    <rect x={-30} y={-82} width={60} height={5} rx={2.5} fill={ink.cream} />
  </g>
)

const HELLO = sha256("hello")
const HELLP = sha256("hellp")
const MOVED = [...HELLP].filter((c, i) => c !== HELLO[i]).length

// Change: two notes as alike as twins, and one letter is enough for another print.
function ChangeScene({ at, wide }: SceneProps) {
  const floor = wide ? 124 : 130
  const spots = wide ? [200, 440] : [82, 238]
  const card = floor + 61

  return (
    <>
      <Room w={wide ? 640 : 320} h={wide ? 240 : 246} floor={floor} />
      {spots.map((x, i) => (
        <g key={x} transform={`translate(${x} ${floor + 2})`}>
          <Paper w={124} h={92} face={[66, 1.5]}>
            {i === 1 && (
              <Move to={[43, -20]} show={at > 0} scale={at > 0 ? 1 : 0.5}>
                <rect
                  x={-11}
                  y={-17}
                  width={22}
                  height={31}
                  rx={5}
                  fill={ink.sun}
                />
              </Move>
            )}
            {[..."hello"].map((letter, j) => {
              const swapped = i === 1 && j === 4
              return (
                <g key={j} transform={`translate(${-43 + j * 21.5} -13)`}>
                  <Move
                    to={[0, swapped && at > 0 ? 26 : 0]}
                    show={!(swapped && at > 0)}
                  >
                    <Label at={[0, 0]} size={26} fill={ink.dark} mono>
                      {letter}
                    </Label>
                  </Move>
                  {swapped && (
                    <Move to={[0, at > 0 ? 0 : -26]} show={at > 0}>
                      <Label at={[0, 0]} size={26} fill={ink.dark} mono>
                        p
                      </Label>
                    </Move>
                  )}
                </g>
              )
            })}
          </Paper>
        </g>
      ))}
      <g transform={`translate(${spots[0]} ${card}) scale(1.14)`}>
        <PrintCard hash={HELLO} show />
      </g>
      {/* The old card slides off and an empty one waits for the new print. */}
      <g transform={`translate(${spots[1]} ${card}) scale(1.14)`}>
        <PrintCard hash={HELLP} show={at === 2} delay={at === 2 ? 380 : 0} />
        <Move to={[at > 0 ? 40 : 0, 0]} show={at === 0} ms={300}>
          <PrintCard hash={HELLO} show />
        </Move>
      </g>
      <Move
        to={[spots[1] + 60, floor - 52]}
        show={at === 2}
        scale={at === 2 ? 1 : 0.4}
        ms={420}
        ease="pop"
      >
        <Arm to={[-34, 90]} />
      </Move>
      <Move
        to={[(spots[0] + spots[1]) / 2, card]}
        show={at === 0}
        scale={at === 0 ? 1.15 : 0.5}
      >
        <Sign kind="same" />
      </Move>
      <Move
        to={[(spots[0] + spots[1]) / 2, card]}
        show={at === 2}
        scale={at === 2 ? 1.15 : 0.5}
        delay={at === 2 ? 700 : 0}
        ease="pop"
      >
        <Sign kind="different" />
      </Move>
    </>
  )
}

// The word as fruit, one per letter. The two l's are the same fruit.
const FRUIT: { letter: string; at: Point; fill: string }[] = [
  { letter: "h", at: [-13, -53], fill: ink.coral },
  { letter: "e", at: [13, -53], fill: ink.sun },
  { letter: "l", at: [-26, -30], fill: ink.mint },
  { letter: "l", at: [0, -30], fill: ink.mint },
  { letter: "o", at: [26, -30], fill: "oklch(0.77 0.14 58)" },
]
const Fruit = ({ letter, fill }: { letter: string; fill: string }) => (
  <>
    <path
      d="M0-10Q0-17 3-19"
      fill="none"
      stroke={ink.dark}
      strokeWidth={2.4}
      strokeLinecap="round"
    />
    <path d="M2-14Q12-22 14-12 7-9 2-14Z" fill={ink.mint} />
    <circle r={12.5} fill={fill} />
    <Label at={[0, 5]} size={15} fill={ink.dark} mono>
      {letter}
    </Label>
  </>
)

// One way: fruit blends into a smoothie. The blender can't turn it back into fruit.
function OneWayScene({ at, wide }: SceneProps) {
  const floor = wide ? 196 : 204
  const [bowl, blender, glass] = wide ? [120, 320, 520] : [54, 160, 267]
  const top = wide ? 40 : 46
  const juice = "oklch(0.76 0.135 48)"

  return (
    <>
      <Room w={wide ? 640 : 320} h={wide ? 240 : 250} floor={floor} />
      <g transform={`translate(${blender} ${floor + 2})`}>
        <g
          className={cn(
            at === 2 &&
              "animate-nudge [animation-delay:500ms] motion-reduce:animate-none"
          )}
        >
          <path d="M-32-44H32L40 0H-40Z" fill={ink.dark} />
          <g transform="translate(0 -27)">
            <circle r={17} fill={ink.cream} />
            <g transform="translate(0 -3)">
              <Face mood={at === 2 ? "sad" : "smile"} />
            </g>
          </g>
          <path d="M-42-136H42L31-44H-31Z" fill={ink.light} opacity={0.32} />
          <Move
            to={[0, -44]}
            scale={at > 0 ? 1 : 0.9}
            show={at > 0}
            delay={at === 1 ? 760 : 0}
          >
            <path d="M-34-22Q-17-28 0-22T34-22L31 0H-31Z" fill={juice} />
          </Move>
          {/* The lid is open until the fruit is in. */}
          <Move
            to={at === 0 ? [-6, -158] : [0, -139]}
            turn={at === 0 ? -9 : 0}
            delay={at === 1 ? 960 : 0}
            ms={260}
          >
            <rect
              x={-46}
              y={-5}
              width={92}
              height={10}
              rx={4}
              fill={ink.dark}
            />
          </Move>
        </g>
      </g>

      <g transform={`translate(${bowl} ${floor + 2})`}>
        {FRUIT.map(({ letter, at: [x, y], fill }, i) => {
          const inside: Point = [blender - bowl, -84]
          return (
            <Move
              key={i}
              to={at > 0 ? inside : [x, y]}
              via={at === 1 ? hop([x, y], inside, 72) : undefined}
              show={at === 0}
              ms={620}
              delay={at === 1 ? i * 90 : 0}
            >
              <Fruit letter={letter} fill={fill} />
            </Move>
          )
        })}
        <Move
          to={[0, -36]}
          scale={at === 2 ? 1 : 0.5}
          show={at === 2}
          delay={at === 2 ? 700 : 0}
          ease="pop"
        >
          <circle
            r={19}
            fill="none"
            stroke={ink.light}
            strokeWidth={2.2}
            strokeDasharray="4 5"
          />
          <Label at={[0, 8]} size={23} fill={ink.light}>
            ?
          </Label>
        </Move>
        <path d="M-46-17H46Q42 0 24 0H-24Q-42 0-46-17Z" fill={ink.rust} />
      </g>

      <g transform={`translate(${glass} ${floor + 2})`}>
        <path d="M-37-86H37L28 0H-28Z" fill={ink.light} opacity={0.32} />
        <Move to={[0, 0]} show={at > 0} delay={at === 1 ? 1450 : 0}>
          <path d="M-35.500-72H35.500L28 0H-28Z" fill={juice} />
          <g transform="translate(0 -36)">
            <Print hash={HELLO} size={0.92} soft={ink.paper} />
          </g>
          <Label at={[0, 25]} size={12} fill={ink.dark} mono>
            {short(HELLO)}
          </Label>
        </Move>
      </g>
      <Label at={[bowl, floor + 27]} size={12} fill={ink.dark} mono>
        {at < 2 && "hello"}
      </Label>

      <Arrow
        d={`M${bowl} ${floor - 84}Q${bowl + 6} ${top - 24} ${blender - 34} ${top - 6}`}
        tip={[blender - 28, top - 4]}
        turn={18}
        show={at === 1}
      />
      <Arrow
        d={`M${blender + 34} ${top - 4}Q${glass - 6} ${top - 24} ${glass} ${floor - 104}`}
        tip={[glass, floor - 98]}
        turn={92}
        show={at === 1}
        delay={1250}
      />
      <Arrow
        d={`M${glass} ${floor - 98}C${glass} ${top - 40} ${bowl} ${top - 40} ${bowl} ${floor - 78}`}
        tip={[bowl, floor - 72]}
        turn={90}
        show={at === 2}
        fill={ink.light}
        dashed
      />
      <Move
        to={[blender, wide ? 20 : 25]}
        scale={at === 2 ? 1.25 : 0.5}
        show={at === 2}
        delay={at === 2 ? 420 : 0}
        ease="pop"
      >
        <Sign kind="no" />
      </Move>
    </>
  )
}

const FIRST = 97
// Letters: a cinema where every letter has its own numbered seat.
function LettersScene({ at, wide }: SceneProps) {
  const word = "cat"
  const [perRow, gap, left, top, rowGap] = wide
    ? [13, 46, 44, 144, 58]
    : [7, 42, 34, 112, 43]
  const seat = (n: number): Point => [
    left + ((n - FIRST) % perRow) * gap,
    top + Math.floor((n - FIRST) / perRow) * rowGap,
  ]
  const middle = wide ? 320 : 160
  const screen = wide ? 240 : 212

  return (
    <>
      <rect
        width={wide ? 640 : 320}
        height={wide ? 240 : 272}
        fill={ink.deep}
      />
      <rect
        x={middle - screen / 2}
        y={8}
        width={screen}
        height={wide ? 44 : 36}
        rx={5}
        fill={ink.cream}
      />
      {[...word].map((letter, i) => (
        <g
          key={letter}
          transform={`translate(${middle + (i - 1) * (screen / 3)} ${wide ? 36 : 32})`}
        >
          <Label at={[-20, 0]} size={18} fill={ink.dark} mono>
            {letter}
          </Label>
          <Move to={[-8, 0]} show={at > i} delay={at === i + 1 ? 640 : 0}>
            <Label at={[0, 0]} size={17} fill={ink.dark} anchor="start" mono>
              {code(letter)}
            </Label>
          </Move>
        </g>
      ))}
      {Array.from({ length: 26 }, (_, i) => FIRST + i).map((n) => {
        const [x, y] = seat(n)
        const row = [...word].findIndex((c) => code(c) === n)
        const taken = row >= 0 && at > row
        return (
          <g key={n} transform={`translate(${x} ${y})`}>
            <rect
              x={-15}
              y={-18}
              width={30}
              height={24}
              rx={7}
              fill={ink.wall}
            />
            <rect
              x={-19}
              y={3}
              width={38}
              height={18}
              rx={5}
              fill={ink.shade}
            />
            <Label at={[0, 16.5]} size={12} fill={ink.light} mono>
              {n}
            </Label>
            <Move to={[0, 0]} show={taken} delay={at === row + 1 ? 560 : 0}>
              <rect
                x={-19}
                y={3}
                width={38}
                height={18}
                rx={5}
                fill={ink.sun}
              />
              <Label at={[0, 16.5]} size={12} fill={ink.dark} mono>
                {n}
              </Label>
            </Move>
          </g>
        )
      })}
      {[...word].map((letter, i) => {
        const start: Point = [middle + (i - 1) * 40, wide ? 98 : 84]
        const [x, y] = seat(code(letter))
        const end: Point = [x, y + 4]
        const now = at === i + 1
        return (
          <Move
            key={letter}
            to={at > i ? end : start}
            via={now ? hop(start, end, 30) : undefined}
            scale={at > i ? 0.82 : 1}
            ms={640}
          >
            <LetterBuddy letter={letter} fill={letterInk[i]} />
          </Move>
        )
      })}
    </>
  )
}

const WORDS = ["cat", "dog"]
const BOXES = 5
const STAGES = 5

// Build: a letter from the post hops along the boxes, one hop per number in its sum.
// After the last box it's back at the first, so the hops left over pick its box.
function BucketsScene({ at, wide }: SceneProps) {
  const t = useWords(words).buckets
  const wordAt = Math.floor(at / STAGES)
  const stage = at % STAGES
  const word = WORDS[wordAt]
  const sum = sumOf(word)
  const box = sum % BOXES
  const [w, h] = wide ? [640, 250] : [320, 264]
  const [left, gap, roof] = wide ? [120, 100, 184] : [38, 61, 194]
  const boxW = wide ? 84 : 54
  const boxX = (b: number) => left + b * gap
  const loop = wide ? 84 : 98
  const low = roof - (wide ? 58 : 62)
  const rounds = t.rounds(Math.floor(sum / BOXES), BOXES)
  const pill = rounds.length * 6.7 + 22
  // The hops that are left after the full rounds, one arc each.
  const arcs = Array.from({ length: box }, (_, i) => i)
  const landed = (k: string) =>
    WORDS.indexOf(k) < wordAt || (k === word && stage === 4)

  // Two quick rounds stand for all of them, then the hops that are left.
  const laps = Array.from({ length: 2 }, () => [
    ...arcsAlong(boxX, BOXES - 1, roof, 14),
    ...hop([boxX(BOXES - 1), roof], [boxX(0), roof], roof - loop - 14),
  ]).flat()
  const run = [...laps, ...arcsAlong(boxX, box, roof, 30)]

  return (
    <>
      <rect width={w} height={h} fill={ink.wall} />
      <rect y={roof} width={w} height={h - roof} fill={ink.cream} />
      <rect y={roof} width={w} height={4} fill={ink.edge} />
      {Array.from({ length: BOXES }, (_, b) => (
        <g key={b} transform={`translate(${boxX(b)} ${roof})`}>
          <rect
            x={-boxW / 2}
            y={8}
            width={boxW}
            height={38}
            rx={5}
            fill={ink.deep}
          />
          <Move
            to={[0, 0]}
            show={stage >= 3 && b === box}
            delay={stage === 3 ? 1900 : 0}
          >
            <rect
              x={-boxW / 2 - 2}
              y={6}
              width={boxW + 4}
              height={42}
              rx={7}
              fill="none"
              stroke={ink.coral}
              strokeWidth={4}
            />
          </Move>
          <Label at={[0, 62]} size={14} fill={ink.dark} mono>
            {b}
          </Label>
        </g>
      ))}

      <g key={`sum-${word}`}>
        {[...word].map((letter, i) => {
          const x = wide ? 176 + i * 58 : 28 + i * 47
          return (
            <Move
              key={letter}
              to={[x, stage >= 1 ? 42 : 52]}
              delay={stage === 1 ? i * 110 : 0}
              ease="pop"
            >
              <LetterBuddy letter={letter} fill={letterInk[i]} />
              <Move
                to={[0, 0]}
                show={stage >= 1}
                delay={stage === 1 ? i * 110 : 0}
              >
                <Label at={[0, 16]} size={13} fill={ink.light} mono>
                  {code(letter)}
                </Label>
              </Move>
              <Move
                to={[wide ? 29 : 23.5, 0]}
                show={stage >= 2}
                delay={stage === 2 ? i * 90 : 0}
              >
                <Label at={[0, 15.5]} size={14} fill={ink.light} mono>
                  {i < word.length - 1 ? "+" : "="}
                </Label>
              </Move>
            </Move>
          )
        })}
        <Move to={wide ? [404, 34] : [226, 36]}>
          <path d="M-54-24H86V26H-54L-60 20V-18Z" fill={ink.paper} />
          <Move to={[14, 9]} show={stage < 2}>
            <Label at={[0, 0]} size={24} fill={ink.dark}>
              ?
            </Label>
          </Move>
          <Move
            to={[14, stage >= 3 ? -4 : 7]}
            show={stage >= 2}
            delay={stage === 2 ? 320 : stage === 3 ? 1800 : 0}
          >
            <Label at={[0, 0]} size={17} fill={ink.dark}>
              {t.hops(sum)}
            </Label>
          </Move>
          <Move to={[0, 0]} show={stage >= 3} delay={stage === 3 ? 1900 : 0}>
            <Label at={[14, 16]} size={13} fill={ink.rust} mono>
              {sum} % {BOXES} = {box}
            </Label>
          </Move>
        </Move>
      </g>

      <Arrow
        d={`M${boxX(4) + 6} ${low + 28}C${boxX(4) + 6} ${loop - 16} ${boxX(0) - 6} ${loop - 16} ${boxX(0) - 6} ${low + 20}`}
        tip={[boxX(0) - 6, low + 27]}
        turn={90}
        show={stage === 3}
        delay={200}
        fill={ink.light}
        dashed
      />
      <Move
        to={[boxX(2), loop + (wide ? 3 : 1)]}
        show={stage === 3}
        delay={stage === 3 ? 200 : 0}
      >
        <rect
          x={-pill / 2}
          y={-13}
          width={pill}
          height={24}
          rx={12}
          fill={ink.light}
        />
        <Label at={[0, 4]} size={12.5} fill={ink.dark}>
          {rounds}
        </Label>
      </Move>
      {arcs.map((i) => (
        <Move
          key={`${word}-${i}`}
          to={[0, 0]}
          show={stage === 3}
          delay={stage === 3 ? 1450 + i * 130 : 0}
        >
          <path
            d={`M${boxX(i) + 5} ${roof - 6}Q${boxX(i) + gap / 2} ${roof - 62} ${boxX(i + 1) - (i === box - 1 ? 21 : 5)} ${roof - (i === box - 1 ? 24 : 8)}`}
            fill="none"
            stroke={ink.sun}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <circle cx={boxX(i) + gap / 2} cy={roof - 35} r={10} fill={ink.sun} />
          <Label
            at={[boxX(i) + gap / 2, roof - 30.5]}
            size={13}
            fill={ink.dark}
          >
            {i + 1}
          </Label>
        </Move>
      ))}

      {WORDS.map((k, i) => {
        const inBox = landed(k)
        const home = sumOf(k) % BOXES
        const now = i === wordAt
        const above = now && stage >= 3
        return (
          <Move
            key={k}
            to={
              inBox
                ? [boxX(home), roof + 44]
                : [boxX(above ? home : 0), roof + 2]
            }
            via={now && stage === 3 ? run : undefined}
            scale={inBox ? 0.74 : above ? 0.82 : 1}
            show={inBox || now}
            ms={now && stage === 3 ? 1900 : 450}
          >
            <PostLetter word={k} />
          </Move>
        )
      })}
    </>
  )
}

const arcsAlong = (
  boxX: (b: number) => number,
  hops: number,
  y: number,
  height: number
): Point[] =>
  Array.from({ length: hops }, (_, i) =>
    hop([boxX(i), y], [boxX(i + 1), y], height)
  ).flat()

// An envelope on legs, with the key as its name.
const PostLetter = ({ word }: { word: string }) => (
  <Paper w={48} h={34} face={[25, 0.85]}>
    <Label at={[0, -4]} size={14} fill={ink.dark} mono>
      {word}
    </Label>
  </Paper>
)

const PHONE = [320, 250] as const
const WIDE = [640, 240] as const

function Hashing({
  scene,
  text,
  narrow = PHONE,
  wide = WIDE,
}: {
  scene: (props: SceneProps) => ReactNode
  text: Parameters<typeof SceneFigure>[0]["text"]
  narrow?: readonly [number, number]
  wide?: readonly [number, number]
}) {
  return <SceneFigure scene={scene} text={text} narrow={narrow} wide={wide} />
}

export const Fingerprint = () => (
  <Hashing scene={WhatScene} text={useWords(words).fingerprint} />
)

export const Same = () => (
  <Hashing scene={SameScene} text={useWords(words).same} />
)

export function Change() {
  const t = useWords(words).change
  return (
    <Hashing
      scene={ChangeScene}
      text={{ ...t, captions: t.captions(MOVED) }}
      narrow={[320, 246]}
    />
  )
}

export const OneWay = () => (
  <Hashing scene={OneWayScene} text={useWords(words).oneWay} />
)

export const Letters = () => (
  <Hashing
    scene={LettersScene}
    text={useWords(words).letters}
    narrow={[320, 272]}
  />
)

export function Buckets() {
  const t = useWords(words).buckets
  const steps = WORDS.map((word, i) => {
    const sum = sumOf(word)
    const args = [word, sum, Math.floor(sum / BOXES), sum % BOXES] as const
    const numbers = [...word].map((c) => `${c} = ${code(c)}`).join(", ")
    return {
      captions: t.captions(...args),
      alt: t.alt(...args, numbers),
      actions: t.actions(WORDS[i + 1]),
    }
  })
  return (
    <Hashing
      scene={BucketsScene}
      text={{
        captions: steps.flatMap((s) => s.captions),
        actions: steps.flatMap((s) => s.actions),
        alt: steps.flatMap((s) => s.alt),
      }}
      narrow={[320, 264]}
      wide={[640, 250]}
    />
  )
}
