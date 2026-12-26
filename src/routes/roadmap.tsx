import { Link, createFileRoute } from "@tanstack/react-router"
import { CheckIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { PathMark } from "@/components/path-picture"
import { Progress } from "@/components/ui/progress"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { lessonsIn, uiIn, useLessons, useUi } from "@/i18n"
import { homeStats, roadmapStats, type PathStats } from "@/lib/learner"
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

// The long view: every stage in order and how much of the goal is done. The
// button to keep learning is on Home.
function RoadmapPage() {
  const snap = useSnapshot(Route.useLoaderData().snapshot)
  const t = useUi()
  const { paths, roadmap } = useLessons()
  const { stats, current } = homeStats(paths, roadmap, snap)
  const r = roadmapStats(roadmap, stats)
  // On a path outside the roadmap, mark where to pick the roadmap up again.
  const onRoad = r.stages.flatMap((s) => s.paths)
  const spot =
    onRoad.find((s) => s === current) ??
    onRoad.find((s) => s.steps > 0 && s.done < s.total) ??
    r.next

  return (
    <AppShell title={t.nav.roadmap}>
      <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
        <header className="flex flex-col gap-5 lg:sticky lg:top-22 lg:self-start">
          <div className="flex flex-col gap-2">
            <h2 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
              {roadmap.title}
            </h2>
            <p className="text-pretty text-muted-foreground">
              {roadmap.summary}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Progress
              value={(r.done / r.total) * 100}
              aria-label={t.common.roadmapProgress}
              className="[&_[data-slot=progress-track]]:h-2.5 [&_[data-slot=progress-track]]:bg-foreground/15 [&_[data-slot=progress-track]>*]:bg-ok"
            />
            <span className="text-[0.8125rem] text-muted-foreground">
              {t.roadmap.doneOf(r.done, r.total)}
            </span>
          </div>
        </header>

        <ol className="flex flex-col" aria-label={t.roadmap.stages}>
          {r.stages.map((stage, i) => {
            const done = stage.paths.every((s) => s.done === s.total)
            const here = stage.paths.some((s) => s === spot)
            return (
              <li key={i} className="group relative flex gap-4 pb-8 last:pb-0">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-9 bottom-0 left-4.5 w-0.5 -translate-x-1/2 bg-border group-last:hidden",
                    done && "bg-ok"
                  )}
                />
                <span
                  className={cn(
                    "relative grid size-9 shrink-0 place-items-center rounded-full bg-card text-sm font-semibold ring-2 ring-border",
                    done && "bg-ok text-white ring-ok",
                    here && "bg-foreground text-background ring-foreground"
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
                <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1.5">
                  <h3 className="font-semibold">{stage.title}</h3>
                  <ul className="-mx-2 grid gap-1 xl:grid-cols-2">
                    {stage.paths.map((s) => (
                      <PathRow
                        key={s.path.slug}
                        stats={s}
                        mark={
                          s !== spot
                            ? undefined
                            : s === current
                              ? t.roadmap.here
                              : t.path.next
                        }
                      />
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </AppShell>
  )
}

function PathRow({ stats, mark }: { stats: PathStats; mark?: string }) {
  const { path, done, total } = stats
  const t = useUi()
  return (
    <li
      aria-current={mark ? "step" : undefined}
      className="relative flex items-center gap-3 rounded-xl p-2 focus-within:bg-muted hover:bg-muted"
    >
      <PathMark slug={path.slug} />
      <span className="flex min-w-0 flex-1 flex-col">
        <Link
          to="/paths/$path"
          params={{ path: path.slug }}
          className="font-medium outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-foreground/50"
        >
          {path.title}
        </Link>
        <span className="text-[0.8125rem] text-muted-foreground">
          {mark && (
            <span className="font-medium text-foreground">{mark} · </span>
          )}
          {done > 0 && done < total
            ? t.roadmap.doneOf(done, total)
            : t.common.lessons(total)}
        </span>
      </span>
      {done === total && (
        <CheckIcon
          className="size-4 shrink-0 text-ok"
          strokeWidth={3}
          aria-label={t.common.done}
        />
      )}
    </li>
  )
}
