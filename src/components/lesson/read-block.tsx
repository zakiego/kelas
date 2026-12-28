import { useState } from "react"
import { ArrowDownIcon } from "lucide-react"
import type { FigureName } from "./figures/names"
import { Button } from "@/components/ui/button"
import { useUi } from "@/i18n"
import { GivenRepo } from "./given-repo"
import { GivenTables } from "./rows-table"
import { CodeSnippet, RichText } from "./snippet"
import { TextTable } from "./text-table"
import { figureOf } from "@/lessons/text"
import type { OnDatabase, OnRepo, OnTable, Snippet } from "@/lessons/types"

type Props = OnTable & {
  body: string
  figure?: FigureName
  code?: Snippet
  tables?: OnDatabase["tables"]
  repo?: OnRepo
  done: boolean
  hideButton?: boolean
  onDone: () => void
}

export function ReadBlock({
  body,
  figure,
  code,
  table,
  tables,
  repo,
  done,
  hideButton = false,
  onDone,
}: Props) {
  const t = useUi().read
  const [read, setRead] = useState(done)
  const Figure = figure && figureOf(figure)

  return (
    <div className="flex flex-col gap-4">
      {body.split("\n\n").map((paragraph, i) => (
        <p
          key={i}
          className="text-[0.9375rem] leading-relaxed text-foreground/90"
        >
          <RichText text={paragraph} />
        </p>
      ))}
      {Figure && <Figure />}
      <TextTable table={table} />
      <GivenTables tables={tables} />
      <GivenRepo repo={repo} />
      {code && <CodeSnippet code={code} />}
      {!read && !hideButton && (
        <Button
          className="self-start"
          onClick={() => {
            setRead(true)
            onDone()
          }}
        >
          {t.gotIt}
          <ArrowDownIcon data-icon="inline-end" />
        </Button>
      )}
    </div>
  )
}
