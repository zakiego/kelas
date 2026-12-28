import { Link, createFileRoute, redirect } from "@tanstack/react-router"
import { ChevronRightIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { GoalCount, GoalNext, GoalProgress } from "@/components/goal"
import { GoalPicture, GoalRoad } from "@/components/goal-picture"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { uiIn, useLessons, useUi } from "@/i18n"
import { english } from "@/lessons"
import { goalList, type GoalStats } from "@/lib/goals"
import { readTrack } from "@/lib/track"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/roadmap/")({
  validateSearch: (s: Record<string, unknown>): { track?: string } =>
    typeof s.track === "string" ? { track: s.track } : {},
  // Every goal used to be a tab on this page.
  beforeLoad: ({ search: { track } }) => {
    if (track === undefined) return
    if (english.tracks.some((t) => t.slug === track))
      throw redirect({
        to: "/roadmap/$goal",
        params: { goal: track },
        replace: true,
      })
    throw redirect({ to: "/roadmap", replace: true })
  },
  loader: ({ context }) => ({
    snapshot: readSnapshot(context.learner),
    saved: readTrack(context.learner),
  }),
  head: ({ match }) => ({
    meta: [{ title: `${uiIn(match.context.lang).nav.roadmap} · Kelas` }],
  }),
  component: RoadmapPage,
})

// Where you can go. The goal someone is on is a road with the place at its end, the
// others are only the places.
function RoadmapPage() {
  const { snapshot, saved } = Route.useLoaderData()
  const snap = useSnapshot(snapshot)
  const t = useUi()
  const { paths, tracks } = useLessons()
  const { goals, mine } = goalList(paths, tracks, saved, snap)
  const others = goals.filter((g) => g !== mine)

  return (
    <AppShell title={t.nav.roadmap}>
      <div className="flex flex-col gap-10 md:gap-12">
        {mine && <Mine goal={mine} />}
        <section aria-labelledby="goals" className="flex flex-col gap-5">
          <h2 id="goals" className="text-lg font-semibold tracking-tight">
            {mine ? t.roadmap.others : t.roadmap.pick}
          </h2>
          <ul
            className={cn(
              "grid gap-x-6 gap-y-6",
              mine
                ? "sm:grid-cols-2 sm:gap-y-9 xl:grid-cols-4"
                : "lg:grid-cols-6 lg:gap-y-9"
            )}
          >
            {others.map((g, i) => (
              <Place
                key={g.track.slug}
                goal={g}
                layout={mine ? "column" : i < 2 ? "row" : "desktop column"}
                className={cn(
                  !mine && (i < 2 ? "lg:col-span-3" : "lg:col-span-2")
                )}
              />
            ))}
          </ul>
        </section>
      </div>
    </AppShell>
  )
}

function Mine({ goal }: { goal: GoalStats }) {
  const t = useUi().roadmap
  const { track, stages, at } = goal
  return (
    <section
      aria-labelledby="mine"
      className="relative flex flex-col gap-4 transition-transform duration-150 ease-out has-[h2_a:active]:scale-[0.99] md:gap-5"
    >
      <GoalRoad
        slug={track.slug}
        stops={stages.map((s) => s.passed)}
        at={at}
        className="rounded-2xl"
      />
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
        <div className="flex min-w-0 flex-col gap-1">
          <h2
            id="mine"
            className="text-[1.75rem] leading-tight font-semibold tracking-tight"
          >
            <span className="sr-only">{t.mine}: </span>
            <GoalLink slug={track.slug}>{track.title}</GoalLink>
          </h2>
          <p className="text-pretty text-muted-foreground">{track.summary}</p>
          <GoalCount goal={goal} />
        </div>
        <GoalNext goal={goal} className="lg:max-w-1/2 lg:pt-1" />
      </div>
    </section>
  )
}

function Place({
  goal,
  layout,
  className,
}: {
  goal: GoalStats
  // Where the picture goes on wider screens: above the words, or beside them. On a
  // phone it's always beside them.
  layout: "row" | "column" | "desktop column"
  className?: string
}) {
  const t = useUi().common
  const { track } = goal
  return (
    <li
      className={cn(
        "relative flex items-center gap-4 transition-transform duration-150 ease-out active:scale-[0.98] sm:gap-6",
        layout === "column" && "sm:flex-col sm:items-stretch sm:gap-3",
        layout === "desktop column" && "lg:flex-col lg:items-stretch lg:gap-3",
        className
      )}
    >
      <GoalPicture
        slug={track.slug}
        className={cn(
          "w-32 shrink-0",
          layout === "column" ? "sm:w-full" : "sm:w-48",
          layout === "row" && "lg:w-36 xl:w-48",
          layout === "desktop column" && "lg:w-full lg:max-w-56"
        )}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="font-semibold">
          <GoalLink slug={track.slug}>{track.title}</GoalLink>
        </h3>
        <p className="text-[0.8125rem] text-pretty text-muted-foreground">
          {track.summary}
        </p>
        <div className="pt-1">
          {goal.done + goal.skipped > 0 ? (
            <GoalProgress goal={goal} />
          ) : (
            <span className="text-[0.8125rem] text-muted-foreground">
              {t.lessons(goal.total)}
            </span>
          )}
        </div>
      </div>
    </li>
  )
}

// Covers the whole place, so all of it can be pressed.
function GoalLink({ slug, children }: { slug: string; children: string }) {
  // The last word keeps the arrow, so it never stands on a line of its own.
  const cut = children.lastIndexOf(" ") + 1
  return (
    <Link
      to="/roadmap/$goal"
      params={{ goal: slug }}
      className="underline-offset-4 outline-none after:absolute after:-inset-2 after:z-1 after:rounded-2xl hover:underline focus-visible:after:ring-3 focus-visible:after:ring-foreground/50"
    >
      {children.slice(0, cut)}
      <span className="whitespace-nowrap">
        {children.slice(cut)}
        <ChevronRightIcon
          className="ml-0.5 inline size-[1em] align-[-0.125em] text-muted-foreground"
          aria-hidden="true"
        />
      </span>
    </Link>
  )
}
