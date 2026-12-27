import {
  Link,
  createFileRoute,
  notFound,
  redirect,
  useNavigate,
} from "@tanstack/react-router"
import { FinishLink, FocusPlayer } from "@/components/lesson/focus-player"
import { lessonsIn, useLessons, useUi } from "@/i18n"
import { english } from "@/lessons"

export const Route = createFileRoute("/learn/$slug")({
  loader: ({ params }) => {
    const { getPath, getShort } = english
    // Lessons that grew into a path keep their old link.
    if (!getShort(params.slug) && getPath(params.slug)) {
      throw redirect({ to: "/paths/$path", params: { path: params.slug } })
    }
    if (!getShort(params.slug)) throw notFound()
    return { slug: params.slug }
  },
  head: ({ params, match }) => {
    const lesson = lessonsIn(match.context.lang).getShort(params.slug)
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
  const { slug } = Route.useLoaderData()
  const navigate = useNavigate()
  const t = useUi().path
  const lesson = useLessons().getShort(slug)!

  return (
    <FocusPlayer
      lesson={lesson}
      progressKey={slug}
      onExit={() => navigate({ to: "/home" })}
      finishTitle={t.lessonComplete}
      next={<FinishLink render={<Link to="/paths" />}>{t.find}</FinishLink>}
    />
  )
}
