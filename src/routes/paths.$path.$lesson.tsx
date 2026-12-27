import { useEffect } from "react"
import {
  Link,
  createFileRoute,
  notFound,
  useNavigate,
} from "@tanstack/react-router"
import { LockIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FinishLink, FocusPlayer } from "@/components/lesson/focus-player"
import { lessonsIn, useLang, useLessons, useUi } from "@/i18n"
import { english, progressKey } from "@/lessons"
import { loadSteps, stepsOf } from "@/lessons/text"
import { readSnapshot, saveLast, useSnapshot } from "@/hooks/use-progress"

export const Route = createFileRoute("/paths/$path/$lesson")({
  // Before every render, also when going back after a change of language. Nothing to
  // wait for once the path's steps are here.
  beforeLoad: ({ params, context }) => loadSteps(context.lang, params.path),
  loader: ({ params }) => {
    if (!english.getPathLesson(params.path, params.lesson)) throw notFound()
    return {
      path: params.path,
      lesson: params.lesson,
      snapshot: readSnapshot(),
    }
  },
  head: ({ params, match }) => {
    const hit = lessonsIn(match.context.lang).getPathLesson(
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

function PathLessonPage() {
  const params = Route.useLoaderData()
  const navigate = useNavigate()
  const t = useUi().path
  const lang = useLang()
  const { getPathLesson } = useLessons()
  const { path, lesson, index, prev } = getPathLesson(
    params.path,
    params.lesson
  )!
  const { progress } = useSnapshot(params.snapshot)
  const toPath = () =>
    navigate({ to: "/paths/$path", params: { path: path.slug } })
  const steps = (slug: string) => progress[progressKey(path.slug, slug)] ?? []
  // Next skips lessons already finished, so a learner coming back goes straight
  // to what's left. With nothing left, it goes on to the following lesson, so a
  // finished path can be reviewed in order.
  const later = path.lessons.slice(index + 1)
  const next = later.find((l) => steps(l.slug).length < l.steps) ?? later.at(0)

  // A lesson opens once the one before it is passed.
  const locked =
    !!prev &&
    steps(prev.slug).length < prev.steps &&
    steps(lesson.slug).length < lesson.steps

  useEffect(() => {
    saveLast(path.slug, lesson.slug)
  }, [path.slug, lesson.slug])

  if (locked && prev) {
    return (
      <div className="flex min-h-svh flex-col">
        <header className="px-3 pt-3">
          <Button
            variant="ghost"
            size="icon"
            aria-label={t.backToPath}
            onClick={toPath}
          >
            <XIcon />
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

  return (
    <FocusPlayer
      key={lesson.slug}
      blocks={stepsOf(lang, path.slug, lesson.slug)!}
      progressKey={progressKey(path.slug, lesson.slug)}
      initialDone={steps(lesson.slug)}
      onExit={toPath}
      finishTitle={next ? t.lessonComplete : t.pathComplete}
      next={
        next ? (
          <FinishLink
            render={
              <Link
                to="/paths/$path/$lesson"
                params={{ path: path.slug, lesson: next.slug }}
              />
            }
          >
            {t.next}
          </FinishLink>
        ) : (
          <FinishLink render={<Link to="/paths" />}>{t.findAnother}</FinishLink>
        )
      }
    />
  )
}
