import { paths, progressKey } from "@/lessons"
import type { Path, Roadmap } from "@/lessons/types"
import type { Snapshot } from "@/lib/progress-cookie"

export type PathStats = {
  path: Path
  done: number
  total: number
  steps: number
  nextIndex: number
}

// Counts come from a snapshot, so the server and the browser compute the same thing.
export function pathStats(
  path: Path,
  progress: Snapshot["progress"]
): PathStats {
  const counts = path.lessons.map(
    (l) => progress[progressKey(path.slug, l.slug)]?.length ?? 0
  )
  const finished = path.lessons.map((l, i) => counts[i] >= l.blocks.length)
  const next = finished.findIndex((f) => !f)
  return {
    path,
    done: finished.filter(Boolean).length,
    total: path.lessons.length,
    steps: counts.reduce((a, b) => a + b, 0),
    nextIndex: next === -1 ? 0 : next,
  }
}

export function allStats(progress: Snapshot["progress"]) {
  return paths.map((p) => pathStats(p, progress))
}

// The path the learner is on: the one opened last, else the first one started.
export function currentStats(snap: Snapshot) {
  const stats = allStats(snap.progress)
  const last = snap.last && stats.find((s) => s.path.slug === snap.last!.path)
  return {
    stats,
    current: last || stats.find((s) => s.steps > 0 && s.done < s.total),
  }
}

export type RoadmapStats = {
  stages: { title: string; paths: PathStats[] }[]
  done: number
  total: number
  // The first path in the roadmap that isn't finished yet.
  next?: PathStats
}

export function roadmapStats(
  roadmap: Roadmap,
  stats: PathStats[]
): RoadmapStats {
  const find = (slug: string) => stats.find((s) => s.path.slug === slug)!
  const stages = roadmap.stages.map((s) => ({
    title: s.title,
    paths: s.paths.map((p) => find(p.slug)),
  }))
  const all = stages.flatMap((s) => s.paths)
  return {
    stages,
    done: all.reduce((n, s) => n + s.done, 0),
    total: all.reduce((n, s) => n + s.total, 0),
    next: all.find((s) => s.done < s.total),
  }
}
