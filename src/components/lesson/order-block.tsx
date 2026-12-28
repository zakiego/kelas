import {
  type CSSProperties,
  type KeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  GripVerticalIcon,
  XIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useDraft } from "@/hooks/use-draft"
import { useDrag } from "@/hooks/use-drag"
import { useUi } from "@/i18n"
import type { OrderBlock as Block } from "@/lessons/types"
import { faultText, type Fault } from "@/lib/fault"
import { git } from "@/lib/git-steps"
import { reduceMotion, useFlip } from "@/lib/motion"
import {
  LINE,
  moved,
  partsOf,
  play,
  programOf,
  readOrder,
  startOf,
  usedIn,
  writeOrder,
  type Played,
} from "@/lib/order"
import { recover } from "@/lib/release"
import { runScript } from "@/lib/run-code"
import { cn } from "@/lib/utils"
import { HUES, TINT } from "./hues"
import { NoHints } from "./no-hints"
import { RunKeyTip, useRunKey } from "./run-key"
import { RichText } from "./snippet"

type Props = {
  block: Block
  draftKey?: string
  done?: boolean
  onDone: () => void
  onNext?: () => void
  // Never says what's wrong, see FocusPlayer.
  solo?: boolean
}

const HINT_AT = 2
// One step of the run, and never more than this for all of them.
const TICK_MS = 340
const MOST_MS = 2000
// A key that's pressed twice doesn't skip the result.
const SEE_RESULT = 500
// How far next to the list a card can be let go and still land in it.
const ROOM = 60
// What the bar and the arrows above it cover at the bottom of the screen.
const UNDER = 150

// What the last run did.
type Result = Played & {
  order: string
  // What a program printed, or what Git said, with every command.
  prints?: { logs: string[]; error?: Fault }
  want?: string[]
  says?: { typed: string; lines: string[] }[]
}

