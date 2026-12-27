import { useEffect, useRef, useState } from "react"
import { CheckIcon, CircleIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CodeEditor } from "./code-editor"
import { BucketBoard, BUCKET_KEYS, expectedBucket } from "./bucket-board"
import type { Kept } from "./kept"
import { useUi } from "@/i18n"
import { faultText, type Fault } from "@/lib/fault"
import { runFunction, type CallResult } from "@/lib/run-code"
import type { CodeTest } from "@/lessons/types"
import { cn } from "@/lib/utils"

type Props = {
  fn: string
  starter: string
  solution: string
  tests: CodeTest[]
  visual?: "buckets"
  kept?: Kept
  onKeep?: (kept: Kept) => void
  onDone: () => void
}

const show = (v: unknown) => (v === undefined ? "undefined" : JSON.stringify(v))

type Run = {
  error?: Fault
  tests: CallResult[]
  keys: CallResult[]
}

export function CodeExercise({
  fn,
  starter,
  solution,
  tests,
  visual,
  kept,
  onKeep,
  onDone,
}: Props) {
  const { common } = useUi()
  const [src, setSrc] = useState(kept?.text ?? starter)
  const [size, setSize] = useState(5)
  const [run, setRun] = useState<Run | null>(null)
  const edit = (next: string) => {
    setSrc(next)
    onKeep?.({ text: next })
  }
  const latest = useRef(0)
  const doneFired = useRef(false)

  useEffect(() => {
    const id = ++latest.current
    const t = setTimeout(async () => {
      const keyCalls = visual ? BUCKET_KEYS.map((k) => [k, size]) : []
      const calls = [...tests.map((t) => t.args), ...keyCalls]
      const res = await runFunction(src, fn, calls)
      if (id !== latest.current) return
      if (!res.ok) {
        return setRun({ error: res.error, tests: [], keys: [] })
      }
      let at = 0
      const take = (n: number) => res.values.slice(at, (at += n))
      setRun({
        tests: take(tests.length),
        keys: take(keyCalls.length),
      })
    }, 200)
    return () => clearTimeout(t)
  }, [src, size, fn, tests, visual])

  const testOk = (i: number) => run?.tests[i]?.value === tests[i].want
  const testsOk = !!run && !run.error && tests.every((_, i) => testOk(i))
  const keysOk =
    !visual ||
    BUCKET_KEYS.every((k, i) => run?.keys[i]?.value === expectedBucket(k, size))
  const passed = testsOk && keysOk

  useEffect(() => {
    if (passed && !doneFired.current) {
      doneFired.current = true
      onDone()
    }
  }, [passed, onDone])

  return (
    <div className="flex flex-col gap-4">
      {visual === "buckets" && (
        <BucketBoard
          size={size}
          onSize={setSize}
          values={run?.keys.map((r) => r.value)}
          passed={passed}
        />
      )}
      <CodeEditor
        value={src}
        onChange={edit}
        label={common.code}
        fileName={`${fn}.js`}
      />
      <TestList fn={fn} tests={tests} run={run} testOk={testOk} />

      <div className="flex">
        <Button variant="ghost" onClick={() => edit(solution)}>
          {common.showAnswer}
        </Button>
      </div>
    </div>
  )
}

function TestList({
  fn,
  tests,
  run,
  testOk,
}: {
  fn: string
  tests: CodeTest[]
  run: Run | null
  testOk: (i: number) => boolean
}) {
  const ui = useUi()
  return (
    <div className="flex flex-col gap-0.5 font-mono text-xs" aria-live="polite">
      {run?.error ? (
        <p className="flex gap-2 rounded-md bg-bad-soft px-2.5 py-1.5 text-bad">
          <XIcon className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {faultText(ui, run.error)}
        </p>
      ) : (
        tests.map((t, i) => {
          const state = !run ? "idle" : testOk(i) ? "pass" : "fail"
          const call = `${fn}(${t.args.map(show).join(", ")})`
          const res = run?.tests[i]
          const got = res?.error ? faultText(ui, res.error) : show(res?.value)
          return (
            <p
              key={call}
              className={cn(
                "flex items-start gap-2 rounded-md px-2.5 py-1.5",
                state === "fail" && "bg-bad-soft"
              )}
            >
              {state === "pass" ? (
                <CheckIcon
                  className="mt-0.5 size-3.5 shrink-0 text-ok"
                  aria-label={ui.exercise.pass}
                />
              ) : state === "fail" ? (
                <XIcon
                  className="mt-0.5 size-3.5 shrink-0 text-bad"
                  aria-label={ui.exercise.fail}
                />
              ) : (
                <CircleIcon
                  className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              )}
              <span>
                {call}{" "}
                <span className="text-muted-foreground">
                  {state === "fail"
                    ? ui.exercise.wanted(show(t.want), got)
                    : `→ ${show(t.want)}`}
                </span>
              </span>
            </p>
          )
        })
      )}
    </div>
  )
}
