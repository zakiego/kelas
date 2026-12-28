import type {
  CatalogLesson,
  CatalogLevel,
  CatalogPath,
  CatalogTrack,
} from "@/lessons"
import type { Snapshot } from "@/lib/progress-cookie"

export type LessonStats = {
  lesson: CatalogLesson
  // Steps done.
  steps: number
  finished: boolean
  open: boolean
}

export type LevelStats = {
  level: CatalogLevel
  lessons: LessonStats[]
  done: number
  // Its checkpoint is finished. That's possible without the lessons, and then they
  // stay open and unfinished.
  passed: boolean
  started: boolean
  // The lesson to do now. None once the level is passed.
  next?: LessonStats
}

export type PathStats = {
  path: CatalogPath
  levels: LevelStats[]
  started: boolean
  // Every level is passed.
  finished: boolean
  // The level to work on, and the lesson to do in it.
  at?: LevelStats
  next?: LessonStats
}

type Progress = Snapshot["progress"]

// `below` is when a higher level has a finished lesson. Someone that far can look
// back at anything.
function levelStats(
  level: CatalogLevel,
  progress: Progress,
  below: boolean
): LevelStats {
  const counts = level.lessons.map((l) => progress[l.key]?.length ?? 0)
  const finished = level.lessons.map((l, i) => counts[i] >= l.steps)
  const passed = level.lessons.every((l, i) => !l.checkpoint || finished[i])
  const lessons = level.lessons.map((lesson, i) => ({
    lesson,
    steps: counts[i],
    finished: finished[i],
    // Inside a level, a lesson opens after the one before it. The first one and the
    // checkpoint are always open, and nothing locks again once it was started.
    open:
      i === 0 ||
      !!lesson.checkpoint ||
      passed ||
      below ||
      finished[i - 1] ||
      counts[i] > 0 ||
      finished.slice(i + 1, -1).some(Boolean),
  }))
  return {
    level,
    lessons,
    done: finished.filter(Boolean).length,
    passed,
    started: counts.some((n) => n > 0),
    next: passed ? undefined : lessons.find((l) => !l.finished),
  }
}

// Counts come from a snapshot, so the server and the browser compute the same thing.
export function pathStats(path: CatalogPath, snap: Snapshot): PathStats {
  const finished = (l: CatalogLesson) =>
    (snap.progress[l.key]?.length ?? 0) >= l.steps
  const levels = path.levels.map((l, i) =>
    levelStats(
      l,
      snap.progress,
      path.levels.slice(i + 1).some((x) => x.lessons.some(finished))
    )
  )
  // The level of the lesson opened last, else the highest one started, else the one
  // after what's passed. So a checkpoint left open below never pulls someone back.
  const last = snap.last?.path === path.slug ? snap.last.lesson : undefined
  const left = levels.filter((l) => !l.passed)
  const top = levels.findLastIndex((l) => l.started)
  const at =
    left.find((l) => l.level.lessons.some((x) => x.slug === last)) ??
    left.findLast((l) => l.started) ??
    levels.find((l, i) => i > top && !l.passed) ??
    left.at(0)
  return {
    path,
    levels,
    started: levels.some((l) => l.started),
    finished: !left.length,
    at,
    next: at?.next,
  }
}

export const minutesOf = (level: CatalogLevel) =>
  level.lessons.reduce((n, l) => n + l.minutes, 0)

export const allStats = (paths: CatalogPath[], snap: Snapshot) =>
  paths.map((p) => pathStats(p, snap))

// The path the learner is on: the one opened last while it still has something
// left, else the first one started, else the first one not finished.
function currentStats(paths: CatalogPath[], snap: Snapshot) {
  const stats = allStats(paths, snap)
  const last = stats.find((s) => s.path.slug === snap.last?.path)
  return {
    stats,
    current:
      (last && !last.finished ? last : undefined) ??
      stats.find((s) => s.started && !s.finished) ??
      stats.find((s) => !s.finished) ??
      last,
  }
}

const slugsOf = (track: CatalogTrack) => [
  ...new Set(track.stages.flatMap((s) => s.parts.map(({ path }) => path.slug))),
]

// The track to show for a path: the one the learner picked when the path is in it,
// else the first one that has it.
export const trackFor = (
  tracks: CatalogTrack[],
  picked: string | undefined,
  path?: string
) => {
  const mine = tracks.find((t) => t.slug === picked)
  const has = (t: CatalogTrack) => !path || slugsOf(t).includes(path)
  return mine && has(mine) ? mine : (tracks.find(has) ?? mine ?? tracks[0])
}

