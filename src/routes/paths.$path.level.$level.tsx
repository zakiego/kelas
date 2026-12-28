import { createFileRoute, notFound, redirect } from "@tanstack/react-router"
import { AppShell } from "@/components/app-shell"
import {
  Amount,
  LessonCards,
  NextLesson,
  NextPath,
  Passed,
  SkipLevel,
} from "@/components/level-lessons"
import { LevelPicture, pathHue } from "@/components/path-picture"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { lessonsIn, uiIn, useLessons, useUi } from "@/i18n"
import { english } from "@/lessons"
import { LEVELS, type LevelId } from "@/lessons/types"
import { allStats, minutesOf, pathAfter, trackFor } from "@/lib/learner"
import { readTrack } from "@/lib/track"

// "level" in the address keeps a level apart from a lesson called the same.
export const Route = createFileRoute("/paths/$path/level/$level")({
  beforeLoad: ({ params }) => {
    if (!LEVELS.some((id) => id === params.level)) throw notFound()
    const levels = english.getPath(params.path)?.levels ?? []
    // The path's own page knows what to do with a path that moved, and has the lessons
    // of one with a single level.
    if (levels.length < 2 || !levels.some((l) => l.id === params.level))
      throw redirect({
        to: "/paths/$path",
        params: { path: params.path },
        replace: true,
      })
  },
  loader: ({ params, context }) => ({
    path: params.path,
    level: params.level as LevelId,
    snapshot: readSnapshot(context.learner),
    track: readTrack(context.learner),
  }),
  head: ({ params, match }) => {
    const { lang } = match.context
    const path = lessonsIn(lang).getPath(params.path)
    const level = path?.levels.find((l) => l.id === params.level)
    const t = uiIn(lang).levels
    return {
      meta:
        path && level
          ? [
              { title: `${t.names[level.id]} · ${path.title} · Kelas` },
              { name: "description", content: t.goal(level.goal) },
            ]
          : [],
    }
  },
  component: LevelPage,
})

function LevelPage() {
  const { path: slug, level: id, snapshot, track } = Route.useLoaderData()
  const t = useUi()
  const { paths, tracks } = useLessons()
  const all = allStats(paths, useSnapshot(snapshot))
  const stats = all.find((s) => s.path.slug === slug)!
  const { path, levels, at } = stats
  const level = levels.find((l) => l.level.id === id)!
  const name = t.levels.names[id]
  // Once it's passed, the button goes on to the level they work on now.
  const on = level.passed ? at : level
  const next = on?.next
  const after = stats.finished
    ? pathAfter(trackFor(tracks, track, slug), all, slug)
    : undefined

  return (
    <AppShell
      title={name}
      back={{
        to: { to: "/paths/$path", params: { path: slug } },
        label: path.title,
      }}
    >
      <div className="flex flex-col gap-8 md:gap-10">
        <div
          style={pathHue(slug)}
          className="path-art flex flex-col gap-5 rounded-2xl bg-(--pic-bg) p-4 sm:p-6"
        >
          {/* The picture is next to the name on a phone, and next to all of it when
              there's room. */}
          <header className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-3 gap-y-1.5 px-1 sm:grid-rows-[1fr_auto] sm:gap-x-6">
            <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
              {name}
            </h1>
            <div className="col-span-2 row-start-2 flex flex-col gap-3 sm:col-span-1">
              <div className="flex flex-col gap-1.5">
                <p className="text-pretty text-(--pic-ink)">
                  {t.levels.goal(level.level.goal)}
                </p>
                {level.level.needs && !level.passed && (
                  <p className="text-[0.8125rem] text-(--pic-ink)">
                    {t.levels.needs(level.level.needs)}
                  </p>
                )}
              </div>
              <Amount
                levels={[level]}
                minutes={minutesOf(level.level)}
                label={t.common.levelProgress}
              />
            </div>
            <LevelPicture
              slug={slug}
              step={LEVELS.indexOf(id)}
              className="-mt-3 w-16 min-[22.5rem]:w-20 sm:row-span-2 sm:mt-0 sm:w-52"
            />
          </header>
          {level.passed && <Passed>{t.path.levelPassed(name)}</Passed>}
          {on && next && (
            <NextLesson
              path={path}
              lesson={next}
              number={on.lessons.indexOf(next) + 1}
              place={on === level ? undefined : t.levels.names[on.level.id]}
            >
              {on === level && <SkipLevel path={path} level={on} />}
            </NextLesson>
          )}
          {path.python && !stats.started && (
            <p className="px-1 text-[0.8125rem] text-pretty text-(--pic-ink)">
              {t.path.python}
            </p>
          )}
        </div>
        <LessonCards path={path} level={level} />
        {after && <NextPath path={after.path} />}
      </div>
    </AppShell>
  )
}
