import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react"
import { RotateCcwIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useWords } from "@/i18n"
import { reduceMotion, useFlip } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { words } from "./figures/words/basics"
import { CARTON, Cup, Hat, Key, Pen, Room, Wall } from "./home-world"
import { ANA, ink, Person } from "./program-world"
import {
  Badge,
  hop,
  Label,
  Move,
  SceneFigure,
  type Point,
  type SceneProps,
} from "./scene-kit"

const BOXES = [
  { label: "name", type: "string", word: "const" },
  { label: "age", type: "number", word: "let" },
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
// What just happened to the value `id`. `bad` is the box that refused it, `out` the
// value it pushed out.
type Note = { id: ValueId; to: BoxLabel; bad?: BoxLabel; out?: ValueId }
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

// Hands-on: the learner drags each value into a box, or picks a value (tap or
// Enter) and then a box. A value of the wrong type bounces back and the box
// says why.
export const BoxFigure = () => <Boxes />

// The same boxes before there are types: any value fits. A const box is sealed after the
// first one, and a let box swaps it.
export const SealFigure = () => <Boxes sealed />

function Boxes({ sealed = false }: { sealed?: boolean }) {
  const all = useWords(words)
  const t = all.box
  const seal = all.seal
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

  const shut = (box: BoxLabel) =>
    sealed &&
    BOXES.find((b) => b.label === box)!.word === "const" &&
    !!slots[box]
  const refuses = (id: ValueId, to: BoxLabel) =>
    sealed ? shut(to) : valueOf(id).type !== typeOf(to)

  const holder = (id: ValueId) =>
    BOXES.find((b) => slots[b.label] === id)?.label ?? null
  const loose = VALUES.filter((v) => !holder(v.id))
  const done =
    slots.name !== null && (sealed ? slots.age !== null : slots.age === "30")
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
    const from = holder(id)
    if (to === from) return
    // Nothing goes out of a sealed box either.
    if (from && shut(from)) {
      shake(from)
      setNote({ id, to: from, bad: from })
      return
    }
    if (to === null) {
      setSlots((s) => ({ ...s, [from!]: null }))
      setNote(null)
      return
    }
    if (refuses(id, to)) {
      shake(to)
      setNote({ id, to, bad: to })
      return
    }
    const out = slots[to]
    const next = { ...slots, [to]: id }
    if (from) next[from] = null
    setSlots(next)
    setNote({ id, to, out: out ?? undefined })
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
    const back = refuses(picked, to) ? picked : null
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
    // Used up here, so it doesn't also close the tutor.
    e.preventDefault()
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

  const noteText = ({ id, to, bad, out }: Note) => {
    const { text, type } = valueOf(id)
    if (sealed) {
      if (bad) return seal.sealed(bad, valueOf(slots[bad]!).text)
      return out
        ? seal.swapped(to, text, valueOf(out).text)
        : seal.first(text, to)
    }
    if (bad) return t.wrong(text, type, bad)
    return out
      ? t.replaces(text, type, valueOf(out).text)
      : t.fits(text, type, to)
  }
  const caption = picked
    ? t.pick(valueOf(picked).text)
    : note && (note.bad || note.out || !done)
      ? noteText(note)
      : done
        ? (sealed ? seal : t).done
        : (sealed ? seal : t).start

  const grabbed = (id: ValueId) =>
    cn(
      "relative inline-grid touch-none place-items-center font-mono select-none",
      // At least 44px to grab, whatever the size of the thing.
      "before:absolute before:-inset-x-1 before:-inset-y-2.5 before:content-['']",
      "cursor-grab transition-[scale,filter] duration-150 ease-out",
      held === id && "z-10 scale-110 cursor-grabbing drop-shadow-lg",
      picked === id && "scale-110 drop-shadow-md"
    )
  const good = !note?.bad && (slots.name !== null || slots.age !== null)

  return (
    <figure className="@container overflow-hidden rounded-xl bg-muted/50 ring-1 ring-foreground/5">
      <div
        ref={ref}
        translate="no"
        className="relative isolate flex flex-col items-center overflow-hidden"
      >
        <Wall className="absolute inset-x-0 top-0 -z-30 h-[11.5rem] w-full" />
        <div
          className="absolute inset-x-0 top-[11.5rem] bottom-0 -z-10"
          style={{
            background: ink.wood,
            borderTop: `0.3rem solid ${ink.roof}`,
          }}
        />
        {/* Ana stands behind the table, between the two boxes. */}
        <svg
          viewBox="-34 -92 68 62"
          className="absolute top-[2.6rem] left-1/2 -z-20 h-[7.4rem] -translate-x-1/2 overflow-visible"
          aria-hidden="true"
        >
          <Person
            look={ANA}
            mood={note?.bad ? "oh" : good ? "happy" : "calm"}
            eyes={
              note?.bad === "name"
                ? -1
                : note?.bad
                  ? 1
                  : note?.to === "age"
                    ? 1
                    : note
                      ? -1
                      : 0
            }
          />
        </svg>
        <div className="flex justify-center gap-7 pt-[4.4rem] @xl:gap-14">
          {BOXES.map((b) => {
            const id = slots[b.label]
            const v = id && valueOf(id)
            const bad = note?.bad === b.label
            const lit = !v && (over === b.label || picked !== null)
            return (
              <div
                key={b.label}
                ref={(el) => {
                  if (el) boxes.current.set(b.label, el)
                  else boxes.current.delete(b.label)
                }}
                className="relative h-[7.75rem] w-[7rem]"
              >
                <Carton
                  // Anything fits through the big hole.
                  hole={sealed ? "number" : b.type}
                  mark={sealed ? b.word : b.type}
                  label={b.label}
                  lit={lit}
                />
                {v && (
                  <span
                    data-flip={v.id}
                    className={cn(
                      "absolute! bottom-(--in) left-1/2 -ml-(--half)",
                      grabbed(v.id)
                    )}
                    style={HOLE[v.type]}
                    {...grip(v.id)}
                  >
                    <Thing type={v.type}>{v.text}</Thing>
                  </span>
                )}
                {(bad || v) && (
                  <svg
                    viewBox="-14 -14 28 28"
                    className={cn(
                      "absolute bottom-[3.9rem] size-6",
                      // On the outside, so Ana's face stays in view.
                      b.label === "name" ? "-left-2" : "-right-2",
                      "animate-in duration-200 zoom-in-50"
                    )}
                    aria-hidden="true"
                  >
                    <Badge
                      kind={bad ? "no" : "yes"}
                      fill={bad ? ink.red : ink.green}
                      line={ink.paper}
                    />
                  </svg>
                )}
                {picked && (
                  <button
                    type="button"
                    ref={(el) => {
                      if (el) targets.current.set(b.label, el)
                      else targets.current.delete(b.label)
                    }}
                    aria-label={t.put(valueOf(picked).text, b.label)}
                    className={cn(
                      "absolute inset-0 cursor-pointer rounded-md",
                      ring
                    )}
                    onClick={(e) => drop(b.label, e.detail === 0)}
                    onKeyDown={unpick}
                  />
                )}
              </div>
            )
          })}
        </div>
        <div
          ref={tray}
          className="flex h-[4.25rem] items-center justify-center gap-4"
        >
          {loose.map((v) => (
            <button
              key={v.id}
              type="button"
              data-flip={v.id}
              className={cn(grabbed(v.id), "rounded-sm", ring)}
              aria-pressed={picked === v.id}
              aria-label={
                note?.id === v.id && note.bad
                  ? `${v.text}, ${(sealed ? seal : t).noFit}`
                  : v.text
              }
              onClick={(e) => onPick(v.id, e.detail === 0)}
              onKeyDown={unpick}
              {...grip(v.id)}
            >
              <Thing type={v.type}>{v.text}</Thing>
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3 p-4 @xl:flex-row @xl:items-center">
        <figcaption
          className="min-h-[2lh] flex-1 text-[0.8125rem] text-foreground/80 @xl:flex @xl:min-h-[2lh] @xl:items-center"
          aria-live="polite"
        >
          {caption}
        </figcaption>
        <Button
          variant="outline"
          className={cn(
            "self-end bg-background @xl:self-auto",
            !touched && "invisible"
          )}
          onClick={reset}
        >
          <RotateCcwIcon data-icon="inline-start" />
          {t.reset}
        </Button>
      </div>
    </figure>
  )
}

const ring =
  "outline-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"

// Where each kind stands: in the middle of its hole, and a bit into it.
const HOLE = {
  string: { "--half": "2rem", "--in": "5.15rem" },
  number: { "--half": "1.25rem", "--in": "4.95rem" },
} as Record<Value["type"], CSSProperties>

// Text is a strip of paper, a number is a wooden block. So the shape already says which
// hole it fits.
const Thing = ({
  type,
  children,
}: {
  type: Value["type"]
  children: ReactNode
}) =>
  type === "string" ? (
    <span
      className="grid h-7 w-16 place-items-center rounded-[0.2rem] border-2 text-[0.8125rem] font-semibold"
      style={{
        background: ink.paper,
        borderColor: ink.dark,
        color: ink.dark,
        boxShadow: `inset 0 -0.3rem 0 ${ink.shade}`,
      }}
    >
      {children}
    </span>
  ) : (
    <span
      className="grid size-10 place-items-center rounded-[0.3rem] border-2 text-base font-semibold"
      style={{
        background: ink.yellow,
        borderColor: ink.dark,
        color: ink.dark,
        boxShadow: `inset -0.3rem -0.3rem 0 ${ink.edge}`,
      }}
    >
      {children}
    </span>
  )

// A closed box with one hole in its lid: a slot for text, a square for a number.
const Carton = ({
  hole,
  mark,
  label,
  lit,
}: {
  hole: Value["type"]
  // What's written under the name.
  mark: string
  label: string
  lit: boolean
}) => (
  <svg
    viewBox="0 0 112 124"
    className="absolute inset-0 size-full"
    aria-hidden="true"
  >
    <ellipse cx={56} cy={120} rx={54} ry={4} fill={ink.dark} opacity={0.2} />
    <path
      d="M14 28H98L110 50H2Z"
      fill={CARTON.lid}
      stroke={ink.dark}
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
    <g
      style={{ transition: "stroke 150ms ease" }}
      fill={ink.dark}
      stroke={lit ? ink.paper : ink.dark}
      strokeWidth={lit ? 3 : 0}
    >
      {hole === "string" ? (
        <path d="M23 36H89L91 42H21Z" />
      ) : (
        <path d="M37 31H75L79 47H33Z" />
      )}
    </g>
    <path
      d="M2 50H110V116Q110 120 106 120H6Q2 120 2 116Z"
      fill={CARTON.front}
      stroke={ink.dark}
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
    <path d="M94 51H109V118.500H94Z" fill={CARTON.side} />
    <g transform="translate(56 71) rotate(-2)">
      <rect
        x={-33}
        y={-13}
        width={66}
        height={26}
        rx={2}
        fill={ink.paper}
        stroke={ink.dark}
        strokeWidth={2}
      />
      <Label at={[0, 5.5]} size={17} fill={ink.dark} mono>
        {label}
      </Label>
    </g>
    <Label at={[56, 107]} size={14} fill={ink.dark} mono>
      {mark}
    </Label>
  </svg>
)

const THINGS = [
  { name: "pen", draw: <Pen /> },
  { name: "cup", draw: <Cup /> },
  { name: "key", draw: <Key /> },
  { name: "hat", draw: <Hat /> },
]

// Shelf: three things, each in its own slot. The numbers start at 0, Ana asks for one by
// its number, and pushing a hat builds one more slot at the end.
function ShelfScene({ at, wide }: SceneProps) {
  const w = wide ? 640 : 320
  const h = wide ? 250 : 292
  const floor = wide ? 198 : 236
  const slot = wide ? 78 : 66
  const [left, top] = wide ? [64, 48] : [20, 48]
  const tall = 72
  const ana: Point = wide ? [500, floor + 26] : [262, floor + 30]
  const board: Point = wide ? [584, 56] : [76, 206]
  const middle = (i: number) => left + slot * (i + 0.5)
  const pushed = at === 3
  const hand: Point = [ana[0] - 35, ana[1] - 40]
  const last: Point = [middle(3), top + tall - 22]

  return (
    <>
      <Room w={w} h={h} floor={floor} />
      {/* The slots. The fourth only exists once something is pushed in. */}
      {THINGS.map(({ name, draw }, i) => {
        const extra = i === 3
        const lit = at === 2 && i === 1
        return (
          <Move
            key={name}
            to={[left + slot * i, extra && !pushed ? top - 14 : top]}
            show={!extra || pushed}
            delay={extra && pushed ? 80 : 0}
          >
            <rect
              width={slot}
              height={tall}
              fill={lit ? ink.sun : ink.shade}
              stroke={ink.roof}
              strokeWidth={6}
              style={{ transition: "fill 250ms ease" }}
            />
            {!extra && (
              <>
                <Move
                  to={[slot / 2, tall - 22]}
                  scale={lit ? 1.25 : 1}
                  ease="pop"
                  delay={lit ? 250 : 0}
                >
                  {draw}
                </Move>
              </>
            )}
            <Label at={[slot / 2, tall - 8]} size={12.5} fill={ink.dark} mono>
              {`"${name}"`}
            </Label>
            {/* Its number, on the edge of the shelf. */}
            <Move
              to={[slot / 2, tall + 12]}
              show={at > 0}
              scale={at > 0 ? (lit ? 1.25 : 1) : 0.5}
              delay={at === 1 ? i * 140 : extra ? 700 : 0}
              ease="pop"
            >
              <circle
                r={12}
                fill={lit ? ink.red : ink.dark}
                style={{ transition: "fill 250ms ease" }}
              />
              <Label at={[0, 5]} size={14.5} fill={ink.paper} mono>
                {i}
              </Label>
            </Move>
          </Move>
        )
      })}
      {/* The shelf's own name. */}
      <g transform={`translate(${left + 36} ${top - 16})`}>
        <rect
          x={-32}
          y={-13}
          width={64}
          height={25}
          rx={3}
          fill={ink.paper}
          stroke={ink.dark}
          strokeWidth={2}
        />
        <Label at={[0, 5]} size={15} fill={ink.dark} mono>
          items
        </Label>
      </g>
      {/* How many there are. */}
      <g transform={`translate(${board.join(" ")})`}>
        <rect
          x={-50}
          y={-30}
          width={100}
          height={62}
          rx={6}
          fill={ink.dark}
          stroke={ink.roof}
          strokeWidth={5}
        />
        <Label at={[0, -10]} size={11.5} fill={ink.paper} mono>
          items.length
        </Label>
        {[3, 4].map((n) => (
          <Move
            key={n}
            to={[0, 20]}
            show={pushed === (n === 4)}
            delay={pushed && n === 4 ? 750 : 0}
          >
            <Label at={[0, 0]} size={24} fill={ink.yellow} mono>
              {n}
            </Label>
          </Move>
        ))}
      </g>
      <g transform={`translate(${ana.join(" ")})`}>
        <Person
          look={ANA}
          eyes={-1}
          mood={at > 1 ? "happy" : "calm"}
          moodDelay={at === 3 ? 600 : 0}
          left={at === 3 ? 100 : 74}
        />
      </g>
      <Move
        to={pushed ? last : hand}
        via={pushed ? hop(hand, last, wide ? 26 : 40) : undefined}
        ms={650}
        delay={pushed ? 200 : 0}
      >
        <Hat />
      </Move>
      <Move
        to={wide ? [ana[0] - 6, ana[1] - 108] : [ana[0] - 14, ana[1] - 104]}
        show={at === 2}
      >
        <path d="M0 8L7 19L14 8Z" fill={ink.dark} />
        <rect x={-44} y={-15} width={88} height={27} rx={13} fill={ink.dark} />
        <Label at={[0, 3.5]} size={13.5} fill={ink.paper} mono>
          items[1]
        </Label>
      </Move>
    </>
  )
}

export function ShelfFigure() {
  return (
    <SceneFigure
      scene={ShelfScene}
      narrow={[320, 292]}
      wide={[640, 250]}
      text={useWords(words).shelf}
    />
  )
}
