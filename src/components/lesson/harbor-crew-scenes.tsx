import type { ReactNode } from "react"
import { useWords } from "@/i18n"
import { words } from "./figures/words/harbor-crew"
import {
  Board,
  Crate,
  Harbor,
  ink,
  Pelican,
  Strip,
  type Mood,
} from "./harbor-world"
import { ANA, BUDI, Person } from "./program-world"
import {
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

// The harbor scenes of Go Advanced, about working at the same time: two at one
// blackboard, a crate over the gap, and a horn that tells everyone to stop.

// What someone has in mind, above the cap.
const Thought = ({ x, children }: { x: number; children: ReactNode }) => (
  <g transform={`translate(${x} -112)`}>
    <circle cx={0} cy={22} r={3} fill={ink.paper} />
    <rect
      x={-24}
      y={-17}
      width={48}
      height={33}
      rx={14}
      fill={ink.paper}
      stroke={ink.dark}
      strokeWidth={1.5}
    />
    <Label at={[0, 6]} size={18} fill={ink.dark} mono>
      {children}
    </Label>
  </g>
)

// --- Two at one blackboard ---

function ChalkScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 300] : [340, 410]
  const quay = wide ? 176 : 206
  const floor = wide ? 262 : 318
  const mid = w / 2
  const board: Point = [mid, wide ? 118 : 122]
  const gap = wide ? 150 : 112
  const number = [7, 7, 8, 8, 7, 8, 9][at]
  const locked = at > 3
  // Who's at the board, and what both of them think.
  const thinks: [string?, string?] = [
    [undefined, undefined],
    ["7", "7"],
    ["8", "8"],
    [undefined, undefined],
    ["7", undefined],
    [undefined, "8"],
    [undefined, undefined],
  ][at] as [string?, string?]
  const chalk = [2, 2, 2, 2, 0, 1, 1][at]
  const Chalk = () => (
    <g transform="rotate(-24)">
      <rect
        x={-3.5}
        y={-2}
        width={7}
        height={19}
        rx={2}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={1.6}
      />
    </g>
  )
  const near = (i: number) =>
    locked ? (chalk === i ? gap - 22 : gap + 14) : gap
  const moods: [Mood, Mood] =
    at === 3 ? ["oh", "oh"] : at === 6 ? ["happy", "happy"] : ["calm", "calm"]

  return (
    <>
      <Harbor w={w} h={h} quay={quay} ship={wide ? 0.9 : 0.86} />
      <g transform={`translate(${board.join()})`}>
        <path
          d="M-34 34L-46 142M34 34L46 142"
          stroke={ink.plank}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <rect
          x={-62}
          y={-48}
          width={124}
          height={92}
          rx={5}
          fill={ink.night}
          stroke={ink.plank}
          strokeWidth={7}
        />
        <Label at={[0, -22]} size={13} fill={ink.sky} mono>
          visitors
        </Label>
        <Label at={[0, 26]} size={42} fill={ink.paper} mono>
          {number}
        </Label>
      </g>
      {[0, 1].map((i) => (
        <Move key={i} to={[mid + (i ? near(1) : -near(0)), floor]} ms={500}>
          <Pelican
            cap={i ? ink.gold : ink.red}
            left={i === 1}
            mood={moods[i]}
            holds={!locked || chalk === i ? <Chalk /> : undefined}
            thinks={
              thinks[i] ? (
                <Thought x={i ? 10 : -10}>{thinks[i]}</Thought>
              ) : undefined
            }
          />
        </Move>
      ))}
      {/* The two who came in after the 7. */}
      {[ANA, BUDI].map((look, i) => (
        <Move
          key={i}
          to={
            wide
              ? [at > 0 ? 34 + i * 36 : -30, floor + 14]
              : [at > 0 ? mid - 22 + i * 44 : -30, h - 14]
          }
          ms={600}
        >
          <g transform="scale(.62)">
            <Person
              look={look}
              mood={at === 3 ? "sad" : at === 6 ? "happy" : "calm"}
              eyes={0.6}
            />
          </g>
        </Move>
      ))}
      <Move to={wide ? [w - 100, 40] : [w / 2, 34]} show={at === 3}>
        <Strip w={150} size={15} lines={["7 + 2 != 8"]} />
      </Move>
      <Move to={wide ? [w - 100, 40] : [w / 2, 34]} show={locked} delay={200}>
        <Strip
          w={150}
          size={15}
          lines={[at < 5 ? "mu.Lock()" : at < 6 ? "mu.Unlock()" : "7 + 2 == 9"]}
        />
      </Move>
    </>
  )
}

// --- Over the gap ---

function GapScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 290] : [340, 350]
  const deck = wide ? 188 : 214
  const left = wide ? 252 : 136
  const right = wide ? 372 : 204
  // Close enough for both to hold the crate.
  const meet = wide ? 26 : 52
  const over = at === 1 || at === 4
  const givers: Point[] = [
    [left - 62, deck],
    [left - meet, deck],
    [left - (wide ? 120 : 88), deck],
    [left - (wide ? 150 : 62), deck],
    [left - meet, deck],
  ]
  const giver = givers[at]
  const takers: Point[] = [
    [w + 100, deck],
    [right + meet, deck],
    [right + (wide ? 160 : 44), deck],
    [right + 62, deck],
    [right + meet, deck],
  ]
  const taker = takers[at]
  const crate = (n: number) => (
    <g transform="translate(0 17)">
      <Crate name={n} size={17} />
    </g>
  )
  const waits = (who: "giver" | "taker") =>
    (who === "giver" && at === 0) || (who === "taker" && at === 3)
  const Clock = () => (
    <g transform="translate(-14 -112)">
      <circle r={17} fill={ink.paper} stroke={ink.dark} strokeWidth={2} />
      <path
        d="M0-10V0L7 5"
        fill="none"
        stroke={ink.dark}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
  return (
    <>
      <Harbor w={w} h={h} quay={deck + 60} ship={0.5} sun={-1} />
      <rect y={deck - 10} width={w} height={h - deck + 10} fill={ink.sea} />
      <path
        d={`M${left + 14} ${deck + 44}q8-6 16 0t16 0M${left + 30} ${deck + 72}q8-6 16 0t16 0`}
        fill="none"
        stroke={ink.wave}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      {/* The ship on the left, the quay on the right. */}
      <path
        d={`M0 ${deck}H${left}L${left - 26} ${h}H0Z`}
        fill={ink.red}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <path
        d={`M0 ${deck}H${left}L${left - 4} ${deck + 15}H0Z`}
        fill={ink.paper}
      />
      <rect
        x={right}
        y={deck}
        width={w - right}
        height={h - deck}
        fill={ink.quay}
      />
      <rect x={right - 4} y={deck} width={w} height={10} fill={ink.edge} />
      <Move to={giver} ms={600}>
        <Pelican
          cap={ink.red}
          left={at === 3}
          holds={at === 0 ? crate(7) : undefined}
          mood={at === 1 || at === 4 ? "happy" : "calm"}
          thinks={waits("giver") ? <Clock /> : undefined}
        />
      </Move>
      <Move to={taker} ms={700}>
        <Pelican
          cap={ink.blue}
          left={at !== 2}
          holds={at === 2 ? crate(7) : undefined}
          mood={at === 1 || at === 4 ? "happy" : "calm"}
          thinks={waits("taker") ? <Clock /> : undefined}
        />
      </Move>
      {/* For a moment both of them have it. */}
      <Move to={[(left + right) / 2, deck - 34]} show={over} ms={200}>
        <path
          d="M-28-14L-12-16M28-14L12-16"
          stroke={ink.dark}
          strokeWidth={2.2}
        />
        <Crate name={at === 4 ? 8 : 7} size={17} />
      </Move>
      {/* Which side of the code is at the gap. */}
      <Move
        to={[Math.min(giver[0], left - 66), deck + 36]}
        show={at !== 2 && at !== 3}
        ms={300}
      >
        <Board w={92}>ch &lt;- {at === 4 ? 8 : 7}</Board>
      </Move>
      <Move to={[taker[0], deck + 36]} show={at !== 0 && at !== 2} ms={300}>
        <Board w={66}>&lt;-ch</Board>
      </Move>
    </>
  )
}

// --- The horn over the harbor ---

const SHOPS = ["north", "south", "harbor"]

