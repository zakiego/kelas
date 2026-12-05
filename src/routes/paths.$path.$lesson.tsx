import { useEffect, useState } from "react"
import {
  Link,
  createFileRoute,
  notFound,
  useNavigate,
} from "@tanstack/react-router"
import { LockIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FinishLink, FocusPlayer } from "@/components/lesson/focus-player"
import { getPathLesson, progressKey } from "@/lessons"
import { highlightLesson } from "@/lib/highlight"
import { isLessonDone } from "@/hooks/use-progress"
import { saveLast } from "@/lib/learner"

export const Route = createFileRoute("/paths/$path/$lesson")({
  loader: async ({ params }) => {
    if (!getPathLesson(params.path, params.lesson)) throw notFound()
    const tokens = await highlightLesson({
      data: { path: params.path, lesson: params.lesson },
    })
    return { path: params.path, lesson: params.lesson, tokens }
  },
  head: ({ params }) => {
    const hit = getPathLesson(params.path, params.lesson)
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
  const { path, lesson, index, prev, next } = getPathLesson(
    params.path,
    params.lesson
  )!
  const total = path.lessons.length
  const [locked, setLocked] = useState(false)
  const toPath = () =>
    navigate({ to: "/paths/$path", params: { path: path.slug } })

  // A lesson opens once the one before it is passed.
  useEffect(() => {
    saveLast(path.slug, lesson.slug)
    setLocked(
      !!prev &&
        !isLessonDone(progressKey(path.slug, prev.slug), prev.blocks.length) &&
        !isLessonDone(progressKey(path.slug, lesson.slug), lesson.blocks.length)
    )
  }, [path, prev, lesson])

  if (locked && prev) {
    return (
      <div className="flex min-h-svh flex-col">
        <header className="px-3 pt-3">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Back to path"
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
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              Locked for now
            </h1>
            <p className="text-muted-foreground">
              Finish {prev.title} to open this lesson
            </p>
          </div>
          <FinishLink
            render={
              <Link
                to="/paths/$path/$lesson"
                params={{ path: path.slug, lesson: prev.slug }}
              />
            }
          >
            Go to {prev.title}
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
      tokens={params.tokens}
      where={`${path.title} · Lesson ${index + 1} of ${total}`}
      onExit={toPath}
      finishTitle={next ? "Lesson complete" : "Path complete"}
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
            Next: {next.title}
          </FinishLink>
        ) : (
          <FinishLink render={<Link to="/paths" />}>
            Find another path
          </FinishLink>
        )
      }
      back={
        <Button
          variant="outline"
          size="lg"
          className="h-12 text-base"
          onClick={toPath}
        >
          Back to {path.title}
        </Button>
      }
    />
  )
}
