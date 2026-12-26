import { useState } from "react"
import { CheckIcon, PlayIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { CodeEditor } from "./code-editor"
import { useUi } from "@/i18n"
import { faultText } from "@/lib/fault"
import { runScript, type ScriptResult } from "@/lib/run-code"
import { cn } from "@/lib/utils"

type Props = {
  prompt: string
  lang: "js" | "ts"
  starter: string
  solution: string
  expected: string
  hint: string
  done: boolean
  onDone: () => void
}

const norm = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n")
    .trim()

export function RunBlock({
  prompt,
  lang,
  starter,
  solution,
  expected,
  hint,
  done,
  onDone,
}: Props) {
  const t = useUi()
  const [src, setSrc] = useState(done ? solution : starter)
  const [out, setOut] = useState<ScriptResult | null>(null)
  const [running, setRunning] = useState(false)
  const [tries, setTries] = useState(0)
  const [solved, setSolved] = useState(done)
  const [ranStarter, setRanStarter] = useState(false)

  const run = async () => {
    setRunning(true)
    const res = await runScript(src, lang)
    setRunning(false)
    setOut(res)
    // Running the untouched starter is the first step, not a wrong answer.
    setRanStarter(src === starter)
    if (!res.error && norm(res.logs.join("\n")) === norm(expected)) {
      if (!solved) {
        setSolved(true)
        onDone()
      }
    } else if (src !== starter) setTries((t) => t + 1)
  }

  const wrong = !!out && !solved && !ranStarter

  const output = out && (
    <div
      className={cn(
        "border-t border-foreground/10 bg-background px-3 py-3 font-mono text-[0.8438rem] leading-[1.375rem] sm:px-4",
        solved && "border-ok/30 bg-ok-soft"
      )}
      aria-live="polite"
    >
      <p className="mb-1 flex items-center gap-1.5 font-sans text-xs font-medium text-muted-foreground">
        {solved && (
          <CheckIcon className="size-3.5 text-ok" aria-hidden="true" />
        )}
        {solved ? t.run.matches : t.run.output}
      </p>
      {out.logs.map((l, i) => (
        <p key={i} className="whitespace-pre-wrap">
          {l}
        </p>
      ))}
      {out.error && (
        <p className="whitespace-pre-wrap text-bad">
          {faultText(t, out.error)}
        </p>
      )}
      {!out.logs.length && !out.error && (
        <p className="text-muted-foreground">{t.run.nothing}</p>
      )}
    </div>
  )

  return (
    <div className="flex flex-col gap-4">
      <p className="font-medium">{prompt}</p>
      <CodeEditor
        value={src}
        onChange={setSrc}
        label={t.common.code}
        fileName={`main.${lang}`}
        live={false}
        actions={
          <Button
            size="sm"
            className="h-8 bg-ok px-3 text-white hover:bg-ok/90"
            onClick={run}
            disabled={running}
          >
            {running ? (
              <Spinner data-icon="inline-start" />
            ) : (
              <PlayIcon data-icon="inline-start" />
            )}
            {t.common.run}
          </Button>
        }
        footer={output}
      />
      {(wrong || (tries > 1 && !solved)) && (
        <div className="flex flex-wrap items-center gap-3">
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
          {tries > 1 && !solved && (
            <Button variant="ghost" onClick={() => setSrc(solution)}>
              {t.common.showAnswer}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
