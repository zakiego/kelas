import { checkEssay } from "@/lib/essay"
import { CodeExercise } from "./code-exercise"
import { EssayBlock } from "./essay-block"
import { FillBlock } from "./fill-block"
import { HashLab } from "./hash-lab"
import { Quiz } from "./quiz"
import { ReadBlock } from "./read-block"
import { RunBlock } from "./run-block"
import { WriteBlock } from "./write-block"
import type { Block } from "@/lessons/types"
import type { LessonTokens } from "@/lib/highlight"

type Props = {
  block: Block
  index: number
  // Like "hashing/what". Essay steps need it to ask the server for a check.
  lessonKey: string
  tokens?: LessonTokens
  done: boolean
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
  onDone,
  hideReadButton,
}: Props) {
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
    case "fill":
      return (
        <FillBlock
          prompt={block.prompt}
          before={block.before}
          after={block.after}
          answers={block.answers}
          hint={block.hint}
          visual={block.visual}
          beforeLines={tokens[`${index}:before`]}
          afterLines={tokens[`${index}:after`]}
          done={done}
          onDone={onDone}
        />
      )
    case "run":
      return (
        <RunBlock
          prompt={block.prompt}
          lang={block.lang}
          starter={block.starter}
          solution={block.solution}
          expected={block.expected}
          hint={block.hint}
          done={done}
          onDone={onDone}
        />
      )
    case "write":
      return <WriteBlock block={block} done={done} onDone={onDone} />
    case "hash-lab":
      return <HashLab goal={block.goal} word={block.word} onDone={onDone} />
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
          draftKey={`${lessonKey}:${index}`}
          check={(answer, signal) =>
            checkEssay({ lesson: lessonKey, step: index, answer }, signal)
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
          onDone={onDone}
        />
      )
  }
}

export const kindLabel: Record<Block["kind"], string> = {
  read: "Learn",
  "hash-lab": "Try it",
  quiz: "Check",
  fill: "Fill the blank",
  run: "Run code",
  essay: "Explain it",
  code: "Write code",
  write: "Write it yourself",
}
