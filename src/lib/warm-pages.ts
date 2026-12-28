import type { AnyRouter } from "@tanstack/react-router"
import { readSnapshot } from "@/hooks/use-progress"
import { lessonsIn } from "@/i18n"
import { readLang } from "@/i18n/lang"
import { loadSteps } from "@/lessons/text"
import { homeStats } from "@/lib/learner"
import { readTrack } from "@/lib/track"

// The tabs together, then a lesson, which is the biggest.
const PAGES = [
  [
    "/home",
    "/roadmap/",
    "/roadmap/$goal",
    "/paths/",
    "/paths/$path/",
    "/paths/$path/level/$level",
  ],
  ["/paths/$path/$lesson"],
]

// The steps of the level the learner is on, which is where Home's button goes. Other
// levels start loading when someone points at them.
async function warmSteps() {
  const lang = readLang()
  const { paths, tracks } = lessonsIn(lang)
  const { current } = homeStats(paths, tracks, readTrack(), readSnapshot())
  const next = current?.next
  if (next) await loadSteps(lang, current.path.slug, next.lesson.slug)
}

let started = false

// Downloads the code of the app's pages once the browser has nothing else to do,
// so opening one doesn't wait for the network.
// A download that fails here fires `vite:preloadError` as well, with nobody waiting
// for it. So a handler for that event must not reload the page someone is typing on.
export function warmPages(router: AnyRouter) {
  if (started) return
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string }
  }
  if (connection?.saveData || connection?.effectiveType?.includes("2g")) return
  started = true

  // Older Safari has no requestIdleCallback.
  const idle = (run: () => void) =>
    typeof requestIdleCallback === "function"
      ? requestIdleCallback(run, { timeout: 2000 })
      : setTimeout(run, 200)
  const next = async (i: number) => {
    if (i === PAGES.length) return void warmSteps().catch(() => {})
    // A failed download is tried again when the page is opened.
    await Promise.allSettled(
      PAGES[i].map((id) => router.loadRouteChunk(router.routesById[id]))
    )
    idle(() => void next(i + 1))
  }
  const start = () => idle(() => void next(0))
  if (document.readyState === "complete") start()
  else window.addEventListener("load", start, { once: true })
}
