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
  // The level the learner is in: something in it is done, or they opened it last. One
  // that only follows a passed level isn't it, because the goal may go elsewhere first.
  const at = current?.at
  const inside =
    at &&
    (at.started ||
      (snap.last?.path === current.path.slug &&
        at.level.lessons.some((l) => l.slug === snap.last?.lesson)))
  const goals = tracks.map((track): GoalStats => {
    const r = trackStats(track, stats)
    const here = inside
      ? r.stages
          .flatMap((s) => s.parts)
          .find(
            (p) =>
              p.path === current.path &&
              p.levels.some((l) => l.level === at.level)
          )
      : undefined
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
