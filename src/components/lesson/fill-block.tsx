import { useState, type FormEvent } from "react"
import { CheckIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUi } from "@/i18n"
import { LiveBuckets } from "./bucket-board"
import { Tokens } from "./snippet"
import type { CodeLines } from "@/lib/highlight"
import { cn } from "@/lib/utils"

type Props = {
  prompt: string
  before: string
  after: string
  answers: string[]
  hint: string
  visual?: { kind: "buckets"; fn: string; start: string }
  beforeLines?: CodeLines
  afterLines?: CodeLines
  done: boolean
  onDone: () => void
}

const norm = (s: string) => s.trim().replace(/\s+/g, " ")

export function FillBlock({
  prompt,
  before,
  after,
  answers,
  hint,
  visual,
  beforeLines,
  afterLines,
  done,
  onDone,
}: Props) {
  const t = useUi()
  const [value, setValue] = useState(done ? answers[0] : "")
  const [tries, setTries] = useState(0)
  const [solved, setSolved] = useState(done)
  const wrong = tries > 0 && !solved
  // Grow with the typed text. The extra 1ch keeps room for the caret, and the
  // calc adds the input's own padding and border so the text never gets clipped.
  const minChars = Math.max(...answers.map((a) => a.length), 3)
  const chars = Math.max(value.length, minChars) + 1
  const width = `calc(${chars}ch + 0.5rem + 2px)`

  const check = (e?: FormEvent) => {
    e?.preventDefault()
    if (solved) return
    if (answers.some((a) => norm(a) === norm(value))) {
      setSolved(true)
      onDone()
    } else setTries((t) => t + 1)
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={check}>
      <p className="font-medium">{prompt}</p>
      {visual && (
        <LiveBuckets
          fn={visual.fn}
          src={solved ? before + answers[0] + after : visual.start}
        />
      )}
      <pre className="overflow-x-auto rounded-xl bg-code px-3 py-3 font-mono code-text [overflow-wrap:anywhere] whitespace-pre-wrap [tab-size:4] text-code-foreground ring-1 ring-foreground/10 [--code-base-line:1.75rem] max-sm:[--code-base:1rem] sm:px-4 sm:whitespace-pre">
        <code>
          <Tokens lines={beforeLines} fallback={before} />
          <input
            aria-label={t.fill.blank}
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              if (tries) setTries(0)
            }}
            readOnly={solved}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            style={{ width }}
            className={cn(
              "mx-0.5 max-w-full rounded-md border border-dashed border-foreground/25 bg-background px-1 text-center font-mono text-code-foreground outline-none focus:border-ok",
              solved && "border-solid border-ok bg-ok/20",
              wrong && "border-solid border-bad bg-bad/20"
            )}
          />
          <Tokens lines={afterLines} fallback={after} />
        </code>
      </pre>
      <div className="flex min-h-8 flex-wrap items-center gap-3">
        {solved ? (
          <p
            className="flex items-center gap-2 text-[0.8125rem] font-medium text-ok"
            aria-live="polite"
          >
            <CheckIcon className="size-4" aria-hidden="true" />
            {t.common.correct}
          </p>
        ) : (
          <>
            <Button type="submit" disabled={!value.trim()}>
              {t.common.check}
            </Button>
            {wrong && (
              <p
                className="text-[0.8125rem] text-muted-foreground"
                aria-live="polite"
              >
                <span className="font-semibold text-bad">
                  {t.common.notQuite}
                </span>{" "}
                {hint}
              </p>
            )}
            {tries > 1 && (
              <Button
                variant="ghost"
                type="button"
                onClick={() => setValue(answers[0])}
              >
                {t.common.showAnswer}
              </Button>
            )}
          </>
        )}
      </div>
    </form>
  )
}
