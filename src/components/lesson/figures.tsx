import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react"
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  FileTextIcon,
  KeyRoundIcon,
  RotateCcwIcon,
  TypeIcon,
  XIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { sha256 } from "@/lib/sha256"
import { reduceMotion, useCountUp, useFlip, useScramble } from "@/lib/motion"
import { cn } from "@/lib/utils"

export type FigureName =
  | "fingerprint"
  | "same"
  | "change"
  | "one-way"
  | "letters"
  | "buckets"
  | "box"
  | "shelf"
  | "collide"
  | "token"
  | "storage"
  | "steal"
  | "http-only"
  | "csrf"
  | "refresh"

// Every figure is a small demo: nothing moves until the learner acts. Most play
// one step per click. Box is hands-on: the learner drags the values in.

const stagger = (i: number): CSSProperties => ({
  animationDelay: `${i * 90}ms`,
})
const move =
  "transition-[opacity,transform,box-shadow,background-color,color] duration-500 ease-[cubic-bezier(.23,1,.32,1)]"
const tile = "rounded-lg bg-background ring-1 ring-foreground/10"
const code = (s: string) => s.charCodeAt(0)
const sumOf = (w: string) => [...w].reduce((s, c) => s + code(c), 0)

function useDemo(steps: number) {
  const [at, setAt] = useState(0)
  const [clicks, setClicks] = useState(0)
  const { ref, snapshot } = useFlip<HTMLDivElement>()
  const next = () => {
    snapshot()
    setClicks((c) => c + 1)
    setAt((a) => (a >= steps ? 0 : a + 1))
  }
  return { at, end: at >= steps, played: clicks > 0, next, ref }
}

type Demo = ReturnType<typeof useDemo>

// The card every figure sits in: the stage on top, a caption and one button below.
function Shell({
  stageRef,
  caption,
  button,
  children,
}: {
  stageRef: RefObject<HTMLDivElement | null>
  caption: ReactNode
  button: ReactNode
  children: ReactNode
}) {
  return (
    <figure className="flex flex-col gap-4 rounded-xl bg-muted/50 p-4 ring-1 ring-foreground/5">
      <div ref={stageRef} className="flex flex-col gap-2.5">
        {children}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <figcaption
          className="min-w-0 flex-1 text-[0.8125rem] text-muted-foreground"
          aria-live="polite"
        >
          {caption}
        </figcaption>
        {button}
      </div>
    </figure>
  )
}

function Frame({
  demo,
  caption,
  action,
  endAction = "Replay",
  children,
}: {
  demo: Demo
  caption: ReactNode
  action?: string
  endAction?: string
  children: ReactNode
}) {
  return (
    <Shell
      stageRef={demo.ref}
      caption={caption}
      button={
        <Button variant="outline" className="bg-background" onClick={demo.next}>
          {demo.end ? (
            <>
              <RotateCcwIcon data-icon="inline-start" />
              {endAction}
            </>
          ) : (
            <>
              {action}
              <ArrowRightIcon data-icon="inline-end" />
            </>
          )}
        </Button>
      }
    >
      {children}
    </Shell>
  )
}

const Arrow = ({ className }: { className?: string }) => (
  <ArrowRightIcon
    className={cn("size-3.5 shrink-0 text-muted-foreground", className)}
    aria-hidden="true"
  />
)

// The first `n` characters of a hash, scrambling in when it mounts.
function Hash({
  text,
  n = 12,
  run = true,
  base,
  className,
}: {
  text: string
  n?: number
  run?: boolean
  // When set, characters that differ from `base` are highlighted.
  base?: string
  className?: string
}) {
  const full = sha256(text).slice(0, n)
  const shown = useScramble(full, run)
  return (
    <code className={cn("font-mono text-[0.8125rem] text-brand", className)}>
      {base
        ? [...shown].map((c, j) => (
            <span
              key={j}
              className={c === base[j] ? "text-muted-foreground" : "text-brand"}
            >
              {c}
            </span>
          ))
        : shown}
      …
    </code>
  )
}

const Pending = ({ n = 12 }: { n?: number }) => (
  <code className="font-mono text-[0.8125rem] text-muted-foreground/40">
    {"·".repeat(n)}
  </code>
)

function Fingerprint() {
  const rows = [
    { icon: TypeIcon, label: "hi", size: "2 letters", text: "hi" },
    {
      icon: FileTextIcon,
      label: "a sentence",
      size: "24 letters",
      text: "a whole sentence of text",
    },
    {
      icon: BookOpenIcon,
      label: "a whole book",
      size: "500,000 letters",
      text: "imagine a whole book here",
    },
  ]
  const d = useDemo(rows.length)
  const captions = [
    "Three inputs, very different sizes",
    "hi comes out as 64 characters",
    "A sentence: also 64",
    "A whole book: still 64",
  ]
  const actions = ["Hash hi", "Hash the sentence", "Hash the book"]

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      {rows.map((r, i) => {
        const done = i < d.at
        return (
          <div
            key={r.label}
            className={cn(
              "grid grid-cols-[1rem_minmax(0,1fr)_0.875rem_auto] items-center gap-2.5 px-3 py-2",
              tile,
              move,
              i === d.at - 1 && "ring-2 ring-brand/60"
            )}
          >
            <r.icon
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-[0.8125rem]">{r.label}</span>
              <span className="truncate text-[0.6875rem] text-muted-foreground">
                {r.size}
              </span>
            </span>
            <Arrow className={cn(move, done && "translate-x-0.5 text-brand")} />
            <span className="flex items-center gap-2">
              {done ? <Hash text={r.text} /> : <Pending />}
              <span
                className={cn(
                  "rounded bg-brand/10 px-1 font-mono text-[0.625rem] text-brand",
                  move,
                  done ? "opacity-100" : "scale-90 opacity-0"
                )}
              >
                64
              </span>
            </span>
          </div>
        )
      })}
    </Frame>
  )
}