// The first path left in the track after this one. With `wrap` it goes on from the
// track's start when nothing follows.
export function pathAfter(
  track: CatalogTrack,
  stats: PathStats[],
  slug: string,
  wrap = false
) {
  const slugs = slugsOf(track)
  const at = slugs.indexOf(slug)
  return [...slugs.slice(at + 1), ...(wrap && at > 0 ? slugs.slice(0, at) : [])]
    .map((s) => stats.find((x) => x.path.slug === s)!)
    .find((s) => !s.finished)
}

// A path with one of its levels as the one to work on.
const aim = (stats: PathStats, at: LevelStats): PathStats => ({
  ...stats,
  at,
  next: at.next,
})

const levelOf = (stats: PathStats, lesson?: string) =>
  stats.levels.find((l) => l.level.lessons.some((x) => x.slug === lesson))

const levelsIn = (track: CatalogTrack, stats: PathStats[]) =>
  track.stages.flatMap((stage) =>
    stage.parts.flatMap(({ path, levels }) => {
      const mine = stats.find((s) => s.path.slug === path.slug)!
      return mine.levels
        .filter((l) => levels.some(({ id }) => id === l.level.id))
        .map((level) => ({ stats: mine, level }))
    })
  )

// What comes next on a goal: the first level in its order that isn't passed. One below
// a level they've already started waits till the end, so a checkpoint nobody did never
// pulls someone back. `but` is a level that's as good as passed.
export function nextOnTrack(
  track: CatalogTrack,
  stats: PathStats[],
  but?: LevelStats
): PathStats | undefined {
  const left = levelsIn(track, stats).filter(
    ({ level }) => !level.passed && level.level !== but?.level
  )
  const hit =
    left.find(
      ({ stats: { levels }, level }) =>
        !levels.slice(levels.indexOf(level) + 1).some((l) => l.started)
    ) ?? left.at(0)
  return hit && aim(hit.stats, hit.level)
}

// The next level of a path that isn't passed.
const levelAfter = (stats: PathStats, level: LevelStats) => {
  const up = stats.levels
    .slice(stats.levels.indexOf(level) + 1)
    .find((l) => !l.passed)
  return up && aim(stats, up)
}

// What follows a level that's just been passed. The goal they picked decides. A level
// that isn't part of it they opened themselves, so there the path itself goes on.
function afterLevel(
  track: CatalogTrack | undefined,
  all: PathStats[],
  stats: PathStats,
  level: LevelStats
) {
  if (!track) return levelAfter(stats, level)
  const onTrack = levelsIn(track, all).some(
    (x) => x.level.level === level.level
  )
  return (
    (onTrack ? undefined : levelAfter(stats, level)) ??
    nextOnTrack(track, all, level) ??
    levelAfter(stats, level)
  )
}

// Where someone who picked a goal is now. They stay in the level they opened last while
// it's halfway. Else the goal decides.
function onGoal(
  track: CatalogTrack,
  stats: PathStats[],
  last: Snapshot["last"]
) {
  const path = stats.find((s) => s.path.slug === last?.path)
  const level = path && levelOf(path, last?.lesson)
  if (path && level) {
    const halfway = (l: LevelStats) => l.started && !l.passed
    if (halfway(level)) return aim(path, level)
    if (level.passed) {
      if (level.level.lessons.at(-1)?.slug === last?.lesson)
        return afterLevel(track, stats, path, level)
      // Looking back at an old lesson.
      const on = path.levels.findLast(halfway)
      if (on) return aim(path, on)
    }
  }
  return nextOnTrack(track, stats)
}

