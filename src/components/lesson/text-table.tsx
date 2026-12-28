import { useId } from "react"
import type { OnTable } from "@/lessons/types"
import { cn } from "@/lib/utils"
import { RichText } from "./snippet"

// 1,000 and 0.6 and 85%, also with a unit behind it: 4 min.
const NUMBER =
  /^[-+]?\.?\d[\d.,]*(?: ?(?:%|ms|s|min|KB|MB)| (?:detik|menit|minutes|seconds))?$/

// A small table that's part of the explanation. It reads like the text around it, so it
// isn't in code type, and long words wrap. Rows from a database are in rows-table.tsx.
export function TextTable({ table }: OnTable) {
  const id = useId()
  if (!table) return null
  const { caption, head, rows } = table
  const numbers = head.map(
    (_, i) => i > 0 && rows.every((r) => !r[i] || NUMBER.test(r[i]))
  )
  // Only a table with many columns can be wider than a phone.
  const wide = head.length > 4
  const cell = "px-2 py-2 align-baseline first:pl-3 last:pr-3 sm:px-3"
  return (
    <div
      {...(wide && { tabIndex: 0, role: "group", "aria-labelledby": id })}
      className="overflow-x-auto rounded-xl bg-card text-[0.875rem] leading-snug ring-1 ring-foreground/10 outline-none focus-visible:ring-2 focus-visible:ring-ok/50"
    >
      <table className="w-full border-collapse text-left tabular-nums">
        <caption
          id={id}
          className="px-3 pt-2.5 pb-1 text-left text-[0.8125rem] text-pretty text-muted-foreground"
        >
          <RichText text={caption} />
        </caption>
        <thead>
          <tr className="border-b border-foreground/15">
            {head.map((name, i) => (
              <th
                key={i}
                scope="col"
                className={cn(cell, "font-medium", numbers[i] && "text-right")}
              >
                <RichText text={name} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-b border-foreground/8 last:border-0">
              {row.map((text, i) => {
                const Cell = i ? "td" : "th"
                return (
                  <Cell
                    key={i}
                    {...(!i && { scope: "row" })}
                    className={cn(
                      cell,
                      !i && "font-normal",
                      numbers[i] && "text-right whitespace-nowrap"
                    )}
                  >
                    <RichText text={text} />
                  </Cell>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
