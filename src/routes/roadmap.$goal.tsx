import { useEffect, useRef, useState } from "react"
import {
  Link,
  createFileRoute,
  notFound,
  useRouter,
} from "@tanstack/react-router"
import { ArrowLeftIcon, CheckIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { GoalNext, GoalProgress } from "@/components/goal"
import { GoalPicture } from "@/components/goal-picture"
import { PathMark } from "@/components/path-picture"
import { Button } from "@/components/ui/button"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { lessonsIn, uiIn, useLessons, useUi } from "@/i18n"
import { english } from "@/lessons"
import { goalList } from "@/lib/goals"
import type { LevelStats, PartStats } from "@/lib/learner"
import { readTrack, saveTrack } from "@/lib/track"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/roadmap/$goal")({
  loader: ({ params, context }) => {
    if (!english.tracks.some((t) => t.slug === params.goal)) throw notFound()
    return {
      snapshot: readSnapshot(context.learner),
      saved: readTrack(context.learner),
    }
  },
  head: ({ params, match }) => {
    const track = lessonsIn(match.context.lang).tracks.find(
      (t) => t.slug === params.goal
    )
    return {
      meta: track
        ? [
            {
              title: `${uiIn(match.context.lang).meta.roadmap(track.title)} · Kelas`,
            },
            { name: "description", content: track.summary },
          ]
        : [],
    }
  },
  component: GoalPage,
})

// One goal: every stage in order and how much of it is done. Looking around saves
// nothing, only the button makes it the learner's goal.
function GoalPage() {
  const { snapshot, saved } = Route.useLoaderData()
  const slug = Route.useParams().goal
  const snap = useSnapshot(snapshot)
  const t = useUi()
  const router = useRouter()
  const { paths, tracks } = useLessons()
  const { goals, mine } = goalList(paths, tracks, saved, snap)
  const goal = goals.find((g) => g.track.slug === slug)!
  const { track, stages, spot, here } = goal
  const isMine = goal === mine

  // The button that was pressed is gone, so the one in its place gets the focus.
  const next = useRef<HTMLButtonElement>(null)
  const [picked, setPicked] = useState<string>()
  useEffect(() => {
    if (isMine && picked === slug) next.current?.focus()
  }, [isMine, picked, slug])

  const pick = () => {
    saveTrack(slug)
    setPicked(slug)
    void router.invalidate()
  }

  return (
    <AppShell title={t.nav.roadmap}>
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4 text-[0.8125rem]">
          <Button
            variant="ghost"
            className="-ml-2.5 text-muted-foreground"
            render={<Link to="/roadmap" />}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            {t.roadmap.all}
          </Button>
          <p role="status" className="flex items-center gap-1.5 font-medium">
            {isMine && (
              <>
                <CheckIcon
                  className="size-4 text-ok"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                {t.roadmap.mine}
              </>
            )}
          </p>
        </div>
        <div className="grid gap-9 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
          <header className="flex flex-col gap-5 lg:self-start lg:[@media(min-height:48rem)]:sticky lg:[@media(min-height:48rem)]:top-20">
            <GoalPicture
              slug={slug}
              className="w-56 max-w-full self-center lg:w-full"
            />
            <div className="flex flex-col gap-2">
              <h2 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
                {track.title}
              </h2>
              <p className="text-pretty text-muted-foreground">
                {track.summary}
              </p>
            </div>
            <GoalProgress goal={goal} />
            {isMine || !spot ? (
              <GoalNext goal={goal} buttonRef={next} />
            ) : (
              <Button
                size="lg"
                className="h-10 self-start px-5 text-[0.9375rem]"
                onClick={pick}
              >
                {t.roadmap.choose}
              </Button>
            )}
          </header>

          <ol className="flex flex-col" aria-label={t.roadmap.stages}>
            {stages.map((stage, i) => {
              const at = stage.parts.some((p) => p === spot)
              return (
                <li
                  key={`${track.slug} ${i}`}
                  className="group relative flex gap-4 pb-8 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-9 bottom-0 left-4.5 w-0.5 -translate-x-1/2 bg-border group-last:hidden",
                      stage.passed && "bg-ok"
                    )}
                  />
                  <span
                    className={cn(
                      "relative grid size-9 shrink-0 place-items-center rounded-full bg-card text-sm font-semibold ring-2 ring-border",
                      stage.passed && "bg-ok text-white ring-ok",
                      at && "bg-foreground text-background ring-foreground"
                    )}
                  >
                    {stage.passed ? (
                      <CheckIcon
                        className="size-5"
                        strokeWidth={3}
                        aria-label={t.common.done}
                      />
                    ) : (
                      i + 1
                    )}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-2 pt-1.5">
                    <h3 className="font-semibold">{stage.title}</h3>
                    <ul className="-mx-2 flex flex-col gap-1">
                      {stage.parts.map((p, n) => (
                        <PartRow
                          key={n}
                          part={p}
                          here={here && p === spot}
                          mark={
                            p !== spot
                              ? undefined
                              : here
                                ? t.roadmap.here
                                : t.path.next
                          }
                        />
                      ))}
                    </ul>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </AppShell>
  )
}

function PartRow({
  part,
  mark,
  here,
}: {
  part: PartStats
  mark?: string
  // The learner is on this one, it's not only the next.
  here: boolean
}) {
  const { path, levels } = part
  // The row can name levels the learner isn't in. Of the ones it names, open the one they
  // would work on.
  const left = levels.filter((l) => !l.passed)
  const open = left.findLast((l) => l.started) ?? left.at(0) ?? levels[0]
  return (
    <li
      aria-current={here ? "step" : undefined}
      className="relative flex items-center gap-3 rounded-xl p-2 transition-transform duration-150 ease-out focus-within:bg-muted hover:bg-muted active:scale-[0.98]"
    >
      <PathMark slug={path.slug} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Link
          to="/paths/$path"
          params={{ path: path.slug }}
          search={{ level: open.level.id }}
          className="font-medium outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-foreground/50"
        >
          {path.title}
        </Link>
        <span className="flex flex-wrap items-center gap-x-3 text-[0.8125rem] text-muted-foreground">
          {mark && <span className="font-medium text-foreground">{mark}</span>}
          {levels.map((l) => (
            <LevelState key={l.level.id} stats={l} />
          ))}
        </span>
      </span>
    </li>
  )
}

// A level's name and how far it is: nothing yet, some lessons, or passed.
function LevelState({ stats }: { stats: LevelStats }) {
  const t = useUi().levels
  const { level, passed, done } = stats
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap">
      {t.names[level.id]}
      {passed ? (
        <CheckIcon
          className="size-3.5 text-ok"
          strokeWidth={3}
          aria-label={t.passed}
        />
      ) : (
        done > 0 && (
          <span className="tabular-nums">
            {done}/{level.lessons.length}
          </span>
        )
      )}
    </span>
  )
}
