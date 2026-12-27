import { createRouter as createTanStackRouter } from "@tanstack/react-router"
import { loadLang } from "./i18n"
import { readLang } from "./i18n/lang"
import { signInGate } from "./lib/auth-gate"
import { routeTree } from "./routeTree.gen"

export function getRouter() {
  // Starts the download early, so hydration below waits as little as possible.
  if (typeof document !== "undefined") void loadLang(readLang()).catch(() => {})

  const router = createTanStackRouter({
    routeTree,

    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    // The server checked the session to render this page, so the browser doesn't
    // have to ask again before its first page change.
    dehydrate: (): { signedIn: boolean } => ({
      signedIn: router.state.matches[0]?.context.signedIn === true,
    }),
    hydrate: async ({ signedIn }) => {
      if (signedIn) signInGate()(true)
      // The first render in the browser has to match the server's HTML, so it
      // needs the same words.
      await loadLang(readLang()).catch(() => {})
    },
  })

  return router
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
