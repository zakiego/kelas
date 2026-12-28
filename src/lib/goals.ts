import type { CatalogPath, CatalogTrack } from "@/lessons"
import {
  homeStats,
  trackFor,
  trackStats,
  type LessonStats,
  type PartStats,
  type TrackStats,
} from "@/lib/learner"
import type { Snapshot } from "@/lib/progress-cookie"

export type GoalStats = TrackStats & {
  track: CatalogTrack
  // The part to do now. None when the goal is reached.
  spot?: PartStats
  // Whether that's where the learner is, or only what comes next.
  here: boolean
  // The stage it's in.
  at?: number
  // The lesson to do in it.
  lesson?: LessonStats
}

// Every goal with how far it is, and which one is the learner's: the one they picked,
// else the one their lessons belong to. Someone new has none.
export function goalList(
  paths: CatalogPath[],
  tracks: CatalogTrack[],
  picked: string | undefined,
  snap: Snapshot
) {
  const { stats, current } = homeStats(paths, tracks, picked, snap)
  const goals = tracks.map((track): GoalStats => {
    const r = trackStats(track, stats)
    const parts = r.stages.flatMap((s) => s.parts)
    // Someone who hasn't started anything isn't anywhere yet.
    const here = parts.find(
      (p) =>
        current?.started &&
        p.path === current.path &&
        p.levels.some((l) => l.level === current.at?.level)
    )
    const spot = here ?? r.next
    const level =
      spot?.levels.findLast((l) => l.started && !l.passed) ??
      spot?.levels.find((l) => !l.passed)
    return {
      ...r,
      track,
      spot,
      here: !!here,
      at: spot && r.stages.findIndex((s) => s.parts.includes(spot)),
      lesson: here ? current?.next : level?.next,
    }
  })
  const mine =
    goals.find((g) => g.track.slug === picked) ??
    (stats.some((s) => s.started)
      ? goals.find(
          (g) => g.track === trackFor(tracks, undefined, current?.path.slug)
        )
      : undefined)
  return { goals, mine }
}
