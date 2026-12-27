import { createRouter as createTanStackRouter } from "@tanstack/react-router"
import { LoadFailed } from "./components/load-failed"
import { loadLang } from "./i18n"
import { readLang } from "./i18n/lang"
import { loadStepsAt } from "./lessons/text"
import { signInGate } from "./lib/auth-gate"
import { recoverOnce, watchReleases } from "./lib/release"
import { routeTree } from "./routeTree.gen"

// What the first render in the browser needs to match the server's HTML: the same
// words, and the steps when the page is a lesson.
const loadPage = () =>
  Promise.all([
    loadLang(readLang()),
    loadStepsAt(readLang(), location.pathname),
  ])

export function getRouter() {
  if (typeof document !== "undefined") {
    watchReleases(import.meta.url)
    // Starts the download early, so hydration below waits as little as possible.
    void loadPage().catch(() => {})
  }

  const router = createTanStackRouter({
    routeTree,

    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: LoadFailed,
    // The server checked the session to render this page, so the browser doesn't
    // have to ask again before its first page change.
    dehydrate: (): { signedIn: boolean } => ({
      signedIn: router.state.matches[0]?.context.signedIn === true,
    }),
    hydrate: async ({ signedIn }) => {
      if (signedIn) signInGate()(true)
      await loadPage().catch(() => void recoverOnce())
    },
  })

  return router
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
