import { useState } from "react"
import { CheckIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { useUi } from "@/i18n"
import { cn } from "@/lib/utils"
import { GivenRepo } from "./given-repo"
import { GivenTables } from "./rows-table"
import { CodeSnippet, RichText } from "./snippet"
import { TextTable } from "./text-table"
import type { OnDatabase, OnRepo, OnTable, Snippet } from "@/lessons/types"

type Props = OnTable & {
  question: string
  code?: Snippet
  tables?: OnDatabase["tables"]
  repo?: OnRepo
  options: string[]
  answer: number
  why: string
  done?: boolean
  onDone: () => void
}

export function Quiz({
  question,
  code,
  table,
  tables,
  repo,
  options,
  answer,
  why,
  done = false,
  onDone,
}: Props) {
  const t = useUi()
  const [picked, setPicked] = useState<number[]>(done ? [answer] : [])
  const solved = picked.includes(answer)

  const pick = (i: number) => {
    if (solved || picked.includes(i)) return
    setPicked((p) => [...p, i])
    if (i === answer) onDone()
  }

  const last = picked.at(-1)

  return (
    <div
      className="flex flex-col gap-2.5"
      role="group"
      aria-label={question.replaceAll("`", "")}
    >
      <p className="mb-1 text-[0.9375rem] font-semibold">
        <RichText text={question} />
      </p>
      <TextTable table={table} />
      <GivenTables tables={tables} />
      <GivenRepo repo={repo} />
      {code && (
        <div className="mb-1.5">
          <CodeSnippet code={code} />
        </div>
      )}
      {options.map((option, i) => {
        const result = picked.includes(i)
          ? i === answer
            ? "right"
            : "wrong"
          : undefined
        return (
          <Button
            key={i}
            variant="outline"
            data-result={result}
            aria-pressed={!!result}
            onClick={() => pick(i)}
            className={cn(
              "h-auto min-h-11 justify-start gap-3 rounded-xl px-3 py-2.5 text-left whitespace-normal",
              "data-[result=right]:border-ok data-[result=right]:bg-ok-soft",
              "data-[result=wrong]:animate-nudge data-[result=wrong]:border-bad data-[result=wrong]:bg-bad-soft"
            )}
          >
            <Kbd
              className={cn(
                result === "right" && "bg-ok text-white",
                result === "wrong" && "bg-bad text-white"
              )}
            >
              {result === "right" ? (
                <CheckIcon />
              ) : result === "wrong" ? (
                <XIcon />
              ) : (
                i + 1
              )}
            </Kbd>
            <span className="min-w-0 [overflow-wrap:anywhere]">
              <RichText text={option} />
            </span>
          </Button>
        )
      })}
      <p
        className="min-h-5 text-[0.8125rem] text-muted-foreground"
        aria-live="polite"
      >
        {solved ? (
          <>
            <span className="font-semibold text-ok">{t.common.right}</span>{" "}
            <RichText text={why} />
          </>
        ) : last !== undefined ? (
          <>
            <span className="font-semibold text-bad">{t.common.notQuite}</span>{" "}
            {t.quiz.tryAnother}
          </>
        ) : null}
      </p>
    </div>
  )
}
