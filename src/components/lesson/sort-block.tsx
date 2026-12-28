import { useEffect, useId, useRef, useState } from "react"
import { CheckIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useDraft } from "@/hooks/use-draft"
import { useUi } from "@/i18n"
import { GivenRepo } from "./given-repo"
import { NoHints } from "./no-hints"
import { GivenTables } from "./rows-table"
import { CodeSnippet, RichText } from "./snippet"
import { TextTable } from "./text-table"
import type { SortBlock as Block } from "@/lessons/types"
import { earlySort, readSort, writeSort, type Sorted } from "@/lib/drafts"
import { reduceMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

type Props = {
  block: Block
  draftKey?: string
  done?: boolean
  onDone: () => void
  // Only says how many are right, see FocusPlayer.
  solo?: boolean
}

// With two groups, marking a card as wrong gives its answer away. So the first wrong
// tries only say how many are right, and the marks come with this one.
const MARKS_AT = 3
// The question to ask about every card comes one try earlier.
const HINT_AT = 2

// Where a group's column is, from 0 (left) to 1 (right), and its color. The same
// attribute is set by `earlySort` before React loads.
const LOOK = {
  2: "data-[group='0']:[--at:0] data-[group='0']:[--hue:245] data-[group='1']:[--at:1] data-[group='1']:[--hue:75]",
  3: "data-[group='0']:[--at:0] data-[group='0']:[--hue:245] data-[group='1']:[--at:0.5] data-[group='1']:[--hue:75] data-[group='2']:[--at:1] data-[group='2']:[--hue:340]",
}
// How much of the row a card takes. On a phone the columns overlap, so the text still
// has room. From 640px up they stand side by side.
const FIT = {
  2: "[--fit:0.8] sm:[--fit:0.49]",
  3: "[--fit:0.7] sm:[--fit:0.325]",
}
const TINT =
  "[--tint:color-mix(in_oklab,oklch(0.7_0.13_var(--hue))_13%,var(--card))] [--line:color-mix(in_oklab,oklch(0.7_0.13_var(--hue))_45%,var(--card))]"

// The learner sorts cards into named groups. One card is raised, and pressing a group
// sends it there and raises the next one, so sorting is one press a card. Cards keep
// their row and only move sideways, so nothing jumps under a finger.
export function SortBlock({ block, draftKey, done = false, ...props }: Props) {
  const { onDone, solo } = props
  const { groups, items } = block
  const ui = useUi()
  const t = ui.sort
  const id = useId()
  const root = useRef<HTMLDivElement>(null)
  const answers: Sorted = items.map((item) => item.group)

  const draft = useDraft({
    draftKey,
    done,
    root,
    early: earlySort,
    restore: ({ text, wrongs: was = [] }) => {
      const old = readSort(text, block)
      if (!old) return
      setPicks(old)
      setHeld(old.indexOf(null))
      setWrongs(was)
    },
  })
  const [picks, setPicks] = useState<Sorted>(() =>
    done
      ? answers
      : ((draft.first && readSort(draft.first.text, block)) ??
        items.map(() => null))
  )
  // The raised card, or -1.
  const [held, setHeld] = useState(() => picks.indexOf(null))
  // Each different wrong sort counts once.
  const [wrongs, setWrongs] = useState(draft.first?.wrongs ?? [])
  const [solved, setSolved] = useState(done)
  // How many were right at the last check, and the sort it was about.
  const [last, setLast] = useState<{ sort: string; right: number }>()
  // What the marks said, by card. A right one stays where it is.
  const [marks, setMarks] = useState<Partial<Record<number, boolean>>>({})
  // What a press did, for screen readers. The number makes the same words twice in a
  // row two messages.
  const [said, setSaid] = useState({ n: 0, text: "" })
  const say = (text: string) => setSaid(({ n }) => ({ n: n + 1, text }))
  const result = useRef<HTMLParagraphElement>(null)

  // On a phone the next card can be behind the bar, and so can Check. Only a press
  // moves the page, never a draft that came back.
  const end = useRef<HTMLDivElement>(null)
  const pressed = useRef(false)
  useEffect(() => {
    if (!pressed.current) return
    pressed.current = false
    const target =
      held < 0 ? end.current : root.current?.querySelector("[data-held]")
    target?.scrollIntoView({
      block: "nearest",
      behavior: reduceMotion() ? "instant" : "smooth",
    })
  }, [held, wrongs])

  const sort = writeSort(picks)
  const ready = !picks.includes(null) && sort !== last?.sort

  const put = (group: number) => {
    if (held < 0 || solved) return
    const next = picks.with(held, group)
    const after = next.indexOf(null, held)
    const up = after < 0 ? next.indexOf(null) : after
    pressed.current = true
    setPicks(next)
    setHeld(up)
    const then =
      up >= 0
        ? t.next(items[up].text.replaceAll("`", ""))
        : writeSort(next) === last?.sort
          ? t.sameAgain
          : t.allSorted
    say(`${t.put(groups[group])} ${then}`)
    draft.save({ text: writeSort(next), wrongs })
  }

  const check = () => {
    if (!ready || solved) return
    const isRight = picks.map((group, i) => group === answers[i])
    const right = isRight.filter(Boolean).length
    if (right === items.length) {
      setSolved(true)
      setHeld(-1)
      say("")
      // Check goes away, so the result is where the keyboard goes on from.
      result.current?.focus({ preventScroll: true })
      draft.drop()
      onDone()
      return
    }
    pressed.current = true
    const tried = wrongs.includes(sort) ? wrongs : [...wrongs, sort]
    setWrongs(tried)
    setLast({ sort, right })
    let next = picks
    const showMarks = !solo && tried.length >= MARKS_AT
    say(`${t.count(right, items.length)} ${showMarks ? t.again : t.doubt}`)
    if (showMarks) {
      setMarks({ ...isRight })
      // The wrong ones go back to the middle, to be sorted again.
      next = picks.map((group, i) => (isRight[i] ? group : null))
      setPicks(next)
      setHeld(next.indexOf(null))
    }
    draft.save({ text: writeSort(next), wrongs: tried })
  }

  const n = groups.length
  const marked = Object.keys(marks).length > 0

  return (
    <div
      ref={root}
      role="group"
      aria-labelledby={`${id}-question`}
      className="flex flex-col"
    >
      <p id={`${id}-question`} className="font-medium">
        <RichText text={block.question} />
      </p>
      {block.table && (
        <div className="mt-3">
          <TextTable table={block.table} />
        </div>
      )}
      <GivenTables tables={block.tables} />
      <GivenRepo repo={block} />
      {block.code && (
        <div className="mt-3">
          <CodeSnippet code={block.code} />
        </div>
      )}
      {/* The groups and what the last check said stay in view while a phone scrolls
          through the cards. */}
      <div className="top-0 z-10 -mx-1 mt-1 bg-background px-1 pt-2 pb-2 [@media(height>=32rem)]:sticky">
        <div className={cn("flex justify-between gap-2 sm:gap-0", FIT[n])}>
          {groups.map((name, g) =>
            solved ? (
              <p key={g} data-group={g} className={cn(HEAD, LOOK[n], TINT)}>
                {name}
              </p>
            ) : (
              <Button
                key={g}
                variant="outline"
                data-group={g}
                data-group-button
                aria-disabled={held < 0}
                aria-describedby={held < 0 ? `${id}-how` : `${id}-${held}`}
                onClick={() => put(g)}
                className={cn(
                  HEAD,
                  LOOK[n],
                  TINT,
                  "whitespace-normal transition-[scale,filter,opacity] duration-150 hover:bg-(--tint) active:scale-[0.97] active:not-aria-[haspopup]:translate-y-0 aria-disabled:opacity-60 aria-disabled:active:scale-100 [@media(hover:hover)]:hover:brightness-[0.97]"
                )}
              >
                {name}
              </Button>
            )
          )}
        </div>
        <p
          ref={result}
          id={`${id}-how`}
          tabIndex={-1}
          className="mt-2 text-[0.8125rem] text-muted-foreground outline-none"
        >
          {solved ? (
            <span className="flex items-center gap-1.5 font-semibold text-foreground">
              <CheckIcon
                aria-hidden="true"
                className="size-4 text-ok"
                strokeWidth={2.5}
              />
              {t.all(items.length)}
            </span>
          ) : last ? (
            <>
              <span className="font-semibold text-foreground">
                {t.count(last.right, items.length)}
              </span>{" "}
              {marked ? t.again : t.doubt}
            </>
          ) : held < 0 ? (
            t.move
          ) : (
            t.pick
          )}
        </p>
      </div>

      <ul className={cn("mt-1 flex flex-col gap-2", FIT[n])}>
        {items.map((item, i) => {
          const group = picks[i]
          const mark = solved || marks[i]
          const fixed = solved || marks[i] === true
          const state =
            mark === true
              ? t.isRight
              : mark === false && group === null
                ? t.isWrong
                : i === held
                  ? t.raised
                  : ""
          const text = (
            <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
              <RichText text={item.text} />
              <span className="sr-only">
                {`, ${group === null ? t.waiting : t.inGroup(groups[group])}${state && `, ${state}`}`}
              </span>
            </span>
          )
          return (
            <li key={i} className="flex">
              <div
                data-card
                data-group={group ?? undefined}
                data-held={i === held || undefined}
                // A draft puts cards in their group before React is here.
                suppressHydrationWarning
                className={cn(
                  "w-[calc(100%*var(--fit))] translate-x-[calc(var(--at)*(100%/var(--fit)-100%))] rounded-xl border border-dashed border-foreground/25 bg-card text-sm transition-[translate,background-color,border-color,box-shadow] duration-250 ease-[cubic-bezier(.23,1,.32,1)] [--at:0.5]",
                  "data-held:border-solid data-held:border-foreground/60 data-held:shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_16px_-4px_rgb(0_0_0/0.16)]",
                  "data-group:border-solid data-group:bg-(--tint)",
                  "data-group:not-data-held:border-(--line)",
                  REACH,
                  TINT,
                  LOOK[n]
                )}
              >
                {fixed ? (
                  <p id={`${id}-${i}`} className={FACE}>
                    {text}
                    <CheckIcon
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-ok"
                      strokeWidth={2.5}
                    />
                  </p>
                ) : (
                  <Button
                    id={`${id}-${i}`}
                    variant="ghost"
                    aria-pressed={i === held}
                    onClick={(e) => {
                      setHeld(i)
                      // From the keyboard, the groups are the next thing to press.
                      if (e.detail === 0)
                        root.current
                          ?.querySelectorAll<HTMLElement>("[data-group-button]")
                          [group ?? 0].focus()
                    }}
                    className={cn(
                      FACE,
                      REACH,
                      "h-auto w-full justify-start rounded-[inherit] text-left font-normal whitespace-normal hover:bg-transparent active:not-aria-[haspopup]:translate-y-0"
                    )}
                  >
                    {text}
                    {mark === false && group === null && (
                      <XIcon
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-bad"
                        strokeWidth={2.5}
                      />
                    )}
                  </Button>
                )}
                {mark !== undefined && (
                  <p
                    className={cn(
                      !done && "animate-rise",
                      "px-3 pb-2.5 text-[0.8125rem] text-foreground/70"
                    )}
                  >
                    <RichText text={item.why} />
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ul>

      {!solved && (
        <div
          ref={end}
          className="mt-4 flex scroll-mb-24 flex-col items-start gap-3"
        >
          <Button
            aria-disabled={!ready}
            onClick={check}
            className="aria-disabled:pointer-events-none aria-disabled:opacity-50"
          >
            {ui.common.check}
          </Button>
          <p
            className="text-[0.8125rem] text-muted-foreground empty:hidden"
            aria-live="polite"
          >
            {solo
              ? wrongs.length > 0 && <NoHints />
              : wrongs.length >= HINT_AT && block.hint}
          </p>
        </div>
      )}
      <div className="sr-only" aria-live="polite">
        <p key={said.n}>{said.text}</p>
      </div>
      {draft.early}
    </div>
  )
}

const HEAD =
  "flex h-auto min-h-11 min-w-0 flex-1 bg-(--tint) border-(--line) items-center justify-center rounded-xl border px-1.5 py-1.5 text-center text-[0.8125rem] [overflow-wrap:anywhere] sm:text-sm leading-tight font-semibold sm:max-w-[calc(100%*var(--fit))]"
// Keeps a focused card clear of the group names above and the bar below.
const REACH = "scroll-mt-28 scroll-mb-28"
const FACE = "flex min-h-11 items-start gap-2 px-3 py-2.5 leading-snug"
