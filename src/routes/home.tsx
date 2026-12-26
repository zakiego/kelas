import { Link, createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { PathCard } from "@/components/path-card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { uiIn, useLessons, useUi } from "@/i18n"
import { currentStats, roadmapStats } from "@/lib/learner"

export const Route = createFileRoute("/home")({
  loader: () => ({ snapshot: readSnapshot() }),
  head: ({ match }) => ({
    meta: [{ title: `${uiIn(match.context.lang).meta.home} · Kelas` }],
  }),
  component: Home,
})

function Home() {
  const snap = useSnapshot(Route.useLoaderData().snapshot)
  const t = useUi()
  const { paths, roadmap } = useLessons()
  const { stats, current: picked } = currentStats(paths, snap)

  const started = stats.filter((s) => s.steps > 0)
  const fresh = stats.filter((s) => s.steps === 0)

  // Continue the path opened last, at its first unfinished lesson.
  const current = picked ?? stats[0]
  const lesson = current.path.lessons[current.nextIndex]
  const road = roadmapStats(roadmap, stats)

  return (
    <AppShell title={t.nav.home}>
      <div className="flex flex-col gap-10">
        <section
          aria-label={started.length ? t.common.continue : t.common.start}
        >
          <section className="flex flex-col gap-5 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
            <div className="flex flex-col gap-1.5">
              <p className="text-[0.8125rem] font-medium text-ok">
                {t.home.lessonOf(
                  current.path.title,
                  current.nextIndex + 1,
                  current.total
                )}
              </p>
              <p className="text-2xl leading-tight font-semibold tracking-tight">
                {lesson.title}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Progress
                value={(current.done / current.total) * 100}
                aria-label={t.common.pathProgress}
                className="flex-1 flex-nowrap items-center [&_[data-slot=progress-track]]:h-2.5 [&_[data-slot=progress-track]>*]:bg-ok"
              />
              <span className="font-mono text-xs text-muted-foreground tabular-nums">
                {current.done}/{current.total}
              </span>
            </div>
            <Button
              size="lg"
              className="h-12 text-base sm:self-start sm:px-6"
              render={
                <Link
                  to="/paths/$path/$lesson"
                  params={{ path: current.path.slug, lesson: lesson.slug }}
                />
              }
            >
              {current.steps ? t.common.continue : t.common.start}
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </section>
        </section>

        <Link
          to="/roadmap"
          className="group -mt-4 flex items-center gap-3 rounded-2xl p-4 ring-1 ring-foreground/10 transition-shadow hover:ring-foreground/25"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-[0.8125rem] text-muted-foreground">
              {t.nav.roadmap}
            </span>
            <span className="font-semibold">{roadmap.title}</span>
          </div>
          <Progress
            value={(road.done / road.total) * 100}
            aria-label={t.common.roadmapProgress}
            className="w-16 flex-nowrap items-center [&_[data-slot=progress-track]>*]:bg-ok"
          />
          <span className="w-10 font-mono text-xs text-muted-foreground tabular-nums">
            {road.done}/{road.total}
          </span>
          <ArrowRightIcon
            className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        {started.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="text-base font-semibold">{t.home.yourPaths}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {started.map((s) => (
                <PathCard key={s.path.slug} stats={s} />
              ))}
            </div>
          </section>
        )}

        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">
              {started.length ? t.home.tryNext : t.home.allPaths}
            </h2>
            <Button variant="ghost" size="sm" render={<Link to="/paths" />}>
              {t.home.seeAll}
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {fresh.slice(0, 4).map((s) => (
              <PathCard key={s.path.slug} stats={s} />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}
