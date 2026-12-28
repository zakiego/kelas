import { Link, createFileRoute } from "@tanstack/react-router"
import { CheckIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { LevelMark, useLevelRange } from "@/components/level"
import { PathPicture, pathHue } from "@/components/path-picture"
import { uiIn, useLessons, useUi } from "@/i18n"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { GROUPS, groupOf } from "@/lessons/groups"
import { allStats, type PathStats } from "@/lib/learner"

export const Route = createFileRoute("/paths/")({
  loader: ({ context }) => ({ snapshot: readSnapshot(context.learner) }),
  head: ({ match }) => ({
    meta: [{ title: `${uiIn(match.context.lang).meta.paths} · Kelas` }],
  }),
  component: PathsPage,
})

// The place to browse, in groups: what each path is about, how deep it goes and how long
// it takes. How far the learner is lives on Home and the roadmap, so here only finished
// paths say so.
function PathsPage() {
  const { paths } = useLessons()
  const stats = allStats(paths, useSnapshot(Route.useLoaderData().snapshot))
  const t = useUi()

  return (
    <AppShell title={t.nav.paths}>
      <div className="flex flex-col gap-9 md:gap-11">
        {GROUPS.map((group) => {
          const list = stats.filter((s) => groupOf(s.path.slug) === group)
          if (!list.length) return null
          return (
            <section
              key={group}
              aria-labelledby={`group-${group}`}
              className="flex flex-col gap-3 md:gap-4"
            >
              <h2
                id={`group-${group}`}
                className="text-lg font-semibold tracking-tight"
              >
                {t.groups[group]}
              </h2>
              <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
                {list.map((s) => (
                  <PathTile key={s.path.slug} stats={s} />
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </AppShell>
  )
}

function PathTile({ stats: { path, finished } }: { stats: PathStats }) {
  const t = useUi().common
  const range = useLevelRange(path.levels)
  return (
    <li
      style={pathHue(path.slug)}
      className="path-art relative flex flex-col gap-3 rounded-2xl bg-(--pic-bg) p-3 transition-transform duration-150 ease-out active:scale-[0.98] sm:p-5"
    >
      <PathPicture slug={path.slug} className="w-full" />
      <div className="flex flex-1 flex-col gap-1">
        <h3 className="font-semibold">
          <Link
            to="/paths/$path"
            params={{ path: path.slug }}
            className="underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-2xl hover:underline focus-visible:after:ring-3 focus-visible:after:ring-foreground/50"
          >
            {path.title}
          </Link>
        </h3>
        <p className="text-[0.8125rem] text-pretty text-(--pic-ink)">
          {path.summary}
        </p>
        <p className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-[0.8125rem] text-(--pic-ink)">
          <span className="flex items-center gap-1.5">
            <LevelMark level={path.levels.at(-1)!.id} />
            {range}
          </span>
          {finished ? (
            <span className="flex items-center gap-1.5">
              <CheckIcon
                className="size-4"
                strokeWidth={3}
                aria-hidden="true"
              />
              {t.done}
            </span>
          ) : (
            t.minutes(path.minutes)
          )}
        </p>
      </div>
    </li>
  )
}
