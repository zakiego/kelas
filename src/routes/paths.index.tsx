import { Link, createFileRoute } from "@tanstack/react-router"
import { CheckIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { PathPicture, pathHue } from "@/components/path-picture"
import { uiIn, useLessons, useUi } from "@/i18n"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { allStats, type PathStats } from "@/lib/learner"

export const Route = createFileRoute("/paths/")({
  loader: () => ({ snapshot: readSnapshot() }),
  head: ({ match }) => ({
    meta: [{ title: `${uiIn(match.context.lang).meta.paths} · Kelas` }],
  }),
  component: PathsPage,
})

// The place to browse: what each path is about and how long it takes. How far
// the learner is lives on Home and the roadmap, so here only finished paths say so.
function PathsPage() {
  const { paths } = useLessons()
  const { progress } = useSnapshot(Route.useLoaderData().snapshot)

  return (
    <AppShell title={useUi().nav.paths}>
      <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
        {allStats(paths, progress).map((s) => (
          <PathTile key={s.path.slug} stats={s} />
        ))}
      </ul>
    </AppShell>
  )
}

function PathTile({ stats: { path, done, total } }: { stats: PathStats }) {
  const t = useUi().common
  const minutes = path.lessons.reduce((m, l) => m + l.minutes, 0)
  return (
    <li
      style={pathHue(path.slug)}
      className="path-art relative flex flex-col gap-3 rounded-2xl bg-(--pic-bg) p-3 transition-transform duration-150 ease-out active:scale-[0.98] sm:p-5"
    >
      <PathPicture slug={path.slug} className="w-full" />
      <div className="flex flex-1 flex-col gap-1">
        <h2 className="font-semibold">
          <Link
            to="/paths/$path"
            params={{ path: path.slug }}
            className="underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-2xl hover:underline focus-visible:after:ring-3 focus-visible:after:ring-foreground/50"
          >
            {path.title}
          </Link>
        </h2>
        <p className="hidden text-[0.8125rem] text-pretty text-(--pic-ink) sm:block">
          {path.summary}
        </p>
        <p className="mt-auto flex items-center gap-1.5 pt-1 text-[0.8125rem] text-(--pic-ink)">
          {done === total ? (
            <>
              <CheckIcon
                className="size-4"
                strokeWidth={3}
                aria-hidden="true"
              />
              {t.done}
            </>
          ) : (
            t.minutes(minutes)
          )}
        </p>
      </div>
    </li>
  )
}
