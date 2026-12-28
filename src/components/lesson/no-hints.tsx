import { createContext, useContext } from "react"
import { Link } from "@tanstack/react-router"
import { useUi } from "@/i18n"

// The first lesson of the level that somebody who skipped ahead hasn't done.
export const Unseen = createContext<
  { path: string; lesson: string; title: string } | undefined
>(undefined)

// Under a wrong answer in a checkpoint opened before its lessons, in place of the hints.
export function NoHints() {
  const t = useUi().write
  const to = useContext(Unseen)
  return (
    <span>
      {t.noHints}
      {to && (
        <>
          {". "}
          <Link
            to="/paths/$path/$lesson"
            params={{ path: to.path, lesson: to.lesson }}
            className="rounded-sm font-medium text-foreground underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-foreground/50"
          >
            {t.goTo(to.title)}
          </Link>
        </>
      )}
    </span>
  )
}
