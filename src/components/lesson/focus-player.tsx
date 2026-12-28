import {
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react"
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Progress } from "@/components/ui/progress"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { BlockView } from "./block-view"
import { CodeSwitch } from "./code-switch"
import type { Kept } from "./kept"
import { LessonSettings } from "./lesson-settings"
import { RunKeyTip } from "./run-key"
import { isMac, useLessonTutor } from "./tutor/lesson-tutor"
import { useUi } from "@/i18n"
import { useProgress } from "@/hooks/use-progress"
import type { CodeLang } from "@/lessons/in-code"
import { useAi } from "@/lib/ai-switch"
import type { Block } from "@/lessons/types"
import { go as goSteps, goPacks } from "@/lib/go"
import { python, usesNumpy } from "@/lib/python"
import { react } from "@/lib/react"
import { takePlace, usePlace } from "@/lib/release"
import { sql } from "@/lib/sql"
import { cn } from "@/lib/utils"

type Props = {
  blocks: Block[]
  progressKey: string
  // Steps already done, from the route's snapshot, so the server renders the right step.
  initialDone?: number[]
  // A link to the page above, which is where the X goes, and that page's name. The
  // short one is for when the rest is right next to it.
  up: ReactElement
  page: { name: string; short: string }
  // The finish screen's only action.
  next: ReactNode
  finishTitle: string
  // One quiet line under it.
  finishNote?: string
  // A checkpoint opened before its lessons. No hints, no answers and no tutor, so
  // passing it means something.
  solo?: boolean
  // In a checkpoint, seeing the sample essay doesn't finish the step.
  mustPass?: boolean
  // What the learner writes in, where a lesson can be done in two languages. `blocks`
  // are in this one already.
  code?: CodeLang
  onCode?: (code: CodeLang) => void
}

