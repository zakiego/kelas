import { progressKey, type Catalog } from "@/lessons"
import type { PathOutline } from "@/lessons/types"
import type { Snapshot } from "@/lib/progress-cookie"

export type PathStats = {
  path: PathOutline
  done: number
  total: number
  steps: number
  nextIndex: number
  // One per lesson, in order.
  finished: boolean[]
  // Done steps of the lesson at nextIndex.
  nextSteps: number
}

// Counts come from a snapshot, so the server and the browser compute the same thing.
export function pathStats(
  path: PathOutline,
  progress: Snapshot["progress"]
): PathStats {
  const counts = path.lessons.map(
    (l) => progress[progressKey(path.slug, l.slug)]?.length ?? 0
  )
  const finished = path.lessons.map((l, i) => counts[i] >= l.steps)
  const next = Math.max(
    finished.findIndex((f) => !f),
    0
  )
  return {
    path,
    done: finished.filter(Boolean).length,
    total: path.lessons.length,
    steps: counts.reduce((a, b) => a + b, 0),
    nextIndex: next,
    finished,
    nextSteps: counts[next],
  }
}

export function allStats(paths: PathOutline[], progress: Snapshot["progress"]) {
  return paths.map((p) => pathStats(p, progress))
}

const open = (s: PathStats) => s.done < s.total

// The path the learner is on: the one opened last while it still has lessons
// left, else the first one started, else the first one not finished. A
// finished path would only open a row of "Lesson complete" screens.
export function currentStats(paths: PathOutline[], snap: Snapshot) {
  const stats = allStats(paths, snap.progress)
  const last = snap.last
    ? stats.find((s) => s.path.slug === snap.last!.path)
    : undefined
  return {
    stats,
    current:
      (last && open(last) ? last : undefined) ??
      stats.find((s) => s.steps > 0 && open(s)) ??
      stats.find(open) ??
      last,
  }
}

// What the home shows. Without `current` every path is finished.
export function homeStats(
  paths: PathOutline[],
  roadmap: Catalog["roadmap"],
  snap: Snapshot
) {
  const { stats, current: picked } = currentStats(paths, snap)
  const road = roadmap.stages.flatMap((s) => s.paths.map((p) => p.slug))
  // The first path left on the roadmap after this one, or from its start when
  // nothing follows, like after Go or the last stage.
  const following = (slug: string) => {
    const left = (slugs: string[]) =>
      slugs
        .map((r) => stats.find((s) => s.path.slug === r)!)
        .find((s) => open(s) && s.path.slug !== slug)
    return left(road.slice(road.indexOf(slug) + 1)) ?? left(road)
  }

  // After a finished path, the one that builds on it comes next, unless another
  // one is already started.
  const last = stats.find((s) => s.path.slug === snap.last?.path)
  const closed = last && !open(last) ? last : undefined
  const started = stats.filter((s) => s.steps > 0 && open(s))
  const current =
    closed && !started.length ? (following(closed.path.slug) ?? picked) : picked
  if (!current || !open(current)) return { stats }

  const after = following(current.path.slug)
  return {
    stats,
    current,
    // Only from the path's last lesson, not when an old one is reviewed.
    justFinished:
      closed?.path.lessons.at(-1)?.slug === snap.last?.lesson
        ? closed
        : undefined,
    others: started.filter((s) => s !== current),
    // A path that's already started is in `others`.
    after: after?.steps ? undefined : after,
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
  roadmap: Catalog["roadmap"],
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
    next: all.find(open),
  }
}
