import type { CSSProperties, ReactNode } from "react"
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  FileTextIcon,
  TypeIcon,
  XIcon,
} from "lucide-react"
import { sha256 } from "@/lib/sha256"
import { cn } from "@/lib/utils"

export type FigureName =
  "fingerprint" | "same" | "change" | "one-way" | "letters" | "buckets" | "box"

// Each figure reveals its parts in reading order, once, when the step opens.
const step = (i: number): CSSProperties => ({ animationDelay: `${i * 160}ms` })

function Frame({
  caption,
  children,
}: {
  caption: string
  children: ReactNode
}) {
  return (
    <figure className="flex flex-col gap-3 rounded-xl bg-muted/50 p-4 ring-1 ring-foreground/5">
      {children}
      <figcaption className="text-center text-xs text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}

function HashText({
  text,
  n = 12,
  className,
}: {
  text: string
  n?: number
  className?: string
}) {
  return (
    <code className={cn("font-mono text-[0.8125rem] text-brand", className)}>
      {sha256(text).slice(0, n)}…
    </code>
  )
}

const Arrow = () => (
  <ArrowRightIcon
    className="size-3.5 shrink-0 text-muted-foreground"
    aria-hidden="true"
  />
)

export function Figure({ name }: { name: FigureName }) {
  switch (name) {
    case "fingerprint":
      return (
        <Frame caption="Any size in, the same size out">
          {[
            { icon: TypeIcon, label: "hi", text: "hi" },
            {
              icon: FileTextIcon,
              label: "a sentence",
              text: "a whole sentence of text",
            },
            {
              icon: BookOpenIcon,
              label: "a whole book",
              text: "imagine a whole book here",
            },
          ].map((r, i) => (
            <div
              key={r.label}
              className="grid animate-rise grid-cols-[1rem_minmax(0,1fr)_0.875rem_auto] items-center gap-2.5 rounded-lg bg-background px-3 py-2.5 ring-1 ring-foreground/10"
              style={step(i)}
            >
              <r.icon
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <span className="truncate text-[0.8125rem]">{r.label}</span>
              <Arrow />
              <HashText text={r.text} />
            </div>
          ))}
        </Frame>
      )

    case "same":
      return (
        <Frame caption="Same text, same hash, every time">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="flex animate-rise items-center gap-2.5 rounded-lg bg-background px-3 py-2.5 ring-1 ring-foreground/10"
              style={step(i)}
            >
              <code className="font-mono text-[0.8125rem]">cat</code>
              <Arrow />
              <HashText text="cat" n={12} />
              {i === 1 && (
                <CheckIcon
                  className="ml-auto size-4 text-ok"
                  aria-label="Match"
                />
              )}
            </div>
          ))}
        </Frame>
      )

    case "change": {
      const a = sha256("hello").slice(0, 12)
      const b = sha256("hellp").slice(0, 12)
      return (
        <Frame caption="One letter changed, almost every character moved">
          {[
            { word: "hello", hash: a },
            { word: "hellp", hash: b },
          ].map((r, i) => (
            <div
              key={r.word}
              className="flex animate-rise items-center gap-2.5 rounded-lg bg-background px-3 py-2.5 ring-1 ring-foreground/10"
              style={step(i)}
            >
              <code className="font-mono text-[0.8125rem]">
                hell
                <span className={cn(i === 1 && "text-brand")}>{r.word[4]}</span>
              </code>
              <Arrow />
              <code className="font-mono text-[0.8125rem]">
                {[...r.hash].map((c, j) => (
                  <span
                    key={j}
                    className={
                      i === 1 && a[j] !== c
                        ? "text-brand"
                        : "text-muted-foreground"
                    }
                  >
                    {c}
                  </span>
                ))}
                …
              </code>
            </div>
          ))}
        </Frame>
      )
    }

    case "one-way":
      return (
        <Frame caption="Text to hash is easy. Hash back to text isn't possible">
          <div
            className="flex animate-rise items-center gap-2.5 rounded-lg bg-background px-3 py-2.5 ring-1 ring-foreground/10"
            style={step(0)}
          >
            <code className="font-mono text-[0.8125rem]">hello</code>
            <ArrowRightIcon className="size-3.5 text-ok" aria-hidden="true" />
            <HashText text="hello" />
            <CheckIcon className="ml-auto size-4 text-ok" aria-label="Works" />
          </div>
          <div
            className="flex animate-rise items-center gap-2.5 rounded-lg bg-background px-3 py-2.5 ring-1 ring-foreground/10"
            style={step(1)}
          >
            <HashText text="hello" />
            <ArrowRightIcon className="size-3.5 text-bad" aria-hidden="true" />
            <code className="font-mono text-[0.8125rem] text-muted-foreground">
              ?????
            </code>
            <XIcon
              className="ml-auto size-4 text-bad"
              aria-label="Not possible"
            />
          </div>
        </Frame>
      )

    case "letters":
      return (
        <Frame caption="Each letter has its own number">
          <div className="flex justify-center gap-2">
            {["c", "a", "t"].map((ch, i) => (
              <div
                key={ch}
                className="flex w-16 animate-rise flex-col items-center gap-1 rounded-lg bg-background py-3 ring-1 ring-foreground/10"
                style={step(i)}
              >
                <span className="font-mono text-2xl font-semibold">{ch}</span>
                <span className="font-mono text-xs text-brand">
                  {ch.charCodeAt(0)}
                </span>
              </div>
            ))}
          </div>
        </Frame>
      )

    case "buckets":
      return (
        <Frame caption="Add the letters, then the remainder picks the box">
          <p
            className="animate-rise text-center font-mono text-[0.8125rem]"
            style={step(0)}
          >
            cat <span className="text-muted-foreground">→</span> 99 + 97 + 116 ={" "}
            <span className="text-brand">312</span>
          </p>
          <p
            className="animate-rise text-center font-mono text-[0.8125rem]"
            style={step(1)}
          >
            312 % 5 = <span className="text-brand">2</span>
          </p>
          <div
            className="grid animate-rise grid-cols-5 gap-1.5"
            style={step(2)}
          >
            {[0, 1, 2, 3, 4].map((b) => (
              <div
                key={b}
                className={cn(
                  "flex h-16 flex-col items-center justify-end gap-1 rounded-lg bg-background pb-1.5 ring-1 ring-foreground/10",
                  b === 2 && "ring-2 ring-brand"
                )}
              >
                {b === 2 && (
                  <span className="rounded bg-brand/10 px-1.5 py-0.5 font-mono text-[0.6875rem] text-brand">
                    cat
                  </span>
                )}
                <span className="font-mono text-[0.6875rem] text-muted-foreground">
                  {b}
                </span>
              </div>
            ))}
          </div>
        </Frame>
      )

    case "box":
      return (
        <Frame caption="A variable is a labeled box. The type says what fits inside">
          <div className="flex justify-center gap-3">
            {[
              { label: "name", type: "string", value: '"Ana"' },
              { label: "age", type: "number", value: "30" },
            ].map((b, i) => (
              <div
                key={b.label}
                className="flex animate-rise flex-col items-center gap-1.5"
                style={step(i)}
              >
                <span className="font-mono text-xs font-medium">{b.label}</span>
                <div className="grid h-16 w-24 place-items-center rounded-lg border-2 border-dashed border-foreground/20 bg-background font-mono text-[0.8125rem] text-brand">
                  {b.value}
                </div>
                <span className="rounded-md bg-background px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted-foreground ring-1 ring-foreground/10">
                  {b.type}
                </span>
              </div>
            ))}
          </div>
        </Frame>
      )
  }
}
