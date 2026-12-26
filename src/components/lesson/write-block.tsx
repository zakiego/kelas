import { useEffect, useRef, useState } from "react"
import { CheckIcon, PlayIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { LiveBuckets } from "./bucket-board"
import { CodeEditor } from "./code-editor"
import { CodeSnippet, RichText } from "./snippet"
import { useUi } from "@/i18n"
import { faultText } from "@/lib/fault"
import { gradeWrite, joinCode, noteText, type Grade } from "@/lib/grade-write"
import { warmTypes } from "@/lib/type-check"
import type { WriteBlock as Block } from "@/lessons/types"
import { cn } from "@/lib/utils"

type Props = {
  block: Block
  done: boolean
  onDone: () => void
}

// The learner writes the code from an empty editor, and running it is the check.
export function WriteBlock({ block, done, onDone }: Props) {
  const { lang, before, after, solution, hints, visual } = block
  const ui = useUi()
  const t = ui.write
  const [src, setSrc] = useState(done ? solution : "")
  const [grade, setGrade] = useState<Grade | null>(null)
  const [running, setRunning] = useState(false)
  const [solved, setSolved] = useState(done)
  // Each different wrong answer counts once, so pressing Run again and again
  // doesn't walk through the hints to the answer.
  const [wrongs, setWrongs] = useState<string[]>([])
  // Formatted code to the code it came from, so formatting a wrong answer and
  // running it again isn't a new wrong try.
  const typed = useRef(new Map<string, string>())
  const [answer, setAnswer] = useState(false)
  const [drawn, setDrawn] = useState(
    done ? joinCode(before, solution, after) : visual?.start
  )

  useEffect(() => {
    if (lang === "ts") warmTypes()
  }, [lang])

  const run = async () => {
    setRunning(true)
    const res = await gradeWrite(block, src)
    setRunning(false)
    setGrade(res)
    if (visual && !res.error) setDrawn(joinCode(before, src, after))
    if (res.status === "right" && !solved) {
      setSolved(true)
      onDone()
    }
    const code = typed.current.get(src.trim()) ?? src.trim()
    if (res.status === "wrong" && !wrongs.includes(code))
      setWrongs([...wrongs, code])
  }

  const right = grade ? grade.status === "right" : solved
  const helping = wrongs.length > 0 && !solved

  const output = (
    <div
      className={cn(
        "border-t border-foreground/10 bg-background px-3 py-3 font-mono code-text sm:px-4",
        right && "border-ok/30 bg-ok-soft"
      )}
    >
      {grade && !right && (
        <div className="mb-3" aria-live="polite">
          <Label>{t.yours}</Label>
          {grade.logs.map((l, i) => (
            <p key={i} className="[overflow-wrap:anywhere] whitespace-pre-wrap">
              {l}
            </p>
          ))}
          {grade.error && (
            <p className="whitespace-pre-wrap text-bad">
              {faultText(ui, grade.error)}
            </p>
          )}
          {!grade.logs.join("") && !grade.error && (
            <p className="text-muted-foreground">{t.nothing}</p>
          )}
        </div>
      )}
      <Label>
        {right && <CheckIcon className="size-3.5 text-ok" aria-hidden="true" />}
        {right ? ui.common.correct : t.shouldPrint}
      </Label>
      <p
        className="[overflow-wrap:anywhere] whitespace-pre-wrap"
        aria-live="polite"
      >
        {block.expected}
      </p>
    </div>
  )

  return (
    <div className="flex flex-col gap-4">
      <p className="font-medium">
        <RichText text={block.prompt} />
      </p>
      {visual && drawn && <LiveBuckets fn={visual.fn} src={drawn} />}
      <CodeEditor
        value={src}
        onChange={setSrc}
        onFormat={(from, to) => {
          const code = typed.current.get(from.trim()) ?? from.trim()
          if (code !== to.trim()) typed.current.set(to.trim(), code)
        }}
        label={t.label}
        fileName={`main.${lang}`}
        live={false}
        before={before}
        after={after}
        minRows={3}
        placeholder={t.placeholder}
        symbols
        actions={
          <Button
            size="sm"
            className="h-8 bg-ok px-3 text-white hover:bg-ok/90"
            onClick={run}
            disabled={running || !src.trim()}
          >
            {running ? (
              <Spinner data-icon="inline-start" />
            ) : (
              <PlayIcon data-icon="inline-start" />
            )}
            {ui.common.run}
          </Button>
        }
        footer={output}
      />
      {grade?.status === "offline" && (
        <p className="text-[0.8125rem] text-bad" aria-live="polite">
          {t.offline}
        </p>
      )}
      {helping && (
        <div
          className="flex flex-col items-start gap-2 text-[0.8125rem] text-muted-foreground"
          aria-live="polite"
        >
          {grade?.status === "wrong" &&
            grade.notes.map((note, i) => (
              <p key={i} className="text-bad">
                {noteText(ui, block, note)}
              </p>
            ))}
          {hints.slice(0, wrongs.length).map((hint, i) => (
            <p key={i}>
              <span className="font-semibold text-foreground">
                {t.hint(i + 1)}
              </span>{" "}
              {hint}
            </p>
          ))}
          {wrongs.length > hints.length &&
            (answer ? (
              <div className="flex w-full flex-col gap-2">
                <p>{t.oneWay}</p>
                <CodeSnippet wrap code={{ lang, src: solution }} />
              </div>
            ) : (
              <Button variant="ghost" onClick={() => setAnswer(true)}>
                {ui.common.showAnswer}
              </Button>
            ))}
        </div>
      )}
    </div>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-1 flex items-center gap-1.5 font-sans text-xs font-medium text-muted-foreground">
      {children}
    </p>
  )
}
