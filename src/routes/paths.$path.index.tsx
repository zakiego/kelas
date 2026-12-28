import {
  Link,
  createFileRoute,
  notFound,
  redirect,
} from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon, FlagIcon, LockIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { LevelMark, useLevelRange } from "@/components/level"
import { PathMark } from "@/components/path-picture"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { lessonsIn, useLessons, useUi } from "@/i18n"
import { english } from "@/lessons"
import { LEVELS, type LevelId } from "@/lessons/types"
import {
  allStats,
  pathAfter,
  trackFor,
  type LessonStats,
  type LevelStats,
  type PathStats,
} from "@/lib/learner"
import { readTrack } from "@/lib/track"
import { cn } from "@/lib/utils"
import { useState } from "react"

export const Route = createFileRoute("/paths/$path/")({
  // The level to open, from a roadmap that names one.
  validateSearch: (s: Record<string, unknown>): { level?: LevelId } => {
    const level = LEVELS.find((id) => id === s.level)
    return level ? { level } : {}
  },
  loader: ({ params, context }) => {
    if (!english.getPath(params.path)) {
      // A path that got another address.
      const moved = english.paths.find((p) =>
        p.levels.some((v) =>
          v.lessons.some((l) =>
            l.was?.some((address) => address.startsWith(`${params.path}/`))
          )
        )
      )
      if (!moved) throw notFound()
      throw redirect({ to: "/paths/$path", params: { path: moved.slug } })
    }
    return {
      path: params.path,
      snapshot: readSnapshot(context.learner),
      track: readTrack(context.learner),
    }
  },
  head: ({ params, match }) => {
    const path = lessonsIn(match.context.lang).getPath(params.path)
    return {
      meta: path
        ? [
            { title: `${path.title} · Kelas` },
            { name: "description", content: path.summary },
          ]
        : [],
    }
  },
  component: PathPage,
})

