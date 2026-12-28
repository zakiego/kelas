import {
  Link,
  createFileRoute,
  notFound,
  redirect,
} from "@tanstack/react-router"
import { CheckIcon, ChevronRightIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { LevelMark, useLevelRange } from "@/components/level"
import {
  Amount,
  LessonCards,
  NextLesson,
  NextPath,
  Passed,
  SkipLevel,
} from "@/components/level-lessons"
import { PathPicture, pathHue } from "@/components/path-picture"
import { Progress } from "@/components/ui/progress"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { lessonsIn, useLessons, useUi } from "@/i18n"
import { english } from "@/lessons"
import { LEVELS, type LevelId } from "@/lessons/types"
import {
  allStats,
  minutesOf,
  pathAfter,
  trackFor,
  type LevelStats,
  type PathStats,
} from "@/lib/learner"
import { readTrack } from "@/lib/track"
import { cn } from "@/lib/utils"
import { levelLink } from "@/lib/way-up"

export const Route = createFileRoute("/paths/$path/")({
  // Levels used to be open or closed on this page.
  validateSearch: (s: Record<string, unknown>): { level?: LevelId } => {
    const level = LEVELS.find((id) => id === s.level)
    return level ? { level } : {}
  },
  beforeLoad: ({ params, search }) => {
    const { level } = search
    const path = english.getPath(params.path)
    if (!path) {
      // A path that got another address.
      const moved = english.paths.find((p) =>
        p.levels.some((v) =>
          v.lessons.some((l) =>
            l.was?.some((address) => address.startsWith(`${params.path}/`))
          )
        )
      )
      if (!moved) throw notFound()
      throw redirect({
        to: "/paths/$path",
        params: { path: moved.slug },
        search,
      })
    }
    if (level)
      throw redirect({
        ...levelLink(path, path.levels.find((l) => l.id === level)?.id),
        replace: true,
      })
  },
  loader: ({ params, context }) => ({
    path: params.path,
    snapshot: readSnapshot(context.learner),
    track: readTrack(context.learner),
  }),
  head: ({ params, match }) => {
    const path = lessonsIn(match.context.lang).getPath(params.path)
    return {
      meta: path
        ? [
            { title: `${path.title} · Kelas` },
            { name: "description", content: path.summary },
          ]
        : [],
    }
  },
  component: PathPage,
})

// A path is a place with its own picture and color. Its levels are the steps up. With
// only one level its lessons are right here.
function PathPage() {
  const { path: slug, snapshot, track } = Route.useLoaderData()
  const t = useUi()
  const { paths, tracks } = useLessons()
  const all = allStats(paths, useSnapshot(snapshot))
  const stats = all.find((s) => s.path.slug === slug)!
  const { path, levels, at, next } = stats
  const after = pathAfter(trackFor(tracks, track, slug), all, slug)
  const only = levels.length === 1 ? levels[0] : undefined
  const range = useLevelRange(path.levels)

  return (
    <AppShell
      title={path.title}
      back={{ to: { to: "/paths" }, label: t.nav.paths }}
    >
      <div className="flex flex-col gap-8 md:gap-10">
        <div
          style={pathHue(slug)}
          className="path-art flex flex-col gap-5 rounded-2xl bg-(--pic-bg) p-4 sm:p-6"
        >
          <header className="flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:items-center">
            <PathPicture
              slug={slug}
              className="h-24 self-center min-[22.5rem]:h-32 sm:order-last sm:h-auto sm:w-2/5"
            />
            <div className="flex min-w-0 flex-1 flex-col gap-3 px-1">
              <div className="flex flex-col gap-1.5">
                <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
                  {path.title}
                </h1>
                <p className="text-pretty text-(--pic-ink)">
                  {only ? t.levels.goal(only.level.goal) : path.summary}
                </p>
                {only?.level.needs && (
                  <p className="text-[0.8125rem] text-(--pic-ink)">
                    {t.levels.needs(only.level.needs)}
                  </p>
                )}
              </div>
              <Amount
                levels={levels}
                minutes={path.minutes}
                label={t.common.pathProgress}
              >
                <span className="flex items-center gap-1.5">
                  <LevelMark level={path.levels.at(-1)!.id} />
                  {range}
                </span>
              </Amount>
            </div>
          </header>
          {next && at ? (
            <NextLesson
              path={path}
              lesson={next}
              number={at.lessons.indexOf(next) + 1}
              place={only ? undefined : t.levels.names[at.level.id]}
            >
              {only && <SkipLevel path={path} level={only} />}
            </NextLesson>
          ) : (
            <Passed>{t.path.pathComplete}</Passed>
          )}
          {path.python && !stats.started && (
            <p className="px-1 text-[0.8125rem] text-pretty text-(--pic-ink)">
              {t.path.python}
            </p>
          )}
        </div>

        {only ? (
          <LessonCards path={path} level={only} />
        ) : (
          <section aria-labelledby="levels" className="flex flex-col gap-3">
            <h2 id="levels" className="font-semibold">
              {t.path.levels}
            </h2>
            <ol
              style={pathHue(slug)}
              className={cn(
                "path-art grid gap-3 lg:gap-4",
                levels.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
              )}
            >
              {levels.map((l) => (
                <LevelCard key={l.level.id} stats={stats} level={l} />
              ))}
            </ol>
          </section>
        )}

        {after && <NextPath path={after.path} />}
      </div>
    </AppShell>
  )
}

// On a wide screen every card stands on a higher step than the one before it.
const RISE = ["lg:mt-16", "lg:mt-8", ""]
const STEP = ["lg:h-14", "lg:h-22", "lg:h-30"]

function LevelCard({
  stats: { path, levels, at },
  level: l,
}: {
  stats: PathStats
  level: LevelStats
}) {
  const t = useUi()
  const { id, goal } = l.level
  const step = levels.indexOf(l) + 3 - levels.length
  const here = l === at && l.started
  return (
    <li
      aria-current={here ? "step" : undefined}
      className={cn(
        "relative flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10 transition-[box-shadow,scale] duration-150 ease-out hover:ring-foreground/25 active:scale-[0.99]",
        RISE[step]
      )}
    >
      <div className="flex flex-1 flex-col gap-1.5 p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-semibold tracking-tight">
            <Link
              {...levelLink(path, id)}
              className="underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-2xl hover:underline focus-visible:after:ring-3 focus-visible:after:ring-foreground/50 focus-visible:after:ring-inset"
            >
              {t.levels.names[id]}
              <ChevronRightIcon
                className="ml-0.5 inline size-[0.9em] align-[-0.1em] text-muted-foreground"
                aria-hidden="true"
              />
            </Link>
          </h3>
          <span className="flex shrink-0 items-center gap-1 text-[0.8125rem] font-medium">
            {l.passed ? (
              <>
                <CheckIcon
                  className="size-4 text-ok"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                {t.levels.passed}
              </>
            ) : (
              here && t.roadmap.here
            )}
          </span>
        </div>
        <p className="text-[0.8125rem] text-pretty text-muted-foreground">
          {t.levels.goal(goal)}
        </p>
      </div>
      <div
        className={cn(
          "flex flex-col gap-2 bg-(--pic-soft) px-4 py-3 text-[0.8125rem] text-(--pic-ink) sm:px-5",
          STEP[step]
        )}
      >
        <p className="flex items-center justify-between gap-3 tabular-nums">
          <span>
            {l.done
              ? t.roadmap.doneOf(l.done, l.lessons.length)
              : t.common.lessons(l.lessons.length)}
            {l.passed &&
              l.done < l.lessons.length &&
              ` · ${t.roadmap.skipped(l.lessons.length - l.done)}`}
          </span>
          <span>{t.common.minutes(minutesOf(l.level))}</span>
        </p>
        {l.done > 0 && !l.passed && (
          <Progress
            value={(l.done / l.lessons.length) * 100}
            aria-hidden="true"
            className="[&_[data-slot=progress-track]]:h-1.5 [&_[data-slot=progress-track]]:bg-card [&_[data-slot=progress-track]>*]:bg-ok"
          />
        )}
      </div>
    </li>
  )
}