// What the home shows. Without `current` every path is finished.
export function homeStats(
  paths: CatalogPath[],
  tracks: CatalogTrack[],
  picked: string | undefined,
  snap: Snapshot
) {
  const { stats, current: found } = currentStats(paths, snap)
  const goal = tracks.find((t) => t.slug === picked)
  const following = (slug: string) =>
    pathAfter(trackFor(tracks, picked, slug), stats, slug, true)

  // Without a goal, or once it's done: after a finished path the one that builds on it
  // comes next, unless another one is already started.
  const last = stats.find((s) => s.path.slug === snap.last?.path)
  const closed = last?.finished ? last : undefined
  const open = stats.some((s) => s.started && !s.finished)
  const current =
    (goal && onGoal(goal, stats, snap.last)) ??
    (closed && !open ? (following(closed.path.slug) ?? found) : found)
  if (!current?.at || current.finished) return { stats }

  // Only right after the last lesson, not when an old one is reviewed.
  const justPassed = last?.levels.find(
    (l) => l.passed && l.level.lessons.at(-1)?.slug === snap.last?.lesson
  )
  // Three at most, the ones with more than a checkpoint left first.
  const others = stats
    .filter((s) => s.path !== current.path && s.at?.started && !s.finished)
    .sort((a, b) => +!!a.next?.lesson.checkpoint - +!!b.next?.lesson.checkpoint)
    .slice(0, 3)
  const after =
    afterLevel(goal, stats, current, current.at) ?? following(current.path.slug)
  return {
    stats,
    current,
    justPassed: last && justPassed ? { ...last, level: justPassed } : undefined,
    others,
    // The level that follows, of this path or another one. One that's in `others`
    // doesn't show twice.
    after: others.some((s) => s.path === after?.path) ? undefined : after,
  }
}

export type PartStats = { path: CatalogPath; levels: LevelStats[] }
export type TrackStats = {
  stages: { title: string; parts: PartStats[]; passed: boolean }[]
  // Lessons.
  done: number
  // Lessons nobody has to do, because their level's checkpoint is passed.
  skipped: number
  total: number
  // The part with the level that comes next, see `nextOnTrack`.
  next?: PartStats
}

export function trackStats(
  track: CatalogTrack,
  stats: PathStats[]
): TrackStats {
  const stages = track.stages.map((stage) => {
    const parts = stage.parts.map(({ path, levels }) => ({
      path,
      levels: stats
        .find((s) => s.path.slug === path.slug)!
        .levels.filter((l) => levels.some(({ id }) => id === l.level.id)),
    }))
    return {
      title: stage.title,
      parts,
      passed: parts.every((p) => p.levels.every((l) => l.passed)),
    }
  })
  const parts = stages.flatMap((s) => s.parts)
  const levels = parts.flatMap((p) => p.levels)
  const next = nextOnTrack(track, stats)?.at
  const sum = (of: (l: LevelStats) => number) =>
    levels.reduce((n, l) => n + of(l), 0)
  return {
    stages,
    done: sum((l) => l.done),
    skipped: sum((l) => (l.passed ? l.lessons.length - l.done : 0)),
    total: sum((l) => l.lessons.length),
    next: next && parts.find((p) => p.levels.includes(next)),
  }
}

// Where Next goes from a finished lesson: what's left in its level, then the next
// level that isn't passed. With nothing left it's the lesson that follows, so a
// finished path can be reviewed in order.
function nextLesson(stats: PathStats, slug: string) {
  const at = stats.levels.findIndex((l) =>
    l.lessons.some((x) => x.lesson.slug === slug)
  )
  const here = stats.levels[at]
  const i = here.lessons.findIndex((x) => x.lesson.slug === slug)
  const all = stats.levels.flatMap((l) => l.lessons)
  return (
    here.lessons.slice(i + 1).find((x) => !x.finished) ??
    // The lesson just finished may not be saved, when the browser blocks storage.
    (here.passed || here.lessons[i].lesson.checkpoint
      ? undefined
      : here.lessons.find((x, n) => n !== i && !x.finished)) ??
    stats.levels.slice(at + 1).find((l) => !l.passed)?.next ??
    all.at(all.indexOf(here.lessons[i]) + 1)
  )?.lesson
}

// Where the finish screen of a lesson goes: on in its level, then to what follows on the
// goal they picked. `at` is the level it starts, when that's another one.
export function afterLesson(
  tracks: CatalogTrack[],
  picked: string | undefined,
  all: PathStats[],
  stats: PathStats,
  slug: string
): { stats: PathStats; lesson?: CatalogLesson; at?: LevelStats } | undefined {
  const here = levelOf(stats, slug)!
  const own = nextLesson(stats, slug)
  if (own && here.level.lessons.includes(own)) return { stats, lesson: own }
  const goal = tracks.find((t) => t.slug === picked)
  const next = goal && afterLevel(goal, all, stats, here)
  if (next) return { stats: next, lesson: next.next?.lesson, at: next.at }
  if (own) return { stats, lesson: own, at: levelOf(stats, own.slug) }
  const path = pathAfter(
    trackFor(tracks, picked, stats.path.slug),
    all,
    stats.path.slug,
    true
  )
  return path && { stats: path, lesson: path.next?.lesson, at: path.at }
}
