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
import { highlightLesson } from "@/lib/highlight"

export const Route = createFileRoute("/learn/$slug")({
  loader: async ({ params, context }) => {
    const { getPath, getShort } = english
    // Lessons that grew into a path keep their old link.
    if (!getShort(params.slug) && getPath(params.slug)) {
      throw redirect({ to: "/paths/$path", params: { path: params.slug } })
    }
    if (!getShort(params.slug)) throw notFound()
    const tokens = await highlightLesson({
      data: { short: params.slug, lang: context.lang },
    })
    return { slug: params.slug, tokens }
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
  const { slug, tokens } = Route.useLoaderData()
  const navigate = useNavigate()
  const t = useUi().path
  const lesson = useLessons().getShort(slug)!

  return (
    <FocusPlayer
      lesson={lesson}
      progressKey={slug}
      tokens={tokens}
      onExit={() => navigate({ to: "/home" })}
      finishTitle={t.lessonComplete}
      next={<FinishLink render={<Link to="/paths" />}>{t.find}</FinishLink>}
    />
  )
}
