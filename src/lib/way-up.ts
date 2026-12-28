import type { AnyRouter, RouterHistory } from "@tanstack/react-router"
import type { CatalogPath } from "@/lessons"
import type { LevelId } from "@/lessons/types"

// Where a level's lessons are. A path with only one level shows them on its own page, so
// nobody clicks through a page with a single card.
export const levelLink = (path: CatalogPath, level?: LevelId) =>
  level && path.levels.length > 1
    ? ({
        to: "/paths/$path/level/$level",
        params: { path: path.slug, level },
      } as const)
    : ({ to: "/paths/$path", params: { path: path.slug } } as const)

// The pages this tab went through, by their place in its history. Empty again after a
// reload, and then a way back is an ordinary link.
const seen: (string | undefined)[] = []

const clean = (pathname: string) => pathname.replace(/(.)\/$/, "$1")

export function watchPages(router: AnyRouter) {
  const history: RouterHistory = router.history
  const note = () => {
    const { pathname, state } = history.location
    seen[state.__TSR_index] = clean(pathname)
    return state.__TSR_index
  }
  note()
  history.subscribe(({ action }) => {
    const at = note()
    // What was ahead is gone.
    if (action.type === "PUSH") seen.length = at + 1
  })
}

// How far back in this tab's history the page above is, or 0 when it isn't there. It only
// counts with nothing but pages under it in between, so going up never jumps over a
// visit somewhere else.
export function stepsUp(router: AnyRouter, address: string) {
  const history: RouterHistory = router.history
  const at = history.location.state.__TSR_index
  const target = clean(address)
  // Lessons have the address of their path, not of their level.
  const under = `${target.replace(/\/level\/[^/]+$/, "")}/`
  for (let i = at - 1; i >= 0; i--) {
    if (seen[i] === target) return at - i
    if (!seen[i]?.startsWith(under)) return 0
  }
  return 0
}
