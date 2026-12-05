import { useEffect, useState, type ReactNode } from "react"
import { ArrowRightIcon, CheckIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BlockView, kindLabel } from "./block-view"
import { useProgress } from "@/hooks/use-progress"
import type { Lesson } from "@/lessons/types"
import type { LessonTokens } from "@/lib/highlight"
import { cn } from "@/lib/utils"

type Props = {
  lesson: Lesson
  progressKey: string
  tokens?: LessonTokens
  // Shown under the Continue bar on reading steps, like "Lesson 2 of 6".
  where: string
  onExit: () => void
  // The finish screen's main and secondary actions.
  next: ReactNode
  back: ReactNode
  finishTitle: string
}

// One step per screen. Check inside the step, Continue in the bar at the bottom.
export function FocusPlayer({
  lesson,
  progressKey,
  tokens,
  where,
  onExit,
  next,
  back,
  finishTitle,
}: Props) {
  const total = lesson.blocks.length
  const { done, ready, complete } = useProgress(progressKey)
  const [index, setIndex] = useState(0)
  const [round, setRound] = useState(0)
  const typing = useTyping()

  // Resume at the first unfinished step. A finished lesson opens on its finish screen.
  useEffect(() => {
    if (!ready) return
    const first = lesson.blocks.findIndex((_, i) => !done.includes(i))
    setIndex(first === -1 ? total : first)
    // Only on load: later completions move the index through Continue.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready])

  const finished = index >= total
  const block = lesson.blocks[Math.min(index, total - 1)]
  const isRead = block.kind === "read"
  const stepDone = done.includes(index)
  const canGo = isRead || stepDone

  const go = () => {
    if (isRead) complete(index)
    setIndex((i) => i + 1)
    window.scrollTo({ top: 0 })
  }

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="mx-auto flex w-full max-w-2xl items-center gap-3 px-3 pt-3 pb-1 sm:px-4 sm:pt-4">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Leave lesson"
          onClick={onExit}
        >
          <XIcon />
        </Button>
        <Progress
          value={(Math.min(index, total) / total) * 100}
          aria-label="Lesson progress"
          className="flex-1 flex-nowrap items-center [&_[data-slot=progress-track]]:h-2.5 [&_[data-slot=progress-track]>*]:bg-ok [&_[data-slot=progress-track]>*]:transition-[width] [&_[data-slot=progress-track]>*]:duration-500"
        />
        <span className="w-10 text-right font-mono text-xs text-muted-foreground tabular-nums">
          {Math.min(index + 1, total)}/{total}
        </span>
      </header>

      {!ready ? (
        <main className="flex-1" />
      ) : finished ? (
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-6 px-6 pb-16 text-center">
          <span className="grid size-20 animate-rise place-items-center rounded-full bg-ok text-white">
            <CheckIcon className="size-9" strokeWidth={3} />
          </span>
          <div className="flex animate-rise flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              {finishTitle}
            </h1>
            <p className="text-muted-foreground">{lesson.title}</p>
          </div>
          <div className="flex w-full animate-rise flex-col gap-2">
            {next}
            {back}
            <Button
              variant="ghost"
              className="text-muted-foreground"
              onClick={() => {
                setIndex(0)
                setRound((r) => r + 1)
              }}
            >
              Practice again
            </Button>
          </div>
        </main>
      ) : (
        <>
          <main
            key={`${round}-${index}`}
            className="mx-auto flex w-full max-w-2xl flex-1 animate-rise flex-col gap-5 px-4 pt-6 pb-10"
          >
            <div className="flex flex-col gap-1.5">
              <p className="text-[13px] font-medium text-ok">
                {kindLabel[block.kind]}
              </p>
              <h1 className="text-2xl leading-tight font-semibold tracking-tight">
                {block.title}
              </h1>
            </div>
            <div className="text-[15px]">
              <BlockView
                block={block}
                index={index}
                tokens={tokens}
                done={stepDone && round === 0}
                onDone={() => complete(index)}
                hideReadButton
              />
            </div>
          </main>

          <footer
            className={cn(
              "sticky bottom-0 border-t bg-background/95 backdrop-blur-md transition-colors duration-200",
              typing && "hidden",
              stepDone && !isRead && "border-ok/30 bg-ok-soft"
            )}
          >
            <div className="mx-auto flex w-full max-w-2xl items-center gap-3 px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))]">
              <p
                className={cn(
                  "flex min-w-0 flex-1 items-center gap-2 text-sm font-medium text-muted-foreground",
                  stepDone && !isRead && "text-ok"
                )}
                aria-live="polite"
              >
                {stepDone && !isRead ? (
                  <>
                    <CheckIcon className="size-4 shrink-0" /> Nice work
                  </>
                ) : isRead ? (
                  <span className="truncate">{where}</span>
                ) : (
                  "Finish the step to continue"
                )}
              </p>
              <Button
                size="lg"
                className="h-11 min-w-32 text-[15px]"
                disabled={!canGo}
                onClick={go}
              >
                Continue
              </Button>
            </div>
          </footer>
        </>
      )}
    </div>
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
    <Button size="lg" className="h-12 text-base" {...props}>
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
      (el.matches("input:not([type=checkbox]):not([type=radio]), textarea") ||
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