// The learner puts steps or lines of code in order and runs them. The cards stand on one
// line from top to bottom, and a run follows it: a check for every card that works, and
// at the first one that doesn't, what goes wrong there.
export function OrderBlock({ block, draftKey, done = false, ...props }: Props) {
  const { onDone, onNext, solo } = props
  const { pieces, actors, run } = block
  const ui = useUi()
  const t = ui.order
  const id = useId()
  const parts = partsOf(block)
  const solution = [
    ...pieces.keys(),
    ...(block.extra ? [LINE] : []),
    ...(block.extra ?? []).map((_, i) => pieces.length + i),
  ]

  const root = useRef<HTMLDivElement>(null)
  const draft = useDraft({
    draftKey,
    done,
    root,
    // The cards would have to change places before React is here.
    early: () => "0",
    restore: ({ text, wrongs: was = [] }) => {
      const old = readOrder(text, block)
      if (!old) return
      setOrder(old)
      setWrongs(was)
    },
  })
  const [order, setOrder] = useState<number[]>(() =>
    done
      ? solution
      : ((draft.first && readOrder(draft.first.text, block)) ?? startOf(block))
  )
  const [wrongs, setWrongs] = useState(draft.first?.wrongs ?? [])
  const [held, setHeld] = useState<number>()
  const [solved, setSolved] = useState(done)
  const [result, setResult] = useState<Result>()
  // How many cards the run has passed. All of them once it's over.
  const [passed, setPassed] = useState(done ? pieces.length : 0)
  const [running, setRunning] = useState(false)
  const [said, setSaid] = useState({ n: 0, text: "" })
  const say = (text: string) => setSaid((was) => ({ n: was.n + 1, text }))
  const finished = useRef(0)
  const locked = solved || running

  const { ref: list, snapshot } = useFlip<HTMLUListElement>(250)

  const change = (next: number[]) => {
    if (writeOrder(next) === writeOrder(order)) return
    setOrder(next)
    setResult(undefined)
    setPassed(0)
    draft.save({ text: writeOrder(next), wrongs })
  }

  const placeOf = (next: number[], piece: number) => {
    const used = usedIn(next)
    const at = used.indexOf(piece)
    return at < 0 ? t.unused : t.place(at + 1, used.length)
  }
  const nameOf = (piece: number) => parts[piece].text.replaceAll("`", "")

  const move = (piece: number, by: 1 | -1) => {
    const from = order.indexOf(piece)
    const to = from + by
    if (locked || to < 0 || to >= order.length) return
    const next = moved(order, from, to)
    snapshot()
    change(next)
    stepped.current = piece
    say(t.moved(nameOf(piece), placeOf(next, piece)))
  }
  // A card that's moved with the arrows or the keys stays in view.
  const stepped = useRef<number>(undefined)
  useEffect(() => {
    if (stepped.current === undefined) return
    const row = list.current?.querySelector<HTMLElement>(
      `[data-flip="${stepped.current}"]`
    )
    stepped.current = undefined
    if (!row) return
    // Where it's going, because it's still sliding there.
    const top = list.current!.getBoundingClientRect().top + row.offsetTop
    const low = top + row.offsetHeight - (window.innerHeight - UNDER)
    const by = low > 0 ? low : Math.min(0, top - 16)
    if (by)
      window.scrollBy({
        top: by,
        behavior: reduceMotion() ? "instant" : "smooth",
      })
  }, [order])

  // Where every row is when nothing moves, so the others can make room.
  const rows = () =>
    [...(list.current?.children ?? [])].map((row) => {
      const { offsetTop: top, offsetHeight: height } = row as HTMLElement
      return { top, height }
    })
  const { drag, grab } = useDrag<number>({
    scrollIn: () => list.current,
    spotAt: (x, y, piece) => {
      const box = list.current?.getBoundingClientRect()
      if (!box || x < box.left - ROOM || x > box.right + ROOM) return null
      if (y < box.top - ROOM || y > box.bottom + ROOM) return null
      const at = rows().findIndex((r) => y - box.top < r.top + r.height + 4)
      if (at < 0) return order.length - 1
      // The end of the program stands above the line, so it's still part of the program.
      const head = list.current!.querySelector("[data-line]")
      const above = head && y < head.getBoundingClientRect().top
      return order[at] === LINE && above && order.indexOf(piece) < at
        ? at - 1
        : at
    },
    onDrop: (piece, to) => {
      const next = moved(order, order.indexOf(piece), to)
      change(next)
      say(t.moved(nameOf(piece), placeOf(next, piece)))
    },
  })
  const from = drag ? order.indexOf(drag.id) : -1
  const to = drag?.over ?? from
  const shift = (row: number) => {
    if (!drag || row === from) return undefined
    const moves = row > from && row <= to ? -1 : row < from && row >= to ? 1 : 0
    if (!moves) return undefined
    const { height } = rows()[from]
    return `translateY(${moves * (height + 8)}px)`
  }

  // --- The run ---

  const start = async () => {
    const key = writeOrder(order)
    if (locked) return
    setHeld(undefined)
    setRunning(true)
    setPassed(0)
    setResult(undefined)
    const played = play(block, order)
    const next: Result = { ...played, order: key }
    if (run?.lang === "js") {
      try {
        // One after the other, because they share a worker.
        const right = await runScript(programOf(block, solution), "js")
        const mine = await runScript(programOf(block, order), "js")
        next.prints = { logs: mine.logs, error: mine.error }
        next.want = right.logs
        next.right =
          !mine.error && mine.logs.join("\n") === right.logs.join("\n")
        // What it prints decides, so an order nobody thought of can be right too.
        next.works = next.right ? usedIn(order).length : 0
        // A line that doesn't belong says why. The rest shows in what it prints.
        next.stops = next.right
          ? undefined
          : usedIn(order).find((i) => i >= pieces.length)
        if (next.stops !== undefined) next.prints = undefined
      } catch {
        setRunning(false)
        void recover({ onlyIfNew: true })
        return
      }
    }
    if (run?.lang === "git") {
      // Up to the one that goes wrong. After it, Git only trips over what's missing.
      const upTo = next.right ? undefined : next.works + 1
      const commands = usedIn(order)
        .slice(0, upTo)
        .map((i) => parts[i].text)
      next.says = git()!.transcript(run.setup, commands.join("\n"))
    }
    // A checkpoint without its lessons doesn't show how far it came.
    if (!reduceMotion() && !(solo && !next.right))
      for (let i = 1; i <= next.works; i++) {
        await new Promise((r) =>
          setTimeout(r, Math.min(TICK_MS, MOST_MS / next.works))
        )
        setPassed(i)
      }
    if (!(solo && !next.right)) setPassed(next.works)
    setRunning(false)
    setResult(next)
    finished.current = performance.now()
    if (next.right) {
      setSolved(true)
      say(t.works)
      draft.drop()
      onDone()
      return
    }
    say(
      solo
        ? t.notYet
        : next.stops === undefined
          ? run?.lang === "js"
            ? t.notYet
            : t.missing
          : `${nameOf(next.stops)}: ${reasonOf(next.stops)}`
    )
    const tried = wrongs.includes(key) ? wrongs : [...wrongs, key]
    setWrongs(tried)
    draft.save({ text: key, wrongs: tried })
  }

  const reasonOf = (piece: number) =>
    piece < pieces.length
      ? (pieces[piece].early ?? t.fails)
      : block.extra![piece - pieces.length].why

  useRunKey((e) => {
    if (!solved) void start()
    else if (e.timeStamp - finished.current > SEE_RESULT) onNext?.()
  })

  // The answer can be under the bar on a phone.
  const outcome = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!result) return
    const failed = root.current?.querySelector("[data-fails]")
    ;(failed ?? outcome.current)?.scrollIntoView({
      block: "nearest",
      behavior: reduceMotion() ? "instant" : "smooth",
    })
  }, [result])

  const keys = (piece: number) => (e: KeyboardEvent) => {
    if (held !== piece) return
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault()
      move(piece, e.key === "ArrowUp" ? -1 : 1)
    } else if (e.key === "Escape") {
      // Used up here, so it doesn't also close the tutor.
      e.preventDefault()
      e.stopPropagation()
      setHeld(undefined)
    }
  }

  const code = !!run
  const line = order.indexOf(LINE)
  const isUsed = (row: number) => line < 0 || row < line
  // The numbers count along while a card is still held.
  const ahead = usedIn(drag ? moved(order, from, to) : order)
  const fails = !solo && result && !result.right ? result.stops : undefined
  const n = actors?.length ?? 0
  const ending = run?.lang === "js" && run.after && <Given code={run.after} />

  return (
    <div
      ref={root}
      role="group"
      aria-labelledby={`${id}-task`}
      className="flex flex-col gap-3"
    >
      <p id={`${id}-task`} className="font-medium">
        <RichText text={block.prompt} />
      </p>
      {!solved && (
        <p className="text-[0.8125rem] text-muted-foreground">
          {t.how}
          {block.extra && `. ${t.howUnused}`}
        </p>
      )}
      {run?.lang === "js" && run.before && <Given code={run.before} />}
      <ul ref={list} className="relative flex flex-col gap-2">
        {order.map((piece, row) => {
          const style = {
            transform: shift(row),
            // Only while something is dragged. Once it lands, the rows are really there.
            transition: drag
              ? "transform 200ms cubic-bezier(.23,1,.32,1)"
              : undefined,
          }
          if (piece === LINE)
            return (
              <li
                key="line"
                data-flip="line"
                style={style}
                className="flex flex-col gap-3 pb-1 text-xs text-muted-foreground"
              >
                {ending}
                <div data-line className="flex items-center gap-3 pt-1">
                  <span className="font-semibold text-foreground">
                    {t.unused}
                  </span>
                  {row === order.length - 1 && !solved && (
                    <span>{t.unusedHow}</span>
                  )}
                  <span className="h-0 flex-1 border-t-2 border-dashed border-border" />
                </div>
              </li>
            )
          const part = parts[piece]
          const used = isUsed(row)
          const works = used && row < passed
          const wrong = piece === fails
          const up = piece === held
          const text = (
            <span className="min-w-0 flex-1">
              {actors && part.who !== undefined && (
                <span className="block text-xs font-medium text-muted-foreground">
                  {actors[part.who]}
                </span>
              )}
              {code ? (
                <code className="font-mono code-text [overflow-wrap:anywhere] whitespace-pre-wrap">
                  {part.text}
                </code>
              ) : (
                <RichText text={part.text} />
              )}
              <span className="sr-only">
                {`, ${placeOf(order, piece)}${works ? `, ${t.fine}` : wrong ? `, ${t.fails}` : up ? `, ${t.raised}` : ""}`}
              </span>
            </span>
          )
          return (
            <li
              key={piece}
              data-flip={piece}
              data-drag={drag?.id === piece || undefined}
              data-fails={wrong || undefined}
              style={style}
              {...(!locked && grab(piece))}
              className={cn(
                "group/row relative flex scroll-mt-4 scroll-mb-36 gap-3 data-drag:z-20",
                !locked &&
                  "touch-pan-y select-none [-webkit-touch-callout:none]"
              )}
            >
              {/* The line the run follows. */}
              <span
                aria-hidden="true"
                className="relative flex w-7 shrink-0 justify-center"
              >
                {used && row < (line < 0 ? order.length : line) - 1 && (
                  <span
                    className={cn(
                      "absolute top-2.5 -bottom-5 w-0.5 bg-border transition-colors duration-200 group-data-drag/row:opacity-0",
                      row < passed - 1 && "bg-ok"
                    )}
                  />
                )}
                {ahead.includes(piece) && (
                  <span
                    className={cn(
                      "relative mt-2 grid size-7 place-items-center rounded-full border-2 border-border bg-background text-xs font-semibold tabular-nums transition-[background-color,border-color,color] duration-200",
                      works && "border-ok bg-ok text-white",
                      wrong && "border-bad bg-bad text-white"
                    )}
                  >
                    {works ? (
                      <CheckIcon className="size-4" strokeWidth={3} />
                    ) : wrong ? (
                      <XIcon className="size-4" strokeWidth={3} />
                    ) : (
                      ahead.indexOf(piece) + 1
                    )}
                  </span>
                )}
              </span>
              <div
                style={
                  part.who === undefined || code
                    ? undefined
                    : ({
                        "--hue": HUES[part.who % HUES.length],
                        "--lane": n > 1 ? part.who / (n - 1) : 0,
                      } as CSSProperties)
                }
                className={cn(
                  "min-w-0 flex-1",
                  actors && "[--fit:88%] sm:[--fit:72%]"
                )}
              >
                <div
                  className={cn(
                    "rounded-xl border-2 bg-card text-sm transition-[box-shadow,border-color,scale] duration-200",
                    // Who does it also shows in where the card stands.
                    actors &&
                      "ml-[calc(var(--lane,0)*(100%-var(--fit)))] w-(--fit)",
                    part.who !== undefined && !code ? TINT : "border-border",
                    !used && "border-dashed opacity-80",
                    !locked && "cursor-grab",
                    up &&
                      "border-foreground/60 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_16px_-4px_rgb(0_0_0/0.16)]",
                    wrong && "border-bad",
                    "group-data-drag/row:scale-[1.02] group-data-drag/row:cursor-grabbing group-data-drag/row:border-foreground/60 group-data-drag/row:shadow-[0_2px_4px_rgb(0_0_0/0.08),0_14px_28px_-6px_rgb(0_0_0/0.28)]"
                  )}
                >
                  {locked ? (
                    <p className="flex min-h-10 items-center px-3 py-2 leading-snug">
                      {text}
                    </p>
                  ) : (
                    <div className="flex items-stretch">
                      <Button
                        variant="ghost"
                        aria-pressed={up}
                        onClick={() => setHeld(up ? undefined : piece)}
                        onKeyDown={keys(piece)}
                        className="touch-[inherit] h-auto min-h-10 min-w-0 flex-1 cursor-[inherit] justify-start gap-1.5 rounded-[inherit] py-2 pr-2 pl-0 text-left leading-snug font-normal whitespace-normal hover:bg-transparent active:not-aria-[haspopup]:translate-y-0"
                      >
                        <span
                          data-grip
                          aria-hidden="true"
                          className="-my-2 flex w-8 shrink-0 touch-none items-center justify-end self-stretch text-muted-foreground/70 transition-colors duration-150 group-data-drag/row:text-foreground [@media(hover:hover)]:group-hover/row:text-foreground"
                        >
                          <GripVerticalIcon className="size-4" />
                        </span>
                        {text}
                      </Button>
                    </div>
                  )}
                  {wrong && (
                    <p className="animate-rise rounded-b-[inherit] border-t border-bad/30 bg-bad-soft px-3 py-2 leading-snug text-foreground">
                      <RichText text={reasonOf(piece)} />
                    </p>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      {line < 0 && ending}

      <div ref={outcome} className="flex scroll-mb-28 flex-col gap-3">
        {result?.prints && (
          <div className="grid gap-3 sm:grid-cols-2">
            <Printed
              title={t.prints}
              lines={result.prints.logs}
              empty={result.prints.error ? undefined : t.nothing}
              error={result.prints.error && faultText(ui, result.prints.error)}
              good={result.right}
            />
            {!result.right && !solo && (
              <Printed title={t.should} lines={result.want!} />
            )}
          </div>
        )}
        {result?.says && !solo && (
          <Printed
            title={t.said}
            lines={result.says.flatMap(({ typed, lines }) => [
              `$ ${typed}`,
              ...lines,
            ])}
            good={result.right}
          />
        )}
        {solved ? (
          <div className="flex items-start gap-1.5 text-sm">
            <CheckIcon
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-ok"
              strokeWidth={2.5}
            />
            <p className="leading-normal">
              <span className="font-semibold">{t.works}. </span>
              <RichText text={block.why} />
            </p>
          </div>
        ) : (
          <>
            {result && fails === undefined && !run && (
              <p className="text-sm font-medium">
                {solo ? t.notYet : t.missing}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <RunKeyTip>
                <Button
                  aria-disabled={running}
                  onClick={() => void start()}
                  className="aria-disabled:opacity-60"
                >
                  {running ? t.running : t.run}
                </Button>
              </RunKeyTip>
            </div>
            <p
              className="text-[0.8125rem] text-muted-foreground empty:hidden"
              aria-live="polite"
            >
              {solo
                ? wrongs.length > 0 && <NoHints />
                : wrongs.length >= HINT_AT && <RichText text={block.hint} />}
            </p>
          </>
        )}
      </div>
      {/* In one place for every card, so the next press doesn't land on another one. */}
      {held !== undefined && !locked && (
        <div className="pointer-events-none sticky bottom-20 z-10 h-0">
          <div className="pointer-events-auto absolute right-0 bottom-0 flex animate-pop items-center gap-1 rounded-xl border border-foreground/20 bg-popover p-1 pl-3 text-popover-foreground shadow-[0_6px_16px_-4px_rgb(0_0_0/0.25)]">
            <span className="text-[0.8125rem] font-medium">
              {placeOf(order, held)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t.up}
              aria-disabled={order.indexOf(held) === 0}
              onClick={() => move(held, -1)}
              className="size-11 aria-disabled:opacity-30"
            >
              <ArrowUpIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t.down}
              aria-disabled={order.indexOf(held) === order.length - 1}
              onClick={() => move(held, 1)}
              className="size-11 aria-disabled:opacity-30"
            >
              <ArrowDownIcon />
            </Button>
          </div>
        </div>
      )}
      <div className="sr-only" aria-live="polite">
        <p key={said.n}>{said.text}</p>
      </div>
      {draft.early}
    </div>
  )
}

// The code around the pieces, which stays where it is.
const Given = ({ code }: { code: string }) => (
  <pre className="rounded-xl bg-code px-4 py-3 font-mono code-text whitespace-pre-wrap [tab-size:2] text-code-foreground ring-1 ring-foreground/10">
    {code}
  </pre>
)

function Printed({
  title,
  lines,
  empty,
  error,
  good,
}: {
  title: string
  lines: string[]
  empty?: string
  error?: string
  good?: boolean
}) {
  return (
    <div className="min-w-0 animate-rise">
      <p className="mb-1 text-xs text-muted-foreground">{title}</p>
      <pre
        className={cn(
          "rounded-xl border-2 border-border px-3 py-2 font-mono code-text [overflow-wrap:anywhere] whitespace-pre-wrap",
          good && "border-ok/50 bg-ok-soft"
        )}
      >
        {lines.slice(0, 24).join("\n")}
        {error && <span className="block text-bad">{error}</span>}
        {!lines.length && empty}
      </pre>
    </div>
  )
}