function Same() {
  const d = useDemo(3)
  const captions = [
    "Hash cat a few times",
    "First time",
    "Second time: the same hash",
    "Third time: still the same",
  ]
  const actions = ["Hash cat", "Hash it again", "One more time"]

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      {[0, 1, 2].map((i) => {
        const done = i < d.at
        return (
          <div
            key={i}
            className={cn(
              "flex items-center gap-2.5 px-3 py-2.5",
              tile,
              move,
              !done && "bg-transparent ring-foreground/5"
            )}
          >
            <code
              className={cn(
                "font-mono text-[0.8125rem]",
                !done && "text-muted-foreground/50"
              )}
            >
              cat
            </code>
            <Arrow />
            {done ? <Hash text="cat" /> : <Pending />}
            {done && i > 0 && (
              <CheckIcon
                className="ml-auto size-4 animate-rise text-ok"
                style={{ animationDelay: "560ms" }}
                aria-label="Same as the first"
              />
            )}
          </div>
        )
      })}
    </Frame>
  )
}

function Change() {
  const d = useDemo(1)
  const a = sha256("hello").slice(0, 12)
  const b = sha256("hellp").slice(0, 12)
  const moved = [...b].filter((c, j) => c !== a[j]).length
  const word = d.at === 1 ? "hellp" : "hello"

  return (
    <Frame
      demo={d}
      caption={
        d.at === 0
          ? "Two copies of hello, the same hash"
          : `One letter changed, ${moved} of 12 characters moved`
      }
      action="Change o to p"
      endAction="Change it back"
    >
      <div className={cn("flex items-center gap-2.5 px-3 py-2.5", tile)}>
        <code className="font-mono text-[0.8125rem]">hello</code>
        <Arrow />
        <Hash text="hello" run={false} className="text-muted-foreground" />
      </div>
      <div
        className={cn(
          "flex items-center gap-2.5 px-3 py-2.5",
          tile,
          move,
          d.at === 1 && "ring-2 ring-brand/60"
        )}
      >
        <code className="font-mono text-[0.8125rem]">
          hell
          <span
            key={word}
            className={cn(
              "inline-block",
              d.played && "animate-rise",
              d.at === 1 && "text-brand"
            )}
          >
            {word[4]}
          </span>
        </code>
        <Arrow />
        <Hash text={word} run={d.played} base={a} />
      </div>
    </Frame>
  )
}

function OneWay() {
  const d = useDemo(2)
  const captions = [
    "Turn hello into a hash",
    "Text to hash: easy",
    "Hash back to text: no way",
  ]
  const actions = ["Hash it", "Now go back"]

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      <div className={cn("flex items-center gap-2.5 px-3 py-2.5", tile)}>
        <code className="font-mono text-[0.8125rem]">hello</code>
        <Arrow className={cn(move, d.at >= 1 && "text-ok")} />
        {d.at >= 1 ? <Hash text="hello" /> : <Pending />}
        {d.at >= 1 && (
          <CheckIcon
            className="ml-auto size-4 animate-rise text-ok"
            style={{ animationDelay: "560ms" }}
            aria-label="Works"
          />
        )}
      </div>
      <div
        className={cn(
          "flex items-center gap-2.5 px-3 py-2.5",
          tile,
          d.at < 2 && "invisible",
          d.at === 2 && "animate-nudge"
        )}
        style={{ animationDelay: "600ms" }}
      >
        {d.at === 2 && (
          <>
            <Hash text="hello" run={false} />
            <Arrow className="text-bad" />
            <Scrambled text="?????" />
            <XIcon
              className="ml-auto size-4 animate-rise text-bad"
              style={{ animationDelay: "560ms" }}
              aria-label="Not possible"
            />
          </>
        )}
        {d.at < 2 && <Pending />}
      </div>
    </Frame>
  )
}

function Scrambled({ text }: { text: string }) {
  const shown = useScramble(text)
  return (
    <code className="font-mono text-[0.8125rem] text-muted-foreground">
      {shown}
    </code>
  )
}

function Letters() {
  const word = "cat"
  const d = useDemo(word.length)
  const last = word[d.at - 1]

  return (
    <Frame
      demo={d}
      caption={
        d.at === 0
          ? "Every letter has its own number"
          : `${last} is ${code(last)}`
      }
      action={`Show ${word[d.at]}`}
    >
      <div className="flex justify-center gap-2">
        {[...word].map((ch, i) => {
          const open = i < d.at
          return (
            <div
              key={ch}
              className={cn(
                "relative flex h-20 w-16 flex-col items-center justify-center overflow-hidden",
                tile,
                move,
                i === d.at - 1 && "ring-2 ring-brand/60"
              )}
            >
              <span
                className={cn(
                  "font-mono text-2xl font-semibold",
                  move,
                  open && "-translate-y-2.5"
                )}
              >
                {ch}
              </span>
              <span
                className={cn(
                  "absolute bottom-2.5 font-mono text-xs text-brand",
                  move,
                  open ? "opacity-100" : "translate-y-4 opacity-0"
                )}
              >
                {code(ch)}
              </span>
            </div>
          )
        })}
      </div>
    </Frame>
  )
}

