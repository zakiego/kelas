import { useCallback, useEffect, useState } from "react"

const key = (slug: string) => `kelas:progress:${slug}`

function read(slug: string): number[] {
  try {
    const raw = localStorage.getItem(key(slug))
    return raw ? (JSON.parse(raw) as number[]) : []
  } catch {
    return []
  }
}

export function useProgress(slug: string) {
  const [done, setDone] = useState<number[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setDone(read(slug))
    setReady(true)
  }, [slug])

  const save = (next: number[]) => {
    try {
      localStorage.setItem(key(slug), JSON.stringify(next))
    } catch {}
  }

  const complete = useCallback(
    (i: number) =>
      setDone((prev) => {
        if (prev.includes(i)) return prev
        const next = [...prev, i]
        save(next)
        return next
      }),
    [slug]
  )

  const reset = useCallback(() => {
    save([])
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
