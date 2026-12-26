import { Fragment, type ReactNode } from "react"

// Just enough Markdown for tutor replies: paragraphs, lists, `code` and fenced blocks.
// Built from React nodes, never raw HTML, so model output can't inject markup.
export function RichText({ text }: { text: string }) {
  const parts = text.split(/```[^\n]*\n?/)
  return (
    <div className="flex flex-col gap-2.5">
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <pre
            key={i}
            className="overflow-x-auto rounded-lg border bg-code px-3 py-2.5 font-mono code-text whitespace-pre-wrap text-code-foreground [--code-base-line:1.3125rem] [--code-base:0.8125rem]"
          >
            {part.replace(/\n$/, "")}
          </pre>
        ) : (
          <Prose key={i} text={part} />
        )
      )}
    </div>
  )
}

function Prose({ text }: { text: string }) {
  const blocks = text
    .trim()
    .split(/\n{2,}/)
    .filter(Boolean)
  return blocks.map((block, i) => {
    const lines = block.split("\n")
    const list = lines.every((l) => /^\s*([-*]|\d+\.)\s+/.test(l))
    if (list) {
      const ordered = /^\s*\d+\./.test(lines[0])
      const Tag = ordered ? "ol" : "ul"
      return (
        <Tag
          key={i}
          className={`flex flex-col gap-1 pl-5 ${ordered ? "list-decimal" : "list-disc"} marker:text-muted-foreground`}
        >
          {lines.map((l, j) => (
            <li key={j}>{inline(l.replace(/^\s*([-*]|\d+\.)\s+/, ""))}</li>
          ))}
        </Tag>
      )
    }
    return (
      <p key={i}>
        {lines.map((l, j) => (
          <Fragment key={j}>
            {j > 0 && <br />}
            {inline(l)}
          </Fragment>
        ))}
      </p>
    )
  })
}

function inline(line: string): ReactNode[] {
  return line.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((bit, i) => {
    if (bit.startsWith("`") && bit.endsWith("`") && bit.length > 2) {
      return (
        <code
          key={i}
          className="rounded-sm bg-muted px-1 py-px font-mono text-[0.9em] [overflow-wrap:anywhere]"
        >
          {bit.slice(1, -1)}
        </code>
      )
    }
    // The tutor is told not to bold; if it does, show plain text.
    if (bit.startsWith("**") && bit.endsWith("**")) return bit.slice(2, -2)
    return bit
  })
}
