import { checkEssay } from "@/lib/essay"
import { CodeExercise } from "./code-exercise"
import { EssayBlock } from "./essay-block"
import { HashLab } from "./hash-lab"
import type { Kept } from "./kept"
import { Quiz } from "./quiz"
import { ReadBlock } from "./read-block"
import { WriteBlock } from "./write-block"
import { useLang } from "@/i18n"
import type { Block } from "@/lessons/types"
import type { LessonTokens } from "@/lib/highlight"

type Props = {
  block: Block
  index: number
  // Like "hashing/what". Essay steps need it to ask the server for a check.
  lessonKey: string
  tokens?: LessonTokens
  done: boolean
  // A finished lesson opened again. Nothing from the first time shows up.
  review?: boolean
  kept?: Kept
  onKeep?: (kept: Kept) => void
  onDone: () => void
  // Players with their own Continue button hide the one inside reading steps.
  hideReadButton?: boolean
}

export function BlockView({
  block,
  index,
  lessonKey,
  tokens = {},
  done,
  review,
  kept,
  onKeep,
  onDone,
  hideReadButton,
}: Props) {
  const lang = useLang()
  switch (block.kind) {
    case "read":
      return (
        <ReadBlock
          body={block.body}
          figure={block.figure}
          code={block.code}
          lines={tokens[`${index}:code`]}
          done={done}
          hideButton={hideReadButton}
          onDone={onDone}
        />
      )
    case "write":
      return (
        <WriteBlock
          block={block}
          done={done}
          kept={kept}
          onKeep={onKeep}
          onDone={onDone}
        />
      )
    case "hash-lab":
      return (
        <HashLab
          goal={block.goal}
          word={block.word}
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
          lines={tokens[`${index}:code`]}
          options={block.options}
          answer={block.answer}
          why={block.why}
          done={done}
          onDone={onDone}
        />
      )
    case "essay":
      return (
        <EssayBlock
          question={block.question}
          sample={block.sample}
          // The draft in the browser is the first-time answer.
          draftKey={review ? undefined : `${lessonKey}:${index}`}
          kept={kept}
          onKeep={onKeep}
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
