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
      user: u && { id: u.id, name: u.name, email: u.email, image: u.image },
      // False when the database didn't answer. No user doesn't mean signed out then.
      checked,
    }
  }
)

// Whose steps the browser thinks these are. An open tab can be from before somebody else
// signed in, so another account's are never given or taken. A page from before a release
// doesn't say.
type Owned = { owner?: string }
const isTheirs = ({ owner }: Owned, id: string) => !owner || owner === id

export const pullProgress = createServerFn({ method: "GET" })
  .validator((data?: Owned): Owned => ({
    owner: typeof data?.owner === "string" ? data.owner : undefined,
  }))
  .handler(async ({ data }) => {
    const u = await learner()
    if (!u || !isTheirs(data, u.id)) return null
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
  })

type Push = Owned & { entries: { key: string; steps: number[] }[] }

// Merges with what's stored, so two devices never erase each other's steps. What isn't a
// lesson or a step of one is left out without failing the rest, because a browser can
// have progress on a lesson that's gone.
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
    if (!u || !isTheirs(data, u.id)) return { ok: false }
    const { env } = await import("cloudflare:workers")
    // The browser tries again later with everything it has, so no step is lost.
    const { success } = await env.SYNC_LIMIT.limit({ key: u.id })
    if (!success) throw new Error("Too many saves")

    const { realSteps } = await import("./real-steps")
    const entries = data.entries
      .map((e) => ({ key: e.key, steps: realSteps(e.key, e.steps) }))
      .filter((e) => e.steps.length)
    if (!entries.length) return { ok: true }
    const [{ db }, { progress }, { and, eq, inArray, sql }] = await Promise.all(
      [import("@/db/client"), import("@/db/schema"), import("drizzle-orm")]
    )
    // One read and one write for all of them, because a Worker may only make so many
    // requests.
    const keys = entries.map((e) => e.key)
    const rows = await db
      .select()
      .from(progress)
      .where(and(eq(progress.userId, u.id), inArray(progress.key, keys)))
    const stored = new Map(
      rows.map((r) => [r.key, JSON.parse(r.steps) as number[]])
    )
    const updatedAt = new Date()
    const values = entries.map((e) => ({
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
