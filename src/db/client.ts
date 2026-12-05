import { env } from "cloudflare:workers"
import { createClient } from "@libsql/client/web"
import { drizzle } from "drizzle-orm/libsql/web"
import * as schema from "./schema"

// Lumbung speaks libSQL. The URL needs the branch and the trailing slash.
const client = createClient({
  url: `${env.LUMBUNG_URL}/libsql/kelas/main/`,
  authToken: env.LUMBUNG_TOKEN,
})

export const db = drizzle(client, { schema })
