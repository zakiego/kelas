import { Link, createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { lessonsIn, uiIn, useLessons, useUi } from "@/i18n"
import { allStats, roadmapStats, type PathStats } from "@/lib/learner"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/roadmap")({
  loader: () => ({ snapshot: readSnapshot() }),
  head: ({ match: { context } }) => {
    const { roadmap } = lessonsIn(context.lang)
    const title = uiIn(context.lang).meta.roadmap(roadmap.title)
    return {
      meta: [
        { title: `${title} · Kelas` },
        { name: "description", content: roadmap.summary },
      ],
    }
  },
  component: RoadmapPage,
})

function RoadmapPage() {
  const { progress } = useSnapshot(Route.useLoaderData().snapshot)
  const t = useUi()
  const { paths, roadmap } = useLessons()
  const r = roadmapStats(roadmap, allStats(paths, progress))
  const minutes = r.stages
    .flatMap((s) => s.paths)
    .reduce((m, s) => m + s.path.lessons.reduce((n, l) => n + l.minutes, 0), 0)

  return (
    <AppShell title={t.nav.roadmap}>
      <div className="flex flex-col gap-8">
        <section className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
          <div className="flex flex-col gap-1.5">
            <p className="text-[0.8125rem] font-medium text-ok">
              {t.roadmap.summary(r.total, Math.round(minutes / 6) / 10)}
            </p>
            <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
              {roadmap.title}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Progress
              value={(r.done / r.total) * 100}
              aria-label={t.common.roadmapProgress}
              className="flex-1 flex-nowrap items-center [&_[data-slot=progress-track]]:h-2.5 [&_[data-slot=progress-track]>*]:bg-ok"
            />
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {r.done}/{r.total}
            </span>
          </div>
        </section>

        <ol className="flex flex-col" aria-label={t.roadmap.stages}>
          {r.stages.map((stage, i) => {
            const done = stage.paths.every((s) => s.done === s.total)
            const current = stage.paths.some((s) => s === r.next)
            const last = i === r.stages.length - 1
            return (
              <li key={i} className="relative flex gap-4 pb-8 last:pb-0">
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
                      aria-label={t.common.done}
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
                    <PathRow key={s.path.slug} stats={s} next={s === r.next} />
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
  const t = useUi().common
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
          <CheckIcon className="size-4 shrink-0 text-ok" aria-label={t.done} />
        )}
      </div>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span>{t.lessons(total)}</span>
        <Progress
          value={(done / total) * 100}
          aria-label={t.progressOf(path.title)}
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
          {steps ? t.continue : t.start}
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      )}
    </div>
  )
}
