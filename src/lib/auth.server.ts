import { env } from "cloudflare:workers"
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { tanstackStartCookies } from "better-auth/tanstack-start"
import { db } from "@/db/client"
import * as schema from "@/db/schema"
import { firstLine, reasonOf } from "./reason"

// Each provider turns on once its keys are set as Worker secrets.
const socialProviders = {
  ...(env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET
    ? {
        github: {
          clientId: env.GITHUB_CLIENT_ID,
          clientSecret: env.GITHUB_CLIENT_SECRET,
        },
      }
    : {}),
  ...(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
    ? {
        google: {
          clientId: env.GOOGLE_CLIENT_ID,
          clientSecret: env.GOOGLE_CLIENT_SECRET,
        },
      }
    : {}),
}

export const providers = Object.keys(socialProviders) as ("github" | "google")[]

// Only these emails can sign in or get an account. Comma-separated, set as a Worker
// secret so the list stays out of this public repo. Unset means nobody gets in.
const allowed = new Set(
  (env.ALLOWED_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
)
export const isAllowed = (email: string) => allowed.has(email.toLowerCase())

export const auth = betterAuth({
  appName: "Kelas",
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, { provider: "sqlite", schema }),
  socialProviders,
  user: {
    // Runs on every provider sign-in, account link and new account, with the
    // email the provider just sent, so an address that leaves the list is out.
    validateUserInfo: ({ user }) =>
      user.email && isAllowed(user.email)
        ? undefined
        : { error: "not_allowed", message: "This account can't sign in" },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30,
    cookieCache: { enabled: true, maxAge: 60 * 5 },
  },
  onAPIError: {
    // Instead of Better Auth's own bare error page.
    errorURL: `${env.BETTER_AUTH_URL}/login`,
    // The route catches it, because it's printed as a whole otherwise.
    throw: true,
  },
  // Whole errors can hold session tokens and emails, so only the reason is logged.
  logger: {
    log: (level, message, ...args: unknown[]) =>
      console[level](
        `[auth] ${firstLine(message)}`,
        ...args.filter((a) => a instanceof Error).map(reasonOf)
      ),
  },
  plugins: [tanstackStartCookies()],
})