const WORDS = ["cat", "dog"]
const SIZE = 5
const STAGES = 5

// As wide as the final number from the first frame, so the centered line
// doesn't re-center as 0 counts up to 312.
function Count({ to }: { to: number }) {
  return (
    <span
      className="inline-block text-left text-brand tabular-nums"
      style={{ minWidth: `${String(to).length}ch` }}
    >
      {useCountUp(to)}
    </span>
  )
}

function Buckets() {
  const d = useDemo(WORDS.length * STAGES - 1)
  const wi = Math.floor(d.at / STAGES)
  const stage = d.at % STAGES
  const w = WORDS[wi]
  const sum = sumOf(w)
  const box = sum % SIZE
  const landed = [...WORDS.slice(0, wi), ...(stage === 4 ? [w] : [])]

  const captions = [
    `Which box does ${w} go in?`,
    "Each letter is a number",
    `${w} adds up to ${sum}`,
    `${sum} ÷ ${SIZE} is ${Math.floor(sum / SIZE)}, remainder ${box}`,
    `${w} goes in box ${box}`,
  ]
  const actions = [
    "Split into letters",
    "Add them up",
    `Divide by ${SIZE}`,
    "Drop it in",
    `Try ${WORDS[wi + 1]}`,
  ]

  const chip = (k: string) => (
    <span
      key={k}
      data-flip={`w-${k}`}
      className="rounded-md bg-brand/10 px-1.5 py-0.5 font-mono text-[0.75rem] text-brand ring-1 ring-brand/20"
    >
      {k}
    </span>
  )

  return (
    <Frame demo={d} caption={captions[stage]} action={actions[stage]}>
      <div className="grid h-7 place-items-center">{stage < 4 && chip(w)}</div>
      <div className="flex h-14 justify-center gap-2">
        {stage >= 1 &&
          [...w].map((ch, i) => (
            <div
              key={w + i}
              className={cn(
                "flex w-12 animate-rise flex-col items-center justify-center gap-0.5",
                tile
              )}
              style={stagger(i)}
            >
              <span className="font-mono text-[0.9375rem] font-semibold">
                {ch}
              </span>
              <span className="font-mono text-[0.6875rem] text-brand">
                {code(ch)}
              </span>
            </div>
          ))}
      </div>
      <p className="h-5 text-center font-mono text-[0.8125rem]">
        {stage >= 2 && (
          <span key={w} className="animate-rise">
            {[...w].map((c) => code(c)).join(" + ")} = <Count to={sum} />
          </span>
        )}
      </p>
      <p className="h-5 text-center font-mono text-[0.8125rem]">
        {stage >= 3 && (
          <span key={w} className="animate-rise">
            {sum} % {SIZE} = <span className="text-brand">{box}</span>
          </span>
        )}
      </p>
      <div className="grid grid-cols-5 gap-1.5">
        {Array.from({ length: SIZE }, (_, b) => (
          <div
            key={b}
            className={cn(
              "flex h-[4.5rem] flex-col items-center justify-end gap-1 pb-1.5",
              tile,
              move,
              stage >= 3 && b === box && "ring-2 ring-brand"
            )}
          >
            {landed.filter((k) => sumOf(k) % SIZE === b).map(chip)}
            <span className="font-mono text-[0.6875rem] text-muted-foreground">
              {b}
            </span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

const BOXES = [
  { label: "name", type: "string" },
  { label: "age", type: "number" },
] as const

const VALUES = [
  { id: "ana", text: '"Ana"', type: "string" },
  { id: "30", text: "30", type: "number" },
  { id: "hi", text: '"hi"', type: "string" },
] as const

type BoxLabel = (typeof BOXES)[number]["label"]
type Value = (typeof VALUES)[number]
type ValueId = Value["id"]
type Slots = Record<BoxLabel, ValueId | null>
type Note = { text: string; bad?: BoxLabel; id?: ValueId }
type Drag = {
  id: ValueId
  el: HTMLElement
  pointer: number
  x: number
  y: number
  moved: boolean
}

const EMPTY: Slots = { name: null, age: null }
const typeOf = (b: BoxLabel) => BOXES.find((x) => x.label === b)!.type
const valueOf = (id: ValueId) => VALUES.find((v) => v.id === id)!
const colors = "transition-colors duration-150"

// Hands-on: the learner drags each value into a box, or picks a value (tap or
// Enter) and then a box. A value of the wrong type bounces back and the box
// says why.
function Box() {
  const [slots, setSlots] = useState<Slots>(EMPTY)
  const [note, setNote] = useState<Note | null>(null)
  const [picked, setPicked] = useState<ValueId | null>(null)
  const [over, setOver] = useState<BoxLabel | null>(null)
  const [held, setHeld] = useState<ValueId | null>(null)
  // A drop lands right where the finger let go, so it needs less travel time
  // than the step demos.
  const { ref, snapshot } = useFlip<HTMLDivElement>(240)
  const boxes = useRef(new Map<BoxLabel, HTMLElement>())
  const targets = useRef(new Map<BoxLabel, HTMLButtonElement>())
  const tray = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const dragged = useRef(false)

  const holder = (id: ValueId) =>
    BOXES.find((b) => slots[b.label] === id)?.label ?? null
  const loose = VALUES.filter((v) => !holder(v.id))
  const done = slots.age === "30" && slots.name !== null
  const touched = note !== null || slots.name !== null || slots.age !== null

  // Focus moves after React has painted the new layout.
  const focusLater = (get: () => HTMLElement | null | undefined) =>
    requestAnimationFrame(() => get()?.focus())
  const firstLoose = () => tray.current?.querySelector("button")

  const hit = (x: number, y: number) => {
    for (const [label, el] of boxes.current) {
      const r = el.getBoundingClientRect()
      // Half the 16px gap, so no spot between the boxes counts for both.
      const pad = 8
      if (
        x >= r.left - pad &&
        x <= r.right + pad &&
        y >= r.top - pad &&
        y <= r.bottom + pad
      )
        return label
    }
    return null
  }

  // A side to side shake: eased per swing, so each one reads.
  const shake = (to: BoxLabel) => {
    if (reduceMotion()) return
    const swing = (x: number) => ({
      transform: `translateX(${x}px)`,
      easing: "ease-in-out",
    })
    boxes.current
      .get(to)
      ?.animate([swing(0), swing(-4), swing(4), swing(-2), swing(0)], 300)
  }

  // Moves a value into `to`, or back to the tray when null. Every chip slides
  // from where it was on screen, including from under the pointer.
  const place = (id: ValueId, to: BoxLabel | null, el?: HTMLElement) => {
    snapshot()
    if (el) el.style.transform = ""
    const v = valueOf(id)
    const from = holder(id)
    if (to === from) return
    if (to === null) {
      setSlots((s) => ({ ...s, [from!]: null }))
      setNote(null)
      return
    }
    if (v.type !== typeOf(to)) {
      shake(to)
      setNote({
        text: `${v.text} is a ${v.type}, so ${to} won’t take it`,
        bad: to,
        id,
      })
      return
    }
    const out = slots[to]
    const next = { ...slots, [to]: id }
    if (from) next[from] = null
    setSlots(next)
    setNote({
      text: out
        ? `${v.text} is a ${v.type} too, so it replaces ${valueOf(out).text}`
        : `${to} takes a ${typeOf(to)}, so ${v.text} fits`,
    })
  }

  // Drops a drag in progress, for when its chip is about to move or unmount
  // and its pointerup would never arrive.
  const endDrag = () => {
    const d = drag.current
    if (!d) return
    d.el.style.transform = ""
    drag.current = null
    setHeld(null)
    setOver(null)
  }

  const reset = () => {
    endDrag()
    snapshot()
    setSlots(EMPTY)
    setNote(null)
    setPicked(null)
    focusLater(firstLoose)
  }

  const onDown = (id: ValueId) => (e: PointerEvent<HTMLElement>) => {
    // One pointer at a time: a second finger mid-drag would make the chip jump.
    if (e.button !== 0 || drag.current) return
    dragged.current = false
    const el = e.currentTarget
    el.setPointerCapture(e.pointerId)
    // Caught mid-slide: freeze it where it is on screen, so it stays under the
    // finger instead of jumping to where the slide would have ended.
    const seen = el.getBoundingClientRect()
    el.getAnimations().forEach((a) => a.cancel())
    const home = el.getBoundingClientRect()
    const ox = seen.left - home.left
    const oy = seen.top - home.top
    if (Math.abs(ox) + Math.abs(oy) >= 1)
      el.style.transform = `translate(${ox}px, ${oy}px)`
    drag.current = {
      id,
      el,
      pointer: e.pointerId,
      x: e.clientX - ox,
      y: e.clientY - oy,
      moved: false,
    }
    // Lift on press, so a touch shows it was felt before anything moves.
    setHeld(id)
  }

  const mine = (e: PointerEvent<HTMLElement>) =>
    drag.current?.pointer === e.pointerId ? drag.current : null

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const d = mine(e)
    if (!d) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (!d.moved) {
      if (Math.hypot(dx, dy) < 4) return
      d.moved = true
      setPicked(null)
      if (note?.bad) setNote(null)
    }
    d.el.style.transform = `translate(${dx}px, ${dy}px)`
    setOver(hit(e.clientX, e.clientY))
  }

  const onUp = (e: PointerEvent<HTMLElement>) => {
    const d = mine(e)
    if (!d) return
    drag.current = null
    setHeld(null)
    if (!d.moved) {
      // A tap on a chip caught mid-slide: let it finish sliding home.
      if (d.el.style.transform) {
        snapshot()
        d.el.style.transform = ""
      }
      return
    }
    dragged.current = true
    setOver(null)
    place(d.id, hit(e.clientX, e.clientY), d.el)
  }

  const onCancel = (e: PointerEvent<HTMLElement>) => {
    const d = mine(e)
    if (!d) return
    drag.current = null
    setHeld(null)
    setOver(null)
    place(d.id, holder(d.id), d.el)
  }

  // A tap (no drag) or Enter picks the value. From the keyboard, focus jumps
  // to the first box so the next Enter drops it there.
  const onPick = (id: ValueId, keyboard: boolean) => {
    if (dragged.current && !keyboard) {
      dragged.current = false
      return
    }
    const next = picked === id ? null : id
    setPicked(next)
    if (note?.bad) setNote(null)
    if (next && keyboard) focusLater(() => targets.current.get(BOXES[0].label))
  }

  const drop = (to: BoxLabel, keyboard: boolean) => {
    if (!picked) return
    endDrag()
    place(picked, to)
    // A rejected value stays in the tray: send focus back to it.
    const back = valueOf(picked).type !== typeOf(to) ? picked : null
    setPicked(null)
    if (keyboard)
      focusLater(() =>
        back
          ? tray.current?.querySelector<HTMLElement>(`[data-flip="${back}"]`)
          : firstLoose()
      )
  }

  const unpick = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !picked) return
    const id = picked
    setPicked(null)
    focusLater(() =>
      tray.current?.querySelector<HTMLElement>(`[data-flip="${id}"]`)
    )
  }

  const grip = (id: ValueId) => ({
    onPointerDown: onDown(id),
    onPointerMove: onMove,
    onPointerUp: onUp,
    onPointerCancel: onCancel,
    onLostPointerCapture: onCancel,
  })

  const ring =
    "outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

  const chip = (v: Value) => {
    const bad = note?.id === v.id && note.bad !== undefined
    return cn(
      "relative inline-flex touch-none items-center gap-1 rounded-md bg-background px-2 py-1 font-mono text-[0.8125rem] text-brand ring-1 ring-foreground/10 select-none",
      // A 44px tall hit area without growing the chip.
      "before:absolute before:-inset-x-1 before:-inset-y-2 before:content-['']",
      "cursor-grab transition-[scale,box-shadow,background-color,color] duration-150 ease-out",
      held === v.id && "z-10 scale-105 cursor-grabbing shadow-lg",
      picked === v.id && "bg-brand/10 text-foreground shadow-md ring-brand/30",
      bad && "bg-bad-soft text-foreground ring-bad/40"
    )
  }

  const caption = picked
    ? `Pick a box for ${valueOf(picked).text}`
    : note?.bad
      ? note.text
      : done
        ? "Both boxes hold the right type"
        : (note?.text ?? "Drag each value into the box it fits")

  return (
    <Shell
      stageRef={ref}
      caption={caption}
      button={
        <Button
          variant="outline"
          className={cn("bg-background", !touched && "invisible")}
          onClick={reset}
        >
          <RotateCcwIcon data-icon="inline-start" />
          Start over
        </Button>
      }
    >
      <div translate="no" className="flex flex-col gap-2.5">
        <div className="flex justify-center gap-4 pt-2">
          {BOXES.map((b) => {
            const id = slots[b.label]
            const v = id && valueOf(id)
            const bad = note?.bad === b.label
            return (
              <div key={b.label} className="flex flex-col items-center gap-1.5">
                <span className="font-mono text-xs font-medium">{b.label}</span>
                <div
                  ref={(el) => {
                    if (el) boxes.current.set(b.label, el)
                    else boxes.current.delete(b.label)
                  }}
                  className={cn(
                    "relative grid h-16 w-24 place-items-center rounded-lg border-2 border-dashed border-foreground/20 bg-background",
                    colors,
                    !v &&
                      (over === b.label || picked) &&
                      "border-brand/60 bg-brand/5",
                    v && "border-solid border-ok/40 bg-ok-soft",
                    bad && "border-bad/50 bg-bad-soft"
                  )}
                >
                  {v && (
                    <span data-flip={v.id} className={chip(v)} {...grip(v.id)}>
                      {v.text}
                    </span>
                  )}
                  {picked && (
                    <button
                      type="button"
                      ref={(el) => {
                        if (el) targets.current.set(b.label, el)
                        else targets.current.delete(b.label)
                      }}
                      aria-label={`Put ${valueOf(picked).text} in ${b.label}`}
                      className={cn(
                        "absolute inset-0 cursor-pointer rounded-md",
                        ring
                      )}
                      onClick={(e) => drop(b.label, e.detail === 0)}
                      onKeyDown={unpick}
                    />
                  )}
                </div>
                <span
                  className={cn(
                    "rounded-md bg-background px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted-foreground ring-1 ring-foreground/10",
                    colors,
                    bad && "text-bad ring-bad/40"
                  )}
                >
                  {b.type}
                </span>
              </div>
            )
          })}
        </div>
        <div ref={tray} className="flex h-9 items-center justify-center gap-2">
          {loose.map((v) => {
            const bad = note?.id === v.id && note.bad !== undefined
            return (
              <button
                key={v.id}
                type="button"
                data-flip={v.id}
                className={cn(chip(v), ring)}
                aria-pressed={picked === v.id}
                onClick={(e) => onPick(v.id, e.detail === 0)}
                onKeyDown={unpick}
                {...grip(v.id)}
              >
                {v.text}
                {bad && (
                  <XIcon className="size-3 text-bad" aria-label="Doesn’t fit" />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </Shell>
  )
}

const SHELF = ['"pen"', '"cup"', '"key"']

function Shelf() {
  const d = useDemo(3)
  const items = d.at === 3 ? [...SHELF, '"hat"'] : SHELF
  const captions = [
    "An array keeps items in order, like a shelf",
    "The slots count from 0, not 1",
    'items[1] is "cup", the second item',
    `push adds to the end. length is now ${items.length}`,
  ]
  const actions = ["Number the slots", "Get items[1]", 'Push "hat"']

  const chip = (v: string, hot = false) => (
    <span
      key={v}
      data-flip={`shelf-${v}`}
      className={cn(
        "rounded-md bg-background px-1.5 py-1 font-mono text-[0.75rem] text-brand ring-1 ring-foreground/10",
        move,
        hot && "ring-2 ring-brand"
      )}
    >
      {v}
    </span>
  )

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      <div className="flex h-7 items-center justify-end pr-1">
        {d.at < 3 && chip('"hat"')}
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <div
              className={cn(
                "grid h-14 w-full place-items-center",
                tile,
                move,
                !items[i] &&
                  "bg-transparent ring-0 outline-2 -outline-offset-2 outline-foreground/15 outline-dashed"
              )}
            >
              {items[i] && chip(items[i], d.at === 2 && i === 1)}
            </div>
            <span
              className={cn(
                "font-mono text-[0.6875rem] text-muted-foreground",
                move,
                d.at === 0 && "translate-y-1 opacity-0",
                d.at === 2 && i === 1 && "font-semibold text-brand"
              )}
            >
              {i}
            </span>
          </div>
        ))}
      </div>
      <p className="h-5 text-center font-mono text-[0.8125rem]">
        {d.at === 2 && (
          <span className="animate-rise">
            items[1] <span className="text-muted-foreground">is</span>{" "}
            <span className="text-brand">"cup"</span>
          </span>
        )}
        {d.at === 3 && (
          <span className="animate-rise">
            items.length <span className="text-muted-foreground">is</span>{" "}
            <Count to={4} />
          </span>
        )}
      </p>
    </Frame>
  )
}

// cat and act share their letters, so they add up to the same sum and collide.
const KEYS = {
  cat: sumOf("cat") % SIZE,
  act: sumOf("act") % SIZE,
  dog: sumOf("dog") % SIZE,
}

function Collide() {
  const d = useDemo(2)
  const shown =
    d.at >= 1 ? (["dog", "cat", "act"] as const) : (["dog", "cat"] as const)
  const hit = KEYS.act
  const captions = [
    `cat is in box ${KEYS.cat} and dog is in box ${KEYS.dog}`,
    `act has the same letters as cat, so it lands in box ${hit} too`,
    `To find act, go to box ${hit}, then check each key there`,
  ]
  const actions = ["Add act", "Find act"]

  const chip = (k: string, state?: "miss" | "found") => (
    <span
      key={k}
      data-flip={`col-${k}`}
      className={cn(
        "flex items-center gap-1 rounded-md bg-brand/10 px-1.5 py-0.5 font-mono text-[0.75rem] text-brand ring-1 ring-brand/20",
        move,
        state === "miss" &&
          "bg-transparent text-muted-foreground ring-foreground/10",
        state === "found" && "bg-ok/10 text-ok ring-2 ring-ok"
      )}
    >
      {k}
      {state === "found" && <CheckIcon className="size-3" aria-label="Found" />}
    </span>
  )

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      <div className="grid h-7 place-items-center">
        {d.at === 0 && chip("act")}
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {Array.from({ length: SIZE }, (_, b) => (
          <div
            key={b}
            className={cn(
              "flex h-24 flex-col items-center justify-end gap-1 pb-1.5",
              tile,
              move,
              d.at >= 1 && b === hit && "ring-2 ring-brand"
            )}
          >
            {shown
              .filter((k) => KEYS[k] === b)
              .map((k) =>
                chip(
                  k,
                  d.at === 2 && b === hit
                    ? k === "act"
                      ? "found"
                      : "miss"
                    : undefined
                )
              )}
            <span className="font-mono text-[0.6875rem] text-muted-foreground">
              {b}
            </span>
          </div>
        ))}
      </div>
    </Frame>
  )
}

const b64 = (s: string) =>
  btoa(s).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_")
const HEADER = b64('{"alg":"HS256","typ":"JWT"}')
// The real signature is an HMAC. A short SHA-256 stands in for it here.
const sign = (payload: string) =>
  sha256(`${HEADER}.${payload}.server-secret`).slice(0, 22)

function Token() {
  const d = useDemo(3)
  const name = d.at === 3 ? "Bob" : "Ana"
  const json = `{"name":"${name}"}`
  const payload = b64(json)
  const signature = sign(b64('{"name":"Ana"}'))
  const tampered = d.at === 3
  const split = d.at >= 1

  const captions = [
    "A token looks like one long string",
    "Two dots split it into three parts",
    "The payload is only encoded, so anyone can read it",
    "The payload changed but the signature didn't, so the server says no",
  ]
  const actions = ["Split at the dots", "Read the payload", "Change Ana to Bob"]

  const parts = [
    { label: "header", text: HEADER, tone: "text-muted-foreground" },
    { label: "payload", text: payload, tone: "text-brand" },
    {
      label: "signature",
      text: signature,
      tone: tampered ? "text-bad" : "text-ok",
    },
  ]

  if (!split)
    return (
      <Frame demo={d} caption={captions[0]} action={actions[0]}>
        <code
          className={cn(
            "px-3 py-2.5 font-mono text-[0.8125rem] break-all",
            tile
          )}
        >
          {parts.map((p, i) => (
            <span key={p.label}>
              {i > 0 && <span className="text-foreground">.</span>}
              <span className={p.tone} data-flip={`tok-${p.label}`}>
                {p.text}
              </span>
            </span>
          ))}
        </code>
      </Frame>
    )

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      {parts.map((p, i) => (
        <div
          key={p.label}
          className={cn(
            "flex flex-col gap-1 px-3 py-2.5",
            tile,
            move,
            p.label === "payload" && tampered && "ring-2 ring-brand/60",
            p.label === "signature" && tampered && "animate-nudge ring-bad/50"
          )}
          style={
            p.label === "signature" && tampered
              ? { animationDelay: "500ms" }
              : undefined
          }
        >
          <div className="flex items-center gap-2">
            <span className="font-mono text-[0.6875rem] text-muted-foreground">
              {i + 1} · {p.label}
            </span>
            {p.label === "signature" && tampered && (
              <XIcon
                className="ml-auto size-4 animate-rise text-bad"
                style={{ animationDelay: "560ms" }}
                aria-label="Doesn't match"
              />
            )}
          </div>
          <code
            className={cn("font-mono text-[0.8125rem] break-all", p.tone)}
            data-flip={`tok-${p.label}`}
          >
            {p.text}
          </code>
          {p.label === "payload" && d.at >= 2 && (
            <code
              key={json}
              className="animate-rise font-mono text-[0.8125rem] text-foreground"
            >
              {json}
            </code>
          )}
        </div>
      ))}
    </Frame>
  )
}

type Tone = "ok" | "bad" | "plain"

// A short result with a mark, used by the auth figures.
function Verdict({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span
      className={cn(
        "flex animate-rise items-center gap-1 text-xs",
        tone === "ok" && "text-ok",
        tone === "bad" && "text-bad",
        tone === "plain" && "text-muted-foreground"
      )}
    >
      {tone === "ok" && <CheckIcon className="size-3.5 shrink-0" aria-hidden />}
      {tone === "bad" && <XIcon className="size-3.5 shrink-0" aria-hidden />}
      {children}
    </span>
  )
}

function TokenChip({
  label = "token",
  flip,
  tone = "brand",
}: {
  label?: string
  flip?: string
  tone?: "brand" | "bad" | "off"
}) {
  return (
    <span
      data-flip={flip}
      className={cn(
        "inline-flex w-fit items-center gap-1 rounded-md bg-background px-1.5 py-0.5 font-mono text-[0.75rem] whitespace-nowrap ring-1",
        tone === "brand" && "text-brand ring-brand/30",
        tone === "bad" && "text-bad ring-bad/40",
        tone === "off" &&
          "text-muted-foreground line-through ring-foreground/10"
      )}
    >
      <KeyRoundIcon className="size-3 shrink-0" aria-hidden="true" />
      {label}
    </span>
  )
}

// One place in a figure: a name on the left, what it holds or says on the right.
function Place({
  name,
  hot,
  bad,
  children,
}: {
  name: string
  hot?: boolean
  bad?: boolean
  children?: ReactNode
}) {
  return (
    <div
      className={cn(
        "flex min-h-11 items-center justify-between gap-3 px-3 py-2",
        tile,
        move,
        hot && "ring-2 ring-brand/60",
        bad && "ring-2 ring-bad/50"
      )}
    >
      <span className="text-[0.8125rem]">{name}</span>
      <span className="flex min-w-0 flex-wrap items-center justify-end gap-x-2 gap-y-1">
        {children}
      </span>
    </div>
  )
}

function Storage() {
  const d = useDemo(2)
  const captions = [
    "The same token in three places",
    "localStorage hands it over. The cookie can't be read at all",
    "After a reload the variable is empty, the other two still have it",
  ]
  const actions = ["Let a script look", "Reload the page"]
  const places: {
    name: string
    script: [Tone, string]
    reload: [Tone, string]
  }[] = [
    {
      name: "localStorage",
      script: ["bad", "easy to read"],
      reload: ["ok", "still there"],
    },
    {
      name: "a variable",
      script: ["plain", "harder to grab"],
      reload: ["plain", "gone"],
    },
    {
      name: "HttpOnly cookie",
      script: ["ok", "can't read it"],
      reload: ["ok", "still there"],
    },
  ]

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      {places.map((p) => {
        const gone = d.at === 2 && p.reload[1] === "gone"
        const [tone, text] = d.at === 2 ? p.reload : p.script
        return (
          <Place
            key={p.name}
            name={p.name}
            bad={d.at === 1 && p.script[0] === "bad"}
          >
            {d.at > 0 && (
              <Verdict key={d.at} tone={tone}>
                {text}
              </Verdict>
            )}
            {!gone && <TokenChip />}
          </Place>
        )
      })}
    </Frame>
  )
}

function Steal() {
  const d = useDemo(3)
  const captions = [
    "Ana's token sits in localStorage. Someone left a comment",
    "The comment was really a script, and the page ran it",
    "The script reads the token and sends it away",
    "Now the attacker is logged in as Ana, on their own computer",
  ]
  const actions = ["Open the page", "Read localStorage", "Use the token"]

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      <p className="text-xs text-muted-foreground">Ana's browser</p>
      <Place name="Comment" bad={d.at >= 1}>
        {d.at === 0 ? (
          <span className="text-xs text-muted-foreground">Nice post!</span>
        ) : (
          <Verdict tone="bad">a script is running</Verdict>
        )}
      </Place>
      <Place name="localStorage" hot={d.at === 2}>
        <TokenChip flip={d.at < 2 ? "stolen" : undefined} />
      </Place>
      <p className="pt-1 text-xs text-muted-foreground">
        The attacker's computer
      </p>
      <Place name="Stolen" bad={d.at >= 2}>
        {d.at < 2 ? (
          <span className="text-xs text-muted-foreground">nothing yet</span>
        ) : (
          <>
            {d.at === 3 && <Verdict tone="bad">logged in as Ana</Verdict>}
            <TokenChip flip="stolen" tone="bad" />
          </>
        )}
      </Place>
    </Frame>
  )
}

