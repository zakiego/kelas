import { useCallback, useEffect, useState } from "react"
import { pullProgress, pushProgress } from "@/lib/sync"

const PREFIX = "kelas:progress:"
const EVENT = "kelas:progress"
const key = (slug: string) => `${PREFIX}${slug}`

// The browser copy is always written first, so lessons work offline and signed out.
// When signed in, every change also goes to the account, and sign-in merges both.
let signedIn = false

function read(slug: string): number[] {
  try {
    const raw = localStorage.getItem(key(slug))
    return raw ? (JSON.parse(raw) as number[]) : []
  } catch {
    return []
  }
}

function write(slug: string, steps: number[]) {
  try {
    localStorage.setItem(key(slug), JSON.stringify(steps))
  } catch {}
}

function localEntries() {
  const out: Record<string, number[]> = {}
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k?.startsWith(PREFIX))
        out[k.slice(PREFIX.length)] = read(k.slice(PREFIX.length))
    }
  } catch {}
  return out
}

const notify = () => window.dispatchEvent(new Event(EVENT))

function push(entries: { key: string; steps: number[] }[]) {
  if (!signedIn || !entries.length) return
  pushProgress({ data: { entries } }).catch(() => {})
}

export async function syncProgress(isSignedIn: boolean) {
  signedIn = isSignedIn
  if (!isSignedIn) return
  const remote = await pullProgress().catch(() => null)
  if (!remote) return
  const local = localEntries()
  const toPush: { key: string; steps: number[] }[] = []
  for (const k of new Set([...Object.keys(local), ...Object.keys(remote)])) {
    const mine = local[k] ?? []
    const theirs = remote[k] ?? []
    const merged = [...new Set([...mine, ...theirs])].sort((a, b) => a - b)
    if (merged.length !== mine.length) write(k, merged)
    if (merged.length !== theirs.length) toPush.push({ key: k, steps: merged })
  }
  push(toPush)
  notify()
}

// Bumps when synced progress lands, so pages that read progress in effects re-read it.
export function useProgressVersion() {
  const [version, setVersion] = useState(0)
  useEffect(() => {
    const on = () => setVersion((v) => v + 1)
    window.addEventListener(EVENT, on)
    return () => window.removeEventListener(EVENT, on)
  }, [])
  return version
}

export function useProgress(slug: string) {
  const [done, setDone] = useState<number[]>([])
  const [ready, setReady] = useState(false)
  const version = useProgressVersion()

  useEffect(() => {
    setDone(read(slug))
    setReady(true)
  }, [slug, version])

  const complete = useCallback(
    (i: number) =>
      setDone((prev) => {
        if (prev.includes(i)) return prev
        const next = [...prev, i]
        write(slug, next)
        push([{ key: slug, steps: next }])
        return next
      }),
    [slug]
  )

  const reset = useCallback(() => {
    write(slug, [])
    setDone([])
  }, [slug])

  return { done, ready, complete, reset }
}

export function readProgress(slug: string) {
  return read(slug)
}

export function isLessonDone(key: string, steps: number) {
  return read(key).length >= steps
}