function HornScene({ at, wide }: SceneProps) {
  const [w, h] = wide ? [640, 310] : [340, 450]
  const quay = wide ? 150 : 150
  const horn = at > 1
  const tower: Point = wide ? [82, 238] : [46, 222]
  const place = (i: number): Point =>
    wide
      ? [230 + i * 126, 250]
      : ([
          [160, 250],
          [250, 362],
          [84, 412],
        ][i] as [number, number])
  const win: Point = wide ? [w - 78, 58] : [w - 74, 58]
  // The last one has something on its ears.
  const deaf = 2
  return (
    <>
      <Harbor w={w} h={h} quay={quay} ship={0.6} />
      {/* The visitor and the page. Once it's closed, both are gone. */}
      <g transform={`translate(${win.join()})`}>
        <rect
          x={-62}
          y={-44}
          width={124}
          height={82}
          rx={7}
          fill={at === 0 ? ink.paper : "none"}
          stroke={ink.dark}
          strokeWidth={2}
          strokeDasharray={at === 0 ? undefined : "5 6"}
          opacity={at === 0 ? 1 : 0.7}
        />
        <Move to={[0, -3]} show={at > 0} delay={300} ms={200}>
          <path
            d="M-16-16L16 16M16-16L-16 16"
            stroke={ink.red}
            strokeWidth={7}
            strokeLinecap="round"
          />
        </Move>
        <Move to={[0, 0]} show={at === 0} ms={200}>
          <path d="M-62-25H62" stroke={ink.dark} strokeWidth={2} />
          <circle cx={-51} cy={-35} r={3.2} fill={ink.red} />
          <circle cx={-41} cy={-35} r={3.2} fill={ink.gold} />
          <Label at={[0, 2]} size={15} fill={ink.dark} mono>
            tea: $...
          </Label>
          <path
            d="M-36 20H36"
            stroke={ink.gray}
            strokeWidth={7}
            strokeLinecap="round"
          />
          <path
            d="M-36 20H-8"
            stroke={ink.blue}
            strokeWidth={7}
            strokeLinecap="round"
          />
        </Move>
      </g>
      <Move
        to={[at === 0 ? w - (wide ? 38 : 24) : w + 50, quay + (wide ? 62 : 48)]}
        ms={900}
      >
        <g transform="scale(.8)">
          <Person look={ANA} eyes={-0.4} />
        </g>
      </Move>
      {/* The sound reaches everyone. */}
      <g
        style={{ opacity: horn ? 1 : 0, transition: "opacity 300ms" }}
        fill="none"
        stroke={ink.red}
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeDasharray="1 11"
      >
        {(wide ? [130, 250, 380, 505] : [90, 170, 250]).map((r) => (
          <circle key={r} cx={tower[0] + 10} cy={tower[1] - 118} r={r} />
        ))}
      </g>
      <g transform={`translate(${tower.join()})`}>
        <path
          d="M-20 0L-12-108H12L20 0Z"
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <path d="M-17-38H17L15-64H-15Z" fill={ink.red} />
        <g transform="translate(0 -120)">
          <path
            d="M-14-10H4L32-24V22L4 8H-14Z"
            fill={ink.gold}
            stroke={ink.dark}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <g
            style={{ opacity: horn ? 1 : 0, transition: "opacity 200ms" }}
            fill="none"
            stroke={ink.red}
            strokeWidth={4}
            strokeLinecap="round"
          >
            <path d="M42-16Q52-1 42 14M53-24Q68-1 53 22M64-32Q84-1 64 30" />
          </g>
        </g>
        <g transform="translate(0 18)">
          <Board w={48}>ctx</Board>
        </g>
      </g>
      {SHOPS.map((shop, i) => {
        const [x, y] = place(i)
        const done = at > 2 && i !== deaf
        return (
          <Move
            key={shop}
            to={done ? [x - (wide ? 18 : 8), y] : [x, y]}
            ms={500}
          >
            <Pelican
              cap={[ink.blue, ink.gold, ink.red][i]}
              mood={at === 2 && i !== deaf ? "oh" : done ? "happy" : "calm"}
              left={done}
              thinks={
                <>
                  {i === deaf && (
                    <g transform="translate(12 -68)">
                      <path
                        d="M-11 2C-14-18 14-18 11 2"
                        fill="none"
                        stroke={ink.dark}
                        strokeWidth={4}
                      />
                      <circle cx={-1} cy={3} r={8} fill={ink.dark} />
                      <circle cx={-1} cy={3} r={3.4} fill={ink.gray} />
                    </g>
                  )}
                  {/* Still asking the shop. */}
                  <Move to={[62, -84]} show={!done} ms={200}>
                    <path d="M-10 10L-20 24 2 13Z" fill={ink.paper} />
                    <rect
                      x={-26}
                      y={-14}
                      width={52}
                      height={27}
                      rx={9}
                      fill={ink.paper}
                    />
                    <Label at={[0, 5]} size={15} fill={ink.dark}>
                      tea?
                    </Label>
                  </Move>
                </>
              }
            />
            <g transform="translate(0 19)">
              <Board
                w={72}
                fill={
                  done ? ink.gray : i === deaf && at > 2 ? ink.red : ink.dark
                }
              >
                {shop}
              </Board>
            </g>
          </Move>
        )
      })}
    </>
  )
}

export function ChalkFigure() {
  return (
    <SceneFigure
      scene={ChalkScene}
      narrow={[340, 410]}
      wide={[640, 300]}
      text={useWords(words).chalk}
    />
  )
}
export function GapFigure() {
  return (
    <SceneFigure
      scene={GapScene}
      narrow={[340, 350]}
      wide={[640, 290]}
      text={useWords(words).gap}
    />
  )
}
export function HornFigure() {
  return (
    <SceneFigure
      scene={HornScene}
      narrow={[340, 450]}
      wide={[640, 310]}
      text={useWords(words).horn}
    />
  )
}
