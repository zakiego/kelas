import { useState } from "react"
import { ArrowDownIcon } from "lucide-react"
import type { FigureName } from "./figures/names"
import { Button } from "@/components/ui/button"
import { useUi } from "@/i18n"
import { CodeSnippet, RichText } from "./snippet"
import { figureOf } from "@/lessons/text"
import type { Snippet } from "@/lessons/types"

type Props = {
  body: string
  figure?: FigureName
  code?: Snippet
  done: boolean
  hideButton?: boolean
  onDone: () => void
}

export function ReadBlock({
  body,
  figure,
  code,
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
