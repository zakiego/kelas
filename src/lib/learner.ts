import { readProgress } from "@/hooks/use-progress"
import { paths, progressKey } from "@/lessons"
import type { Path } from "@/lessons/types"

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
