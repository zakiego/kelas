import { useState, type CSSProperties, type ReactNode } from "react"
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  FileTextIcon,
  RotateCcwIcon,
  TypeIcon,
  XIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { sha256 } from "@/lib/sha256"
import { useCountUp, useFlip, useScramble } from "@/lib/motion"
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

// Every figure is a small demo: nothing moves until the learner clicks, and each
// click plays one step.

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
    <figure className="flex flex-col gap-4 rounded-xl bg-muted/50 p-4 ring-1 ring-foreground/5">
      <div ref={demo.ref} className="flex flex-col gap-2.5">
        {children}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <figcaption
          className="min-w-0 flex-1 text-[0.8125rem] text-muted-foreground"
          aria-live="polite"
        >
          {caption}
        </figcaption>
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
      </div>
    </figure>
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

function Count({ to }: { to: number }) {
  return <span className="text-brand tabular-nums">{useCountUp(to)}</span>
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

const VALUES = [
  { id: "ana", text: '"Ana"', to: "name" },
  { id: "30", text: "30", to: "age" },
  { id: "hi", text: '"hi"', to: "age" },
] as const

function Box() {
  const d = useDemo(VALUES.length)
  const placed = VALUES.slice(0, d.at)
  const tray = VALUES.slice(d.at)
  const rejected = d.at === 3

  const captions = [
    "Two labeled boxes, each with a type",
    'name takes a string, so "Ana" fits',
    "age takes a number, so 30 fits",
    '"hi" is text, so age won\'t take it',
  ]
  const actions = ['Put "Ana" in name', "Put 30 in age", 'Try "hi" in age']

  const chip = (v: (typeof VALUES)[number], bad = false) => (
    <span
      key={v.id}
      data-flip={v.id}
      className={cn(
        "rounded-md bg-background px-2 py-1 font-mono text-[0.8125rem] text-brand ring-1 ring-foreground/10",
        bad && "flex items-center gap-1 bg-bad-soft text-bad ring-bad/40"
      )}
    >
      {v.text}
      {bad && <XIcon className="size-3" aria-label="Doesn't fit" />}
    </span>
  )

  return (
    <Frame demo={d} caption={captions[d.at]} action={actions[d.at]}>
      <div className="flex justify-center gap-4">
        {[
          { label: "name", type: "string" },
          { label: "age", type: "number" },
        ].map((b) => (
          <div key={b.label} className="flex flex-col items-center gap-1.5">
            <div
              className={cn(
                "grid h-8 place-items-center",
                rejected && b.label === "age" && "animate-nudge"
              )}
              style={{ animationDelay: "560ms" }}
            >
              {rejected && b.label === "age" && chip(VALUES[2], true)}
            </div>
            <span className="font-mono text-xs font-medium">{b.label}</span>
            <div
              className={cn(
                "grid h-16 w-24 place-items-center rounded-lg border-2 border-dashed border-foreground/20 bg-background",
                move,
                rejected && b.label === "age" && "border-bad/50"
              )}
            >
              {placed
                .filter((v) => v.to === b.label && v.id !== "hi")
                .map((v) => chip(v))}
            </div>
            <span
              className={cn(
                "rounded-md bg-background px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted-foreground ring-1 ring-foreground/10",
                move,
                rejected && b.label === "age" && "text-bad ring-bad/40"
              )}
            >
              {b.type}
            </span>
          </div>
        ))}
      </div>
      <div className="flex h-8 items-center justify-center gap-2">
        {tray.map((v) => chip(v))}
      </div>
    </Frame>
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
  }
}
