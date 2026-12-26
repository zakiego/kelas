import { useState } from "react"
import { ArrowDownIcon } from "lucide-react"
import { Figure, type FigureName } from "./figures"
import { Button } from "@/components/ui/button"
import { useUi } from "@/i18n"
import { CodeSnippet, RichText } from "./snippet"
import type { Snippet } from "@/lessons/types"
import type { CodeLines } from "@/lib/highlight"

type Props = {
  body: string
  figure?: FigureName
  code?: Snippet
  lines?: CodeLines
  done: boolean
  hideButton?: boolean
  onDone: () => void
}

export function ReadBlock({
  body,
  figure,
  code,
  lines,
  done,
  hideButton = false,
  onDone,
}: Props) {
  const t = useUi().read
  const [read, setRead] = useState(done)

  return (
    <div className="flex flex-col gap-4">
      <p className="text-[0.9375rem] leading-relaxed text-foreground/90">
        <RichText text={body} />
      </p>
      {figure && <Figure name={figure} />}
      {code && <CodeSnippet code={code} lines={lines} />}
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
