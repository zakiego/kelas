import type { CodeLines } from "@/lib/highlight"
import type { Snippet } from "@/lessons/types"

export function Tokens({
  lines,
  fallback,
}: {
  lines?: CodeLines
  fallback: string
}) {
  if (!lines) return <>{fallback}</>
  return (
    <>
      {lines.map((line, i) => (
        <span key={i}>
          {i > 0 && "\n"}
          {line.map(([text, color], j) => (
            <span key={j} style={color ? { color } : undefined}>
              {text}
            </span>
          ))}
        </span>
      ))}
    </>
  )
}

export function CodeSnippet({
  code,
  lines,
}: {
  code: Snippet
  lines?: CodeLines
}) {
  return (
    <pre className="overflow-x-auto rounded-xl bg-code px-3 py-3 font-mono text-[0.8438rem] leading-[1.375rem] [tab-size:4] text-code-foreground ring-1 ring-foreground/10 sm:px-4">
      <code>
        <Tokens lines={lines} fallback={code.src} />
      </code>
    </pre>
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
