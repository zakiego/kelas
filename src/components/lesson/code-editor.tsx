import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import {
  CheckIcon,
  ChevronRightIcon,
  FileCodeIcon,
  IndentDecreaseIcon,
  IndentIncreaseIcon,
  TextAlignStartIcon,
} from "lucide-react"
import { parse, type ParseOptions } from "sugar-high/core"
import * as goLang from "sugar-high/lang/go"
import { tokenize } from "sugar-high/lang/typescript"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useUi } from "@/i18n"
import { docker } from "@/lib/docker"
import { canFormat, loadFormatter } from "@/lib/format-code"
import { pages } from "@/lib/page"
import { python } from "@/lib/python"
import { recover } from "@/lib/release"
import { sql } from "@/lib/sql"
import type { GivenTable } from "@/lessons/types"
import { CODE_COLORS } from "@/lib/code-colors"
import { cn } from "@/lib/utils"
import { useLeaveKey } from "./leave-key"
import { usePythonKeys } from "./python-keys"
import { useSuggestions } from "./suggestions"
import { isMac } from "./tutor/lesson-tutor"

type Props = {
  value: string
  onChange: (value: string) => void
  // Told when the Format button changed the code, right after onChange.
  onFormat?: (from: string, to: string) => void
  label: string
  fileName: string
  live?: boolean
  // Given code around the learner's part. It can't be edited.
  before?: string
  after?: string
  // The first part of `before`, folded away until it's opened.
  fold?: string
  // The step's other file, for the names in it.
  other?: string
  // The tables on screen, so their names can be suggested.
  tables?: readonly GivenTable[]
  // Keeps an empty editor tall enough to tap.
  minRows?: number
  placeholder?: string
  // Shows a row of code symbols on touch screens, where they hide behind
  // two or three keyboard pages.
  symbols?: boolean
  // Buttons on the right of the top bar, like Run.
  actions?: ReactNode
  // Attached under the code, inside the same frame, like the output.
  footer?: ReactNode
  // For the frame. With a max height, the code scrolls inside it.
  className?: string
}

export function insertTab(
  e: KeyboardEvent<HTMLTextAreaElement>,
  onChange: (value: string) => void,
  tab = "  "
) {
  if (e.key !== "Tab" || e.shiftKey) return
  e.preventDefault()
  const el = e.currentTarget
  el.setRangeText(tab, el.selectionStart, el.selectionEnd, "end")
  onChange(el.value)
}

// Swaps the text the way typing would, so the browser's own Undo brings the old text
// back. A field without focus gets it only for a moment, with no phone keyboard.
function swapText(el: HTMLTextAreaElement, text: string, caret: number) {
  const { scrollX, scrollY } = window
  const pane = el.closest("[data-code-scroll]")
  const paneY = pane?.scrollTop
  const was = document.activeElement
  const away = was !== el
  if (away) {
    el.inputMode = "none"
    el.focus({ preventScroll: true })
  }
  el.select()
  document.execCommand("insertText", false, text)
  el.setSelectionRange(caret, caret)
  if (away) {
    el.blur()
    el.removeAttribute("inputmode")
    if (was instanceof HTMLElement) was.focus({ preventScroll: true })
  }
  // Formatted lines are short, so they start at the left edge again.
  pane?.scrollTo({ left: 0, top: paneY, behavior: "instant" })
  window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" })
}

const words = (s: string) => s.split(" ")

const SYMBOLS = [
  "(",
  ")",
  "{",
  "}",
  "[",
  "]",
  '"',
  "`",
  "$",
  "=",
  "<",
  ">",
  ":",
  "|",
  "+",
  "/",
  "_",
]

const PYTHON_SYMBOLS = [
  ":",
  "(",
  ")",
  '"',
  "=",
  "[",
  "]",
  "_",
  "{",
  "}",
  "'",
  "<",
  ">",
  "+",
  "*",
  "/",
  "%",
  "#",
]

const SQL_SYMBOLS = [
  "'",
  ",",
  "=",
  "*",
  "(",
  ")",
  ".",
  "<",
  ">",
  "_",
  ";",
  "+",
  "-",
  "/",
  "|",
  "%",
  "?",
]
const HTML_SYMBOLS = words('< > / = " - . # ! ( ) & : ;')
const GO_SYMBOLS = words('( ) { } " : = [ ] , . < > - & * ! + _ %')
const CSS_SYMBOLS = words("{ } : ; . - ( ) # % , @ * > / =")
const DOCKER_SYMBOLS = words('. / * - " [ ] , = & # : _ @')
const symbolsOf = (ext?: string) =>
  ext === "py"
    ? PYTHON_SYMBOLS
    : ext === "html"
      ? HTML_SYMBOLS
      : ext === "css"
        ? CSS_SYMBOLS
        : ext === "sql"
          ? SQL_SYMBOLS
          : ext === "Dockerfile" || ext === "dockerignore"
            ? DOCKER_SYMBOLS
            : ext === "go"
              ? GO_SYMBOLS
              : SYMBOLS

