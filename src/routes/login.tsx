import { useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { XIcon } from "lucide-react"
import { useAccount } from "@/components/account"
import { BrandMark } from "@/components/brand"
import { GitHubIcon, GoogleIcon } from "@/components/brand-icons"
import { LanguageButton } from "@/components/language"
import { ThemeButton } from "@/components/theme"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { uiIn, useUi } from "@/i18n"
import type { Ui } from "@/i18n/en"
import { authClient } from "@/lib/auth-client"
import { getAuthState } from "@/lib/sync"

export const Route = createFileRoute("/login")({
  validateSearch: (
    s: Record<string, unknown>
  ): { next: string; error?: string } => ({
    next:
      typeof s.next === "string" && s.next.startsWith("/") ? s.next : "/home",
    // Better Auth sends failed sign-ins back here with ?error=<code>.
    error: typeof s.error === "string" ? s.error : undefined,
  }),
  // Read on the server, so the page renders its sign-in buttons on first paint.
  loader: () => getAuthState().catch(() => null),
  head: ({ match }) => ({
    meta: [
      { title: `${uiIn(match.context.lang).meta.signIn} · Kelas` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Login,
})

const ICONS = {
  github: GitHubIcon,
  google: GoogleIcon,
} as const

type Provider = keyof typeof ICONS

// Better Auth's codes for a failed sign-in. These two kinds are the database being away.
const problemOf = (t: Ui["login"], error: string) =>
  error === "not_allowed"
    ? t.notAllowed
    : /^(internal_server_error|unable_to_)/.test(error)
      ? t.down
      : t.failed

function Login() {
  const { next, error } = Route.useSearch()
  const auth = Route.useLoaderData()
  const account = useAccount()
  // The page's own answer, until the browser has one that knows as much.
  const { user, providers, checked } =
    auth && (!account.providers || (auth.checked && !account.checked))
      ? auth
      : account
  const ui = useUi()
  const t = ui.login
  const [pending, setPending] = useState<Provider | "retry" | null>(null)
  const [down, setDown] = useState(false)

  const signIn = async (provider: Provider) => {
    setPending(provider)
    setDown(false)
    const { error: failed } = await authClient.signIn
      .social({
        provider,
        callbackURL: next,
        errorCallbackURL: `/login?next=${encodeURIComponent(next)}`,
        fetchOptions: { signal: AbortSignal.timeout(10_000) },
      })
      .catch(() => ({ error: true }))
    // Without an error the browser is already on its way to the provider.
    if (!failed) return
    setPending(null)
    setDown(true)
  }

  const retry = async () => {
    setPending("retry")
    await account.reload()
    setPending(null)
  }

  const unchecked = !checked && (!!auth || account.ready)
  const problem = user
    ? undefined
    : down
      ? t.down
      : unchecked
        ? t.unchecked
        : error && problemOf(t, error)

  return (
    <div className="flex min-h-svh flex-col">
      {/* Signed out, every other page sends you back here, so there's nothing to close to. */}
      <header className="flex h-11 items-center px-3 pt-3">
        {user && (
          <Button
            variant="ghost"
            size="icon"
            aria-label={ui.common.close}
            render={<Link to={next} />}
          >
            <XIcon />
          </Button>
        )}
        <div className="ml-auto flex items-center gap-1 pointer-coarse:gap-2">
          <ThemeButton />
          <LanguageButton />
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col items-center justify-center gap-8 px-6 pb-20">
        <div className="flex flex-col items-center gap-4 text-center">
          <BrandMark className="size-12 text-foreground" />
          <h1 className="text-2xl font-semibold tracking-tight">
            {user ? t.signedInAs(user.name) : t.title}
          </h1>
        </div>

        <div className="flex w-full flex-col gap-2">
          {user ? (
            <Button
              size="lg"
              className="h-12 text-base"
              render={<Link to={next} />}
            >
              {t.keepLearning}
            </Button>
          ) : !providers ? (
            !account.ready && <Skeleton className="h-12 w-full rounded-lg" />
          ) : providers.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              {t.soon}
            </p>
          ) : (
            providers.map((p) => {
              const Icon = ICONS[p]
              return (
                <Button
                  key={p}
                  size="lg"
                  variant={p === providers[0] ? "default" : "outline"}
                  className="h-12 text-base"
                  disabled={!!pending}
                  onClick={() => signIn(p)}
                >
                  {pending === p ? (
                    <Spinner data-icon="inline-start" />
                  ) : (
                    <Icon data-icon="inline-start" />
                  )}
                  {t[p]}
                </Button>
              )
            })
          )}
          {problem && (
            <p
              role="alert"
              className="pt-2 text-center text-sm text-muted-foreground"
            >
              {problem}
            </p>
          )}
          {!user && unchecked && (
            <Button
              variant="ghost"
              className="self-center pointer-coarse:h-11"
              disabled={!!pending}
              onClick={retry}
            >
              {pending === "retry" && <Spinner data-icon="inline-start" />}
              {ui.common.tryAgain}
            </Button>
          )}
        </div>
      </main>
    </div>
  )
}