function HttpOnly() {
  const d = useDemo(3)
  const captions = [
    "The same bad script, but the token is in an HttpOnly cookie",
    "Reading the cookie gives the script nothing",
    "But it can send a request, and the browser adds the cookie",
    "Close the page and the script stops. It has no token to take along",
  ]
  const actions = ["Read the cookie", "Send a request", "Close the page"]
  const closed = d.at === 3

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      <Place name="Bad script" bad={d.at === 2}>
        {d.at === 0 && <Verdict tone="plain">running</Verdict>}
        {d.at === 1 && <Verdict tone="ok">can't read the token</Verdict>}
        {d.at === 2 && <Verdict tone="bad">sends a request</Verdict>}
        {closed && <Verdict tone="ok">stopped, empty-handed</Verdict>}
      </Place>
      <Place name="HttpOnly cookie">
        {d.at !== 2 && <TokenChip flip="cookie" />}
        {d.at === 2 && <Verdict tone="plain">goes along</Verdict>}
      </Place>
      <Place name="Your server" bad={d.at === 2}>
        {d.at === 2 ? (
          <>
            <Verdict tone="bad">says yes, it looks like Ana</Verdict>
            <TokenChip flip="cookie" />
          </>
        ) : (
          <span className="text-xs text-muted-foreground">waiting</span>
        )}
      </Place>
    </Frame>
  )
}

