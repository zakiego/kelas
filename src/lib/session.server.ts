import { env } from "cloudflare:workers"
import {
  deleteCookie,
  getCookie,
  getRequest,
  setCookie,
} from "@tanstack/react-start/server"
import { isAPIError } from "better-auth/api"
import { getSessionCookie } from "better-auth/cookies"
import { signJWT, verifyJWT } from "better-auth/crypto"
import { DB_LIMIT_MS } from "@/db/client"
import { auth, isAllowed } from "./auth.server"
import { reasonOf } from "./reason"

type Learner = {
  id: string
  name: string
  email: string
  image: string | null
}

// `checked` is false when the database didn't answer. That's never the same as signed
// out: `user` is then who the pass below says it is, or null when nobody knows.
export type SessionCheck = { user: Learner | null; checked: boolean }

export async function checkSession(): Promise<SessionCheck> {
  const { headers } = getRequest()
  const cookie = getSessionCookie(headers)
  const started = Date.now()
  try {
    const session = await askBetterAuth(headers)
    if (!session || !cookie) {
      if (getCookie(PASS)) deleteCookie(PASS, PASS_COOKIE)
      return { user: null, checked: true }
    }
    const { id, name, email, image } = session.user
    const user = { id, name, email, image: image ?? null }
    await savePass(user, cookie, session.session.expiresAt)
    return { user, checked: true }
  } catch (error) {
    const user = cookie ? await readPass(cookie) : null
    console.error("session check failed", {
      reason: reasonOf(error),
      ms: Date.now() - started,
      letInByPass: !!user,
    })
    return { user, checked: false }
  }
}

// One quiet retry when it fails fast, and an answer within the limit either way.
async function askBetterAuth(headers: Headers) {
  const ask = () => auth.api.getSession({ headers })
  const started = Date.now()
  let timer: ReturnType<typeof setTimeout> | undefined
  const late = new Promise<never>((_, reject) => {
    timer = setTimeout(
      () => reject(new Error(`no answer in ${DB_LIMIT_MS} ms`)),
      DB_LIMIT_MS
    )
  })
  try {
    return await Promise.race([
      ask().catch((error: unknown) => {
        if (isSignedOut(error) || Date.now() - started > DB_LIMIT_MS / 2)
          throw error
        return ask()
      }),
      late,
    ])
  } catch (error) {
    if (isSignedOut(error)) return null
    throw error
  } finally {
    clearTimeout(timer)
  }
}

// Better Auth found out that the session was deleted while it was renewing it.
const isSignedOut = (error: unknown) =>
  isAPIError(error) && error.status === "UNAUTHORIZED"

// --- The pass ---

// Lets someone in while the database is away, for a day after the last time it said
// yes. It's only read when a check failed, so with the database up a deleted session is
// out as fast as before. It's signed, and it only works next to the session cookie it
// was made for, so it's worth nothing after signing out. The allow list still counts.
const PASS = "kelas_pass"
const PASS_S = 60 * 60 * 24
const PASS_COOKIE = {
  path: "/",
  httpOnly: true,
  sameSite: "lax",
  secure: env.BETTER_AUTH_URL.startsWith("https:"),
} as const

async function savePass(user: Learner, cookie: string, expiresAt: Date) {
  const left = Math.floor((expiresAt.getTime() - Date.now()) / 1000)
  const maxAge = Math.min(PASS_S, left)
  const pass = { user, session: await digest(cookie) }
  setCookie(PASS, await signJWT(pass, env.BETTER_AUTH_SECRET, maxAge), {
    ...PASS_COOKIE,
    maxAge,
  })
}

async function readPass(cookie: string) {
  const raw = getCookie(PASS)
  if (!raw) return null
  // Null when the signature is wrong or the day is over.
  const pass = await verifyJWT<{ user: Learner; session: string }>(
    raw,
    env.BETTER_AUTH_SECRET
  )
  if (!pass || pass.session !== (await digest(cookie))) return null
  return isAllowed(pass.user.email) ? pass.user : null
}

async function digest(text: string) {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text)
  )
  return Buffer.from(bytes).toString("base64url")
}
