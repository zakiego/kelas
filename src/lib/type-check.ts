import { createIsomorphicFn } from "@tanstack/react-start"

import type { Fault } from "./fault"

export type TypeRequest = { src: string; typed?: string[]; probes?: string[] }
export type TypeResult = {
  errors: Fault[]
  // Names that needed a written type and didn't get one.
  untyped: string[]
  // For each probe, whether TypeScript accepted it.
  probes: boolean[]
}

const TIMEOUT = 30_000

let starting: Promise<Worker> | null = null
let seq = 0

// Client only, or the build would copy the whole compiler into the server too.
const startWorker = createIsomorphicFn()
  .server((): Promise<Worker> => {
    throw new Error("Types are checked in the browser")
  })
  .client(async () => {
    const { default: TypeWorker } = await import("./type-check.worker?worker")
    return new TypeWorker()
  })

// Resolves to null when the compiler can't load, like on a dropped connection. The
// next call downloads it again. Rejects when the import failed, because in Safari only
// a reload brings that back.
export async function checkTypes(
  request: TypeRequest
): Promise<TypeResult | null> {
  starting ??= startWorker()
  const mine = starting
  const w = await mine.catch((err: unknown) => {
    if (starting === mine) starting = null
    throw err
  })
  return new Promise((resolve) => {
    const id = ++seq
    const end = (result: TypeResult | null) => {
      clearTimeout(timer)
      w.removeEventListener("message", onMessage)
      w.removeEventListener("error", onError)
      if (!result) {
        w.terminate()
        if (starting === mine) starting = null
      }
      resolve(result)
    }
    const onMessage = (e: MessageEvent<TypeResult & { id: number }>) => {
      if (e.data.id === id) end(e.data)
    }
    const onError = () => end(null)
    const timer = setTimeout(() => end(null), TIMEOUT)
    w.addEventListener("message", onMessage)
    w.addEventListener("error", onError)
    w.postMessage({ id, ...request })
  })
}

// Starts the download when a step opens, so the first Run doesn't wait for it.
export const warmTypes = () => void checkTypes({ src: "" }).catch(() => {})
