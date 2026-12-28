import { createRouter as createTanStackRouter } from "@tanstack/react-router"
import { LoadFailed } from "./components/load-failed"
import { loadLang } from "./i18n"
import { readLang } from "./i18n/lang"
import { loadStepsAt } from "./lessons/text"
import { signInGate } from "./lib/auth-gate"
import { readNonce } from "./lib/policy"
import { recoverOnce, watchReleases } from "./lib/release"
import { watchPages } from "./lib/way-up"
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
    ssr: { nonce: readNonce() },

    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: LoadFailed,
    // The server checked the session to render this page, so the browser doesn't
    // have to ask again before its first page change.
    dehydrate: (): { learner: string | null } => ({
      learner: router.state.matches[0]?.context.learner ?? null,
    }),
    hydrate: async ({ learner }) => {
      if (learner) signInGate()(learner)
      await loadPage().catch(() => void recoverOnce())
    },
  })
  if (typeof document !== "undefined") watchPages(router)

  return router
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
