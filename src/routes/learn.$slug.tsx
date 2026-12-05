import {
  Link,
  createFileRoute,
  notFound,
  redirect,
  useNavigate,
} from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { FinishLink, FocusPlayer } from "@/components/lesson/focus-player"
import { getPath, getShort } from "@/lessons"
import { highlightLesson } from "@/lib/highlight"

export const Route = createFileRoute("/learn/$slug")({
  loader: async ({ params }) => {
    // Lessons that grew into a path keep their old link.
    if (!getShort(params.slug) && getPath(params.slug)) {
      throw redirect({ to: "/paths/$path", params: { path: params.slug } })
    }
    if (!getShort(params.slug)) throw notFound()
    const tokens = await highlightLesson({ data: { short: params.slug } })
    return { slug: params.slug, tokens }
  },
  head: ({ params }) => {
    const lesson = getShort(params.slug)
    return {
      meta: lesson
        ? [
            { title: `${lesson.title} · Kelas` },
            { name: "description", content: lesson.summary },
          ]
        : [],
    }
  },
  component: ShortLessonPage,
})

function ShortLessonPage() {
  const { slug, tokens } = Route.useLoaderData()
  const navigate = useNavigate()
  const lesson = getShort(slug)!

  return (
    <FocusPlayer
      lesson={lesson}
      progressKey={slug}
      tokens={tokens}
      where={lesson.topic}
      onExit={() => navigate({ to: "/home" })}
      finishTitle="Lesson complete"
      next={<FinishLink render={<Link to="/paths" />}>Find a path</FinishLink>}
      back={
        <Button
          variant="outline"
          size="lg"
          className="h-12 text-base"
          onClick={() => navigate({ to: "/home" })}
        >
          Home
        </Button>
      }
    />
  )
}
