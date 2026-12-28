import { english } from "@/lessons"

// Progress lives in localStorage, which the server can't read. A copy in this
// cookie lets the server render the layout the browser is about to render, so
// pages don't rebuild themselves once the scripts load.
export const PROGRESS_COOKIE = "kelas_progress"

export type Last = { path: string; lesson: string }
export type Snapshot = {
  progress: Partial<Record<string, number[]>>
  last: Last | null
  // The account's id, when the steps are somebody's.
  owner?: string
}

// How many steps each lesson has, by its progress key.
export type Known = Map<string, number>

// Where a lesson lives now, from any address it had. Null when it's gone.
export function lastAt(address: string): Last | null {
  const hit = english.findLesson(address)
  return hit ? { path: hit.path.slug, lesson: hit.lesson.slug } : null
}

// Whose cookie it is, without reading the rest.
export function ownerOf(raw: string | undefined) {
  const owner = raw?.startsWith("2|") ? raw.split("|")[4] : undefined
  return owner ? decodeURIComponent(owner) : undefined
}

export const emptySnapshot = (): Snapshot => ({ progress: {}, last: null })

const known: Known = new Map(
  english.paths.flatMap((p) =>
    p.levels.flatMap((v) => v.lessons.map((l) => [l.key, l.steps] as const))
  )
)

// Browsers drop a cookie over 4096 bytes, so with hundreds of lessons their names
// don't fit. Four characters stand for a lesson, worked out from its key, so they
// stay the same when lessons move around. `pnpm check:lessons` makes sure no two
// lessons share them.
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"
const ID = 4
const SIX = [0, 1, 2, 3, 4, 5]

export function lessonId(key: string) {
  let h = 0x811c9dc5
  for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193)
  h ^= h >>> 15
  return [0, 6, 12, 18].map((at) => CHARS[(h >>> at) & 63]).join("")
}

// "2|AbCdEfGh|IjKlD.MnOpDB|AbCd": the finished lessons in one run, then the ones in
// progress with their done steps (six to a character), then the last one opened, then
// whose it is.
// Every character is valid in a cookie value without escaping.
export function encodeSnapshot(
  { progress, last, owner = "" }: Snapshot,
  lessons = known
) {
  let finished = ""
  const started: string[] = []
  for (const [key, count] of lessons) {
    const steps = new Set(progress[key]?.filter((n) => n < count))
    if (!steps.size) continue
    if (steps.size === count) {
      finished += lessonId(key)
      continue
    }
    let bits = ""
    for (let from = 0; from <= Math.max(...steps); from += 6)
      bits += CHARS[SIX.reduce((n, i) => n | (+steps.has(from + i) << i), 0)]
    started.push(lessonId(key) + bits)
  }
  const lastKey = last && english.getLesson(last.path, last.lesson)?.lesson.key
  return [
    "2",
    finished,
    started.join("."),
    lastKey && lessons.has(lastKey) ? lessonId(lastKey) : "",
    encodeURIComponent(owner),
  ].join("|")
}

export function decodeSnapshot(
  raw: string | undefined,
  lessons = known
): Snapshot {
  if (!raw?.startsWith("2|")) return decodeFirst(raw)
  const snap = emptySnapshot()
  const [, finished = "", started = "", last = ""] = raw.split("|")
  snap.owner = ownerOf(raw)
  const keys = new Map([...lessons.keys()].map((k) => [lessonId(k), k]))

  for (let at = 0; at < finished.length; at += ID) {
    const key = keys.get(finished.slice(at, at + ID))
    if (key) snap.progress[key] = [...Array(lessons.get(key)).keys()]
  }
  for (const part of started.split(".")) {
    const key = keys.get(part.slice(0, ID))
    if (!key) continue
    snap.progress[key] = [...part.slice(ID)].flatMap((c, at) =>
      SIX.filter((i) => CHARS.indexOf(c) & (1 << i)).map((i) => at * 6 + i)
    )
  }
  const lastKey = keys.get(last)
  if (lastKey) snap.last = lastAt(lastKey)
  return snap
}

// The first format, "hashing/what:0.1.2|hashing/change:0|>hashing/change", in the
// cookies of people who haven't opened the app since. The next page load rewrites it.
function decodeFirst(raw: string | undefined): Snapshot {
  const snap = emptySnapshot()
  if (!raw) return snap
  for (const part of raw.split("|")) {
    if (part.startsWith(">")) {
      snap.last = lastAt(part.slice(1))
      continue
    }
    const at = part.lastIndexOf(":")
    if (at < 1) continue
    snap.progress[part.slice(0, at)] = part
      .slice(at + 1)
      .split(".")
      .map(Number)
      .filter((n) => Number.isInteger(n) && n >= 0 && n < 100)
  }
  return snap
}
