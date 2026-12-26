import { createFileRoute } from "@tanstack/react-router"
import { AppShell } from "@/components/app-shell"
import { PathCard } from "@/components/path-card"
import { uiIn, useLessons, useUi } from "@/i18n"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { allStats } from "@/lib/learner"

export const Route = createFileRoute("/paths/")({
  loader: () => ({ snapshot: readSnapshot() }),
  head: ({ match }) => ({
    meta: [{ title: `${uiIn(match.context.lang).meta.paths} · Kelas` }],
  }),
  component: PathsPage,
})

function PathsPage() {
  const { paths } = useLessons()
  const { progress } = useSnapshot(Route.useLoaderData().snapshot)
  const stats = allStats(paths, progress)

  return (
    <AppShell title={useUi().nav.paths}>
      <div className="grid gap-3 sm:grid-cols-2">
        {stats.map((s) => (
          <PathCard key={s.path.slug} stats={s} />
        ))}
      </div>
    </AppShell>
  )
}
