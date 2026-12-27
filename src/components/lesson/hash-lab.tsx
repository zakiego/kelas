import { useMemo, useRef, useState } from "react"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { useDraft } from "@/hooks/use-draft"
import { useUi } from "@/i18n"
import { sha256 } from "@/lib/sha256"
import { cn } from "@/lib/utils"
import type { Kept } from "./kept"

export type HashGoal = "any" | "repeat" | "change"

type Props = {
  goal: HashGoal
  word?: string
  draftKey?: string
  done?: boolean
  kept?: Kept
  onKeep?: (kept: Kept) => void
  onDone: () => void
}

export function HashLab({
  goal,
  word = "hello",
  draftKey,
  done = false,
  kept,
  onKeep,
  onDone,
}: Props) {
  const t = useUi().hashLab
  const root = useRef<HTMLDivElement>(null)
  const draft = useDraft({
    draftKey,
    done,
    root,
    restore: ({ text }) => {
      onChange(text)
      // Nothing changed for the learner, so the letters don't flip.
      setBefore(null)
    },
  })
  const [value, setValue] = useState(
    kept?.text ?? draft.first?.text ?? (goal === "change" ? word : "")
  )
  const [before, setBefore] = useState<string | null>(null)
  const fired = useRef(done)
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
        ? t.always
        : t.typeAnything
      : goal === "repeat"
        ? reached
          ? t.same
          : t.typeWord(word)
        : reached
          ? t.changed
          : t.changeOne(word)

  const onChange = (next: string) => {
    setBefore(hash)
    setValue(next)
    onKeep?.({ text: next })
    const right =
      goal === "any"
        ? next.length > 0
        : goal === "repeat"
          ? next === word
          : next !== word
    if (fired.current) return
    if (!right) {
      draft.save({ text: next })
      return
    }
    fired.current = true
    draft.drop()
    onDone()
  }

  return (
    <div ref={root} className="flex flex-col gap-4">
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
            {t.hashOf} <code className="font-mono text-foreground">{word}</code>
          </span>
          <HashGrid hash={target} tone={reached ? "ok" : "muted"} />
        </div>
      )}

      <Input
        aria-label={t.input}
        value={value}
        placeholder={goal === "repeat" ? word : t.placeholder}
        onValueChange={onChange}
        maxLength={40}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        className="h-11 font-mono"
      />
      {draft.early}

      <div className="flex flex-col gap-1.5">
        <span className="text-xs text-muted-foreground">
          {goal === "repeat" ? t.yours : t.hash}
        </span>
        {goal === "any" && !value ? (
          <div className="h-[6.875rem] max-w-[30rem] rounded-lg border border-dashed" />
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
          aria-label={t.progress}
          className="max-w-[30rem] flex-nowrap items-center"
        >
          <span className="order-last shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
            {t.count(changed)}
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
  const t = useUi().hashLab
  return (
    <div
      className="grid max-w-[30rem] grid-cols-16 gap-0.5 font-mono text-sm font-medium"
      role="img"
      aria-label={t.label(hash)}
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
