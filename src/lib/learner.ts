import { readProgress } from "@/hooks/use-progress"
import { paths, progressKey } from "@/lessons"
import type { Path, Roadmap } from "@/lessons/types"

const LAST = "kelas:last"

export type PathStats = {
  path: Path
  done: number
  total: number
  steps: number
  nextIndex: number
}

// Progress lives in localStorage until there are accounts, so read it in effects only.
export function pathStats(path: Path): PathStats {
  const counts = path.lessons.map(
    (l) => readProgress(progressKey(path.slug, l.slug)).length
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

export function allStats() {
  return paths.map(pathStats)
}

export function saveLast(path: string, lesson: string) {
  try {
    localStorage.setItem(LAST, JSON.stringify({ path, lesson }))
  } catch {}
}

export function readLast(): { path: string; lesson: string } | null {
  try {
    const raw = localStorage.getItem(LAST)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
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
