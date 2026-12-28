import type { Ref } from "react"
import { Link } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { useUi } from "@/i18n"
import type { GoalStats } from "@/lib/goals"
import { cn } from "@/lib/utils"

// The lesson to do now on the way to a goal, or a line that says it's reached.
export function GoalNext({
  goal: { spot, lesson, track },
  buttonRef,
  className,
}: {
  goal: GoalStats
  buttonRef?: Ref<HTMLButtonElement>
  className?: string
}) {
  const t = useUi()
  if (!spot || !lesson)
    return (
      <p className={cn("flex items-center gap-2 font-medium", className)}>
        <CheckIcon
          className="size-5 shrink-0 text-ok"
          strokeWidth={3}
          aria-hidden="true"
        />
        {t.roadmap.reached}
      </p>
    )
  const id = `next-${track.slug}`
  return (
    <div
      className={cn("flex flex-wrap items-center gap-x-4 gap-y-2", className)}
    >
      <Button
        ref={buttonRef}
        size="lg"
        // Above the link that covers the whole goal on the roadmap.
        className="relative z-1 h-10 px-5 text-[0.9375rem]"
        aria-describedby={id}
        render={
          <Link
            to="/paths/$path/$lesson"
            params={{ path: spot.path.slug, lesson: lesson.lesson.slug }}
          />
        }
      >
        {spot.levels.some((l) => l.started)
          ? t.common.continue
          : t.common.start}
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
      <span
        id={id}
        className="flex min-w-0 flex-col text-[0.9375rem] leading-snug"
      >
        <span className="text-[0.8125rem] text-muted-foreground">
          {t.roadmap.nextLesson}
        </span>{" "}
        {lesson.lesson.title}
      </span>
    </div>
  )
}

export function GoalProgress({ goal }: { goal: GoalStats }) {
  const t = useUi()
  const { track, done, skipped, total } = goal
  return (
    <div className="flex flex-col gap-2">
      <Progress
        value={((done + skipped) / total) * 100}
        aria-label={`${t.common.roadmapProgress}: ${track.title}`}
        className="[&_[data-slot=progress-track]]:h-2 [&_[data-slot=progress-track]]:bg-foreground/15 [&_[data-slot=progress-track]>*]:bg-ok"
      />
      <GoalCount goal={goal} />
    </div>
  )
}

export function GoalCount({ goal }: { goal: GoalStats }) {
  const t = useUi().roadmap
  return (
    <span className="text-[0.8125rem] text-muted-foreground tabular-nums">
      {t.doneOf(goal.done, goal.total)}
      {goal.skipped > 0 && ` · ${t.skipped(goal.skipped)}`}
    </span>
  )
}
