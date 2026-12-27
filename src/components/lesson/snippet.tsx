import type { Snippet } from "@/lessons/types"
import { cn } from "@/lib/utils"

export function CodeSnippet({
  code,
  // A message from the compiler is prose, so it always wraps. A header is one long line
  // with what matters at its end, so on a phone it wraps too.
  wrap = code.lang === "error" || code.lang === "http",
}: {
  code: Snippet
  // Wraps long lines on phones and in the left column of a code step, for code the
  // learner copies by hand.
  wrap?: boolean
}) {
  return (
    <pre
      className={cn(
        "overflow-x-auto rounded-xl bg-code px-3 py-3 font-mono code-text [tab-size:4] text-code-foreground ring-1 ring-foreground/10 sm:px-4",
        wrap && "[overflow-wrap:anywhere] whitespace-pre-wrap",
        wrap &&
          code.lang !== "error" &&
          "sm:whitespace-pre split:whitespace-pre-wrap"
      )}
    >
      <code>
        {colored(code)?.map(([text, color], i) => (
          <span key={i} style={color ? { color } : undefined}>
            {text}
          </span>
        )) ?? code.src}
      </code>
    </pre>
  )
}

// The colors come with the lesson. Code that isn't a lesson's sample has none.
function colored({ src, colors }: Snippet) {
  let at = 0
  return colors?.map(
    ([length, color]) => [src.slice(at, (at += length)), color] as const
  )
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
