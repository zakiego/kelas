import { useEffect, useId, useMemo, useRef, useState } from "react"
import {
  ArchiveIcon,
  CheckIcon,
  CircleIcon,
  CopyIcon,
  DatabaseIcon,
  DoorOpenIcon,
  HeartPulseIcon,
  InboxIcon,
  MinusIcon,
  PlayIcon,
  PlusIcon,
  RotateCwIcon,
  ServerIcon,
  XIcon,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { useDraft } from "@/hooks/use-draft"
import { useLang, useUi, useWords } from "@/i18n"
import { LoadChart } from "./load-chart"
import { NoHints } from "./no-hints"
import { words } from "./load-words"
import { RunKeyTip, useRunKey } from "./run-key"
import { RichText } from "./snippet"
import type { LoadBlock } from "@/lessons/types"
import {
  KNOBS,
  meets,
  openDoors,
  PLAIN,
  partsOf,
  shownOf,
  type Design,
  type Knob,
  type Result,
  type World,
} from "@/lib/load-sim"
import { reduceMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

type Props = {
  block: LoadBlock
  draftKey?: string
  done?: boolean
  onDone: () => void
  onNext?: () => void
  // No hints and no answer, see FocusPlayer.
  solo?: boolean
}

// How long the minute in the chart takes. Long enough to see the line grow.
const PLAY = 1100

const ICONS: Partial<Record<Knob, LucideIcon>> = {
  retries: RotateCwIcon,
  limit: DoorOpenIcon,
  servers: ServerIcon,
  check: HeartPulseIcon,
  cache: ArchiveIcon,
  copies: CopyIcon,
  shards: DatabaseIcon,
  workers: InboxIcon,
}
// These say more about the part above them, so they stand under it without an icon.
const PART_OF: Partial<Record<Knob, Knob>> = {
  pause: "retries",
  together: "cache",
  own: "copies",
  key: "shards",
  asks: "shards",
}

// Saved as "servers=2 cache=60".
const write = (design: Design) =>
  Object.entries(design)
    .map(([knob, n]) => `${knob}=${n}`)
    .join(" ")
function read(text: string, { knobs, start }: LoadBlock): Design {
  const said = new Map(
    text.split(" ").map((s) => s.split("=") as [string, string])
  )
  return Object.fromEntries(
    Object.entries(knobs).map(([knob, values]) => {
      const n = Number(said.get(knob))
      return [knob, values.includes(n) ? n : valueOf(start, knob as Knob)]
    })
  )
}
const valueOf = (design: Design, knob: Knob) => design[knob] ?? PLAIN[knob]

// The learner changes a design, opens the doors and sees what happens to the people.
export function LoadStep({
  block,
  draftKey,
  done = false,
  onDone,
  onNext,
  solo,
}: Props) {
  const { world, start, knobs, goals, solution, hints, prompt } = block
  const ui = useUi()
  const t = useWords(words)
  const lang = useLang()
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const seen = useRef<HTMLDivElement>(null)
  const draft = useDraft({
    draftKey,
    done,
    root,
    // The numbers have the same room whatever they say, so nothing moves when they come
    // back a moment later.
    early: () => "0",
    restore: ({ text, wrongs: was = [] }) => {
      setMine(read(text, block))
      setWrongs(was)
    },
  })
  const [mine, setMine] = useState<Design>(() =>
    done ? solution : read(draft.first?.text ?? "", block)
  )
  // Each different design that didn't hold counts once.
  const [wrongs, setWrongs] = useState(draft.first?.wrongs ?? [])
  const [solved, setSolved] = useState(done)
  const [answer, setAnswer] = useState(false)
  const [run, setRun] = useState<{
    design: string
    result: Result
    n: number
  }>()
  const [playing, setPlaying] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  // A step that's already right shows what its design did.
  const first = useMemo(
    () =>
      done
        ? {
            design: write(solution),
            result: openDoors(world, { ...start, ...solution }),
            n: 0,
          }
        : undefined,
    []
  )
  const last = run ?? first
  const now = write(mine)
  // What's on screen is about the design as it is.
  const fresh = last?.design === now && !playing
  const design = { ...start, ...mine }

  const number = (n: number) =>
    new Intl.NumberFormat(lang === "id" ? "id-ID" : "en-US", {
      maximumFractionDigits: 1,
    }).format(n)

  const set = (knob: Knob, n: number) => {
    const next = { ...mine, [knob]: n }
    setMine(next)
    if (!solved) draft.save({ text: write(next), wrongs })
  }

  const finish = (result: Result) => {
    setPlaying(false)
    if (goals.every((goal) => meets(goal, result))) {
      setSolved(true)
      if (solved) return
      draft.drop()
      onDone()
    } else if (!solved && !wrongs.includes(now)) {
      const tried = [...wrongs, now]
      setWrongs(tried)
      draft.save({ text: now, wrongs: tried })
    }
  }

  const open = () => {
    if (playing) return
    const result = openDoors(world, design)
    setRun({ design: now, result, n: (run?.n ?? 0) + 1 })
    seen.current?.scrollIntoView({
      block: "nearest",
      behavior: reduceMotion() ? "instant" : "smooth",
    })
    if (reduceMotion()) return finish(result)
    setPlaying(true)
    timer.current = setTimeout(() => finish(result), PLAY)
  }
  useRunKey(() => {
    if (solved && fresh) onNext?.()
    else open()
  })

  const held = last ? goals.filter((goal) => meets(goal, last.result)) : []
  const counted = goals.some((goal) => goal.metric === "parts")
  // The parts in the order a request meets them. Servers and the database are always
  // there, also when they can't be changed.
  const rows = KNOBS.filter(
    (knob) => knobs[knob] || knob === "servers" || knob === "shards"
  )
  const busyOf = (knob: Knob) =>
    ({
      servers: last?.result.busy.servers,
      shards: last?.result.busy.db,
      copies: valueOf(design, "copies") ? last?.result.busy.copies : undefined,
      workers: valueOf(design, "workers")
        ? last?.result.busy.workers
        : undefined,
    })[knob as string]
  const about: Partial<Record<Knob, string>> = {
    servers: t.each(number(world.server)),
    cache: t.keeps,
    shards: t.eachDb(number(world.db)),
    workers: world.job
      ? t.eachWorker(number(world.server / world.job))
      : undefined,
  }

  return (
    <div
      ref={root}
      className="flex flex-col gap-5 split:grid split:grid-cols-2 split:items-start split:gap-x-10"
    >
      <div className="flex min-w-0 flex-col gap-4">
        <p>
          <RichText text={prompt} />
        </p>
        <div className="flex flex-col gap-3">
          <ul className="flex flex-col rounded-xl bg-card px-3 ring-1 ring-foreground/10">
            {rows.map((knob) => {
              const Icon = ICONS[knob]
              const values = knobs[knob]
              const value = valueOf(design, knob)
              const choice = t.choices[knob]
              const busy = fresh ? busyOf(knob) : undefined
              const hasBusy = [
                "servers",
                "shards",
                "copies",
                "workers",
              ].includes(knob)
              return (
                <li
                  key={knob}
                  className={cn(
                    "py-3",
                    !(PART_OF[knob] && knobs[PART_OF[knob]]) &&
                      "border-t border-foreground/8 first:border-t-0",
                    PART_OF[knob] && knobs[PART_OF[knob]] && "-mt-1 pl-8"
                  )}
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    {Icon && (
                      <Icon
                        aria-hidden="true"
                        className="size-5 shrink-0 text-foreground/70"
                        strokeWidth={1.75}
                      />
                    )}
                    <div className="min-w-0 flex-1 basis-24">
                      <p
                        id={`${id}-${knob}`}
                        className="text-sm leading-snug font-medium"
                      >
                        {knob === "shards" && !values
                          ? t.database
                          : t.names[knob]}
                      </p>
                      {about[knob] && (
                        <p className="text-xs text-muted-foreground">
                          {about[knob]}
                        </p>
                      )}
                    </div>
                    {!values ? (
                      <span className="w-10 text-center text-sm font-medium tabular-nums">
                        {value}
                      </span>
                    ) : choice ? (
                      <SegmentedControl
                        aria-labelledby={`${id}-${knob}`}
                        value={String(value)}
                        onValueChange={(v) => set(knob, Number(v))}
                        className="w-auto max-w-full"
                      >
                        {values.map((n) => (
                          <SegmentedControlItem key={n} value={String(n)}>
                            {choice[n]}
                          </SegmentedControlItem>
                        ))}
                      </SegmentedControl>
                    ) : (
                      <Stepper
                        name={t.names[knob]}
                        labelledBy={`${id}-${knob}`}
                        values={values}
                        value={value}
                        say={t.values[knob] ?? String}
                        less={t.less(t.names[knob])}
                        more={t.more(t.names[knob])}
                        onChange={(n) => set(knob, n)}
                      />
                    )}
                  </div>
                  {hasBusy && (
                    <Busy
                      share={busy}
                      say={
                        busy === undefined ? "" : t.busy(Math.round(busy * 100))
                      }
                    />
                  )}
                </li>
              )
            })}
          </ul>
          {counted && (
            <p className="min-h-[2lh] text-[0.8125rem] text-muted-foreground split:min-h-[1lh]">
              <span className="font-medium text-foreground">
                {t.parts.all(partsOf(design, world))}
              </span>
              {`: ${partNames(design, world, t).join(", ")}`}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <RunKeyTip on={!(solved && fresh)}>
              <Button
                className="h-9 bg-ok-strong px-3.5 text-white hover:bg-ok-strong/90"
                aria-disabled={playing}
                onClick={open}
              >
                <PlayIcon data-icon="inline-start" />
                {t.open}
              </Button>
            </RunKeyTip>
            <p className="text-xs text-muted-foreground">
              {t.sameCrowd(world.patience)}
            </p>
          </div>
        </div>
      </div>

      <div
        ref={seen}
        className="flex min-w-0 scroll-mt-4 scroll-mb-24 flex-col gap-4"
      >
        <ul className="flex flex-col gap-2 text-sm">
          {goals.map((goal) => {
            const got = fresh && last.result.metrics[goal.metric]
            const ok = fresh && meets(goal, last.result)
            const Icon = !fresh ? CircleIcon : ok ? CheckIcon : XIcon
            return (
              <li key={goal.metric} className="flex items-start gap-2">
                <Icon
                  aria-hidden="true"
                  strokeWidth={fresh ? 2.5 : 1.5}
                  className={cn(
                    "mt-0.5 size-4 shrink-0",
                    !fresh
                      ? "text-muted-foreground"
                      : ok
                        ? "text-ok"
                        : "text-bad"
                  )}
                />
                <span className="flex-1">
                  {t.goals[goal.metric](goal.most)}
                  <span className="sr-only">
                    , {!fresh ? t.notYet : ok ? t.holds : t.broken}
                  </span>
                </span>
                <span
                  className={cn(
                    "shrink-0 text-right font-medium whitespace-nowrap tabular-nums",
                    fresh && !ok && "text-bad"
                  )}
                >
                  {got !== false &&
                    t.got[goal.metric](
                      number(shownOf(goal.metric, got)),
                      goal.most
                    )}
                </span>
              </li>
            )
          })}
        </ul>
        <LoadChart
          world={world}
          jobs={!!knobs.workers || !!start.workers}
          turned={!!knobs.limit || !!start.limit}
          result={last?.result}
          run={last?.n ?? 0}
          play={playing ? PLAY : 0}
          old={!!last && last.design !== now}
        />
        <p className="sr-only" aria-live="polite">
          {fresh && run && t.result(held.length, goals.length)}
        </p>
        {!solved && wrongs.length > 0 && (
          <div
            className="flex flex-col items-start gap-2 text-[0.8125rem] text-muted-foreground"
            aria-live="polite"
          >
            {solo && <NoHints />}
            {hints.slice(0, solo ? 0 : wrongs.length).map((hint, i) => (
              <p key={i}>
                <span className="font-semibold text-foreground">
                  {ui.write.hint(i + 1)}
                </span>{" "}
                {hint}
              </p>
            ))}
            {!solo &&
              wrongs.length > hints.length &&
              (answer ? (
                <p>
                  <span className="font-semibold text-foreground">
                    {t.oneWay}:
                  </span>{" "}
                  {Object.entries(solution)
                    .map(([key, n]) => {
                      const knob = key as Knob
                      const said =
                        t.choices[knob]?.[n] ?? t.values[knob]?.(n) ?? n
                      return `${t.names[knob]} ${said}`
                    })
                    .join(", ")}
                </p>
              ) : (
                <Button variant="ghost" onClick={() => setAnswer(true)}>
                  {ui.common.showAnswer}
                </Button>
              ))}
          </div>
        )}
      </div>
      {draft.early}
    </div>
  )
}

function Stepper({
  name,
  labelledBy,
  values,
  value,
  say,
  less,
  more,
  onChange,
}: {
  name: string
  labelledBy: string
  values: readonly number[]
  value: number
  say: (n: number) => string
  less: string
  more: string
  onChange: (n: number) => void
}) {
  const at = values.indexOf(value)
  const go = (by: number) => {
    const next = values.at(at + by)
    if (at + by >= 0 && next !== undefined) onChange(next)
  }
  const size = "relative size-8 pointer-coarse:size-10"
  return (
    <div
      role="group"
      aria-labelledby={labelledBy}
      className="flex items-center gap-1"
    >
      <Button
        variant="outline"
        size="icon"
        aria-label={less}
        aria-disabled={at <= 0}
        onClick={() => go(-1)}
        className={cn(size, "aria-disabled:opacity-40")}
      >
        <MinusIcon />
      </Button>
      {/* The widest one gives it its room, so the buttons stay under the finger. */}
      <span className="grid min-w-8 text-center text-sm font-medium tabular-nums">
        <span className="[grid-area:1/1]" aria-live="polite">
          <span className="sr-only">{name}: </span>
          {say(value)}
        </span>
        {values.map((n) => (
          <span
            key={n}
            aria-hidden="true"
            className="invisible px-1 [grid-area:1/1]"
          >
            {say(n)}
          </span>
        ))}
      </span>
      <Button
        variant="outline"
        size="icon"
        aria-label={more}
        aria-disabled={at >= values.length - 1}
        onClick={() => go(1)}
        className={cn(size, "aria-disabled:opacity-40")}
      >
        <PlusIcon />
      </Button>
    </div>
  )
}

// How full a part was at its worst. Its place is there before the first run.
const Busy = ({ share, say }: { share?: number; say: string }) => (
  <div className="mt-2 flex items-center gap-2">
    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/8">
      <div
        className={cn(
          "h-full origin-left rounded-full transition-transform duration-300 ease-[cubic-bezier(.23,1,.32,1)] motion-reduce:transition-none",
          (share ?? 0) > 0.99 ? "bg-bad" : "bg-foreground/55"
        )}
        style={{ transform: `scaleX(${share ?? 0})` }}
      />
    </div>
    <p className="min-h-[1lh] w-[4.75rem] text-right text-xs text-muted-foreground tabular-nums">
      {say}
    </p>
  </div>
)

function partNames(
  design: Design,
  { files }: World,
  { parts: t }: (typeof words)["en"]
) {
  const d = { ...PLAIN, ...design }
  return [
    t.servers(d.servers),
    d.servers > 1 && t.balancer,
    d.cache && t.cache,
    t.databases(d.shards),
    d.copies && t.copies(d.copies),
    files && t.files,
    d.workers && t.queue,
    d.workers && t.workers(d.workers),
  ].filter(Boolean)
}
