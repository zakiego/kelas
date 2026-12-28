import { useAi } from "@/lib/ai-switch"
import { checkEssay } from "@/lib/essay"
import { CodeExercise } from "./code-exercise"
import { EssayBlock } from "./essay-block"
import { HashLab } from "./hash-lab"
import type { Kept } from "./kept"
import { OrderBlock } from "./order-block"
import { Quiz } from "./quiz"
import { ReadBlock } from "./read-block"
import { SortBlock } from "./sort-block"
import { TraceBlock } from "./trace-block"
import { TokenLab } from "./token-lab"
import { WriteBlock } from "./write-block"
import { useLang } from "@/i18n"
import { git } from "@/lib/git-steps"
import { loadParts } from "@/lib/load"
import { stepDraftKey } from "@/lib/drafts"
import type { Block } from "@/lessons/types"

type Props = {
  block: Block
  index: number
  // Like "hashing/what". Essay steps need it to ask the server for a check.
  lessonKey: string
  done: boolean
  rerun?: boolean
  kept?: Kept
  onKeep?: (kept: Kept) => void
  onDone: () => void
  // Continue, for the keys that also run code.
  onNext?: () => void
  // Players with their own Continue button hide the one inside reading steps.
  hideReadButton?: boolean
  solo?: boolean
  mustPass?: boolean
}

export function BlockView({
  block,
  index,
  lessonKey,
  done,
  rerun,
  kept,
  onKeep,
  onDone,
  onNext,
  hideReadButton,
  solo,
  mustPass,
}: Props) {
  const lang = useLang()
  const ai = useAi()
  const draftKey = stepDraftKey(lessonKey, index, block)
  switch (block.kind) {
    case "read":
      return (
        <ReadBlock
          body={block.body}
          figure={block.figure}
          code={block.code}
          table={block.table}
          tables={block.tables}
          repo={block}
          done={done}
          hideButton={hideReadButton}
          onDone={onDone}
        />
      )
    case "write": {
      const { GitStep } = git() ?? {}
      if (block.lang === "git")
        return (
          GitStep && (
            <GitStep
              block={block}
              draftKey={draftKey}
              done={done}
              solo={solo}
              kept={kept}
              onKeep={onKeep}
              onDone={onDone}
              onNext={onNext}
            />
          )
        )
      return (
        <WriteBlock
          block={block}
          draftKey={draftKey}
          done={done}
          rerun={rerun}
          solo={solo}
          kept={kept}
          onKeep={onKeep}
          onDone={onDone}
          onNext={onNext}
        />
      )
    }
    case "hash-lab":
      return (
        <HashLab
          goal={block.goal}
          word={block.word}
          draftKey={draftKey}
          done={done}
          kept={kept}
          onKeep={onKeep}
          onDone={onDone}
        />
      )
    case "token-lab":
      return (
        <TokenLab
          pieces={block.pieces}
          draftKey={draftKey}
          done={done}
          kept={kept}
          onKeep={onKeep}
          onDone={onDone}
        />
      )
    case "quiz":
      return (
        <Quiz
          question={block.question}
          code={block.code}
          table={block.table}
          tables={block.tables}
          repo={block}
          options={block.options}
          answer={block.answer}
          why={block.why}
          done={done}
          onDone={onDone}
        />
      )
    case "sort":
      return (
        <SortBlock
          block={block}
          draftKey={draftKey}
          done={done}
          solo={solo}
          onDone={onDone}
        />
      )
    case "order":
      return (
        <OrderBlock
          block={block}
          draftKey={draftKey}
          done={done}
          solo={solo}
          onDone={onDone}
          onNext={onNext}
        />
      )
    case "trace":
      return (
        <TraceBlock
          block={block}
          draftKey={draftKey}
          done={done}
          solo={solo}
          onDone={onDone}
          onNext={onNext}
        />
      )
    case "load": {
      const { LoadStep } = loadParts()!
      return (
        <LoadStep
          block={block}
          draftKey={draftKey}
          done={done}
          solo={solo}
          onDone={onDone}
          onNext={onNext}
        />
      )
    }
    case "essay":
      return (
        <EssayBlock
          question={block.question}
          code={block.code}
          table={block.table}
          tables={block.tables}
          repo={block}
          sample={block.sample}
          solo={solo}
          mustPass={mustPass}
          draftKey={draftKey}
          kept={kept}
          onKeep={onKeep}
          unchecked={!ai}
          check={(answer, signal) =>
            checkEssay({ lesson: lessonKey, step: index, answer, lang }, signal)
          }
          done={done}
          onDone={onDone}
        />
      )
    case "code":
      return (
        <CodeExercise
          fn={block.fn}
          starter={block.starter}
          solution={block.solution}
          tests={block.tests}
          visual={block.visual}
          kept={kept}
          onKeep={onKeep}
          onDone={onDone}
        />
      )
  }
}
