import { Link, createFileRoute, notFound } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon, LockIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { PathMark } from "@/components/path-picture"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { lessonsIn, useLessons, useUi } from "@/i18n"
import { english, progressKey } from "@/lessons"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/paths/$path/")({
  loader: ({ params }) => {
    if (!english.getPath(params.path)) throw notFound()
    return { path: params.path, snapshot: readSnapshot() }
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
  const { path: slug, snapshot } = Route.useLoaderData()
  const t = useUi()
  const { getPath, nextInRoadmap } = useLessons()
  const path = getPath(slug)!
  const { progress } = useSnapshot(snapshot)
  const done = path.lessons.map(
    (l) => progress[progressKey(path.slug, l.slug)]?.length ?? 0
  )

  const isDone = (i: number) => done[i] >= path.lessons[i].blocks.length
  const finished = path.lessons.filter((_, i) => isDone(i)).length
  const nextIndex = path.lessons.findIndex((_, i) => !isDone(i))
  const minutes = path.lessons.reduce((m, l) => m + l.minutes, 0)
  const after = nextInRoadmap(path.slug)

  return (
    <AppShell title={path.title}>
      <div className="flex flex-col gap-8">
        <section className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6">
          <div className="flex items-center gap-4">
            <PathMark slug={path.slug} className="size-14" />
            <div className="flex min-w-0 flex-col gap-1.5">
              <p className="text-[0.8125rem] font-medium text-ok">
                {path.lang} · {t.common.minutes(minutes)}
              </p>
              <h1 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
                {path.title}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Progress
              value={(finished / path.lessons.length) * 100}
              aria-label={t.common.pathProgress}
              className="flex-1 flex-nowrap items-center [&_[data-slot=progress-track]]:h-2.5 [&_[data-slot=progress-track]>*]:bg-ok"
            />
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {finished}/{path.lessons.length}
            </span>
          </div>
        </section>

        <ol className="relative flex flex-col" aria-label={t.path.lessons}>
          {path.lessons.map((l, i) => {
            const state = isDone(i)
              ? "done"
              : i === nextIndex
                ? "next"
                : i > 0 && !isDone(i - 1)
                  ? "locked"
                  : "open"
            const last = i === path.lessons.length - 1
            return (
              <li key={l.slug} className="relative flex gap-4 pb-6 last:pb-0">
                {!last && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-12 bottom-0 left-6 w-0.5 -translate-x-1/2 rounded-full bg-border",
                      state === "done" && "bg-ok"
                    )}
                  />
                )}
                <span
                  className={cn(
                    "relative z-10 grid size-12 shrink-0 place-items-center rounded-full bg-card font-semibold ring-2 ring-border",
                    state === "done" && "bg-ok text-white ring-ok",
                    state === "next" &&
                      "bg-foreground text-background ring-4 ring-ok/30",
                    state === "locked" &&
                      "bg-muted text-muted-foreground ring-transparent"
                  )}
                >
                  {state === "done" ? (
                    <CheckIcon className="size-5" strokeWidth={3} />
                  ) : state === "locked" ? (
                    <LockIcon className="size-4" aria-label={t.path.locked} />
                  ) : (
                    i + 1
                  )}
                </span>
                <div
                  className={cn(
                    "flex min-w-0 flex-1 flex-col gap-1 pt-1.5",
                    state === "next" &&
                      "rounded-2xl bg-card p-4 pt-3 ring-1 ring-foreground/10"
                  )}
                >
                  <p
                    className={cn(
                      "font-semibold",
                      state === "locked" && "text-muted-foreground"
                    )}
                  >
                    {l.title}
                  </p>
                  <p className="text-[0.8125rem] text-muted-foreground">
                    {t.common.minutes(l.minutes)}
                  </p>
                  {state !== "locked" && (
                    <Button
                      size={state === "next" ? "lg" : "sm"}
                      variant={state === "next" ? "default" : "ghost"}
                      className={cn(
                        "mt-2 self-start",
                        state === "next"
                          ? "h-11 px-5 text-[0.9375rem]"
                          : "-ml-2.5 text-muted-foreground"
                      )}
                      render={
                        <Link
                          to="/paths/$path/$lesson"
                          params={{ path: path.slug, lesson: l.slug }}
                        />
                      }
                    >
                      {state === "next"
                        ? done[i]
                          ? t.common.continue
                          : t.common.start
                        : state === "done"
                          ? t.path.review
                          : t.path.open}
                      {state === "next" && (
                        <ArrowRightIcon data-icon="inline-end" />
                      )}
                    </Button>
                  )}
                </div>
              </li>
            )
          })}
        </ol>

        {after && (
          <Link
            to="/paths/$path"
            params={{ path: after.slug }}
            className="group flex items-center gap-3 rounded-2xl p-4 ring-1 ring-foreground/10 transition-shadow hover:ring-foreground/25"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[0.8125rem] text-muted-foreground">
                {t.path.nextOnRoadmap}
              </span>
              <span className="font-semibold">{after.title}</span>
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
