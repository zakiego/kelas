import { useState } from "react"
import { ArrowDownIcon } from "lucide-react"
import type { FigureName } from "./figures/names"
import { Button } from "@/components/ui/button"
import { useUi } from "@/i18n"
import { GivenRepo } from "./given-repo"
import { GivenTables } from "./rows-table"
import { CodeSnippet, RichText } from "./snippet"
import { figureOf } from "@/lessons/text"
import type { OnDatabase, OnRepo, Snippet } from "@/lessons/types"

type Props = {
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
      <p className="text-[0.9375rem] leading-relaxed text-foreground/90">
        <RichText text={body} />
      </p>
      {Figure && <Figure />}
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
