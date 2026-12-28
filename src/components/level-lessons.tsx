import { useEffect, type ReactNode } from "react"
import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon, FlagIcon, LockIcon } from "lucide-react"
import { PathMark } from "@/components/path-picture"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useLang, useUi } from "@/i18n"
import type { CatalogPath } from "@/lessons"
import { loadSteps } from "@/lessons/text"
import type { LessonStats, LevelStats } from "@/lib/learner"
import { cn } from "@/lib/utils"

// How far someone is, or how much there is when they haven't begun. Lessons of a level
// they skipped count as behind them, but never as done.
export function Amount({
  levels,
  minutes,
  label,
  children,
}: {
  levels: LevelStats[]
  minutes: number
  label: string
  // Goes first on the line.
  children?: ReactNode
}) {
  const t = useUi()
  const sum = (of: (l: LevelStats) => number) =>
    levels.reduce((n, l) => n + of(l), 0)
  const total = sum((l) => l.lessons.length)
  const finished = sum((l) => l.done)
  const skipped = sum((l) => (l.passed ? l.lessons.length - l.done : 0))
  const begun = finished + skipped > 0
  return (
    <div className="flex flex-col gap-2 text-[0.8125rem] text-(--pic-ink)">
      {begun && (
        <Progress
          value={((finished + skipped) / total) * 100}
          aria-label={label}
          className="[&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:bg-(--pic-line) [&_[data-slot=progress-track]>*]:bg-ok"
        />
      )}
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
        {children}
        <span>
          {begun ? t.roadmap.doneOf(finished, total) : t.common.lessons(total)}
        </span>
        {skipped > 0 && <span>{t.roadmap.skipped(skipped)}</span>}
        <span>{t.common.minutes(minutes)}</span>
      </p>
    </div>
  )
}

