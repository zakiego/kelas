import { useMemo, useRef, useState } from "react"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { sha256 } from "@/lib/sha256"
import { cn } from "@/lib/utils"

export type HashGoal = "any" | "repeat" | "change"

type Props = {
  goal: HashGoal
  word?: string
  onDone: () => void
}

export function HashLab({ goal, word = "hello", onDone }: Props) {
  const [value, setValue] = useState(goal === "change" ? word : "")
  const [before, setBefore] = useState<string | null>(null)
  const fired = useRef(false)
  const hash = useMemo(() => sha256(value), [value])
  const target = useMemo(() => sha256(word), [word])

  const reached =
    goal === "any"
      ? value.length > 0
      : goal === "repeat"
        ? value === word
        : value !== word
  const changed = [...hash].filter((c, i) => target[i] !== c).length

  const say =
    goal === "any"
      ? value
        ? "That's its hash. Always 64 characters, whatever you type"
        : "Type anything, a word or a whole sentence"
      : goal === "repeat"
        ? reached
          ? "Same text, same hash. Every time"
          : `Type ${word} and compare the two hashes`
        : reached
          ? `You changed a little. ${changed} of 64 characters changed`
          : `Change one letter of ${word}`

  const onChange = (next: string) => {
    setBefore(hash)
    setValue(next)
    const done =
      goal === "any"
        ? next.length > 0
        : goal === "repeat"
          ? next === word
          : next !== word
    if (done && !fired.current) {
      fired.current = true
      onDone()
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <p
        className={cn(
          "flex items-center gap-2 font-medium",
          reached && "text-ok"
        )}
        aria-live="polite"
      >
        <span
          className={cn(
            "size-1.5 shrink-0 rounded-full bg-brand",
            reached && "bg-ok"
          )}
          aria-hidden="true"
        />
        {say}
      </p>

      {goal === "repeat" && (
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-muted-foreground">
            Hash of <code className="font-mono text-foreground">{word}</code>
          </span>
          <HashGrid hash={target} tone={reached ? "ok" : "muted"} />
        </div>
      )}

      <Input
        aria-label="Text to hash"
        value={value}
        placeholder={goal === "repeat" ? word : "Type here"}
        onValueChange={onChange}
        maxLength={40}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        className="h-11 font-mono"
      />

      <div className="flex flex-col gap-1.5">
        <span className="text-xs text-muted-foreground">
          {goal === "repeat" ? "Hash of what you typed" : "Hash"}
        </span>
        {goal === "any" && !value ? (
          <p className="grid h-[110px] max-w-[480px] place-items-center rounded-lg border border-dashed text-[13px] text-muted-foreground">
            Your hash shows here
          </p>
        ) : (
          <HashGrid
            hash={hash}
            before={before}
            compare={goal === "change" ? target : undefined}
            tone={goal === "repeat" && reached ? "ok" : "default"}
          />
        )}
      </div>

      {goal === "change" && (
        <Progress
          value={(changed / 64) * 100}
          aria-label="Characters changed"
          className="max-w-[480px] flex-nowrap items-center"
        >
          <span className="order-last shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
            {changed} of 64 changed
          </span>
        </Progress>
      )}
    </div>
  )
}

function HashGrid({
  hash,
  before,
  compare,
  tone = "default",
}: {
  hash: string
  before?: string | null
  compare?: string
  tone?: "default" | "muted" | "ok"
}) {
  return (
    <div
      className="grid max-w-[480px] grid-cols-16 gap-0.5 font-mono text-sm font-medium"
      role="img"
      aria-label={`Hash ${hash}`}
    >
      {[...hash].map((c, i) => {
        const flipped = !!before && before[i] !== c
        return (
          <span
            key={flipped ? `${hash}-${i}` : i}
            data-changed={compare && compare[i] !== c ? "" : undefined}
            className={cn(
              "grid h-6.5 place-items-center rounded transition-colors",
              tone === "muted" && "text-muted-foreground",
              tone === "ok" && "text-ok",
              tone === "default" &&
                (compare && compare[i] !== c
                  ? "text-brand"
                  : "text-foreground/80"),
              flipped && "animate-hash-flip"
            )}
          >
            {c}
          </span>
        )
      })}
    </div>
  )
}
