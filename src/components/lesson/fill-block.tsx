import { useEffect, useState, type FormEvent } from "react"
import { CheckIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BucketBoard, BUCKET_KEYS, expectedBucket } from "./bucket-board"
import { Tokens } from "./snippet"
import { runFunction } from "@/lib/run-code"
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
      <pre className="overflow-x-auto rounded-xl bg-code px-3 py-3 font-mono text-base leading-7 [overflow-wrap:anywhere] whitespace-pre-wrap [tab-size:4] text-code-foreground ring-1 ring-foreground/10 sm:px-4 sm:text-[0.8438rem] sm:whitespace-pre">
        <code>
          <Tokens lines={beforeLines} fallback={before} />
          <input
            aria-label="Blank"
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
            Correct
          </p>
        ) : (
          <>
            <Button type="submit" disabled={!value.trim()}>
              Check
            </Button>
            {wrong && (
              <p
                className="text-[0.8125rem] text-muted-foreground"
                aria-live="polite"
              >
                <span className="font-semibold text-bad">Not quite.</span>{" "}
                {hint}
              </p>
            )}
            {tries > 1 && (
              <Button
                variant="ghost"
                type="button"
                onClick={() => setValue(answers[0])}
              >
                Show answer
              </Button>
            )}
          </>
        )}
      </div>
    </form>
  )
}

function LiveBuckets({ fn, src }: { fn: string; src: string }) {
  const [size, setSize] = useState(5)
  const [values, setValues] = useState<unknown[]>()

  useEffect(() => {
    let live = true
    runFunction(
      src,
      fn,
      BUCKET_KEYS.map((k) => [k, size])
    ).then((res) => {
      if (live) setValues(res.ok ? res.values.map((r) => r.value) : [])
    })
    return () => {
      live = false
    }
  }, [src, fn, size])

  const passed =
    !!values &&
    BUCKET_KEYS.every((k, i) => values[i] === expectedBucket(k, size))

  return (
    <BucketBoard size={size} onSize={setSize} values={values} passed={passed} />
  )
}
