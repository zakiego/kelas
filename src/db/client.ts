import { env } from "cloudflare:workers"
import { createClient } from "@libsql/client/web"
import { drizzle } from "drizzle-orm/libsql/web"
import * as schema from "./schema"

// The database runs on a computer at home, so it can be away for a while. A query
// gives up after this long instead of keeping someone waiting.
export const DB_LIMIT_MS = 3000

// Signing out asks twice, and a redirect to the login page does too. Nobody has to
// wait for the same silence again.
const SILENT_MS = 2000
let silentUntil = 0

async function ask(request: Request) {
  if (Date.now() < silentUntil) throw new Error("the database was just silent")
  const signal = AbortSignal.timeout(DB_LIMIT_MS)
  try {
    return await fetch(request, { signal })
  } catch (error) {
    if (signal.aborted) silentUntil = Date.now() + SILENT_MS
    throw error
  }
}

// Lumbung speaks libSQL. The URL needs the branch and the trailing slash.
const client = createClient({
  url: `${env.LUMBUNG_URL}/libsql/kelas/main/`,
  authToken: env.LUMBUNG_TOKEN,
  fetch: ask,
  // The client counts running queries over all requests, 20 at most. A Worker drops
  // queries that are still waiting when their request ends, and those would count
  // forever.
  concurrency: Infinity,
})

export const db = drizzle(client, { schema })
