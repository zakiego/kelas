import { useEffect, useRef, useState } from "react"
import { CheckIcon, PlayIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { LiveBuckets } from "./bucket-board"
import { CodeEditor } from "./code-editor"
import { CodeSnippet, RichText } from "./snippet"
import { gradeWrite, joinCode, type Grade } from "@/lib/grade-write"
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
        "border-t border-foreground/10 bg-background px-3 py-3 font-mono text-[0.8438rem] leading-[1.375rem] sm:px-4",
        right && "border-ok/30 bg-ok-soft"
      )}
    >
      {grade && !right && (
        <div className="mb-3" aria-live="polite">
          <Label>Yours prints</Label>
          {grade.logs.map((l, i) => (
            <p key={i} className="[overflow-wrap:anywhere] whitespace-pre-wrap">
              {l}
            </p>
          ))}
          {grade.error && (
            <p className="whitespace-pre-wrap text-bad">{grade.error}</p>
          )}
          {!grade.logs.join("") && !grade.error && (
            <p className="text-muted-foreground">Nothing</p>
          )}
        </div>
      )}
      <Label>
        {right && <CheckIcon className="size-3.5 text-ok" aria-hidden="true" />}
        {right ? "Correct" : "Should print"}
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
        label="Your code"
        fileName={`main.${lang}`}
        live={false}
        before={before}
        after={after}
        minRows={3}
        placeholder="Write your code here"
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
            Run
          </Button>
        }
        footer={output}
      />
      {grade?.status === "offline" && (
        <p className="text-[0.8125rem] text-bad" aria-live="polite">
          The type checker didn't load. Check your connection and press Run
          again
        </p>
      )}
      {helping && (
        <div
          className="flex flex-col items-start gap-2 text-[0.8125rem] text-muted-foreground"
          aria-live="polite"
        >
          {grade?.status === "wrong" &&
            grade.notes.map((note) => (
              <p key={note} className="text-bad">
                {note}
              </p>
            ))}
          {hints.slice(0, wrongs.length).map((hint, i) => (
            <p key={hint}>
              <span className="font-semibold text-foreground">
                Hint {i + 1}.
              </span>{" "}
              {hint}
            </p>
          ))}
          {wrongs.length > hints.length &&
            (answer ? (
              <div className="flex w-full flex-col gap-2">
                <p>One way to write it. Now type it in yourself</p>
                <CodeSnippet wrap code={{ lang, src: solution }} />
              </div>
            ) : (
              <Button variant="ghost" onClick={() => setAnswer(true)}>
                Show answer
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