// Phone keyboards swap in curly quotes, long dashes and one-character dots, which
// no language can read. Straightens them in place, so the caret stays put.
const SMART: Record<string, string> = {
  "\u201c": '"',
  "\u201d": '"',
  "\u2018": "'",
  "\u2019": "'",
  "\u2013": "--",
  "\u2014": "--",
  "\u2026": "...",
}
export const plain = (s: string) =>
  s.replace(/[\u201c\u201d\u2018\u2019\u2013\u2014\u2026]/g, (c) => SMART[c])

function readPlain(e: ChangeEvent<HTMLTextAreaElement>) {
  const el = e.target
  const fixed = plain(el.value)
  // Mid-composition the keyboard still owns the text, so leave it alone.
  if (fixed !== el.value && !(e.nativeEvent as InputEvent).isComposing) {
    const caret = plain(el.value.slice(0, el.selectionStart)).length
    el.value = fixed
    el.setSelectionRange(caret, caret)
  }
  return el.value
}

export function Colored({ src, ext }: { src: string; ext?: string }) {
  const lines = useMemo(
    () =>
      // Read as code, the slash in Path=/ would start a regex.
      ext && ["http", "csv", "txt", "dockerignore"].includes(ext)
        ? null
        : parse(
            src,
            ext === "go"
              ? goLang
              : ext === "py"
                ? python()!.language
                : ext === "html" || ext === "css"
                  ? (pages()!.languages[ext] as ParseOptions)
                  : ext === "sql"
                    ? sql()!.language
                    : ext === "Dockerfile"
                      ? docker()!.language
                      : { tokenize }
          ).lines,
    [src, ext]
  )
  // In a span, because HTML drops a line break right after <pre>, and then the
  // server's page doesn't match an empty editor.
  if (!lines) return <span>{src}</span>
  return lines.map((line, i) => (
    <span key={i}>
      {i > 0 && "\n"}
      {line.tokens.map((t, j) => (
        <span
          key={j}
          style={
            CODE_COLORS[t.type] ? { color: CODE_COLORS[t.type] } : undefined
          }
        >
          {t.value}
        </span>
      ))}
    </span>
  ))
}

export const CODE_TEXT =
  "m-0 px-3 py-3 whitespace-pre-wrap [overflow-wrap:anywhere] [tab-size:2] sm:px-4 sm:whitespace-pre sm:[overflow-wrap:normal]"
const GIVEN = `${CODE_TEXT} border-foreground/10 bg-muted/70`

