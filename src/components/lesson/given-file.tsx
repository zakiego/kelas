import { ChevronRightIcon, FileCodeIcon } from "lucide-react"
import type { GivenFile as File } from "@/lessons/types"
import { cn } from "@/lib/utils"
import { CODE_TEXT, Colored } from "./code-editor"

// Another file of the step, next to the one the learner writes. It can be read and
// folded, not changed.
export function GivenFile({ file }: { file: File }) {
  return (
    <details
      open={!file.folded}
      className="group overflow-hidden rounded-xl bg-muted/70 ring-1 ring-foreground/10"
    >
      <summary className="flex h-11 cursor-pointer list-none items-center gap-2 px-3 text-[0.8125rem] outline-none group-open:border-b group-open:border-foreground/10 focus-visible:underline sm:px-4 [&::-webkit-details-marker]:hidden">
        <FileCodeIcon className="size-4 text-code-muted" aria-hidden="true" />
        <span className="font-mono text-foreground/80">{file.name}</span>
        <ChevronRightIcon
          className="ml-auto size-4 text-muted-foreground transition-transform group-open:rotate-90"
          aria-hidden="true"
        />
      </summary>
      <pre
        className={cn(
          CODE_TEXT,
          // Narrow next to the editor, so long lines wrap there like on a phone.
          "font-mono code-text text-code-foreground max-sm:[--code-base-line:1.5rem] max-sm:[--code-base:1rem] split:[overflow-wrap:anywhere] split:whitespace-pre-wrap"
        )}
      >
        <Colored src={file.src} ext={/[^.]*$/.exec(file.name)![0]} />
      </pre>
    </details>
  )
}
