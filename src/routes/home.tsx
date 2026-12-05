import { useEffect, useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { ArrowRightIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { PathCard } from "@/components/path-card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { paths, roadmap } from "@/lessons"
import { allStats, readLast, roadmapStats, type PathStats } from "@/lib/learner"

export const Route = createFileRoute("/home")({
  head: () => ({ meta: [{ title: "Home · Kelas" }] }),
  component: Home,
})

function Home() {
  const [stats, setStats] = useState<PathStats[] | null>(null)
  const [last, setLast] = useState<ReturnType<typeof readLast>>(null)

  useEffect(() => {
    setStats(allStats())
    setLast(readLast())
  }, [])

  const started = stats?.filter((s) => s.steps > 0) ?? []
  const fresh = stats?.filter((s) => s.steps === 0) ?? []

  // Continue the path opened last, at its first unfinished lesson.
  const lastStats = last && stats?.find((s) => s.path.slug === last.path)
  const current =
    lastStats ?? started.find((s) => s.done < s.total) ?? stats?.[0]
  const lesson = current?.path.lessons[current.nextIndex]
  const road = stats && roadmapStats(roadmap, stats)

  return (
    <AppShell title="Home">
      <div className="flex flex-col gap-10">
        <section aria-label={started.length ? "Continue" : "Start"}>
          {!stats || !current || !lesson ? (
            <Skeleton className="h-56 rounded-2xl" />
          ) : (
            <section className="flex flex-col gap-5 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
              <div className="flex flex-col gap-1.5">
                <p className="text-[0.8125rem] font-medium text-ok">
                  {current.path.title} · Lesson {current.nextIndex + 1} of{" "}
                  {current.total}
                </p>
                <p className="text-2xl leading-tight font-semibold tracking-tight">
                  {lesson.title}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Progress
                  value={(current.done / current.total) * 100}
                  aria-label="Path progress"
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
                {current.steps ? "Continue" : "Start"}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </section>
          )}
        </section>

        <Link
          to="/roadmap"
          className="group -mt-4 flex items-center gap-3 rounded-2xl p-4 ring-1 ring-foreground/10 transition-shadow hover:ring-foreground/25"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-[0.8125rem] text-muted-foreground">
              Roadmap
            </span>
            <span className="font-semibold">{roadmap.title}</span>
          </div>
          <Progress
            value={road ? (road.done / road.total) * 100 : 0}
            aria-label="Roadmap progress"
            className="w-16 flex-nowrap items-center [&_[data-slot=progress-track]>*]:bg-ok"
          />
          <span className="w-10 font-mono text-xs text-muted-foreground tabular-nums">
            {road ? `${road.done}/${road.total}` : ""}
          </span>
          <ArrowRightIcon
            className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>

        {started.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="text-base font-semibold">Your paths</h2>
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
              {started.length ? "Try next" : "All paths"}
            </h2>
            <Button variant="ghost" size="sm" render={<Link to="/paths" />}>
              See all
            </Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {(stats ? fresh : []).slice(0, 4).map((s) => (
              <PathCard key={s.path.slug} stats={s} />
            ))}
            {!stats &&
              paths
                .slice(0, 2)
                .map((p) => (
                  <Skeleton key={p.slug} className="h-32 rounded-xl" />
                ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}