// No registry ships a code editor. This is a transparent textarea over colored text,
// in the same box so they share every line break and character width.
// Lines wrap on phones instead of scrolling sideways. The learner picks the font
// size, and `code-field` keeps iPhones from zooming in on the small ones.
export function CodeEditor({
  value,
  onChange,
  onFormat,
  label,
  fileName,
  live = true,
  before,
  fold = "",
  after,
  other,
  tables,
  minRows = 1,
  placeholder,
  symbols = false,
  actions,
  footer,
  className,
}: Props) {
  const t = useUi().editor
  const rows = value.split("\n")
  // What's left of the given code when the start of it is folded away.
  const shown = before?.slice(fold.length).replace(/^\n+/, "")
  const given = [before, after].flatMap((s) => s?.split("\n") ?? [])
  const widest = Math.max(...[...rows, ...given].map((r) => r.length), 1)
  const ext = fileName.split(".").pop()
  const field = useRef<HTMLTextAreaElement>(null)
  const colored = useRef<HTMLPreElement>(null)
  const names = useSuggestions({
    field,
    text: colored,
    value,
    before,
    after,
    lang: ext,
    other,
    tables,
  })
  const spaces = usePythonKeys({ on: ext === "py", field, before })
  const leaves = useLeaveKey()
  // Someone who tabs into the field and on again wants to pass it, so they get to see
  // what screen readers say.
  const [passing, setPassing] = useState(false)
  const arrived = useRef(false)
  const used = useRef(false)
  const leaveId = useId()
  const [mac, setMac] = useState(true)
  useEffect(() => setMac(isMac()), [])
  const [formatting, setFormatting] = useState(false)
  const old = useRef({ src: "", caret: 0 })
  const [result, setResult] = useState<{
    src: string
    is: "tidy" | "unread" | "offline"
  }>()
  // Typing on, or undoing, makes the last result old news.
  const note = result?.src === value ? result.is : undefined

  const format = async () => {
    if (formatting || !canFormat(ext)) return
    names.close()
    setFormatting(true)
    const formatter = await loadFormatter(ext).catch(() => null)
    if (!formatter && (await recover())) return
    const el = field.current
    // Read after loading, because the learner may have typed on.
    const src = el?.value ?? ""
    const caret = el?.selectionStart ?? 0
    const done = await formatter?.({ src, caret, before, after })
    setFormatting(false)
    if (!el?.isConnected || el.value !== src) return
    if (!done) return setResult({ src, is: formatter ? "unread" : "offline" })
    if (done.code !== src) {
      old.current = { src, caret }
      names.quietly(() => swapText(el, done.code, done.caret))
      onFormat?.(src, done.code)
    }
    setResult({ src: done.code, is: "tidy" })
  }

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-xl bg-code text-code-foreground ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-ok/50",
        className
      )}
    >
      <div className="flex h-11 shrink-0 items-center gap-2 border-b border-foreground/10 pr-1.5 pl-3 text-[0.8125rem] text-code-muted sm:pl-4">
        {/* Out of the way on the smallest phones, where a long name needs the room. */}
        <FileCodeIcon
          className="size-4 shrink-0 max-[22.5rem]:hidden"
          aria-hidden="true"
        />
        <span className="min-w-0 truncate font-mono text-foreground/80">
          {fileName}
        </span>
        {live && (
          <span className="ml-1 inline-flex items-center gap-1.5 text-xs">
            <span className="size-1.5 rounded-full bg-ok" aria-hidden="true" />
            {t.live}
          </span>
        )}
        <div className="ml-auto flex items-center gap-1">
          {canFormat(ext) && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8"
                    aria-keyshortcuts="Alt+Shift+F"
                    disabled={!value.trim()}
                    // Keeps the focus, and the keyboard, where they are.
                    onPointerDown={(e) => e.preventDefault()}
                    onClick={format}
                  />
                }
              >
                {formatting ? (
                  <Spinner data-icon="inline-start" />
                ) : note === "tidy" ? (
                  <CheckIcon data-icon="inline-start" />
                ) : (
                  <TextAlignStartIcon data-icon="inline-start" />
                )}
                {t.format}
              </TooltipTrigger>
              <TooltipContent>
                {t.formatAbout} <Kbd>{mac ? "⇧⌥F" : "Shift Alt F"}</Kbd>
              </TooltipContent>
            </Tooltip>
          )}
          {actions}
        </div>
      </div>
      <div
        data-code-scroll
        // The fade says there's more code below. It's off while typing, because the
        // line with the caret can be the last one in sight.
        className="min-h-0 overflow-x-auto font-mono code-text [--scroll-fade-b-size:1.5rem] max-sm:[--code-base-line:1.5rem] max-sm:[--code-base:1rem] split:not-focus-within:supports-[animation-timeline:scroll()]:scroll-fade-b"
      >
        <div
          className="sm:min-w-(--code-w)"
          style={
            { "--code-w": `calc(${widest + 2}ch + 2rem)` } as CSSProperties
          }
        >
          {before && fold && (
            <details className="group border-b border-foreground/10 bg-muted/60">
              <summary className="sticky left-0 flex w-fit cursor-pointer list-none items-center gap-1.5 px-3 py-2.5 font-sans text-[0.8125rem] text-muted-foreground outline-none hover:text-foreground focus-visible:underline sm:px-4 [&::-webkit-details-marker]:hidden">
                <ChevronRightIcon
                  className="size-3.5 transition-transform group-open:rotate-90"
                  aria-hidden="true"
                />
                {t.earlier(fold.split("\n").length)}
              </summary>
              <pre className={cn(GIVEN, "pt-0")}>
                <Colored src={fold} ext={ext} />
              </pre>
            </details>
          )}
          {shown && (
            <pre className={cn(GIVEN, "border-b")}>
              <Colored src={shown} ext={ext} />
            </pre>
          )}
          <div className="relative">
            <pre
              ref={colored}
              aria-hidden="true"
              // `data-early` holds typed text until the page is ready, see drafts.ts.
              suppressHydrationWarning
              className={`${CODE_TEXT} min-h-[calc(var(--rows)*1lh+1.5rem)] data-early:*:hidden data-early:before:content-[attr(data-early)]`}
              style={{ "--rows": minRows } as CSSProperties}
            >
              {/* A pre leaves out its last line break, but the caret can sit after it. */}
              <Colored src={`${value}\n`} ext={ext} />
            </pre>
            <textarea
              ref={field}
              aria-label={label}
              aria-describedby={leaveId}
              value={value}
              placeholder={placeholder}
              {...names.fieldProps}
              {...spaces.fieldProps}
              onChange={(e) => {
                spaces.tidy(e)
                onChange(readPlain(e))
                // Undoing a format leaves all the text selected, and then the next
                // key would erase it.
                const { inputType } = e.nativeEvent as InputEvent
                names.onType(inputType)
                const { src, caret } = old.current
                if (inputType === "historyUndo" && e.target.value === src)
                  e.target.setSelectionRange(caret, caret)
              }}
              onKeyUp={(e) => {
                // The Tab that brought them here ends in the field.
                if (e.key === "Tab" && !used.current) arrived.current = true
              }}
              onBlur={() => {
                arrived.current = used.current = false
                setPassing(false)
              }}
              onKeyDown={(e) => {
                if (leaves(e)) return names.close()
                if (e.key === "Tab" && arrived.current) setPassing(true)
                if (e.key !== "Shift") {
                  used.current = true
                  arrived.current = false
                }
                if (names.onKeyDown(e)) return
                // These run the code, see run-key.tsx.
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) names.close()
                if (ext === "py") spaces.onTab(e)
                else insertTab(e, onChange, ext === "go" ? "\t" : undefined)
                // By code, because Option+Shift+F types a letter on a Mac.
                if (e.code !== "KeyF" || !e.altKey || !e.shiftKey) return
                if (e.metaKey || e.ctrlKey || !canFormat(ext)) return
                e.preventDefault()
                void format()
              }}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              // Browsers put old text back after a reload, maybe from another step.
              autoComplete="off"
              className={`${CODE_TEXT} code-field absolute inset-0 block h-full w-full resize-none overflow-hidden bg-transparent text-transparent caret-foreground outline-none selection:bg-ok/20 placeholder:text-code-muted`}
            />
          </div>
          {names.list}
          {after && (
            <pre className={cn(GIVEN, "border-t")}>
              <Colored src={after} ext={ext} />
            </pre>
          )}
        </div>
      </div>
      <p
        id={leaveId}
        className={
          passing
            ? "shrink-0 border-t border-foreground/10 bg-background px-3 py-2 text-[0.8125rem] text-muted-foreground sm:px-4"
            : "sr-only"
        }
      >
        {t.leave}
      </p>
      <p
        aria-live="polite"
        className={
          note && note !== "tidy"
            ? "shrink-0 border-t border-foreground/10 bg-background px-3 py-2 text-[0.8125rem] text-muted-foreground sm:px-4"
            : "sr-only"
        }
      >
        {note && t.notes[note]}
      </p>
      {symbols && (
        <div
          role="group"
          aria-label={t.symbols}
          className="hidden shrink-0 [scrollbar-width:none] overflow-x-auto border-t border-foreground/10 bg-background p-1 pointer-coarse:flex"
        >
          {ext === "py" &&
            ([1, -1] as const).map((by) => (
              <button
                key={by}
                type="button"
                aria-label={by > 0 ? t.indent : t.dedent}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => {
                  field.current?.focus()
                  spaces.shift(by)
                }}
                className="grid h-10 min-w-10 shrink-0 place-items-center rounded-md active:bg-muted"
              >
                {by > 0 ? (
                  <IndentIncreaseIcon className="size-4.5" />
                ) : (
                  <IndentDecreaseIcon className="size-4.5" />
                )}
              </button>
            ))}
          {symbolsOf(ext).map((s) => (
            <button
              key={s}
              type="button"
              // Keeps the focus, and the keyboard, on the editor.
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => {
                const el = field.current
                if (!el) return
                el.focus()
                el.setRangeText(s, el.selectionStart, el.selectionEnd, "end")
                onChange(el.value)
              }}
              className="grid h-10 min-w-10 shrink-0 place-items-center rounded-md font-mono text-base active:bg-muted"
            >
              {s}
            </button>
          ))}
        </div>
      )}
      {footer}
    </div>
  )
}
