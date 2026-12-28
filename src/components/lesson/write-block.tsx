import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
} from "react"
import { CheckIcon, PlayIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { LiveBuckets } from "./bucket-board"
import { NoHints } from "./no-hints"
import { CodeEditor } from "./code-editor"
import { GivenFile } from "./given-file"
import type { Kept } from "./kept"
import type { Seen } from "./live-page"
import { LiveGrid } from "./live-grid"
import { LivePictures } from "./live-pictures"
import { LivePlot } from "./live-plot"
import { RunKeyTip, useRunKey } from "./run-key"
import { GivenTables, RowsTable } from "./rows-table"
import { CodeSnippet, RichText } from "./snippet"
import { TestReport } from "./test-report"
import { useDraft } from "@/hooks/use-draft"
import { useUi } from "@/i18n"
import type { Draft } from "@/lib/drafts"
import { faultText } from "@/lib/fault"
import { go, goPacks } from "@/lib/go"
import type { GoError } from "@/lib/go-engine"
import {
  gradeWrite,
  guard,
  joinCode,
  noteText,
  workText,
  type Grade,
} from "@/lib/grade-write"
import { reduceMotion } from "@/lib/motion"
import { pages } from "@/lib/page"
import { python, usesNumpy } from "@/lib/python"
import { react } from "@/lib/react"
import { recover } from "@/lib/release"
import { isReact, warmCounter, warmRunner } from "@/lib/run-code"
import { sql } from "@/lib/sql"
import { readTable, type Table } from "@/lib/sql-table"
import { warmTypes } from "@/lib/type-check"
import type { PageBlock, WriteBlock as CodeBlock } from "@/lessons/types"
import { cn } from "@/lib/utils"

type Props = {
  block: CodeBlock | PageBlock
  draftKey: string
  done: boolean
  // The app reloaded the page in the middle of a Run, so it runs again by itself.
  rerun?: boolean
  // Their own right answer from earlier in a review.
  kept?: Kept
  onKeep?: (kept: Kept) => void
  onDone: () => void
  onNext?: () => void
  // No hints and no answer, see FocusPlayer.
  solo?: boolean
}

// Two quick presses of the keys would run the code and skip the result.
const SEE_RESULT = 500

// `split:contents` is only on when the two columns are.
const sideBySide = (el: HTMLElement | null) =>
  !!el && getComputedStyle(el).display === "contents"

// Which screen and whose settings a page went wrong on, to show it like that.
function seenIn({ look }: PageBlock, { notes }: Grade): Seen | undefined {
  const note = notes.find((n) => n.kind === "look")
  if (!note) return undefined
  const { text, swap } = look.checks[note.at]
  return { width: note.width, text, swap }
}

// The learner writes the code from an empty editor, and running it is the check.
export function WriteBlock({
  block,
  draftKey,
  done,
  rerun,
  kept,
  onKeep,
  onDone,
  onNext,
  solo,
}: Props) {
  const { lang, before, after, solution, hints } = block
  // A page is live while they type, everything else shows up when it runs.
  const [page, program] =
    block.lang === "html" ? [block, undefined] : [undefined, block]
  const visual = program?.visual
  const ui = useUi()
  const t = ui.write
  const root = useRef<HTMLDivElement>(null)
  const draft = useDraft({
    draftKey,
    done,
    root,
    restore: (old) => show(old),
  })
  const [src, setSrc] = useState(
    done ? (kept?.text ?? solution) : (draft.first?.text ?? "")
  )
  const [grade, setGrade] = useState<Grade | null>(null)
  const [running, setRunning] = useState(false)
  const [solved, setSolved] = useState(done)
  // Each different wrong answer counts once, so pressing Run again and again
  // doesn't walk through the hints to the answer.
  const [wrongs, setWrongs] = useState(draft.first?.wrongs ?? [])
  // Formatted code to the code it came from, so formatting a wrong answer and
  // running it again isn't a new wrong try.
  const typed = useRef(
    new Map(draft.first?.from ? [[src.trim(), draft.first.from]] : [])
  )
  const origin = (code: string) => typed.current.get(code.trim()) ?? code.trim()
  // The last right answer, and when it turned right.
  const [passed, setPassed] = useState(done ? { src, at: 0 } : undefined)
  const [answer, setAnswer] = useState(false)
  const whole = (mine: string) => joinCode(before, guard(mine, lang), after)
  const [drawn, setDrawn] = useState(
    done ? whole(src) : visual?.kind === "buckets" ? visual.start : undefined
  )

  // The code the page next to it runs.
  const [shown, setShown] = useState(
    done && program?.app ? whole(src) : undefined
  )
  const LiveApp = program?.app ? react()?.LiveApp : undefined
  // The learner's page in its frame, for what a screen reader says about it.
  const [framed, setFramed] = useState<{ doc: Document }>()

  const help = useRef<HTMLDivElement>(null)

  // What's in the editor right now, because they can type on while a run is going.
  const now = useRef({ text: src, wrongs })
  const show = ({ text, wrongs: was = [], from }: Draft) => {
    now.current = { text, wrongs: was }
    if (from) typed.current.set(text.trim(), from)
    setSrc(text)
    setWrongs(was)
  }
  const keep = (next: Partial<Draft>) => {
    const all = { ...now.current, ...next }
    show(all)
    if (!solved)
      draft.save({ ...all, from: typed.current.get(all.text.trim()) })
  }

  useEffect(() => {
    if (lang === "html") return
    warmRunner(lang, !!block.files && lang !== "py")
    if (program?.work) warmCounter()
    if (lang === "ts") warmTypes()
    if (lang === "py") python()?.warm(usesNumpy(block))
    if (lang === "sql") sql()?.warm()
    if (lang === "go") go()?.warm(goPacks(block))
  }, [lang, block, program?.work])

  // Side by side, long code scrolls inside its frame, and a longer output takes
  // room from it. The learner's own lines stay in sight next to the result.
  useLayoutEffect(() => {
    const pane = root.current?.querySelector("[data-code-scroll]")
    const field = pane?.querySelector("textarea")
    if (!grade || !pane || !field || !sideBySide(root.current)) return
    const see = pane.getBoundingClientRect()
    const mine = field.getBoundingClientRect()
    const above = mine.top - see.top
    const below = mine.bottom - see.bottom
    // Their code can be taller than the frame. Then it's in sight already.
    if (above < 0 && below < 0) pane.scrollTop += Math.max(above, below)
    else if (above > 0 && below > 0) pane.scrollTop += Math.min(below, above)
  }, [grade])

  // The code also stays put while the left side scrolls, so help that lands under
  // the drawing can come into view. In one column that would pull the code
  // away.
  const showHelp = () => {
    if (!sideBySide(root.current)) return
    help.current?.scrollIntoView({
      block: "nearest",
      behavior: reduceMotion() ? "instant" : "smooth",
    })
  }
  // A run also redraws the picture, a moment later and maybe taller, so the help
  // waits for that.
  const drawing = useRef(false)
  useEffect(() => {
    // Hints that came back with a draft don't scroll the page.
    if ((grade || answer) && !drawing.current) showHelp()
  }, [grade, answer])

  const onDrawn = () => {
    if (drawing.current) showHelp()
    drawing.current = false
  }

  const [seen, setSeen] = useState<Seen>()

  const run = async (pressed = true) => {
    setRunning(true)
    const res = await gradeWrite(block, src)
    // The run after the reload never reloads again, so this can't loop.
    if (res.status === "offline" && pressed) {
      if (await recover({ onlyIfNew: !res.stuck, rerun: true })) return
    }
    setRunning(false)
    setGrade(res)
    if (page) setSeen(seenIn(page, res))
    if (visual && !res.error && res.status !== "offline") {
      const next = whole(src)
      drawing.current = next !== drawn
      setDrawn(next)
    }
    if (program?.app && res.status !== "offline") setShown(whole(src))
    if (res.status === "right") setPassed({ src, at: performance.now() })
    if (res.status === "right" && !solved) {
      setSolved(true)
      draft.drop()
      onKeep?.({ text: src })
      onDone()
    }
    const code = origin(src)
    if (res.status === "wrong" && !wrongs.includes(code))
      keep({ wrongs: [...wrongs, code] })
  }

  useEffect(() => {
    if (rerun && src.trim()) void run(false)
    // Only when `rerun` turns on, with the draft back in place.
  }, [rerun])

  const right = grade ? grade.status === "right" : solved
  // Until the code changes. Then the keys run it again.
  const unchanged = right && !running && passed?.src === src && passed
  const runButton = useRef<HTMLButtonElement>(null)
  useRunKey((e) => {
    if (!unchanged || !onNext) runButton.current?.click()
    else if (e.timeStamp - unchanged.at > SEE_RESULT) onNext()
  })
  const helping = wrongs.length > 0 && !solved
  const offline = grade?.status === "offline"

  const { LivePage, PageHeard } = (page && pages()) ?? {}
  const look = page && (
    <div
      className={cn(
        "shrink-0 border-t border-foreground/10 bg-background px-3 py-3 sm:px-4",
        right && "border-ok/30 bg-ok-soft"
      )}
    >
      {right && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <CheckIcon className="size-3.5 text-ok" aria-hidden="true" />
          {ui.common.correct}
        </p>
      )}
      {!page.look.quiet && PageHeard && (
        <PageHeard shown={framed} named={page.look.whole} />
      )}
      {page.look.quiet && !right && (
        <p className="text-xs text-muted-foreground">
          {pages()?.words[ui.lang].liveNote}
        </p>
      )}
    </div>
  )
  // What was tried afterwards is one table, with theirs next to how it should be.
  const comparing = !!program && !!grade?.table && !offline && triedIn(program)
  const output = program && (
    <div
      className={cn(
        // Never squeezed by long code. At half the frame, what the learner printed
        // scrolls and what it should print stays in sight.
        "shrink-0 border-t border-foreground/10 bg-background px-3 py-3 font-mono code-text sm:px-4 split:flex split:max-h-[calc(var(--pane)/2)] split:flex-col split:overflow-y-auto",
        // Rows take more room than a line of text, and they're read side by side.
        lang === "sql" && "split:max-h-[calc(var(--pane)*0.7)]",
        right && "border-ok/30 bg-ok-soft"
      )}
    >
      {lang === "py" && running && <PythonWait />}
      {lang === "sql" && running && <SqlWait />}
      {lang === "go" && running && <GoWait />}
      {grade && !right && !offline && !program.tests && (
        <div
          className="mb-3 split:min-h-10 split:overflow-y-auto"
          aria-live="polite"
        >
          {!(grade.table && triedIn(program)) && (
            <Label>
              {lang !== "sql"
                ? t.yours
                : block.sim
                  ? t.afterYours
                  : t.rowsYours}
            </Label>
          )}
          {grade.table ? (
            triedIn(program) ? (
              <Tried
                block={program}
                want={program.expected}
                yours={grade.table}
              />
            ) : (
              <Rows rows={grade.table} />
            )
          ) : (
            grade.logs.map((l, i) => (
              <p
                key={i}
                className="[overflow-wrap:anywhere] whitespace-pre-wrap"
              >
                {l}
              </p>
            ))
          )}
          {grade.error && "go" in grade.error && (
            <GoFault error={grade.error.go} />
          )}
          {grade.error && !("go" in grade.error) && (
            <p
              className={cn(
                "whitespace-pre-wrap text-bad",
                // A sentence of ours, not something SQLite printed.
                lang === "sql" && "font-sans text-[0.8125rem]"
              )}
            >
              <RichText text={faultText(ui, grade.error)} />
            </p>
          )}
          {!grade.logs.join("") && !grade.error && (
            <p className="text-muted-foreground">{t.nothing}</p>
          )}
        </div>
      )}
      {!!grade?.warnings?.length && !offline && (
        <div className="mb-3 split:min-h-10 split:overflow-y-auto">
          <Label>{ui.live.says}</Label>
          {grade.warnings.map((w) => (
            <p key={w} className="[overflow-wrap:anywhere] whitespace-pre-wrap">
              {w}
            </p>
          ))}
        </div>
      )}
      {(right || !program.tests) && !(comparing && !right) && (
        <Label>
          {right && (
            <CheckIcon className="size-3.5 text-ok" aria-hidden="true" />
          )}
          {right
            ? ui.common.correct
            : lang !== "sql"
              ? t.shouldPrint
              : program.sim
                ? t.afterShould
                : t.rowsShould}
        </Label>
      )}
      {program.tests ? (
        <TestReport block={program} grade={grade} solved={right} />
      ) : lang === "sql" ? (
        (right || !comparing) && (
          <div aria-live="polite">
            {triedIn(program) ? (
              <Tried block={program} want={program.expected} />
            ) : (
              <Rows rows={program.expected} />
            )}
          </div>
        )
      ) : (
        <p
          className="[overflow-wrap:anywhere] whitespace-pre-wrap"
          aria-live="polite"
        >
          {program.expected}
        </p>
      )}
      {right && grade?.steps && (
        <p className="mt-2 font-sans text-[0.8125rem] text-foreground/80 tabular-nums">
          {workText(ui, program, grade.steps)}
        </p>
      )}
    </div>
  )

  return (
    // Side by side, FocusPlayer's grid holds these: the task and the help on the
    // left, the code on the right. The order here is the reading and Tab order.
    <div ref={root} className="flex flex-col gap-4 split:contents">
      <div className="flex flex-col gap-4 split:col-start-1 split:row-start-2">
        {block.prompt.split("\n\n").map((paragraph, i) => (
          <p key={i} className="font-medium">
            <RichText text={paragraph} />
          </p>
        ))}
        {visual?.kind === "buckets" && drawn && (
          <LiveBuckets fn={visual.fn} src={drawn} onDrawn={onDrawn} />
        )}
        {program && visual?.kind === "plot" && (
          <LivePlot
            plot={visual}
            block={program}
            src={drawn}
            onDrawn={onDrawn}
          />
        )}
        {program && visual?.kind === "grid" && (
          <LiveGrid
            grid={visual}
            block={program}
            src={drawn}
            onDrawn={onDrawn}
          />
        )}
        {program && visual?.kind === "pictures" && (
          <LivePictures
            show={visual}
            block={program}
            src={drawn}
            onDrawn={onDrawn}
          />
        )}
        <GivenTables tables={program?.tables} />
        {program?.values && <Values values={program.values} />}
        {!page &&
          block.files?.map((file) => <GivenFile key={file.name} file={file} />)}
      </div>
      {page && LivePage && (
        // Its own part of the step, so on a phone it can stay in sight above the code.
        <LivePage
          block={page}
          src={src}
          seen={seen}
          onShown={(doc) => setFramed({ doc })}
        />
      )}
      {page && block.files && (
        // Below the page and the help, because the page is what they look at.
        <div className="split:col-start-1 split:row-start-5">
          {block.files.map((file) => (
            <GivenFile key={file.name} file={file} />
          ))}
        </div>
      )}
      <CodeEditor
        // As tall as the space between the header and the Continue bar at most, so
        // the output is always in view. It stays there when the left side scrolls.
        className={cn(
          "split:sticky split:top-6 split:col-start-2 split:row-span-3 split:row-start-1 split:max-h-(--pane) split:self-start split:[--pane:calc(100svh-10.5rem)]",
          page && "split:row-span-5"
        )}
        value={src}
        onChange={(text) => keep({ text })}
        onFormat={(from, to) => {
          const code = origin(from)
          if (code === to.trim()) return
          typed.current.set(to.trim(), code)
          keep({ text: to })
        }}
        label={t.label}
        fileName={
          block.file ??
          (page ? "index.html" : isReact(lang) ? `App.${lang}` : `main.${lang}`)
        }
        other={page && block.files?.map((f) => f.src).join("\n")}
        live={false}
        before={before}
        fold={block.fold}
        after={after}
        tables={program?.tables}
        minRows={3}
        placeholder={t.placeholder}
        symbols
        actions={
          <RunKeyTip on={!unchanged}>
            <Button
              ref={runButton}
              size="sm"
              className="h-8 bg-ok-strong px-3 text-white hover:bg-ok-strong/90"
              onClick={() => run()}
              disabled={running || !src.trim()}
            >
              {running ? (
                <Spinner data-icon="inline-start" />
              ) : (
                <PlayIcon data-icon="inline-start" />
              )}
              {page ? ui.common.check : ui.common.run}
            </Button>
          </RunKeyTip>
        }
        footer={output ?? look}
      />
      {draft.early}
      {program && LiveApp && (
        // Under the code on a phone, so it's in sight after Run.
        <LiveApp
          block={program}
          src={shown}
          className="split:col-start-1 split:self-start"
        />
      )}
      {(offline || helping) && (
        <div
          ref={help}
          className={cn(
            "flex scroll-mb-28 flex-col gap-4 split:col-start-1",
            page && "split:row-start-4"
          )}
        >
          {offline && (
            <p className="text-[0.8125rem] text-bad" aria-live="polite">
              {t.offline}
            </p>
          )}
          {helping && (
            <div
              className="flex flex-col items-start gap-2 text-[0.8125rem] text-muted-foreground"
              aria-live="polite"
            >
              {grade?.status === "wrong" &&
                grade.notes.map((note, i) => (
                  <Fragment key={i}>
                    {/* Red is for wrong, and a slow answer is right. */}
                    <p
                      className={cn(
                        "[overflow-wrap:anywhere] whitespace-pre-wrap",
                        note.kind === "slow" ? "text-foreground" : "text-bad"
                      )}
                    >
                      <RichText text={noteText(ui, block, note)} />
                    </p>
                    {program &&
                      note.kind === "case" &&
                      note.table &&
                      triedIn(program) && (
                        <div className="w-full min-w-0 text-foreground">
                          <Tried
                            block={program}
                            want={program.cases![note.at].expected}
                            yours={note.table}
                          />
                        </div>
                      )}
                    {program &&
                      note.kind === "case" &&
                      note.table &&
                      !triedIn(program) && (
                        <div className="flex w-full min-w-0 flex-col text-foreground">
                          <Label>
                            {program.sim ? t.afterYours : t.rowsYours}
                          </Label>
                          <Rows rows={note.table} />
                          <div className="h-3" />
                          <Label>
                            {program.sim ? t.afterShould : t.rowsShould}
                          </Label>
                          <Rows rows={program.cases![note.at].expected} />
                        </div>
                      )}
                  </Fragment>
                ))}
              {solo && <NoHints />}
              {hints.slice(0, solo ? 0 : wrongs.length).map((hint, i) => (
                <p key={i}>
                  <span className="font-semibold text-foreground">
                    {t.hint(i + 1)}
                  </span>{" "}
                  {hint}
                </p>
              ))}
              {!solo &&
                wrongs.length > hints.length &&
                (answer ? (
                  <div className="flex w-full flex-col gap-2">
                    <p>{t.oneWay}</p>
                    <CodeSnippet wrap code={{ lang, src: solution }} />
                  </div>
                ) : (
                  <Button variant="ghost" onClick={() => setAnswer(true)}>
                    {ui.common.showAnswer}
                  </Button>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

const FRAMED = "rounded-lg bg-card ring-1 ring-foreground/10"

// Rows in a frame of their own, so it's clear where a wide table is cut off.
const Rows = ({ rows }: Pick<ComponentProps<typeof RowsTable>, "rows">) => (
  <RowsTable rows={rows} className={FRAMED} />
)

const triedIn = ({ expected }: CodeBlock) =>
  expected.startsWith("what | result")

// What an sql step tried afterwards, and how it went. In one table, because nobody can
// compare eight rows with eight other rows further down.
function Tried({
  block: { outcomes = [] },
  want,
  yours,
}: {
  block: CodeBlock
  want: string
  yours?: Table
}) {
  const t = useUi().write
  const say = (result?: string | null) =>
    t.outcomes[result ?? ""] ?? result ?? null
  const { rows } = readTable(want)
  return (
    <RowsTable
      prose
      off={rows.flatMap(([, result], i) =>
        yours && yours.rows.at(i)?.[1] !== result ? [i] : []
      )}
      rows={{
        columns: yours
          ? [t.tried, t.triedYours, t.triedShould]
          : [t.tried, t.triedShould],
        // The lesson has these in English. A translation has them in `outcomes`.
        rows: rows.map(([what, result], i) => [
          outcomes.at(i) ?? what,
          ...(yours ? [say(yours.rows.at(i)?.[1])] : []),
          say(result),
        ]),
      }}
      className={FRAMED}
    />
  )
}

// What the learner's `?` stand for, like a text someone typed in a search box.
function Values({ values }: { values: readonly (string | number)[] }) {
  const t = useUi().write
  return (
    <div className="flex flex-col gap-1.5 rounded-xl bg-muted/70 px-3 py-2.5 ring-1 ring-foreground/10 sm:px-4">
      <p className="text-[0.8125rem] text-muted-foreground">
        {values.length > 1 ? t.boundMany : t.boundOne}
      </p>
      {values.map((v, i) => (
        <p key={i} className="font-mono code-text [overflow-wrap:anywhere]">
          {v}
        </p>
      ))}
    </div>
  )
}

// Only when it takes long enough to wonder. SQLite is usually here before the first
// Run.
function SqlWait() {
  const t = useUi().write
  const { watch, state } = sql()!
  const now = useSyncExternalStore(watch, state, state)
  if (now !== "loading") return null
  return (
    <p className="mb-3 font-sans text-[0.8125rem] text-muted-foreground">
      {t.sqlLoading}
    </p>
  )
}

// Python is a big download on a phone, so a Run that has to wait for it says so.
function PythonWait() {
  const t = useUi().write
  const { watch, state } = python()!
  const now = useSyncExternalStore(watch, state, state)
  if (now.is !== "loading") return null
  const { what, part } = now
  return (
    <p className="mb-3 font-sans text-[0.8125rem] text-muted-foreground tabular-nums">
      {part < 1
        ? t.pythonLoading[what](String(Math.floor(part * 100)))
        : t.pythonStarting[what]}
    </p>
  )
}

// The same for Go. A slow phone needs a moment to build the program too.
function GoWait() {
  const t = useUi().write
  const { watch, state } = go()!
  const now = useSyncExternalStore(watch, state, state)
  return (
    <p className="mb-3 font-sans text-[0.8125rem] text-muted-foreground tabular-nums">
      {now.is === "loading"
        ? t.goLoading(String(Math.floor(now.part * 100)), String(now.mb))
        : t.goStarting}
    </p>
  )
}

// What Go said in its own words, the line it's about, and a sentence that says it in
// plain language. Reading the first one is something Go people do all day.
function GoFault({ error }: { error: GoError }) {
  const ui = useUi()
  // A pair like { } stays on one line.
  const said = go()
    ?.sentence(error)
    ?.[ui.lang].replace(/([({[]) (?=[)}\]])/g, "$1\u00a0")
  return (
    <div className="flex flex-col gap-2">
      <p className="[overflow-wrap:anywhere] whitespace-pre-wrap text-bad">
        {go()?.wordsOf(error) ?? error.text}
      </p>
      {error.line > 0 && error.code && (
        <p className="border-l-2 border-bad/40 pl-3 [overflow-wrap:anywhere] whitespace-pre-wrap">
          {error.code}
        </p>
      )}
      {said && (
        <p className="font-sans text-[0.8125rem] text-foreground/80">{said}</p>
      )}
      {error.more && (
        <p className="font-sans text-[0.8125rem] text-muted-foreground">
          {ui.write.goMore(error.more.length)}
        </p>
      )}
    </div>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-1 flex items-center gap-1.5 font-sans text-xs font-medium text-muted-foreground">
      {children}
    </p>
  )
}
