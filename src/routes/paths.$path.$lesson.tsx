import { useEffect, useState } from "react"
import {
  Link,
  createFileRoute,
  notFound,
  redirect,
} from "@tanstack/react-router"
import { LockIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { UpLink } from "@/components/up-link"
import { FinishLink, FocusPlayer } from "@/components/lesson/focus-player"
import { Unseen } from "@/components/lesson/no-hints"
import { lessonsIn, useLang, useLessons, useUi } from "@/i18n"
import { english } from "@/lessons"
import { hasBoth, loadSteps, stepsOf } from "@/lessons/text"
import { readSnapshot, saveLast, useSnapshot } from "@/hooks/use-progress"
import { afterLesson, allStats } from "@/lib/learner"
import { readCode, saveCode } from "@/lib/code-lang"
import { readTrack } from "@/lib/track"
import { levelLink } from "@/lib/way-up"

export const Route = createFileRoute("/paths/$path/$lesson")({
  // Before every render, also when going back after a change of language. Nothing to
  // wait for once the level's steps are here.
  beforeLoad: ({ params, context }) => {
    if (!english.getLesson(params.path, params.lesson)) {
      // A lesson that moved keeps its old links.
      const now = english.findLesson(`${params.path}/${params.lesson}`)
      if (!now) throw notFound()
      throw redirect({
        to: "/paths/$path/$lesson",
        params: { path: now.path.slug, lesson: now.lesson.slug },
      })
    }
    return loadSteps(context.lang, params.path, params.lesson)
  },
  loader: ({ params, context }) => ({
    path: params.path,
    lesson: params.lesson,
    snapshot: readSnapshot(context.learner),
    track: readTrack(context.learner),
    code: readCode(),
  }),
  head: ({ params, match }) => {
    const hit = lessonsIn(match.context.lang).getLesson(
      params.path,
      params.lesson
    )
    return {
      meta: hit
        ? [
            { title: `${hit.lesson.title} · ${hit.path.title} · Kelas` },
            { name: "description", content: hit.lesson.summary },
          ]
        : [],
    }
  },
  component: PathLessonPage,
})

// Each lesson starts fresh, so nothing on it is carried over to the next one.
function PathLessonPage() {
  const { path, lesson } = Route.useLoaderData()
  return <PathLesson key={`${path}/${lesson}`} />
}

function PathLesson() {
  const params = Route.useLoaderData()
  const ui = useUi()
  const t = ui.path
  const lang = useLang()
  const [code, setCode] = useState(params.code)
  const both = hasBoth(lang, params.path, params.lesson)
  const { paths, tracks, getLesson } = useLessons()
  const { path, lesson } = getLesson(params.path, params.lesson)!
  const all = allStats(paths, useSnapshot(params.snapshot))
  const stats = all.find((s) => s.path === path)!
  const level = stats.levels.find((l) => l.level.lessons.includes(lesson))!
  const at = level.lessons.findIndex((l) => l.lesson === lesson)
  const mine = level.lessons[at]
  const prev = level.lessons.at(at - 1)!.lesson
  // The page above, with the lessons of this level.
  const up = <UpLink to={levelLink(path, level.level.id)} />

  const next = afterLesson(tracks, params.track, all, stats, lesson.slug)
  const name = ui.levels.names[level.level.id]
  const page =
    path.levels.length > 1
      ? { name: `${path.title} · ${name}`, short: name }
      : { name: path.title, short: path.title }
  const skipped = level.lessons.some((l) => !l.finished && l !== mine)

  // Someone skipping ahead gets no help, see FocusPlayer.
  const solo = !!lesson.checkpoint && !mine.finished && skipped

  // Looking at a locked lesson isn't being on it.
  const { open } = mine
  useEffect(() => {
    if (open) saveLast(path.slug, lesson.slug)
  }, [open, path.slug, lesson.slug])

  // Another level has a file of its own, so it's on its way before Next is pressed.
  const nextPath = next?.stats.path.slug
  const nextSlug = next?.lesson?.slug
  useEffect(() => {
    if (nextPath && nextSlug)
      void loadSteps(lang, nextPath, nextSlug)?.catch(() => {})
  }, [lang, nextPath, nextSlug])

  if (!mine.open) {
    return (
      <div className="flex min-h-svh flex-col">
        <header className="px-3 pt-3">
          <Button
            variant="ghost"
            className="max-w-full px-2 text-muted-foreground"
            aria-label={t.backTo(page.name)}
            render={up}
          >
            <XIcon className="text-foreground" />
            <span className="truncate text-[0.8125rem]">{page.name}</span>
          </Button>
        </header>
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-5 px-6 pb-16 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-muted">
            <LockIcon
              className="size-6 text-muted-foreground"
              aria-hidden="true"
            />
          </span>
          <h1 className="text-2xl font-semibold tracking-tight">{t.locked}</h1>
          <FinishLink
            render={
              <Link
                to="/paths/$path/$lesson"
                params={{ path: path.slug, lesson: prev.slug }}
              />
            }
          >
            {t.finishFirst(prev.title)}
          </FinishLink>
        </main>
      </div>
    )
  }

  const todo = level.lessons.find((l) => !l.finished && l !== mine)?.lesson
  const unseen = todo && {
    path: path.slug,
    lesson: todo.slug,
    title: todo.title,
  }

  return (
    <Unseen value={unseen}>
      <FocusPlayer
        blocks={stepsOf(lang, path.slug, lesson.slug, code)!}
        code={both ? code : undefined}
        onCode={(next) => {
          saveCode(next)
          setCode(next)
        }}
        progressKey={lesson.key}
        initialDone={params.snapshot.progress[lesson.key] ?? []}
        solo={solo}
        mustPass={lesson.checkpoint}
        up={up}
        page={page}
        finishTitle={
          !lesson.checkpoint
            ? t.lessonComplete
            : stats.finished
              ? t.pathComplete
              : t.levelPassed(name)
        }
        finishNote={
          lesson.checkpoint
            ? skipped
              ? t.lessonsStay
              : undefined
            : `${path.title} · ${name} · ${ui.levels.doneOf(level.done, level.lessons.length)}`
        }
        next={
          next?.lesson && next.stats.path === path ? (
            <FinishLink
              render={
                <Link
                  to="/paths/$path/$lesson"
                  params={{ path: path.slug, lesson: next.lesson.slug }}
                />
              }
            >
              {next.at && !next.at.started
                ? t.startLevel(ui.levels.names[next.at.level.id])
                : t.next}
            </FinishLink>
          ) : next ? (
            <FinishLink
              render={
                <Link {...levelLink(next.stats.path, next.at?.level.id)} />
              }
            >
              {t.startPath(next.stats.path.title)}
            </FinishLink>
          ) : (
            <FinishLink render={<Link to="/paths" />}>
              {t.findAnother}
            </FinishLink>
          )
        }
      />
    </Unseen>
  )
}
