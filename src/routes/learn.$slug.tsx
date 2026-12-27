import { createFileRoute, notFound, redirect } from "@tanstack/react-router"
import { english } from "@/lessons"

// Short lessons used to live here. They grew into paths and keep their old link.
export const Route = createFileRoute("/learn/$slug")({
  loader: ({ params }) => {
    if (!english.getPath(params.slug)) throw notFound()
    throw redirect({ to: "/paths/$path", params: { path: params.slug } })
  },
})
