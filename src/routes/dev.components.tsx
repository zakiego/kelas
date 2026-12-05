import {
  createFileRoute,
  lazyRouteComponent,
  notFound,
} from "@tanstack/react-router"

// Dev only: the DEV check drops the page's import from production builds.
export const Route = createFileRoute("/dev/components")({
  validateSearch: (s: Record<string, unknown>) => ({
    only: typeof s.only === "string" ? s.only : undefined,
  }),
  beforeLoad: () => {
    if (!import.meta.env.DEV) throw notFound()
  },
  head: () => ({
    meta: [
      { title: "Components · Kelas" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: import.meta.env.DEV
    ? lazyRouteComponent(() => import("@/dev/components-page"))
    : () => null,
})