function Csrf() {
  const d = useDemo(3)
  const lax = d.at >= 2
  const captions = [
    "Ana is logged in to her bank, then opens another site",
    "The cookie went along, so the bank thinks Ana sent it",
    "Now the bank's cookie has SameSite=Lax",
    "Another site sent the form, so the cookie stays home",
  ]
  const actions = ["Send its hidden form", "Turn on SameSite", "Send it again"]

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      <Place name="Other site" hot={d.at === 1 || d.at === 3}>
        <span className="font-mono text-xs text-muted-foreground">
          POST bank.example/send
        </span>
      </Place>
      <Place name="Ana's cookie">
        {lax && <Verdict tone="ok">SameSite=Lax</Verdict>}
        {d.at !== 1 && <TokenChip flip="csrf" />}
      </Place>
      <Place name="Bank" bad={d.at === 1}>
        {d.at === 1 && (
          <>
            <Verdict tone="bad">money sent</Verdict>
            <TokenChip flip="csrf" />
          </>
        )}
        {d.at === 3 && <Verdict tone="ok">401, who are you?</Verdict>}
        {(d.at === 0 || d.at === 2) && (
          <span className="text-xs text-muted-foreground">waiting</span>
        )}
      </Place>
    </Frame>
  )
}

function Refresh() {
  const d = useDemo(3)
  const captions = [
    "Ana just logged in and has two tokens",
    "15 minutes later the access token is expired",
    "The refresh token got her a new pair, and the old card is void",
    "Someone used the old card, so the server cancels the login",
  ]
  const actions = ["Wait 15 minutes", "Refresh", "Use the old refresh token"]
  const pair = d.at >= 2 ? 2 : 1

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      <Place name="Access token" hot={d.at === 2}>
        {d.at === 0 && <Verdict tone="ok">15 minutes left</Verdict>}
        {d.at === 1 && <Verdict tone="bad">expired</Verdict>}
        {d.at === 2 && <Verdict tone="ok">15 minutes left</Verdict>}
        {d.at === 3 && <Verdict tone="plain">runs out soon</Verdict>}
        <TokenChip label={`pass ${pair}`} tone={d.at === 1 ? "off" : "brand"} />
      </Place>
      <Place name="Refresh token" hot={d.at === 2}>
        {d.at === 3 && <Verdict tone="bad">cancelled</Verdict>}
        <TokenChip label={`card ${pair}`} tone={d.at === 3 ? "off" : "brand"} />
      </Place>
      <Place name="Old refresh token" bad={d.at === 3}>
        {d.at < 2 && (
          <span className="text-xs text-muted-foreground">none yet</span>
        )}
        {d.at === 3 && <Verdict tone="bad">used twice</Verdict>}
        {d.at >= 2 && <TokenChip label="card 1" tone="off" />}
      </Place>
    </Frame>
  )
}

export function Figure({ name }: { name: FigureName }) {
  switch (name) {
    case "fingerprint":
      return <Fingerprint />
    case "same":
      return <Same />
    case "change":
      return <Change />
    case "one-way":
      return <OneWay />
    case "letters":
      return <Letters />
    case "buckets":
      return <Buckets />
    case "box":
      return <Box />
    case "shelf":
      return <Shelf />
    case "collide":
      return <Collide />
    case "token":
      return <Token />
    case "storage":
      return <Storage />
    case "steal":
      return <Steal />
    case "http-only":
      return <HttpOnly />
    case "csrf":
      return <Csrf />
    case "refresh":
      return <Refresh />
  }
}
