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
import { lessonsIn, useLessons, useUi } from "@/i18n"
import { english, progressKey } from "@/lessons"
import { highlightLesson } from "@/lib/highlight"
import { readSnapshot, saveLast, useSnapshot } from "@/hooks/use-progress"

export const Route = createFileRoute("/paths/$path/$lesson")({
  loader: async ({ params, context }) => {
    if (!english.getPathLesson(params.path, params.lesson)) throw notFound()
    // Without its colors a lesson still works, so a dropped connection here
    // doesn't take the page down.
    const tokens = await highlightLesson({
      data: { path: params.path, lesson: params.lesson, lang: context.lang },
    }).catch(() => undefined)
    return {
      path: params.path,
      lesson: params.lesson,
      tokens,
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
  const next =
    later.find((l) => steps(l.slug).length < l.blocks.length) ?? later.at(0)

  // A lesson opens once the one before it is passed.
  const locked =
    !!prev &&
    steps(prev.slug).length < prev.blocks.length &&
    steps(lesson.slug).length < lesson.blocks.length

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
      lesson={lesson}
      progressKey={progressKey(path.slug, lesson.slug)}
      initialDone={steps(lesson.slug)}
      tokens={params.tokens}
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