function PathPage() {
  const { path: slug, snapshot, track } = Route.useLoaderData()
  const t = useUi()
  const { paths, tracks } = useLessons()
  const all = allStats(paths, useSnapshot(snapshot))
  const stats = all.find((s) => s.path.slug === slug)!
  const { path, levels, at } = stats
  const after = pathAfter(trackFor(tracks, track, slug), all, slug)
  const { level: asked } = Route.useSearch()
  const opened = levels.find((l) => l.level.id === asked) ?? at ?? levels[0]
  const [moved, setMoved] = useState(false)
  const total = levels.reduce((n, l) => n + l.lessons.length, 0)
  const done = levels.reduce((n, l) => n + l.done, 0)
  // Lessons of a level someone skipped count as behind them, but never as done.
  const behind = levels.reduce(
    (n, l) => n + (l.passed ? l.lessons.length : l.done),
    0
  )

  return (
    <AppShell title={path.title}>
      <div className="flex flex-col gap-6">
        <section className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
          <div className="flex items-center gap-4">
            <PathMark slug={path.slug} className="size-14" />
            <div className="flex min-w-0 flex-col gap-1.5">
              <p className="text-[0.8125rem] font-medium text-ok">
                {useLevelRange(path.levels)} · {t.common.minutes(path.minutes)}
              </p>
              <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
                {path.title}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Progress
              value={(behind / total) * 100}
              aria-label={t.common.pathProgress}
              className="flex-1 flex-nowrap items-center [&_[data-slot=progress-track]]:h-2.5 [&_[data-slot=progress-track]>*]:bg-ok"
            />
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {done}/{total}
            </span>
            {behind > done && (
              <span className="text-[0.8125rem] text-muted-foreground">
                {t.roadmap.skipped(behind - done)}
              </span>
            )}
          </div>
          {path.python && !stats.started && (
            <p className="text-[0.8125rem] text-pretty text-muted-foreground">
              {t.path.python}
            </p>
          )}
        </section>

        {/* The level to work on is open, or the one the link names. The others are one
            press away. */}
        <Accordion
          key={`${path.slug} ${asked}`}
          multiple
          defaultValue={[opened.level.id]}
          onValueChange={() => setMoved(true)}
          // The open level is just there when the page loads. Only a press moves it.
          className={cn(
            "gap-4",
            !moved && "**:data-[slot=accordion-panel]:animate-none"
          )}
        >
          {levels.map((l) => (
            <Level key={l.level.id} stats={stats} level={l} />
          ))}
        </Accordion>

        {after && (
          <Link
            to="/paths/$path"
            params={{ path: after.path.slug }}
            className="group flex items-center gap-3 rounded-2xl p-4 ring-1 ring-foreground/10 transition-shadow hover:ring-foreground/25"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[0.8125rem] text-muted-foreground">
                {t.path.nextOnRoadmap}
              </span>
              <span className="font-semibold">{after.path.title}</span>
            </div>
            <ArrowRightIcon
              className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </AppShell>
  )
}

function Level({ stats, level: l }: { stats: PathStats; level: LevelStats }) {
  const t = useUi()
  const { id, goal, needs } = l.level
  const checkpoint = l.lessons.at(-1)!.lesson
  const canSkip = !l.passed && !l.next?.lesson.checkpoint

  return (
    <AccordionItem
      value={id}
      className="rounded-2xl bg-card ring-1 ring-foreground/10 not-last:border-b-0"
    >
      <AccordionTrigger
        heading={<h2 />}
        className="items-center gap-3 rounded-2xl p-4 hover:no-underline sm:px-6 sm:py-5"
      >
        <LevelMark
          level={id}
          className={cn("size-5", l.passed ? "text-ok" : "text-foreground")}
        />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-base font-semibold">{t.levels.names[id]}</span>
          <span className="text-[0.8125rem] font-normal text-pretty text-muted-foreground">
            {t.levels.goal(goal)}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-1 text-[0.8125rem] font-normal text-muted-foreground tabular-nums">
          {l.passed ? (
            <>
              <CheckIcon
                className="size-4 text-ok"
                strokeWidth={3}
                aria-hidden="true"
              />
              {t.levels.passed}
            </>
          ) : (
            `${l.done}/${l.lessons.length}`
          )}
        </span>
      </AccordionTrigger>
      <AccordionContent className="flex flex-col gap-4 px-4 pb-5 sm:px-6 sm:pb-6 [&_a]:no-underline">
        {(needs || canSkip) && (
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t pt-4 text-[0.8125rem] text-muted-foreground">
            {needs && <span>{t.levels.needs(needs)}</span>}
            {canSkip && (
              <Button
                variant="outline"
                size="sm"
                className="text-foreground"
                render={
                  <Link
                    to="/paths/$path/$lesson"
                    params={{ path: stats.path.slug, lesson: checkpoint.slug }}
                  />
                }
              >
                <FlagIcon data-icon="inline-start" />
                {t.levels.skip}
              </Button>
            )}
          </div>
        )}
        <ol className="flex flex-col" aria-label={t.path.lessons}>
          {l.lessons.map((x, i) => (
            <LessonRow
              key={x.lesson.slug}
              stats={x}
              path={stats.path.slug}
              number={i + 1}
              next={x === l.next && l === stats.at}
              last={i === l.lessons.length - 1}
            />
          ))}
        </ol>
      </AccordionContent>
    </AccordionItem>
  )
}

function LessonRow({
  stats: { lesson, steps, finished, open },
  path,
  number,
  next,
  last,
}: {
  stats: LessonStats
  path: string
  number: number
  next: boolean
  last: boolean
}) {
  const t = useUi()
  return (
    <li
      aria-current={next ? "step" : undefined}
      className={cn(
        "relative -mx-2 flex items-center gap-4 rounded-xl px-2 py-2.5",
        open && !next && "focus-within:bg-muted hover:bg-muted",
        next && "my-1 bg-muted"
      )}
    >
      {!last && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-1/2 left-6.5 h-full w-0.5 -translate-x-1/2 bg-border",
            finished && "bg-ok"
          )}
        />
      )}
      <span
        className={cn(
          "relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-card text-sm font-semibold ring-2 ring-border",
          finished && "bg-ok text-white ring-ok",
          next && "bg-foreground text-background ring-foreground",
          !open && "bg-muted text-muted-foreground ring-transparent"
        )}
      >
        {finished ? (
          <CheckIcon
            className="size-4.5"
            strokeWidth={3}
            aria-label={t.common.done}
          />
        ) : !open ? (
          <LockIcon className="size-4" aria-label={t.path.locked} />
        ) : lesson.checkpoint ? (
          <FlagIcon className="size-4" aria-hidden="true" />
        ) : (
          number
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        {open && !next ? (
          <Link
            to="/paths/$path/$lesson"
            params={{ path, lesson: lesson.slug }}
            className="relative z-10 text-[0.9375rem] font-medium outline-none after:absolute after:-inset-x-15 after:-inset-y-3 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-foreground/50"
          >
            {lesson.title}
          </Link>
        ) : (
          <span
            className={cn(
              "text-[0.9375rem] font-medium",
              !open && "text-muted-foreground"
            )}
          >
            {lesson.title}
          </span>
        )}
        <span className="text-[0.8125rem] text-muted-foreground">
          {lesson.checkpoint && `${t.levels.checkpoint} · `}
          {t.common.minutes(lesson.minutes)}
        </span>
      </span>
      {next && (
        <Button
          size="lg"
          className="h-10 px-4 text-[0.9375rem]"
          render={
            <Link
              to="/paths/$path/$lesson"
              params={{ path, lesson: lesson.slug }}
            />
          }
        >
          {steps ? t.common.continue : t.common.start}
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      )}
    </li>
  )
}