// One step per screen. Check inside the step, Continue in the bar at the bottom.
export function FocusPlayer({
  blocks,
  progressKey,
  initialDone,
  up,
  page,
  next,
  finishTitle,
  finishNote,
  solo = false,
  mustPass = false,
  code,
  onCode,
}: Props) {
  const t = useUi()
  const total = blocks.length
  const { done, ready, loaded, complete } = useProgress(
    progressKey,
    initialDone
  )
  // Resume at the first unfinished step. A finished lesson opens on step 1 for review.
  const resume = (steps: number[]) => {
    const first = blocks.findIndex((_, i) => !steps.includes(i))
    return first === -1 ? 0 : first
  }
  const [index, setIndex] = useState(() => resume(done))
  const [rerun, setRerun] = useState<boolean>()
  const typing = useTyping()

  // A lesson that was already finished is a review: no step shows an old right
  // answer and only what's answered now counts. Saved progress never changes.
  // Finishing it here for the first time isn't a review, so the answers stay on
  // screen. What's typed and not right yet comes back either way, see drafts.ts.
  const [answered, setAnswered] = useState<number[]>([])
  const [finishedHere, setFinishedHere] = useState(false)
  // The last right answer ends `solo`, but the step it's on doesn't change for it.
  const [endedSolo, setEndedSolo] = useState(false)
  const alone = solo || endedSolo
  const [kept] = useState(() => new Map<string, Kept>())
  const isFinished = (steps: number[]) =>
    blocks.every((_, i) => steps.includes(i))
  const review = isFinished(done) && !finishedHere

  const finishStep = (i: number) => {
    setAnswered((prev) => [...prev, i])
    if (!isFinished(done) && isFinished([...done, i])) {
      setFinishedHere(true)
      setEndedSolo(solo)
    }
    complete(i)
  }

  // localStorage is the source of truth; it only disagrees with the snapshot
  // when the cookie copy was missing or stale.
  useEffect(() => {
    if (!loaded) return
    const place = takePlace(progressKey)
    setIndex(place?.step ?? resume(done))
    setRerun(place?.rerun)
    // Only on load: later completions move the index through Continue.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded])

  usePlace(progressKey, index)

  // Python, SQLite and Go are big downloads. They start while they read the first step.
  const writes = (lang: string) =>
    blocks.some((b) => b.kind === "write" && b.lang === lang)
  const hasPython = writes("py")
  const hasSql = writes("sql")
  const hasUi = writes("tsx")
  const hasReact = writes("jsx") || hasUi
  const hasServer = blocks.some(
    (b) => b.kind === "write" && b.lang === "jsx" && b.ssr !== undefined
  )
  const hasNumpy = blocks.some(usesNumpy)
  const hasGo = writes("go")
  const goNeeds = [...new Set(blocks.flatMap(goPacks))].join()
  useEffect(() => {
    if (hasPython) python()?.warm(hasNumpy)
    if (hasSql) sql()?.warm()
    if (hasReact) react()?.warm({ server: hasServer, ui: hasUi })
  }, [hasPython, hasNumpy, hasSql, hasReact, hasServer, hasUi])
  useEffect(() => {
    if (hasGo) goSteps()?.warm(blocks.flatMap(goPacks))
    // Only when the lesson needs something else.
  }, [hasGo, goNeeds])

  const finished = index >= total
  const block = blocks[Math.min(index, total - 1)]
  const isRead = block.kind === "read"
  const stepDone = (review ? answered : done).includes(index)
  const canGo = isRead || stepDone || review
  // After a switch the step can be done again in the other language, so it doesn't show
  // that language's answer. It stays done, and what they wrote here comes back.
  const [switched, setSwitched] = useState<number>()
  const inOther = switched === index
  const mine = kept.get(`${code}:${index}`)
  const shown = inOther ? !!mine : stepDone
  const contentRef = useRef<HTMLElement>(null)
  const ai = useAi()
  const tutor = useLessonTutor({
    lessonKey: progressKey,
    step: Math.min(index, total - 1),
    stepTitle: block.title,
    isRead,
    stepDone,
    code,
    content: contentRef,
    enabled: loaded && !finished && !alone && ai,
  })
  const tutorOn = tutor.open
  const [mac, setMac] = useState(true)
  useEffect(() => setMac(isMac()), [])

  // A step slides in when the learner moves to it, but a lesson that was just
  // opened is there right away.
  const [moved, setMoved] = useState(false)
  const title = useRef<HTMLHeadingElement>(null)
  // The button they pressed is gone or off now, so the focus would be lost. On the title
  // a screen reader reads it, and Tab goes on from there.
  useEffect(() => {
    if (!moved || document.activeElement?.closest("[data-tutor]")) return
    title.current?.focus({ preventScroll: true })
  }, [index, moved])

  const go = () => {
    setMoved(true)
    setRerun(false)
    setSwitched(undefined)
    if (isRead) finishStep(index)
    setIndex((i) => i + 1)
    window.scrollTo({ top: 0 })
  }

  const back = () => {
    setMoved(true)
    setRerun(false)
    setSwitched(undefined)
    setIndex((i) => Math.max(0, Math.min(i, total) - 1))
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="bg-background">
      {/* A card that's dragged past the edge doesn't make the page wider. */}
      <div className="@container/lesson flex min-h-svh flex-col overflow-x-clip">
        <header
          // As wide as a code step on every step, so it stays put between them.
          className="mx-auto flex w-full max-w-2xl items-center gap-3 px-3 pt-3 pb-1 sm:px-4 sm:pt-4 split:max-w-6xl"
        >
          <Button
            variant="ghost"
            className="min-w-0 px-2 text-muted-foreground sm:max-w-[45%]"
            aria-label={t.path.backTo(page.name)}
            render={up}
          >
            <XIcon className="text-foreground" />
            <span className="truncate text-[0.8125rem] max-sm:hidden">
              {page.name}
            </span>
          </Button>
          <Progress
            value={(Math.min(index, total) / total) * 100}
            aria-label={t.player.progress}
            className="flex-1 flex-nowrap items-center [&_[data-slot=progress-track]]:h-2.5 [&_[data-slot=progress-track]>*]:bg-ok [&_[data-slot=progress-track]>*]:transition-[width] [&_[data-slot=progress-track]>*]:duration-500"
          />
          <span className="w-10 text-right font-mono text-xs text-muted-foreground tabular-nums">
            {Math.min(index + 1, total)}/{total}
          </span>
          {ready && !finished && <LessonSettings />}
          {ready && !finished && !alone && ai && (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant={tutorOn ? "secondary" : "ghost"}
                    aria-expanded={tutorOn}
                    data-tutor-toggle
                    onClick={tutor.toggle}
                    className="-mr-1 text-[0.8125rem]"
                  />
                }
              >
                {t.tutor.ask}
              </TooltipTrigger>
              <TooltipContent>
                {t.player.selectToAsk} <Kbd>{mac ? "⌘K" : "Ctrl K"}</Kbd>
              </TooltipContent>
            </Tooltip>
          )}
        </header>

        {!ready ? (
          <main className="flex-1" />
        ) : finished ? (
          <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-6 pb-16 text-center">
            <span className="grid size-20 animate-rise place-items-center rounded-full bg-ok text-white">
              <CheckIcon className="size-9" strokeWidth={3} />
            </span>
            <div className="flex animate-rise flex-col gap-1.5">
              <h1
                ref={title}
                tabIndex={-1}
                className="text-2xl font-semibold tracking-tight outline-none"
              >
                {finishTitle}
              </h1>
              {finishNote && (
                <p className="text-muted-foreground">{finishNote}</p>
              )}
            </div>
            <div className="flex w-full animate-rise flex-col gap-2">
              {next}
              <Button
                variant="ghost"
                size="lg"
                className="h-auto min-h-11 max-w-full py-2 text-[0.9375rem] whitespace-normal text-muted-foreground"
                render={up}
              >
                {t.path.backTo(page.short)}
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="h-11 text-[0.9375rem] text-muted-foreground"
                onClick={back}
              >
                {t.path.lastStep}
              </Button>
            </div>
          </main>
        ) : (
          <>
            <main
              ref={contentRef}
              key={index}
              className={cn(
                "mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 px-4 pt-6 pb-10",
                moved && "animate-rise",
                // The task on the left, the code on the right. The boxes in between
                // step aside so WriteBlock can place its parts in this grid.
                block.kind === "write" &&
                  "split:grid split:max-w-6xl split:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] split:grid-rows-[auto_auto_1fr] split:gap-x-12 split:pb-5",
                // The page, the help and the other file each get a row.
                block.kind === "write" &&
                  block.lang === "html" &&
                  "split:grid-rows-[auto_auto_auto_auto_1fr]",
                // Wide enough for the cards of a sorting step to take one or two lines.
                block.kind === "sort" && "split:max-w-4xl",
                // The code next to its values.
                block.kind === "trace" && "split:max-w-5xl",
                // The design next to what happened to it.
                block.kind === "load" && "split:max-w-5xl",
                // The tutor's card can't be moved on a phone, so this leaves room
                // to scroll the end of the step out from behind it.
                tutorOn && "max-sm:pb-[26rem]"
              )}
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[0.8125rem] font-medium text-ok">
                    {t.player.kinds[block.kind]}
                  </p>
                  {code && onCode && (
                    <CodeSwitch
                      code={code}
                      onChange={(next) => {
                        setSwitched(index)
                        setRerun(false)
                        onCode(next)
                      }}
                    />
                  )}
                </div>
                <h1
                  ref={title}
                  tabIndex={-1}
                  className="text-2xl leading-tight font-semibold tracking-tight outline-none"
                >
                  {block.title}
                </h1>
                {alone && index === 0 && (
                  <p className="text-[0.8125rem] text-muted-foreground">
                    {t.player.noHelp}
                  </p>
                )}
              </div>
              <div
                className={cn(
                  "text-[0.9375rem]",
                  block.kind === "write" && "split:contents"
                )}
              >
                <BlockView
                  // The other language is another editor, with its own draft.
                  key={code}
                  block={block}
                  index={index}
                  lessonKey={progressKey}
                  done={shown}
                  rerun={rerun}
                  kept={review || inOther ? mine : undefined}
                  onKeep={(k) => kept.set(`${code}:${index}`, k)}
                  onDone={() => finishStep(index)}
                  onNext={go}
                  solo={alone}
                  mustPass={mustPass}
                  hideReadButton
                />
              </div>
            </main>

            <LessonFooter
              hidden={typing && !(stepDone && !isRead)}
              praised={stepDone && !isRead}
              canGo={canGo}
              runKey={shown && ["write", "trace", "order"].includes(block.kind)}
              onContinue={go}
              onBack={index > 0 ? back : undefined}
            />
          </>
        )}
      </div>
      {tutor.ui}
    </div>
  )
}

export function LessonFooter({
  hidden,
  praised,
  canGo,
  runKey = false,
  onContinue,
  onBack,
}: {
  hidden?: boolean
  praised: boolean
  canGo: boolean
  // The keys that run code press Continue now, see WriteBlock.
  runKey?: boolean
  onContinue: () => void
  // Left out on the first step, where there's nothing to go back to.
  onBack?: () => void
}) {
  const t = useUi().common
  return (
    <footer
      // The tutor's window opens above this bar.
      data-lesson-bar
      className={cn(
        "sticky bottom-0 z-2 border-t bg-background/95 backdrop-blur-md",
        hidden && "hidden"
      )}
    >
      <div className="mx-auto flex w-full max-w-2xl items-center gap-3 px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))] split:max-w-6xl">
        {onBack && (
          <Button
            variant="ghost"
            size="lg"
            className="-ml-2 h-11 text-[0.9375rem] text-muted-foreground"
            onClick={onBack}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            {t.back}
          </Button>
        )}
        <p
          className="flex min-w-0 flex-1 items-center gap-2 text-sm font-medium text-muted-foreground"
          aria-live="polite"
        >
          {praised && (
            <>
              {/* On the smallest phones the words need its room, or they end up under
                  Continue. */}
              <CheckIcon className="size-4 shrink-0 max-[22.5rem]:hidden" />{" "}
              {t.niceWork}
            </>
          )}
        </p>
        <RunKeyTip on={runKey}>
          <Button
            size="lg"
            // Narrower on the smallest phones, where the praise next to it needs the room.
            className="h-11 min-w-24 text-[0.9375rem] min-[22.5rem]:min-w-32"
            disabled={!canGo}
            onClick={onContinue}
          >
            {t.continue}
          </Button>
        </RunKeyTip>
      </div>
    </footer>
  )
}

export function FinishLink({
  children,
  ...props
}: {
  children: ReactNode
  render: React.ReactElement
}) {
  return (
    <Button
      size="lg"
      // A long lesson title takes a second line on a small phone.
      className="h-auto min-h-12 max-w-full py-2 text-base whitespace-normal"
      {...props}
    >
      {children}
      <ArrowRightIcon data-icon="inline-end" />
    </Button>
  )
}

// On a phone the keyboard pushes a sticky bar up over the step, so the bar
// steps aside while a text field has focus and comes back when it closes.
function useTyping() {
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    if (!matchMedia("(pointer: coarse)").matches) return
    const editable = (el: Element | null) =>
      !!el &&
      // With inputmode none no keyboard comes up, like while Format swaps the text.
      (el.matches(
        "input:not([type=checkbox], [type=radio], [type=range]), textarea:not([inputmode=none])"
      ) ||
        (el as HTMLElement).isContentEditable)
    const onIn = (e: FocusEvent) =>
      editable(e.target as Element) && setTyping(true)
    const onOut = () =>
      requestAnimationFrame(() => setTyping(editable(document.activeElement)))
    document.addEventListener("focusin", onIn)
    document.addEventListener("focusout", onOut)
    return () => {
      document.removeEventListener("focusin", onIn)
      document.removeEventListener("focusout", onOut)
    }
  }, [])

  return typing
}
