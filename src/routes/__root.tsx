import {
  HeadContent,
  Link,
  ScriptOnce,
  Scripts,
  createRootRoute,
  rootRouteId,
  useMatch,
} from "@tanstack/react-router"
import { AccountProvider, useAccount } from "@/components/account"
import { NavProgress } from "@/components/nav-progress"
import { ThemeMeta } from "@/components/theme"
import { Button } from "@/components/ui/button"
import { LangProvider, langContext, uiIn, useUi } from "@/i18n"
import { isAiOn } from "@/lib/ai-switch"
import { requireSignIn } from "@/lib/auth-gate"
import { attribute, loadCodeSize } from "@/lib/code-size"
import { handOverScript } from "@/lib/owner"
import { changePage } from "@/lib/release"
import { loadTheme, themeAttribute } from "@/lib/theme"
import appCss from "../styles.css?url"
import geistUrl from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url"

// Written down, because working it out goes around in a circle: `matches` has it too.
type Context = Awaited<ReturnType<typeof langContext>> & {
  learner: string | null
}

export const Route = createRootRoute({
  beforeLoad: async ({ location, preload, matches }): Promise<Context> => {
    if (typeof window !== "undefined" && !preload)
      await changePage(location.pathname)
    const [context, learner] = await Promise.all([
      langContext(),
      // An address with no page has nothing to guard, and it should say so instead of
      // asking someone to sign in first. Only the root itself matches then.
      matches.length > 1 ? requireSignIn(location) : null,
    ])
    return { ...context, learner }
  },
  loader: () => ({
    codeSize: loadCodeSize(),
    theme: loadTheme(),
    ai: isAiOn(),
  }),
  // Later changes go straight to <html>, so there's nothing to load again.
  staleTime: Infinity,
  head: ({ match }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: uiIn(match.context.lang).meta.title },
      {
        name: "description",
        content: uiIn(match.context.lang).meta.description,
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      // Starts the body font with the CSS instead of after it, so it's usually
      // in before first paint and the fallback never shows.
      {
        rel: "preload",
        href: geistUrl,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.json" },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

function NotFound() {
  const t = useUi().notFound
  const { user } = useAccount()
  return (
    <main className="mx-auto flex min-h-svh max-w-md flex-col items-start justify-center gap-3 p-6">
      <h1 className="text-lg font-semibold">{t.title}</h1>
      {user ? (
        <Button render={<Link to="/home" />} variant="outline">
          {t.back}
        </Button>
      ) : (
        <Button render={<Link to="/" />} variant="outline">
          {t.start}
        </Button>
      )}
    </main>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  const { lang, learner } = useMatch({
    from: rootRouteId,
    select: ({ context }) => ({ lang: context.lang, learner: context.learner }),
    structuralSharing: true,
  })
  const { codeSize, theme, ai } = Route.useLoaderData()

  return (
    <html
      lang={lang}
      data-code-size={attribute(codeSize)}
      data-theme={themeAttribute(theme)}
      data-ai={ai ? undefined : "off"}
    >
      <head>
        <ThemeMeta />
        <HeadContent />
      </head>
      <body>
        {/* Before anything shows what the last person typed. */}
        {learner && <ScriptOnce>{handOverScript(learner)}</ScriptOnce>}
        <NavProgress />
        <LangProvider lang={lang}>
          <AccountProvider>{children}</AccountProvider>
        </LangProvider>
        <Scripts />
      </body>
    </html>
  )
}
