import { useEffect, useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import { AppShell } from "@/components/app-shell"
import { PathCard } from "@/components/path-card"
import { Badge } from "@/components/ui/badge"
import { Card, CardAction, CardHeader, CardTitle } from "@/components/ui/card"
import { paths, soon } from "@/lessons"
import { allStats, type PathStats } from "@/lib/learner"

export const Route = createFileRoute("/paths/")({
  head: () => ({ meta: [{ title: "Paths · Kelas" }] }),
  component: PathsPage,
})

const empty = (): PathStats[] =>
  paths.map((path) => ({
    path,
    done: 0,
    total: path.lessons.length,
    steps: 0,
    nextIndex: 0,
  }))

function PathsPage() {
  const [stats, setStats] = useState<PathStats[]>(empty)

  useEffect(() => setStats(allStats()), [])

  return (
    <AppShell title="Paths">
      <div className="grid gap-3 sm:grid-cols-2">
        {stats.map((s) => (
          <PathCard key={s.path.slug} stats={s} />
        ))}
        {soon.map((s) => (
          <Card key={s.title} className="opacity-60">
            <CardHeader>
              <CardTitle>{s.title}</CardTitle>
              <CardAction>
                <Badge variant="secondary">Soon</Badge>
              </CardAction>
            </CardHeader>
          </Card>
        ))}
      </div>
    </AppShell>
  )
}
