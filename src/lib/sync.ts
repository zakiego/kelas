import { createServerFn } from "@tanstack/react-start"

// Server-only modules load inside handlers, so none of them reach the browser bundle.
const checkSession = async () =>
  (await import("./session.server")).checkSession()

// Null means signed out. When the session can't be checked it throws, so the browser
// knows that nothing was read or saved.
async function learner() {
  const { user, checked } = await checkSession()
  if (!checked) throw new Error("Couldn't check the session")
  return user
}

export const getAuthState = createServerFn({ method: "GET" }).handler(
  async () => {
    const { providers } = await import("./auth.server")
    const { user: u, checked } = await checkSession()
    return {
      // From the Worker's settings alone, so they're right without the database.
      providers,
      user: u && { name: u.name, email: u.email, image: u.image },
      // False when the database didn't answer. No user doesn't mean signed out then.
      checked,
    }
  }
)

export const pullProgress = createServerFn({ method: "GET" }).handler(
  async () => {
    const u = await learner()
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
    const u = await learner()
    if (!u) return { ok: false }
    if (!data.entries.length) return { ok: true }
    const [{ db }, { progress }, { and, eq, inArray, sql }] = await Promise.all(
      [import("@/db/client"), import("@/db/schema"), import("drizzle-orm")]
    )
    // One read and one write for all of them, because a Worker may only make so many
    // requests.
    const keys = data.entries.map((e) => e.key)
    const rows = await db
      .select()
      .from(progress)
      .where(and(eq(progress.userId, u.id), inArray(progress.key, keys)))
    const stored = new Map(
      rows.map((r) => [r.key, JSON.parse(r.steps) as number[]])
    )
    const updatedAt = new Date()
    const values = data.entries.map((e) => ({
      userId: u.id,
      key: e.key,
      steps: JSON.stringify(
        [...new Set([...(stored.get(e.key) ?? []), ...e.steps])].sort(
          (x, y) => x - y
        )
      ),
      updatedAt,
    }))
    await db
      .insert(progress)
      .values(values)
      .onConflictDoUpdate({
        target: [progress.userId, progress.key],
        set: { steps: sql`excluded.steps`, updatedAt },
      })
    return { ok: true }
  })
