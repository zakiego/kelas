import { Link, createFileRoute } from "@tanstack/react-router"
import type { CSSProperties } from "react"
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronRightIcon,
  FlagIcon,
} from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { LevelMark } from "@/components/level"
import { PathMark, PathPicture, pathHue } from "@/components/path-picture"
import { Button } from "@/components/ui/button"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { uiIn, useLessons, useUi } from "@/i18n"
import { homeStats, type PathStats } from "@/lib/learner"
import { readTrack } from "@/lib/track"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/home")({
  loader: ({ context }) => ({
    snapshot: readSnapshot(context.learner),
    track: readTrack(context.learner),
  }),
  head: ({ match }) => ({
    meta: [{ title: `${uiIn(match.context.lang).meta.home} · Kelas` }],
  }),
  component: Home,
})

// Three parts, each with its own job: the lesson to do now, the level it belongs
// to, and the other paths left open. Nothing is said twice.
function Home() {
  const { snapshot, track } = Route.useLoaderData()
  const snap = useSnapshot(snapshot)
  const t = useUi()
  const { paths, tracks } = useLessons()
  const { stats, current, justPassed, after, others } = homeStats(
    paths,
    tracks,
    track,
    snap
  )

  return (
    <AppShell title={t.nav.home}>
      {current ? (
        <div className="flex flex-col gap-9 md:gap-11">
          <div className="flex flex-col gap-4">
            {justPassed && (
              <p className="flex items-center gap-2 text-[0.9375rem]">
                <CheckIcon
                  className="size-4 shrink-0 text-ok"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                {justPassed.finished
                  ? t.home.finished(justPassed.path.title)
                  : t.home.passed(
                      justPassed.path.title,
                      t.levels.names[justPassed.level.level.id]
                    )}
              </p>
            )}
            <Now stats={current} fresh={!stats.some((s) => s.started)} />
          </div>
          <Track stats={current} after={after} />
          {others.length > 0 && <Others list={others} />}
        </div>
      ) : (
        <AllFinished list={stats} />
      )}
    </AppShell>
  )
}