// The lesson to do now, on a card of its own with the page's one button. Anything else
// someone can do from here goes in `children`.
export function NextLesson({
  path,
  lesson: { lesson, steps },
  number,
  place,
  children,
}: {
  path: CatalogPath
  lesson: LessonStats
  number: number
  // Its level, where the page is about more than that one.
  place?: string
  children?: ReactNode
}) {
  const t = useUi()
  const lang = useLang()
  // The steps are on their way before the button is pressed.
  useEffect(() => {
    void loadSteps(lang, path.slug, lesson.slug)?.catch(() => {})
  }, [lang, path.slug, lesson.slug])

  return (
    <section
      aria-labelledby="next-lesson"
      className="flex flex-col gap-4 rounded-xl bg-card p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5"
    >
      <div className="flex min-w-0 flex-1 gap-3.5">
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full bg-foreground text-sm font-semibold text-background tabular-nums"
        >
          {lesson.checkpoint ? <FlagIcon className="size-4" /> : number}
        </span>
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="text-[0.8125rem] text-muted-foreground">
            {[
              lesson.checkpoint ? t.levels.checkpoint : t.roadmap.nextLesson,
              place,
              t.common.minutes(lesson.minutes),
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <h2 id="next-lesson" className="text-lg leading-snug font-semibold">
            {lesson.title}
          </h2>
          <p className="text-[0.8125rem] text-pretty text-muted-foreground max-[22.5rem]:hidden">
            {lesson.summary}
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Button
          size="lg"
          className="h-11 px-6 text-[0.9375rem] has-data-[icon=inline-end]:pr-5"
          aria-describedby="next-lesson"
          render={
            <Link
              to="/paths/$path/$lesson"
              params={{ path: path.slug, lesson: lesson.slug }}
            />
          }
        >
          {steps ? t.common.continue : t.common.start}
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        {children}
      </div>
    </section>
  )
}

// The way past a level for someone who knows it already.
export function SkipLevel({
  path,
  level,
}: {
  path: CatalogPath
  level: LevelStats
}) {
  const t = useUi().levels
  if (level.passed || level.next?.lesson.checkpoint) return null
  return (
    <Button
      variant="ghost"
      size="sm"
      className="text-muted-foreground"
      render={
        <Link
          to="/paths/$path/$lesson"
          params={{
            path: path.slug,
            lesson: level.level.lessons.at(-1)!.slug,
          }}
        />
      }
    >
      <FlagIcon data-icon="inline-start" />
      {t.skip}
    </Button>
  )
}

// What's left of a level and what's behind, apart from the one lesson to do now, which
// is above it. So that one never moves down the page as more gets done.
export function LessonCards({
  path,
  level,
}: {
  path: CatalogPath
  level: LevelStats
}) {
  const t = useUi()
  const cards = level.lessons.map((stats, i) => ({ ...stats, number: i + 1 }))
  const left = cards.filter(
    (c) => !c.finished && c.lesson !== level.next?.lesson
  )
  const finished = cards.filter((c) => c.finished)
  const locked = left.some((c) => !c.open)

  return (
    <>
      {left.length > 0 && (
        <section aria-labelledby="left" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h2 id="left" className="font-semibold">
              {level.passed ? t.path.lessonsStay : t.path.comingUp}
            </h2>
            {locked && (
              <p className="text-[0.8125rem] text-muted-foreground">
                {t.path.opens}
              </p>
            )}
          </div>
          <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
            {left.map(({ lesson, open, number }) => (
              <li
                key={lesson.slug}
                className={cn(
                  "relative flex rounded-xl p-3.5 ring-1 ring-foreground/10 sm:p-4",
                  // The checkpoint is where the level ends, so it's as wide as the level.
                  lesson.checkpoint
                    ? "col-span-full items-center gap-3.5"
                    : "flex-col gap-3",
                  open &&
                    "bg-card transition-[box-shadow,scale] duration-150 ease-out hover:ring-foreground/25 active:scale-[0.98]"
                )}
              >
                <span className="flex items-center justify-between text-muted-foreground">
                  {lesson.checkpoint ? (
                    <FlagIcon className="size-4.5" aria-hidden="true" />
                  ) : (
                    <span className="text-lg leading-none font-semibold tabular-nums">
                      {number}
                    </span>
                  )}
                  {!open && (
                    <LockIcon className="size-4" aria-label={t.path.locked} />
                  )}
                </span>
                <span className="flex flex-col gap-0.5">
                  <LessonName path={path} lesson={{ lesson, open }} />
                  <span className="text-[0.8125rem] text-muted-foreground">
                    {lesson.checkpoint && `${t.levels.checkpoint} · `}
                    {t.common.minutes(lesson.minutes)}
                    {lesson.checkpoint && locked && ` · ${t.path.alwaysOpen}`}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}
      {finished.length > 0 && (
        <section aria-labelledby="finished" className="flex flex-col gap-3">
          <h2 id="finished" className="font-semibold">
            {t.common.done}
          </h2>
          <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {finished.map((c) => (
              <li
                key={c.lesson.slug}
                className="relative flex gap-2 rounded-xl bg-ok-soft p-3 transition-[scale] duration-150 ease-out active:scale-[0.98]"
              >
                <CheckIcon
                  className="mt-0.5 size-4 shrink-0 text-ok"
                  strokeWidth={3}
                  aria-hidden="true"
                />
                <LessonName path={path} lesson={c} />
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  )
}

// Covers the whole card when the lesson can be opened.
function LessonName({
  path,
  lesson: { lesson, open },
}: {
  path: CatalogPath
  lesson: Pick<LessonStats, "lesson" | "open">
}) {
  const text = "min-w-0 text-[0.9375rem] leading-snug font-medium"
  if (!open)
    return (
      <span className={cn(text, "text-muted-foreground")}>{lesson.title}</span>
    )
  return (
    <Link
      to="/paths/$path/$lesson"
      params={{ path: path.slug, lesson: lesson.slug }}
      className={cn(
        text,
        "underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:after:ring-3 focus-visible:after:ring-foreground/50"
      )}
    >
      {lesson.title}
    </Link>
  )
}

export function Passed({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 px-1 font-medium">
      <CheckIcon
        className="size-5 shrink-0 text-ok"
        strokeWidth={3}
        aria-hidden="true"
      />
      {children}
    </p>
  )
}

// The path after this one, on the goal they're on.
export function NextPath({ path }: { path: CatalogPath }) {
  const t = useUi().path
  return (
    <Link
      to="/paths/$path"
      params={{ path: path.slug }}
      className="-mx-2 flex items-center gap-3 rounded-xl p-2 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-foreground/50"
    >
      <PathMark slug={path.slug} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[0.8125rem] text-muted-foreground">
          {t.nextOnRoadmap}
        </span>
        <span className="font-medium">{path.title}</span>
      </span>
      <ArrowRightIcon
        className="size-4 text-muted-foreground"
        aria-hidden="true"
      />
    </Link>
  )
}
