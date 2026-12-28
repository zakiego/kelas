import { ChevronRightIcon, Table2Icon } from "lucide-react"
import { useUi } from "@/i18n"
import { isNumber, readTable, type Table } from "@/lib/sql-table"
import type { GivenTable, OnDatabase } from "@/lessons/types"
import { cn } from "@/lib/utils"

type Props = {
  // The text form a lesson has, or rows that just came back.
  rows: string | Table
  // Rows that aren't here.
  more?: number
  // The first column is a sentence, so it wraps and what's next to it stays in sight.
  prose?: boolean
  // Rows that aren't what they should be, by number.
  off?: readonly number[]
  className?: string
}

// Rows from a database. A wide table scrolls sideways inside its own frame, so the page
// never does, and a cell stays on one line, so a row stays a row.
export function RowsTable({
  rows,
  more = 0,
  prose,
  off = [],
  className,
}: Props) {
  const t = useUi().write
  const table = typeof rows === "string" ? readTable(rows) : rows
  const numbers = table.columns.map(
    (_, i) =>
      table.rows.some((r) => r[i] !== null) &&
      table.rows.every((r) => r[i] === null || isNumber(r[i]))
  )
  return (
    <div
      // Focusable, or the part that's out of sight can't be reached with the keyboard.
      tabIndex={0}
      role="group"
      aria-label={t.rows(table.rows.length + more)}
      className={cn(
        // The fade says there are more columns to the right.
        "overflow-x-auto font-mono code-text whitespace-pre outline-none [--code-base-line:1.25rem] [--code-base:0.78125rem] [--scroll-fade-r-size:2rem] focus-visible:ring-2 focus-visible:ring-ok/50 focus-visible:ring-inset supports-[animation-timeline:scroll()]:scroll-fade-r",
        className
      )}
    >
      <table
        className={cn(
          "border-collapse text-left align-top tabular-nums",
          prose ? "w-full" : "w-max min-w-full"
        )}
      >
        <thead>
          <tr className="border-b border-foreground/15 text-foreground/70">
            {table.columns.map((c, i) => (
              <th
                key={i}
                scope="col"
                className={cn(
                  "px-2 py-1.5 font-medium first:pl-3 last:pr-3 sm:first:pl-4 sm:last:pr-4",
                  numbers[i] && "text-right"
                )}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr
              key={r}
              className={cn(
                "border-b border-foreground/5 align-top last:border-0",
                off.includes(r) && "bg-bad-soft"
              )}
            >
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={cn(
                    "px-2 py-1 first:pl-3 last:pr-3 sm:first:pl-4 sm:last:pr-4",
                    numbers[i] && "text-right",
                    prose &&
                      (i
                        ? "w-px"
                        : "font-sans [overflow-wrap:anywhere] whitespace-normal")
                  )}
                >
                  {cell ?? (
                    // Not a word someone typed in, so it never looks like one.
                    <span className="rounded-sm bg-foreground/8 px-1 text-[0.85em] text-foreground/65 italic">
                      NULL
                    </span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {(!table.rows.length || more > 0 || table.more) && (
        <p className="sticky left-0 w-fit px-3 py-1.5 font-sans text-[0.8125rem] text-muted-foreground sm:px-4">
          {!table.rows.length ? t.noRows : more ? t.moreRows(more) : "…"}
        </p>
      )}
    </div>
  )
}

function Given({ table }: { table: GivenTable }) {
  const t = useUi().write
  const { columns, rows } = readTable(table.rows)
  const count = rows.length + (table.more ?? 0)
  return (
    <details
      open={!table.folded}
      className="group min-w-0 overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10"
    >
      <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 bg-muted/60 px-3 py-2 text-[0.8125rem] outline-none group-open:border-b group-open:border-foreground/10 focus-visible:underline sm:px-4 [&::-webkit-details-marker]:hidden">
        <Table2Icon
          className="size-4 shrink-0 text-code-muted"
          aria-hidden="true"
        />
        <span className="min-w-0 font-mono text-foreground/80">
          <span className="font-medium text-foreground">{table.name}</span>
          {/* Enough to write a query with, without opening it. */}
          <span className="[overflow-wrap:anywhere] text-muted-foreground group-open:hidden">
            {" "}
            {columns.join(", ")}
          </span>
        </span>
        <span className="ml-auto shrink-0 text-muted-foreground">
          {t.rows(count)}
        </span>
        <ChevronRightIcon
          className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90"
          aria-hidden="true"
        />
      </summary>
      <RowsTable rows={table.rows} more={table.more} />
    </details>
  )
}

// The tables a step is about.
export function GivenTables({ tables }: Pick<OnDatabase, "tables">) {
  return tables?.map((table) => <Given key={table.name} table={table} />)
}
