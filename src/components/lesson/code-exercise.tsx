import { useEffect, useRef, useState } from "react"
import { CheckIcon, CircleIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CodeEditor } from "./code-editor"
import { BucketBoard, BUCKET_KEYS, expectedBucket } from "./bucket-board"
import { runFunction, type CallResult } from "@/lib/run-code"
import type { CodeTest } from "@/lessons/types"
import { cn } from "@/lib/utils"

type Props = {
  fn: string
  starter: string
  solution: string
  tests: CodeTest[]
  visual?: "buckets"
  onDone: () => void
}

const show = (v: unknown) => (v === undefined ? "undefined" : JSON.stringify(v))

type Run = {
  error?: string
  tests: CallResult[]
  keys: CallResult[]
}

export function CodeExercise({
  fn,
  starter,
  solution,
  tests,
  visual,
  onDone,
}: Props) {
  const [src, setSrc] = useState(starter)
  const [size, setSize] = useState(5)
  const [run, setRun] = useState<Run | null>(null)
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
        onChange={setSrc}
        label="Code"
        fileName={`${fn}.js`}
      />
      <TestList fn={fn} tests={tests} run={run} testOk={testOk} />

      <div className="flex">
        <Button variant="ghost" onClick={() => setSrc(solution)}>
          Show answer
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
  return (
    <div className="flex flex-col gap-0.5 font-mono text-xs" aria-live="polite">
      {run?.error ? (
        <p className="flex gap-2 rounded-md bg-bad-soft px-2.5 py-1.5 text-bad">
          <XIcon className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {run.error}
        </p>
      ) : (
        tests.map((t, i) => {
          const state = !run ? "idle" : testOk(i) ? "pass" : "fail"
          const call = `${fn}(${t.args.map(show).join(", ")})`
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
                  aria-label="Pass"
                />
              ) : state === "fail" ? (
                <XIcon
                  className="mt-0.5 size-3.5 shrink-0 text-bad"
                  aria-label="Fail"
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
                    ? `wanted ${show(t.want)}, got ${run?.tests[i]?.error ?? show(run?.tests[i]?.value)}`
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
