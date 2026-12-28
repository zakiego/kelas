import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react"
import {
  CheckIcon,
  CornerDownLeftIcon,
  RotateCcwIcon,
  TerminalIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { useDraft } from "@/hooks/use-draft"
import { useUi, useWords } from "@/i18n"
import type { Answer } from "@/lib/git/play"
import { splitLines } from "@/lib/git/shell"
import { viewOf, type FileRow } from "@/lib/git/view"
import { missing, replay } from "@/lib/grade-git"
import { reduceMotion } from "@/lib/motion"
import { sameStart, suggestGit } from "@/lib/suggest-git"
import type { GitBlock } from "@/lessons/types"
import { cn } from "@/lib/utils"
import { useLeaveKey } from "./leave-key"
import { NoHints } from "./no-hints"
import { plain } from "./code-editor"
import { noteWords, words, type GitWords } from "./git-words"
import type { Kept } from "./kept"
import { RepoCard, roomOf } from "./repo-view"
import { RunKeyTip, useRunKey } from "./run-key"
import { CodeSnippet, RichText } from "./snippet"

type Props = {
  block: GitBlock
  draftKey: string
  done: boolean
  kept?: Kept
  onKeep?: (kept: Kept) => void
  onDone: () => void
  onNext?: () => void
  solo?: boolean
}

// Two quick presses of the keys would check and skip the result.
const SEE_RESULT = 500

const SYMBOLS = [
  "-",
  '"',
  ".",
  "/",
  ">",
  "_",
  "~",
  "^",
  "@",
  "{",
  "}",
  "'",
  "=",
]

// What a draft holds: the lines that ran, and the one that's half typed.
type Saved = { ran: string[]; typing: string }
const writeSaved = ({ ran, typing }: Saved) => JSON.stringify({ ran, typing })
function readSaved(text: string | undefined): Saved {
  try {
    const { ran, typing } = JSON.parse(text ?? "") as Saved
    if (Array.isArray(ran) && typeof typing === "string") return { ran, typing }
  } catch {}
  return { ran: [], typing: text ?? "" }
}

// A file somebody changed by hand becomes a command too, so running every line again
// always gives the same project.
export function writeFile(path: string, text: string) {
  const lines = text.replace(/\n+$/, "").split("\n")
  let end = "END"
  while (lines.includes(end)) end += "_"
  return text.trim()
    ? `cat > ${path} <<'${end}'\n${lines.join("\n")}\n${end}`
    : `rm ${path} && touch ${path}`
}
const changedFile = (typed: string) =>
  /^cat > (\S+) <<'END_*'\n/.exec(typed)?.[1] ??
  /^rm (\S+) && touch \1$/.exec(typed)?.[1]

// What this terminal can't do says nothing about the learner.
const known = (answers: Answer[]) =>
  answers.filter((a) => a.code !== 127).map((a) => a.typed)

// A terminal where the learner types real commands. Every line runs in the page, the
// drawing moves along, and the step is done as soon as the project is the way it should
// be.
export function GitStep({
  block,
  draftKey,
  done,
  kept,
  onKeep,
  onDone,
  onNext,
  solo,
}: Props) {
  const ui = useUi()
  const t = useWords(words)
  const root = useRef<HTMLDivElement>(null)
  // Holds no field on purpose: a draft is more than what's in the prompt.
  const early = useRef<HTMLDivElement>(null)
  const draft = useDraft({
    draftKey,
    done,
    root: early,
    restore: (old) => {
      const saved = readSaved(old.text)
      setRan(saved.ran)
      setTyping(saved.typing)
      setWrongs(old.wrongs ?? [])
    },
    early: () => "",
  })
  const first = readSaved(draft.first?.text)
  const [ran, setRan] = useState(() =>
    done ? splitLines(kept?.text ?? block.solution) : first.ran
  )
  const [typing, setTyping] = useState(first.typing)
  const [wrongs, setWrongs] = useState(draft.first?.wrongs ?? [])
  const [solved, setSolved] = useState(done)
  const [passedAt, setPassedAt] = useState(0)
  // The check that failed when they pressed Check, until they do something.
  const [lack, setLack] = useState<number>()
  const [answer, setAnswer] = useState(false)
  const [open, setOpen] = useState<string>()
  const [editing, setEditing] = useState<string>()

  const session = useMemo(() => replay(block, ran), [block, ran])
  const view = useMemo(() => viewOf(session.world), [session])
  const room = useMemo(() => {
    const end = replay(block, splitLines(block.solution))
    return roomOf(viewOf(end.start), viewOf(end.world))
  }, [block])
  const right = missing(block, session) === undefined && ran.length > 0

  const save = (next: Partial<Saved & { wrongs: string[] }>) => {
    const all = { ran, typing, wrongs, ...next }
    if (!solved) draft.save({ text: writeSaved(all), wrongs: all.wrongs })
  }

  const run = (lines: string[]) => {
    if (!lines.length) return
    const next = [...ran, ...lines]
    setRan(next)
    setTyping("")
    setLack(undefined)
    setBack(undefined)
    const after = replay(block, next)
    if (missing(block, after) === undefined) {
      setPassedAt(performance.now())
      onKeep?.({ text: next.join("\n") })
      if (!solved) {
        setSolved(true)
        draft.drop()
        onDone()
      }
      return
    }
    save({ ran: next, typing: "" })
  }

  const check = () => {
    const at = missing(block, session)
    setLack(at)
    if (at === undefined) return
    // Each different try counts once, so pressing Check again doesn't walk through the
    // hints to the answer.
    const mine = known(session.answers).join("\n")
    if (solved || !mine || wrongs.includes(mine)) return
    const next = [...wrongs, mine]
    setWrongs(next)
    save({ wrongs: next })
  }

  const startOver = () => {
    setRan([])
    setLack(undefined)
    setOpen(undefined)
    setEditing(undefined)
    save({ ran: [] })
    field.current?.focus()
  }

  const button = useRef<HTMLButtonElement>(null)
  useRunKey((e) => {
    if (!right || !onNext) button.current?.click()
    else if (e.timeStamp - passedAt > SEE_RESULT) onNext()
  })

  // --- The prompt ---

  const field = useRef<HTMLTextAreaElement>(null)
  const pane = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // The newest answer is what they're waiting for.
    const el = pane.current
    if (!el || !ran.length) return
    const last = el.querySelector<HTMLElement>("[data-answer]:last-of-type")
    const top = last ? last.offsetTop - 8 : el.scrollHeight
    const bottom = el.scrollHeight - el.clientHeight
    el.scrollTo({
      // A long answer is read from its first line.
      top: Math.min(top, bottom),
      behavior: reduceMotion() ? "instant" : "smooth",
    })
  }, [ran])

  // How far back in what they typed, with the arrow keys.
  const [back, setBack] = useState<{ n: number; typing: string }>()
  const hints = suggestGit(typing, view)
  const type = (text: string) => {
    setTyping(text)
    save({ typing: text })
  }
  const complete = (name: string, whole: boolean) => {
    type(typing.slice(0, hints.from) + name + (whole ? " " : ""))
    field.current?.focus()
  }
  const older = ran.filter((l) => !changedFile(l))
  const recall = (by: 1 | -1) => {
    const n = (back?.n ?? 0) + by
    if (n < 0 || n > older.length) return
    const held = back?.typing ?? typing
    setBack(n ? { n, typing: held } : undefined)
    type(n ? older[older.length - n] : held)
  }
  const leaves = useLeaveKey()
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.nativeEvent.isComposing || leaves(e)) return
    if (e.key === "Enter" && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault()
      run(splitLines(typing))
    } else if (e.key === "Tab" && !e.shiftKey && hints.names.length && typing) {
      e.preventDefault()
      const same = sameStart(hints.names)
      const alone = hints.names.length === 1
      if (alone || same.length > typing.length - hints.from)
        complete(same, alone)
    } else if (e.key === "ArrowUp" && !typing.includes("\n")) {
      e.preventDefault()
      recall(1)
    } else if (e.key === "ArrowDown" && back) {
      e.preventDefault()
      recall(-1)
    }
  }
  const insert = (text: string) => {
    const el = field.current
    if (!el) return
    el.focus()
    el.setRangeText(text, el.selectionStart, el.selectionEnd, "end")
    type(el.value)
  }

  // --- Files ---

  const inside = (file: FileRow) =>
    editing === file.path ? (
      <Editor
        file={file}
        t={t}
        onSave={(text) => {
          setEditing(undefined)
          if (text !== file.text) run([writeFile(file.path, text)])
        }}
        onCancel={() => setEditing(undefined)}
      />
    ) : (
      <div className="mb-2 overflow-hidden rounded-lg bg-code ring-1 ring-foreground/10">
        <pre className="max-h-52 overflow-auto px-3 py-2 font-mono code-text [--code-base-line:1.25rem] [--code-base:0.78125rem]">
          {file.text || (
            <span className="font-sans text-muted-foreground">
              {file.text === undefined ? t.notInFolder : t.empty}
            </span>
          )}
        </pre>
        {file.text !== undefined && (
          <div className="border-t border-foreground/10 p-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-8"
              onClick={() => setEditing(file.path)}
            >
              {t.edit}
            </Button>
          </div>
        )}
      </div>
    )

  const helping = wrongs.length > 0 && !solved
  // Side by side the terminal stays put, so new help can come into view.
  const help = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (lack === undefined || !root.current) return
    if (getComputedStyle(root.current).display !== "contents") return
    help.current?.scrollIntoView({
      block: "nearest",
      behavior: reduceMotion() ? "instant" : "smooth",
    })
  }, [lack, wrongs, answer])
  return (
    // Side by side, FocusPlayer's grid holds these: the task, the drawing and the help on
    // the left, the terminal on the right.
    <div ref={root} className="flex flex-col gap-4 split:contents">
      <div className="flex min-w-0 flex-col gap-4 split:col-start-1 split:row-start-2">
        {block.prompt.split("\n\n").map((paragraph, i) => (
          <p key={i} className="font-medium">
            <RichText text={paragraph} />
          </p>
        ))}
        <RepoCard
          view={view}
          see={block.see}
          room={room}
          open={open}
          onOpen={(path) => {
            setOpen(path)
            setEditing(undefined)
          }}
          inside={inside}
        />
      </div>
      <section
        aria-label={t.terminal}
        className="relative flex h-96 min-w-0 flex-col overflow-hidden rounded-xl bg-code text-code-foreground ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-ok/50 split:sticky split:top-6 split:col-start-2 split:row-span-3 split:row-start-1 split:h-[min(calc(100svh-10.5rem),34rem)] split:self-start"
      >
        <div className="flex h-11 shrink-0 items-center gap-2 border-b border-foreground/10 pr-1.5 pl-3 text-[0.8125rem] text-code-muted sm:pl-4">
          <TerminalIcon
            className="size-4 shrink-0 max-[22.5rem]:hidden"
            aria-hidden="true"
          />
          <span className="min-w-0 truncate font-mono text-foreground/80">
            {view.at ? `~/${view.at}` : "~"}
          </span>
          <div className="ml-auto flex shrink-0 items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-8"
              disabled={!ran.length}
              onClick={startOver}
            >
              <RotateCcwIcon data-icon="inline-start" />
              {t.startOver}
            </Button>
            <RunKeyTip on={!right}>
              <Button
                ref={button}
                size="sm"
                className="h-8 bg-ok-strong px-3 text-white hover:bg-ok-strong/90"
                disabled={!ran.length}
                onClick={check}
              >
                <CheckIcon data-icon="inline-start" />
                {ui.common.check}
              </Button>
            </RunKeyTip>
          </div>
        </div>
        <div className="relative min-h-0 flex-1">
          <div
            ref={pane}
            // A click anywhere goes to the prompt, but not at the end of selecting text.
            onClick={() => {
              if (!getSelection()?.toString()) field.current?.focus()
            }}
            className="relative h-full cursor-text overflow-y-auto px-3 pt-3 pb-14 font-mono code-text sm:px-4"
          >
            <div role="log" aria-label={t.history} aria-live="polite">
              {session.answers.map((a, i) => (
                <Told key={i} answer={a} t={t} />
              ))}
            </div>
            <div className="flex gap-2 max-sm:[--code-base-line:1.5rem] max-sm:[--code-base:1rem]">
              <span
                className="font-mono code-text text-ok select-none"
                aria-hidden="true"
              >
                $
              </span>
              <textarea
                ref={field}
                rows={1}
                value={typing}
                aria-label={t.type}
                placeholder={ran.length ? undefined : t.first}
                onChange={(e) => {
                  const el = e.target
                  const caret = plain(
                    el.value.slice(0, el.selectionStart)
                  ).length
                  const text = plain(el.value)
                  if (text !== el.value) {
                    el.value = text
                    el.setSelectionRange(caret, caret)
                  }
                  type(text)
                }}
                onKeyDown={onKeyDown}
                enterKeyHint="go"
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                autoComplete="off"
                className="[field-sizing:content] min-w-0 flex-1 resize-none overflow-hidden bg-transparent font-mono code-text [overflow-wrap:anywhere] text-foreground caret-foreground outline-none placeholder:text-code-muted pointer-coarse:text-[max(1rem,var(--code-size,1rem))]"
              />
              <button
                type="button"
                aria-label={t.enter}
                disabled={!typing.trim()}
                // Keeps the keyboard up.
                onPointerDown={(e) => e.preventDefault()}
                onClick={(e) => {
                  e.stopPropagation()
                  run(splitLines(typing))
                }}
                className="hidden size-9 shrink-0 place-items-center rounded-md bg-foreground/8 disabled:opacity-40 pointer-coarse:grid"
              >
                <CornerDownLeftIcon className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          {typing && hints.names.length > 0 && (
            // Over the end of the terminal, so nothing moves while they type.
            <div className="absolute inset-x-0 bottom-0 flex h-10 [scrollbar-width:none] items-center gap-1 overflow-x-auto border-t border-foreground/10 bg-background px-1.5">
              {hints.names.map((name) => (
                <button
                  key={name}
                  type="button"
                  onPointerDown={(e) => e.preventDefault()}
                  onClick={() => complete(name, true)}
                  className="h-8 shrink-0 rounded-md px-2.5 font-mono text-[0.8125rem] outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ok/50 pointer-coarse:h-9"
                >
                  {name}
                </button>
              ))}
              <Kbd className="mr-1.5 ml-auto pointer-coarse:hidden">Tab</Kbd>
            </div>
          )}
        </div>
        <div
          role="group"
          aria-label={ui.editor.symbols}
          className="hidden h-10 shrink-0 [scrollbar-width:none] items-center overflow-x-auto border-t border-foreground/10 bg-background px-1 pointer-coarse:flex"
        >
          {SYMBOLS.map((s) => (
            <button
              key={s}
              type="button"
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => insert(s)}
              className="grid h-9 min-w-9 shrink-0 place-items-center rounded-md font-mono text-base active:bg-muted"
            >
              {s}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="shrink-0">
          {(right || lack !== undefined) && (
            <p
              className={cn(
                "flex items-center gap-1.5 border-t border-foreground/10 bg-background px-3 py-2.5 text-[0.8125rem] sm:px-4",
                right && "border-ok/30 bg-ok-soft"
              )}
            >
              {right ? (
                <>
                  <CheckIcon
                    className="size-3.5 shrink-0 text-ok"
                    aria-hidden="true"
                  />
                  {ui.common.correct}
                </>
              ) : (
                <span className="text-bad">
                  <RichText text={block.goal[lack!].say} />
                </span>
              )}
            </p>
          )}
        </div>
      </section>
      <div ref={early} className="contents">
        {draft.early}
      </div>
      {helping && (
        <div
          ref={help}
          className="flex scroll-mb-28 flex-col items-start gap-2 text-[0.8125rem] text-muted-foreground split:col-start-1"
          aria-live="polite"
        >
          {solo && <NoHints />}
          {block.hints.slice(0, solo ? 0 : wrongs.length).map((hint, i) => (
            <p key={i}>
              <span className="font-semibold text-foreground">
                {ui.write.hint(i + 1)}
              </span>{" "}
              {hint}
            </p>
          ))}
          {!solo &&
            wrongs.length > block.hints.length &&
            (answer ? (
              <div className="flex w-full flex-col gap-2">
                <p>{ui.write.oneWay}</p>
                <CodeSnippet wrap code={{ lang: "git", src: block.solution }} />
              </div>
            ) : (
              <Button variant="ghost" onClick={() => setAnswer(true)}>
                {ui.common.showAnswer}
              </Button>
            ))}
        </div>
      )}
    </div>
  )
}

// One command and what came back.
function Told({ answer, t }: { answer: Answer; t: GitWords }) {
  const { typed, lines, notes } = answer
  const file = changedFile(typed)
  return (
    <div data-answer className="mb-2">
      {file ? (
        <p className="font-sans text-[0.8125rem] text-muted-foreground">
          {t.youSaved(file)}
        </p>
      ) : (
        <p className="[overflow-wrap:anywhere] whitespace-pre-wrap text-foreground">
          <span className="text-ok select-none">$ </span>
          {typed}
        </p>
      )}
      {lines.length > 0 && (
        <p className="[overflow-wrap:anywhere] whitespace-pre-wrap [tab-size:4]">
          {lines.join("\n")}
        </p>
      )}
      {notes.map((note, i) => (
        <p key={i} className="font-sans text-[0.8125rem] text-muted-foreground">
          <span className="font-medium text-foreground">{t.kelas}</span>{" "}
          <RichText text={noteWords(t, note)} />
        </p>
      ))}
    </div>
  )
}

function Editor({
  file,
  t,
  onSave,
  onCancel,
}: {
  file: FileRow
  t: GitWords
  onSave: (text: string) => void
  onCancel: () => void
}) {
  const [text, setText] = useState(file.text ?? "")
  const field = useRef<HTMLTextAreaElement>(null)
  useEffect(() => field.current?.focus({ preventScroll: true }), [])
  return (
    <div className="mb-2 overflow-hidden rounded-lg bg-code ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-ok/50">
      <textarea
        ref={field}
        value={text}
        aria-label={file.path}
        rows={Math.min(12, text.split("\n").length + 1)}
        onChange={(e) => setText(plain(e.target.value))}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        autoComplete="off"
        className="block w-full resize-none bg-transparent px-3 py-2 font-mono code-text whitespace-pre-wrap outline-none [--code-base-line:1.25rem] [--code-base:0.78125rem] pointer-coarse:text-[max(1rem,var(--code-size,1rem))] pointer-coarse:leading-6"
      />
      <div className="flex gap-1 border-t border-foreground/10 p-1">
        <Button size="sm" className="h-8" onClick={() => onSave(text)}>
          {t.save}
        </Button>
        <Button variant="ghost" size="sm" className="h-8" onClick={onCancel}>
          {t.cancel}
        </Button>
      </div>
    </div>
  )
}
