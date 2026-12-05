import { useState } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { XIcon } from "lucide-react"
import { useAccount } from "@/components/account"
import { BrandMark } from "@/components/brand"
import { GitHubIcon, GoogleIcon } from "@/components/brand-icons"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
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
  head: () => ({
    meta: [
      { title: "Sign in · Kelas" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Login,
})

const PROVIDERS = {
  github: { label: "Continue with GitHub", icon: GitHubIcon },
  google: { label: "Continue with Google", icon: GoogleIcon },
} as const

function Login() {
  const { next, error } = Route.useSearch()
  const auth = Route.useLoaderData()
  const account = useAccount()
  const { ready, user, providers } =
    account.ready || !auth ? account : { ...auth, ready: true }
  const [pending, setPending] = useState<string | null>(null)

  return (
    <div className="flex min-h-svh flex-col">
      {/* Signed out, every other page sends you back here, so there's nothing to close to. */}
      <header className="h-11 px-3 pt-3">
        {user && (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close"
            render={<Link to={next} />}
          >
            <XIcon />
          </Button>
        )}
      </header>
      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col items-center justify-center gap-8 px-6 pb-20">
        <div className="flex flex-col items-center gap-4 text-center">
          <BrandMark className="size-12 text-foreground" />
          <h1 className="text-2xl font-semibold tracking-tight">
            {user ? `Signed in as ${user.name}` : "Save your progress"}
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
              Keep learning
            </Button>
          ) : providers.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground">
              Sign-in opens soon
            </p>
          ) : (
            providers.map((p) => {
              const { label, icon: Icon } = PROVIDERS[p]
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
                  {label}
                </Button>
              )
            })
          )}
          {!user && error && (
            <p
              role="alert"
              className="pt-2 text-center text-sm text-muted-foreground"
            >
              {error === "not_allowed"
                ? "This account can't sign in"
                : "Couldn't sign in. Try again"}
            </p>
          )}
        </div>
      </main>
    </div>
  )
}
