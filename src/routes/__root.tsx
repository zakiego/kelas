import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router"
import { AccountProvider } from "@/components/account"
import { Button } from "@/components/ui/button"
import { requireSignIn } from "@/lib/auth-gate"
import { attribute, loadCodeSize } from "@/lib/code-size"
import appCss from "../styles.css?url"
import geistUrl from "@fontsource-variable/geist/files/geist-latin-wght-normal.woff2?url"

export const Route = createRootRoute({
  beforeLoad: ({ location }) => requireSignIn(location),
  loader: () => loadCodeSize(),
  // Later changes go straight to <html>, so there's nothing to load again.
  staleTime: Infinity,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Kelas: learn the web by poking at it" },
      {
        name: "description",
        content:
          "Interactive lessons on how the web works, with animations, quizzes and live code",
      },
      { name: "theme-color", content: "#fafafa" },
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
  notFoundComponent: () => (
    <main className="mx-auto flex min-h-svh max-w-md flex-col items-start justify-center gap-3 p-6">
      <h1 className="text-lg font-semibold">Page not found</h1>
      <Button render={<Link to="/home" />} variant="outline">
        Back to lessons
      </Button>
    </main>
  ),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const codeSize = attribute(Route.useLoaderData())

  return (
    <html lang="en" data-code-size={codeSize}>
      <head>
        <HeadContent />
      </head>
      <body>
        <AccountProvider>{children}</AccountProvider>
        <Scripts />
      </body>
    </html>
  )
}
