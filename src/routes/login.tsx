import { useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { XIcon } from "lucide-react"
import { useAccount } from "@/components/account"
import { BrandMark } from "@/components/brand"
import { GitHubIcon, GoogleIcon } from "@/components/brand-icons"
import { LanguageButton } from "@/components/language"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { uiIn, useUi } from "@/i18n"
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

function Login() {
  const { next, error } = Route.useSearch()
  const auth = Route.useLoaderData()
  const account = useAccount()
  const { ready, user, providers } =
    account.ready || !auth ? account : { ...auth, ready: true }
  const ui = useUi()
  const t = ui.login
  const [pending, setPending] = useState<string | null>(null)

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
        <div className="ml-auto">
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
          {!ready ? (
            <Skeleton className="h-12 w-full rounded-lg" />
          ) : user ? (
            <Button
              size="lg"
              className="h-12 text-base"
              render={<Link to={next} />}
            >
              {t.keepLearning}
            </Button>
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
                  onClick={async () => {
                    setPending(p)
                    await authClient.signIn.social({
                      provider: p,
                      callbackURL: next,
                      errorCallbackURL: `/login?next=${encodeURIComponent(next)}`,
                    })
                  }}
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
          {!user && error && (
            <p
              role="alert"
              className="pt-2 text-center text-sm text-muted-foreground"
            >
              {error === "not_allowed" ? t.notAllowed : t.failed}
            </p>
          )}
        </div>
      </main>
    </div>
  )
}