// The one thing to do next, with the picture of its path.
function Now({ stats, fresh }: { stats: PathStats; fresh: boolean }) {
  const { path, next } = stats
  const { lesson, steps } = next!
  const t = useUi()

  return (
    <section
      aria-labelledby="now"
      className="grid overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10 md:grid-cols-2"
    >
      <div
        className="path-art bg-(--pic-bg) px-4 py-3 md:order-last md:py-6"
        style={pathHue(path.slug)}
      >
        <PathPicture slug={path.slug} className="h-44 w-full md:h-64" />
      </div>
      <div className="flex flex-col justify-center gap-5 p-5 md:p-8">
        <div className="flex flex-col gap-2">
          <h2
            id="now"
            className="text-[1.75rem] leading-tight font-semibold tracking-tight"
          >
            {lesson.title}
          </h2>
          <p className="text-pretty text-muted-foreground">{lesson.summary}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <Button
            size="lg"
            className="h-12 w-full px-6 text-base sm:w-auto"
            render={
              <Link
                to="/paths/$path/$lesson"
                params={{ path: path.slug, lesson: lesson.slug }}
              />
            }
          >
            {stats.started ? t.common.continue : t.common.start}
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
          <span className="text-[0.8125rem] text-muted-foreground">
            {steps
              ? t.home.stepsLeft(lesson.steps - steps)
              : t.common.minutes(lesson.minutes)}
          </span>
          {fresh && (
            <Button
              variant="ghost"
              className="ml-auto text-muted-foreground sm:ml-0"
              render={<Link to="/paths" />}
            >
              {t.home.pickAnother}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}

// The level as a line of lessons: what's done, where the learner is, and what
// follows, the next level or another path. Down the page on phones, across it from
// sm up.
function Track({ stats, after }: { stats: PathStats; after?: PathStats }) {
  const { path, next } = stats
  const at = stats.at!
  const t = useUi()
  // Another level of this path, and not another path.
  const up = after?.path === path ? after.at : undefined
  const stops = at.lessons.length + (after ? 1 : 0)
  // One row when it fits, else two even ones.
  const columns = stops > 8 ? Math.ceil(stops / 2) : stops
  const link =
    "rounded-sm underline-offset-4 outline-none after:absolute after:inset-0 hover:underline focus-visible:ring-3 focus-visible:ring-foreground/50"

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold">
          <Link
            to="/paths/$path"
            params={{ path: path.slug }}
            className="group inline-flex items-center gap-1 rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-foreground/50"
          >
            {path.title}
            <ChevronRightIcon
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
          </Link>
          <span className="inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-ok">
            <LevelMark level={at.level.id} />
            {t.levels.names[at.level.id]}
          </span>
        </h2>
        <p className="text-[0.8125rem] text-pretty text-muted-foreground">
          {t.levels.goal(at.level.goal)}
        </p>
      </div>
      <ol
        style={{ "--stops": columns } as CSSProperties}
        className="grid text-[0.8125rem] sm:grid-cols-4 sm:gap-y-5 xl:grid-cols-[repeat(var(--stops),minmax(0,1fr))]"
      >
        {at.lessons.map((l, i) => {
          const { lesson, finished: done } = l
          const now = l === next
          const last = i === stops - 1
          return (
            <li
              key={lesson.slug}
              aria-current={now ? "step" : undefined}
              className="relative flex items-center gap-3 pb-3 last:pb-0 sm:flex-col sm:items-start sm:gap-2 sm:pr-3 sm:pb-0"
            >
              {!last && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-3.5 -bottom-3.5 left-3.5 w-0.5 -translate-x-1/2 bg-border sm:inset-x-0 sm:bottom-auto sm:h-0.5 sm:w-auto sm:translate-x-0 sm:-translate-y-1/2",
                    done && "bg-ok"
                  )}
                />
              )}
              <span
                className={cn(
                  "relative grid size-7 shrink-0 place-items-center rounded-full bg-card text-xs font-medium tabular-nums ring-2 ring-border",
                  done && "bg-ok text-white ring-ok",
                  now && "bg-foreground text-background ring-foreground"
                )}
              >
                {done ? (
                  <CheckIcon
                    className="size-4"
                    strokeWidth={3}
                    aria-label={t.common.done}
                  />
                ) : lesson.checkpoint ? (
                  <FlagIcon
                    className="size-3.5"
                    aria-label={t.levels.checkpoint}
                  />
                ) : (
                  i + 1
                )}
              </span>
              {now ? (
                <span className="font-semibold">{t.home.now}</span>
              ) : done || lesson.checkpoint ? (
                <Link
                  to="/paths/$path/$lesson"
                  params={{ path: path.slug, lesson: lesson.slug }}
                  className={cn(link, !done && "text-muted-foreground")}
                >
                  {lesson.title}
                </Link>
              ) : (
                <span className="text-muted-foreground">{lesson.title}</span>
              )}
            </li>
          )
        })}
        {after && (
          <li className="relative flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2">
            {up ? (
              <span className="grid size-7 place-items-center rounded-lg bg-muted text-muted-foreground">
                <LevelMark level={up.level.id} className="size-3.5" />
              </span>
            ) : (
              <PathMark slug={after.path.slug} className="size-7 rounded-lg" />
            )}
            <Link
              to="/paths/$path"
              params={{ path: after.path.slug }}
              search={{ level: after.at?.level.id }}
              className={cn(link, "text-muted-foreground")}
            >
              {up ? t.levels.names[up.level.id] : after.path.title}
            </Link>
          </li>
        )}
      </ol>
    </section>
  )
}

// Paths left open, each one tap from the lesson it stopped at.
function Others({ list }: { list: PathStats[] }) {
  const t = useUi().home
  return (
    <section className="flex flex-col gap-2">
      <h2 className="font-semibold">{t.alsoStarted}</h2>
      <ul className="-mx-2 grid gap-1 sm:grid-cols-2 xl:grid-cols-3">
        {list.map(({ path, next }) => (
          <li
            key={path.slug}
            className="relative flex items-center gap-3 rounded-xl p-2 focus-within:bg-muted hover:bg-muted"
          >
            <PathMark slug={path.slug} />
            <span className="flex min-w-0 flex-col">
              <Link
                to="/paths/$path/$lesson"
                params={{
                  path: path.slug,
                  lesson: next!.lesson.slug,
                }}
                className="font-medium outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-foreground/50"
              >
                {next!.lesson.title}
              </Link>
              <span className="text-[0.8125rem] text-muted-foreground">
                {path.title}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function AllFinished({ list }: { list: PathStats[] }) {
  const t = useUi().home
  return (
    <section className="flex flex-col gap-7 md:pt-4">
      <h2 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
        {t.allFinished}
      </h2>
      <ul className="grid grid-cols-4 gap-3 sm:max-w-xl">
        {list.map(({ path }) => (
          <li key={path.slug}>
            <Link
              to="/paths/$path"
              params={{ path: path.slug }}
              aria-label={path.title}
              className="block rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-foreground/50"
            >
              <PathMark
                slug={path.slug}
                className="aspect-square h-auto w-full rounded-2xl"
              />
            </Link>
          </li>
        ))}
      </ul>
      <Button
        size="lg"
        className="h-12 px-6 text-base sm:self-start"
        render={<Link to="/paths" />}
      >
        {t.review}
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </section>
  )
}
