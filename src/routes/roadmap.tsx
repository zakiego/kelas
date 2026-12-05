import { useEffect, useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { roadmap } from "@/lessons"
import {
  allStats,
  roadmapStats,
  type PathStats,
  type RoadmapStats,
} from "@/lib/learner"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { title: `${roadmap.title} roadmap · Kelas` },
      { name: "description", content: roadmap.summary },
    ],
  }),
  component: RoadmapPage,
})

// Zeroed stats for the server render, replaced from localStorage in an effect.
const empty = (): RoadmapStats =>
  roadmapStats(
    roadmap,
    roadmap.stages.flatMap((s) =>
      s.paths.map((path) => ({
        path,
        done: 0,
        total: path.lessons.length,
        steps: 0,
        nextIndex: 0,
      }))
    )
  )

function RoadmapPage() {
  const [stats, setStats] = useState<RoadmapStats | null>(null)

  useEffect(() => setStats(roadmapStats(roadmap, allStats())), [])

  const r = stats ?? empty()
  const minutes = r.stages
    .flatMap((s) => s.paths)
    .reduce((m, s) => m + s.path.lessons.reduce((n, l) => n + l.minutes, 0), 0)

  return (
    <AppShell title="Roadmap">
      <div className="flex flex-col gap-8">
        <section className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
          <div className="flex flex-col gap-1.5">
            <p className="text-[0.8125rem] font-medium text-ok">
              Roadmap · {r.total} lessons · {Math.round(minutes / 6) / 10} h
            </p>
            <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
              {roadmap.title}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Progress
              value={(r.done / r.total) * 100}
              aria-label="Roadmap progress"
              className="flex-1 flex-nowrap items-center [&_[data-slot=progress-track]]:h-2.5 [&_[data-slot=progress-track]>*]:bg-ok"
            />
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {r.done}/{r.total}
            </span>
          </div>
        </section>

        <ol className="flex flex-col" aria-label="Stages">
          {r.stages.map((stage, i) => {
            const done = stage.paths.every((s) => s.done === s.total)
            const current = !!stats && stage.paths.some((s) => s === r.next)
            const last = i === r.stages.length - 1
            return (
              <li
                key={stage.title}
                className="relative flex gap-4 pb-8 last:pb-0"
              >
                {!last && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-12 bottom-0 left-6 w-0.5 -translate-x-1/2 rounded-full bg-border",
                      done && "bg-ok"
                    )}
                  />
                )}
                <span
                  className={cn(
                    "relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-card font-semibold ring-2 ring-border",
                    done && "bg-ok text-white ring-ok",
                    current && "bg-foreground text-background ring-4 ring-ok/30"
                  )}
                >
                  {done ? (
                    <CheckIcon
                      className="size-5"
                      strokeWidth={3}
                      aria-label="Done"
                    />
                  ) : (
                    i + 1
                  )}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-2.5 pt-3">
                  <h2 className="text-[0.8125rem] font-medium text-muted-foreground">
                    {stage.title}
                  </h2>
                  {stage.paths.map((s) => (
                    <PathRow
                      key={s.path.slug}
                      stats={s}
                      next={!!stats && s === r.next}
                    />
                  ))}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </AppShell>
  )
}

function PathRow({ stats, next }: { stats: PathStats; next: boolean }) {
  const { path, done, total, steps } = stats
  const finished = done === total
  return (
    <div
      className={cn(
        "relative flex flex-col gap-3 rounded-2xl bg-card p-4 ring-1 ring-foreground/10 transition-shadow hover:ring-foreground/25",
        next && "ring-2 ring-foreground/15"
      )}
    >
      <div className="flex items-center gap-3">
        <Link
          to="/paths/$path"
          params={{ path: path.slug }}
          className="min-w-0 flex-1 font-semibold after:absolute after:inset-0"
        >
          {path.title}
        </Link>
        {finished && (
          <CheckIcon className="size-4 shrink-0 text-ok" aria-label="Done" />
        )}
      </div>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span>{total} lessons</span>
        <Progress
          value={(done / total) * 100}
          aria-label={`${path.title} progress`}
          className="ml-auto w-14 flex-nowrap items-center [&_[data-slot=progress-track]>*]:bg-ok"
        />
        <span className="font-mono tabular-nums">
          {done}/{total}
        </span>
      </div>
      {next && (
        <Button
          size="lg"
          className="relative z-10 h-11 self-start px-5 text-[0.9375rem]"
          render={
            <Link
              to="/paths/$path/$lesson"
              params={{
                path: path.slug,
                lesson: path.lessons[stats.nextIndex].slug,
              }}
            />
          }
        >
          {steps ? "Continue" : "Start"}
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      )}
    </div>
  )
}
