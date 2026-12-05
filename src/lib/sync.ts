import { createServerFn } from "@tanstack/react-start"

// Server-only modules load inside handlers, so none of them reach the browser bundle.
const currentUser = async () => (await import("./session.server")).currentUser()

export const getAuthState = createServerFn({ method: "GET" }).handler(
  async () => {
    const { providers } = await import("./auth.server")
    const u = await currentUser()
    return {
      providers,
      user: u ? { name: u.name, email: u.email, image: u.image ?? null } : null,
    }
  }
)

export const pullProgress = createServerFn({ method: "GET" }).handler(
  async () => {
    const u = await currentUser()
    if (!u) return null
    const [{ db }, { progress }, { eq }] = await Promise.all([
      import("@/db/client"),
      import("@/db/schema"),
      import("drizzle-orm"),
    ])
    const rows = await db
      .select()
      .from(progress)
      .where(eq(progress.userId, u.id))
    return Object.fromEntries(
      rows.map((r) => [r.key, JSON.parse(r.steps) as number[]])
    )
  }
)

type Push = { entries: { key: string; steps: number[] }[] }

// Merges with what's stored, so two devices never erase each other's steps.
export const pushProgress = createServerFn({ method: "POST" })
  .validator((data: Push) => {
    if (!Array.isArray(data?.entries) || data.entries.length > 200)
      throw new Error("bad input")
    for (const e of data.entries) {
      if (typeof e.key !== "string" || e.key.length > 120)
        throw new Error("bad key")
      if (
        !Array.isArray(e.steps) ||
        !e.steps.every((n) => Number.isInteger(n) && n >= 0 && n < 100)
      )
        throw new Error("bad steps")
    }
    return data
  })
  .handler(async ({ data }) => {
    const u = await currentUser()
    if (!u) return { ok: false }
    const [{ db }, { progress }, { and, eq }] = await Promise.all([
      import("@/db/client"),
      import("@/db/schema"),
      import("drizzle-orm"),
    ])
    for (const e of data.entries) {
      const [row] = await db
        .select()
        .from(progress)
        .where(and(eq(progress.userId, u.id), eq(progress.key, e.key)))
      const stored = row ? (JSON.parse(row.steps) as number[]) : []
      const merged = JSON.stringify(
        [...new Set([...stored, ...e.steps])].sort((a, b) => a - b)
      )
      await db
        .insert(progress)
        .values({
          userId: u.id,
          key: e.key,
          steps: merged,
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: [progress.userId, progress.key],
          set: { steps: merged, updatedAt: new Date() },
        })
    }
    return { ok: true }
  })
