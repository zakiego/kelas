import { useEffect, useRef, useState } from "react"
import { RotateCcwIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageFrame } from "./page-frame"
import { useUi } from "@/i18n"
import { faultText, type Fault } from "@/lib/fault"
import { LIVE_CSS } from "@/lib/live-css"
import { startCopy } from "@/lib/live-copy"
import { readyReact } from "@/lib/react-code"
import { openLive, type LivePage } from "@/lib/react-runner"
import { cn } from "@/lib/utils"
import type { WriteBlock } from "@/lessons/types"

// The learner's component, to use for real. It runs in a worker, and the frame shows
// a copy of what it draws, see README.md under "How React runs".
export function LiveApp({
  block,
  src,
  className,
}: {
  block: WriteBlock
  // The step's whole code, or nothing before the first run.
  src?: string
  className?: string
}) {
  const ui = useUi()
  const t = ui.live
  const [doc, setDoc] = useState<Document>()
  const [round, setRound] = useState(0)
  const [state, setState] = useState<{ is: "idle" | "on" | "offline" }>({
    is: "idle",
  })
  const [fault, setFault] = useState<Fault>()
  // The step stays the same one while this is on screen.
  const step = useRef(block)

  useEffect(() => {
    if (!doc || src === undefined) return
    const life = { over: false }
    const isOver = () => life.over
    let page: LivePage | undefined
    const copy = startCopy(doc, (event) => page?.send(event))
    setFault(undefined)
    const open = async () => {
      const files = Object.fromEntries(
        (step.current.files ?? []).map((f) => [f.name, f.src])
      )
      const { web } = step.current
      const made = await readyReact({ src, block: step.current, files, web })
      if (isOver()) return
      if (made.error) return setFault(made.error)
      const opened = await openLive(
        made.files,
        made.main,
        step.current.ssr !== undefined,
        {
          changes: copy.apply,
          flaw: setFault,
        }
      )
      if (isOver()) return opened.close()
      page = opened
      setState({ is: "on" })
    }
    open().catch(() => {
      if (!isOver()) setState({ is: "offline" })
    })
    return () => {
      life.over = true
      copy.stop()
      page?.close()
    }
  }, [doc, src, round])

  const note =
    src === undefined ? t.first : state.is === "offline" ? t.offline : undefined

  return (
    <section
      aria-label={t.title}
      className={cn(
        "overflow-hidden rounded-xl bg-background ring-1 ring-foreground/10",
        className
      )}
    >
      <div className="flex h-11 items-center border-b border-foreground/10 pr-1.5 pl-3 text-[0.8125rem] sm:pl-4">
        <span className="font-medium">{t.title}</span>
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto h-8"
          disabled={src === undefined}
          onClick={() => setRound((n) => n + 1)}
        >
          <RotateCcwIcon data-icon="inline-start" />
          {t.restart}
        </Button>
      </div>
      <div className="relative">
        <PageFrame
          title={t.title}
          css={LIVE_CSS}
          listens
          onReady={setDoc}
          className={block.tall ? "h-80" : "h-52"}
        />
        {note && (
          <p className="absolute inset-0 grid place-items-center bg-background px-6 text-center text-[0.8125rem] text-muted-foreground">
            {note}
          </p>
        )}
      </div>
      <p
        aria-live="polite"
        className={
          fault
            ? "border-t border-foreground/10 px-3 py-2 text-[0.8125rem] text-bad sm:px-4"
            : "sr-only"
        }
      >
        {fault && faultText(ui, fault)}
      </p>
    </section>
  )
}
