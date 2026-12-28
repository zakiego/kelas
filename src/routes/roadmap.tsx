import { useEffect, useRef } from "react"
import { Link, createFileRoute } from "@tanstack/react-router"
import { CheckIcon } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { PathMark } from "@/components/path-picture"
import { Progress } from "@/components/ui/progress"
import { readSnapshot, useSnapshot } from "@/hooks/use-progress"
import { lessonsIn, uiIn, useLessons, useUi } from "@/i18n"
import type { CatalogTrack } from "@/lessons"
import {
  homeStats,
  trackFor,
  trackStats,
  type LevelStats,
  type PartStats,
} from "@/lib/learner"
import { readTrack, saveTrack } from "@/lib/track"
import { cn } from "@/lib/utils"

export const Route = createFileRoute("/roadmap")({
  validateSearch: (s: Record<string, unknown>) => ({
    track: typeof s.track === "string" ? s.track : undefined,
  }),
  loader: ({ context }) => ({
    snapshot: readSnapshot(context.learner),
    saved: readTrack(),
  }),
  head: ({ match: { context, search } }) => {
    const { tracks } = lessonsIn(context.lang)
    const track = tracks.find((t) => t.slug === search.track)
    const meta = uiIn(context.lang).meta
    return {
      meta: [
        {
          title: `${track ? meta.roadmap(track.title) : uiIn(context.lang).nav.roadmap} · Kelas`,
        },
        ...(track ? [{ name: "description", content: track.summary }] : []),
      ],
    }
  },
  component: RoadmapPage,
})

// The long view: one goal, every stage in order and how much of it is done. The
// button to keep learning is on Home.
function RoadmapPage() {
  const { snapshot, saved } = Route.useLoaderData()
  const asked = Route.useSearch().track
  const snap = useSnapshot(snapshot)
  const t = useUi()
  const { paths, tracks } = useLessons()
  const { stats, current } = homeStats(paths, tracks, asked ?? saved, snap)
  // The one asked for, else the one picked before, else one with the path the
  // learner is on.
  const track =
    tracks.find((x) => x.slug === (asked ?? saved)) ??
    trackFor(tracks, undefined, current?.path.slug)
  const r = trackStats(track, stats)
  const parts = r.stages.flatMap((s) => s.parts)
  // On a path outside this track, mark where to pick the track up again.
  const here = parts.find(
    (p) =>
      p.path === current?.path &&
      p.levels.some((l) => l.level === current.at?.level)
  )
  const spot = here ?? r.next

  useEffect(() => {
    if (asked === track.slug) saveTrack(track.slug)
  }, [asked, track.slug])

  return (
    <AppShell title={t.nav.roadmap}>
      <div className="flex flex-col gap-7 md:gap-9">
        <Tracks list={tracks} on={track.slug} />
        <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
          <header className="flex flex-col gap-5 lg:sticky lg:top-22 lg:self-start">
            <div className="flex flex-col gap-2">
              <h2 className="text-[1.75rem] leading-tight font-semibold tracking-tight">
                {track.title}
              </h2>
              <p className="text-pretty text-muted-foreground">
                {track.summary}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Progress
                value={((r.done + r.skipped) / r.total) * 100}
                aria-label={t.common.roadmapProgress}
                className="[&_[data-slot=progress-track]]:h-2.5 [&_[data-slot=progress-track]]:bg-foreground/15 [&_[data-slot=progress-track]>*]:bg-ok"
              />
              <span className="text-[0.8125rem] text-muted-foreground">
                {t.roadmap.doneOf(r.done, r.total)}
                {r.skipped > 0 && ` · ${t.roadmap.skipped(r.skipped)}`}
              </span>
            </div>
          </header>

          <ol className="flex flex-col" aria-label={t.roadmap.stages}>
            {r.stages.map((stage, i) => {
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
                      {stage.parts.map((p) => (
                        <PartRow
                          key={p.path.slug}
                          part={p}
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

// Line tabs, as links, so a track has its own address.
function Tracks({ list, on }: { list: CatalogTrack[]; on: string }) {
  const t = useUi().roadmap
  const row = useRef<HTMLUListElement>(null)
  // On a phone the row scrolls sideways, so the picked one comes into sight.
  useEffect(() => {
    const el = row.current
    const tab = el?.querySelector<HTMLElement>("[aria-current]")
    if (!el || !tab) return
    const end = tab.offsetLeft + tab.offsetWidth + 24
    if (end > el.scrollLeft + el.clientWidth)
      el.scrollLeft = end - el.clientWidth
    if (tab.offsetLeft - 24 < el.scrollLeft) el.scrollLeft = tab.offsetLeft - 24
  }, [on])

  return (
    <nav aria-label={t.tracks} className="-mx-4 sm:mx-0">
      <ul
        ref={row}
        className="relative flex [scrollbar-width:none] gap-5 overflow-x-auto px-4 shadow-[inset_0_-1px_var(--border)] sm:px-0"
      >
        {list.map((track) => (
          <li key={track.slug} className="shrink-0">
            <Link
              to="/roadmap"
              search={{ track: track.slug }}
              replace
              resetScroll={false}
              aria-current={track.slug === on ? "page" : undefined}
              className="relative block py-2.5 text-sm font-medium text-muted-foreground outline-none after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 hover:text-foreground focus-visible:rounded-sm focus-visible:ring-3 focus-visible:ring-foreground/50 focus-visible:ring-inset aria-[current]:text-foreground aria-[current]:after:bg-foreground"
            >
              {track.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function PartRow({ part, mark }: { part: PartStats; mark?: string }) {
  const { path, levels } = part
  return (
    <li
      aria-current={mark ? "step" : undefined}
      className="relative flex items-center gap-3 rounded-xl p-2 focus-within:bg-muted hover:bg-muted"
    >
      <PathMark slug={path.slug} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <Link
          to="/paths/$path"
          params={{ path: path.slug }}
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
