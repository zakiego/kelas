import {
  useMemo,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import { FileCodeIcon } from "lucide-react"
import { parse } from "sugar-high/core"
import { tokenize as tokenizeTs } from "sugar-high/lang/typescript"

type Props = {
  value: string
  onChange: (value: string) => void
  label: string
  fileName: string
  live?: boolean
  // Buttons on the right of the top bar, like Run.
  actions?: ReactNode
  // Attached under the code, inside the same frame, like the output.
  footer?: ReactNode
}

// The Vitesse Light palette, the same theme the read-only snippets use.
export const CODE_COLORS: Record<string, string> = {
  keyword: "#1E754F",
  string: "#B56959",
  class: "#2F798A",
  entity: "#59873A",
  property: "#998418",
  sign: "#999999",
  comment: "#A0ADA0",
}

export function insertTab(
  e: KeyboardEvent<HTMLTextAreaElement>,
  onChange: (value: string) => void
) {
  if (e.key !== "Tab" || e.shiftKey) return
  e.preventDefault()
  const el = e.currentTarget
  el.setRangeText("  ", el.selectionStart, el.selectionEnd, "end")
  onChange(el.value)
}

// No registry ships a code editor. This is a transparent textarea over colored text,
// both in one grid cell so they share every line break and character width.
// Phones get 16px text, because iOS zooms the page into any field smaller than that,
// and lines wrap there instead of scrolling sideways.
export function CodeEditor({
  value,
  onChange,
  label,
  fileName,
  live = true,
  actions,
  footer,
}: Props) {
  const rows = value.split("\n")
  const widest = Math.max(...rows.map((r) => r.length), 1)
  const lines = useMemo(
    () => parse(value, { tokenize: tokenizeTs }).lines,
    [value]
  )
  const layer =
    "col-start-1 row-start-1 m-0 px-3 py-3 whitespace-pre-wrap [overflow-wrap:anywhere] [tab-size:2] sm:px-4 sm:whitespace-pre sm:[overflow-wrap:normal]"

  return (
    <div className="overflow-hidden rounded-xl bg-code text-code-foreground ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-ok/50">
      <div className="flex h-11 items-center gap-2 border-b border-foreground/10 pr-1.5 pl-3 text-[0.8125rem] text-code-muted sm:pl-4">
        <FileCodeIcon className="size-4" aria-hidden="true" />
        <span className="font-mono text-foreground/80">{fileName}</span>
        {live && (
          <span className="ml-1 inline-flex items-center gap-1.5 text-xs">
            <span className="size-1.5 rounded-full bg-ok" aria-hidden="true" />
            live
          </span>
        )}
        {actions && (
          <div className="ml-auto flex items-center gap-1">{actions}</div>
        )}
      </div>
      <div className="overflow-x-auto font-mono text-base leading-6 sm:text-[0.8438rem] sm:leading-[1.375rem]">
        <div
          className="grid sm:min-w-(--code-w)"
          style={
            { "--code-w": `calc(${widest + 2}ch + 2rem)` } as CSSProperties
          }
        >
          <pre aria-hidden="true" className={layer}>
            {lines.map((line, i) => (
              <span key={i}>
                {i > 0 && "\n"}
                {line.tokens.map((t, j) => (
                  <span
                    key={j}
                    style={
                      CODE_COLORS[t.type]
                        ? { color: CODE_COLORS[t.type] }
                        : undefined
                    }
                  >
                    {t.value}
                  </span>
                ))}
              </span>
            ))}
          </pre>
          <textarea
            aria-label={label}
            value={value}
            rows={rows.length}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => insertTab(e, onChange)}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            className={`${layer} block h-full w-full resize-none overflow-hidden bg-transparent text-transparent caret-foreground outline-none selection:bg-ok/20`}
          />
        </div>
      </div>
      {footer}
    </div>
  )
}
