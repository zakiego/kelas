import { useState } from "react"
import { ArrowDownIcon, LightbulbIcon } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Figure, type FigureName } from "./figures"
import { Button } from "@/components/ui/button"
import { CodeSnippet, RichText } from "./snippet"
import type { Snippet } from "@/lessons/types"
import type { CodeLines } from "@/lib/highlight"

type Props = {
  body: string
  analogy?: string
  figure?: FigureName
  code?: Snippet
  lines?: CodeLines
  done: boolean
  hideButton?: boolean
  onDone: () => void
}

export function ReadBlock({
  body,
  analogy,
  figure,
  code,
  lines,
  done,
  hideButton = false,
  onDone,
}: Props) {
  const [read, setRead] = useState(done)

  return (
    <div className="flex flex-col gap-4">
      <p className="text-[0.9375rem] leading-relaxed text-foreground/90">
        <RichText text={body} />
      </p>
      {figure && <Figure name={figure} />}
      {analogy && (
        <Alert role="note" className="border-transparent bg-muted/50">
          <LightbulbIcon className="text-muted-foreground" />
          <AlertDescription className="text-foreground/90">
            <RichText text={analogy} />
          </AlertDescription>
        </Alert>
      )}
      {code && <CodeSnippet code={code} lines={lines} />}
      {!read && !hideButton && (
        <Button
          className="self-start"
          onClick={() => {
            setRead(true)
            onDone()
          }}
        >
          Got it
          <ArrowDownIcon data-icon="inline-end" />
        </Button>
      )}
    </div>
  )
}
