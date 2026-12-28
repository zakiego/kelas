import type { ColorRun, Snippet } from "@/lessons/types"
import { codeColor } from "@/lib/code-colors"
import { cn } from "@/lib/utils"
import { RowsTable } from "./rows-table"

export function CodeSnippet({
  code,
  // A message from the compiler is prose, so it always wraps. A header is one long line
  // with what matters at its end, so on a phone it wraps too, like a terminal does.
  wrap = ["error", "http", "git"].includes(code.lang),
}: {
  code: Snippet
  // Wraps long lines on phones and in the left column of a code step, for code the
  // learner copies by hand.
  wrap?: boolean
}) {
  const { gives } = code
  const sample = (
    <pre
      className={cn(
        "overflow-x-auto px-3 py-3 font-mono code-text [tab-size:4] text-code-foreground sm:px-4",
        gives === undefined && FRAME,
        wrap && "[overflow-wrap:anywhere] whitespace-pre-wrap",
        wrap &&
          code.lang !== "error" &&
          "sm:whitespace-pre split:whitespace-pre-wrap"
      )}
    >
      <code>
        {colored(code)?.map(([text, color], i) => (
          <span key={i} style={color ? { color: codeColor(color) } : undefined}>
            {text}
          </span>
        )) ?? code.src}
      </code>
    </pre>
  )
  if (gives === undefined) return sample
  // A query and the rows it gives, in one frame.
  return (
    <div className={cn("min-w-0 overflow-hidden", FRAME)}>
      {sample}
      <RowsTable
        rows={gives}
        className="border-t border-foreground/10 bg-background"
      />
    </div>
  )
}

const FRAME = "rounded-xl bg-code ring-1 ring-foreground/10"

// The colors come with the lesson. Code that isn't a lesson's sample has none.
function colored({ src, colors }: Snippet) {
  let at = 0
  return colors?.map(
    ([length, color]) => [src.slice(at, (at += length)), color] as const
  )
}

// The same, one list for every line.
export function codeLines(code: Snippet) {
  const lines: [text: string, color: ColorRun[1]][][] = [[]]
  for (const [text, color] of colored(code) ?? [[code.src, ""] as const])
    text.split("\n").forEach((part, i) => {
      if (i > 0) lines.push([])
      if (part) lines.at(-1)!.push([part, color])
    })
  return lines
}

// Body text supports `inline code` and nothing else.
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, i) =>
        part.startsWith("`") ? (
          <code
            key={i}
            className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          part
        )
      )}
    </>
  )
}
