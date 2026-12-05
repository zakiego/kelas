import { createFileRoute } from "@tanstack/react-router"
import { AppShell } from "@/components/app-shell"
import { PathCard } from "@/components/path-card"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { allStats } from "@/lib/learner"

export const Route = createFileRoute("/paths/")({
  loader: () => ({ snapshot: readSnapshot() }),
  head: () => ({ meta: [{ title: "Paths · Kelas" }] }),
  component: PathsPage,
})

function PathsPage() {
  const stats = allStats(useSnapshot(Route.useLoaderData().snapshot).progress)

  return (
    <AppShell title="Paths">
      <div className="grid gap-3 sm:grid-cols-2">
        {stats.map((s) => (
          <PathCard key={s.path.slug} stats={s} />
        ))}
      </div>
    </AppShell>
  )
}
