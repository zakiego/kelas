import {
  Fragment,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react"
import {
  ChevronRightIcon,
  CloudIcon,
  GitBranchIcon,
  TagIcon,
  TriangleAlertIcon,
} from "lucide-react"
import { useWords } from "@/i18n"
import type { FileRow, Graph, RepoView, Tag } from "@/lib/git/view"
import type { OnRepo } from "@/lessons/types"
import { EASE, reduceMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { words, type GitWords } from "./git-words"

// A project in Git, drawn: the commits newest first with the names on them, and the
// three places every file is in. A commit keeps its element, so it slides when another
// one comes on top, and a branch slides to its new commit.

const ROW = 36
const LANE = 18
const SLIDE = 450
const rem = (px: number) => `${px / 16}rem`
// Lighter on a dark page, by `--lift` in styles.css.
const COLORS = [
  [0.52, 0.1, 245],
  [0.6, 0.15, 40],
  [0.56, 0.13, 155],
  [0.55, 0.15, 320],
  [0.6, 0.12, 85],
]
const colorOf = (lane: number) => {
  const [light, chroma, hue] = COLORS[lane % COLORS.length]
  return `oklch(calc(${light} + var(--lift)) ${chroma} ${hue})`
}
const slide = (what: string): CSSProperties => ({
  transition: `${what} ${SLIDE}ms ${EASE}`,
})
const xOf = (lane: number) => LANE * (lane + 0.5)
const yOf = (row: number) => ROW * (row + 0.5)

// From a commit down to the one before it, in the column that has room.
function pathOf(from: { x: number; y: number }, to: { x: number; y: number }) {
  if (from.x === to.x) return `M${from.x} ${from.y}V${to.y}`
  const bend = ROW * 0.55
  return from.x > to.x
    ? `M${from.x} ${from.y}V${to.y - ROW}C${from.x} ${to.y - ROW + bend} ${to.x} ${to.y - bend} ${to.x} ${to.y}`
    : `M${from.x} ${from.y}C${from.x} ${from.y + bend} ${to.x} ${from.y + ROW - bend} ${to.x} ${from.y + ROW}V${to.y}`
}

const ICONS = { branch: GitBranchIcon, server: CloudIcon, tag: TagIcon }

function Name({ tag, t }: { tag: Tag; t: GitWords }) {
  const Icon = tag.is === "head" ? undefined : ICONS[tag.is]
  return (
    <span
      data-name={tag.key}
      className={cn(
        "inline-flex h-6 min-w-0 shrink-0 items-center gap-1 rounded-full px-2 font-mono text-[0.75rem] font-medium",
        tag.here
          ? "bg-foreground text-background"
          : tag.is === "server"
            ? "bg-muted text-foreground/75 ring-1 ring-foreground/10"
            : "bg-background text-foreground ring-1 ring-foreground/30"
      )}
    >
      {Icon && <Icon className="size-3 shrink-0" aria-hidden="true" />}
      <span className="max-w-24 truncate @md:max-w-40">{tag.name}</span>
      {tag.here && <span className="sr-only">, {t.here}</span>}
    </span>
  )
}

function Commits({
  graph,
  rows,
  t,
  label,
}: {
  graph: Graph
  // Room to keep, so nothing under it moves while the learner works.
  rows: number
  t: GitWords
  label: string
}) {
  const { dots, lines, more } = graph
  const at = new Map(dots.map((d) => [d.id, d]))
  const place = (id: string) => {
    const { lane, row } = at.get(id)!
    return { x: xOf(lane), y: yOf(row) }
  }
  const list = useRef<HTMLOListElement>(null)
  // Where every commit and every name was before this render.
  const was = useRef<{
    rows: Map<string, number>
    names: Map<string, { row: number; left: number }>
  }>(undefined)
  useLayoutEffect(() => {
    const before = was.current
    const now = {
      rows: new Map(dots.map((d) => [d.id, d.row])),
      names: new Map<string, { row: number; left: number }>(),
    }
    const unit = parseFloat(getComputedStyle(document.documentElement).fontSize)
    list.current?.querySelectorAll<HTMLElement>("[data-name]").forEach((el) => {
      const id = el.closest<HTMLElement>("[data-commit]")!.dataset.commit!
      const row = now.rows.get(id)!
      const key = el.dataset.name!
      now.names.set(key, { row, left: el.offsetLeft })
      const old = before?.names.get(key)
      if (!before || reduceMotion()) return
      if (!old) {
        el.animate(
          [
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1 },
          ],
          { duration: 200, easing: EASE }
        )
        return
      }
      // Its commit may be sliding too, so only the rest is left to do.
      const dy = old.row - (before.rows.get(id) ?? row)
      const dx = old.left - el.offsetLeft
      if (!dy && Math.abs(dx) < 1) return
      el.animate(
        [
          { translate: `${dx}px ${(dy * ROW * unit) / 16}px` },
          { translate: "0 0" },
        ],
        { duration: SLIDE, easing: EASE }
      )
    })
    was.current = now
  }, [dots])

  const width = LANE * Math.max(graph.lanes, 1)
  const height = ROW * Math.max(rows, dots.length, 1)
  if (!dots.length)
    return (
      <p
        className="flex items-center text-[0.8125rem] text-muted-foreground"
        style={{ height: rem(height) }}
      >
        {t.noCommits}
      </p>
    )
  return (
    <>
      <div className="relative" style={{ height: rem(height) }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="absolute top-0 left-0 overflow-visible"
          style={{ width: rem(width), height: rem(height) }}
          aria-hidden="true"
        >
          {lines.map(({ from, to, lost }) => {
            const [a, b] = [place(from), place(to)]
            const lane = Math.max(at.get(from)!.lane, at.get(to)!.lane)
            return (
              <path
                key={`${from}${to}`}
                d={pathOf(a, b)}
                fill="none"
                stroke={lost ? "currentColor" : colorOf(lane)}
                strokeWidth={2.25}
                strokeDasharray={lost ? "3 4" : undefined}
                className={cn(lost && "text-muted-foreground/60")}
                style={slide("d")}
              />
            )
          })}
          {dots.map((d) => {
            const { x, y } = place(d.id)
            const here = d.tags.some((tag) => tag.here)
            return (
              <g
                key={d.id}
                style={{
                  translate: `${x}px ${y}px`,
                  ...slide("translate"),
                }}
              >
                <circle
                  r={here ? 6.5 : 5}
                  fill={d.lost ? "var(--background)" : colorOf(d.lane)}
                  stroke={d.lost ? "currentColor" : "var(--background)"}
                  strokeWidth={2}
                  strokeDasharray={d.lost ? "2.5 2.5" : undefined}
                  className={cn(d.lost && "text-muted-foreground")}
                />
              </g>
            )
          })}
        </svg>
        <ol ref={list} aria-label={label} className="contents">
          {dots.map((d) => (
            <li
              key={d.id}
              data-commit={d.id}
              className="absolute inset-x-0 top-0 flex items-center gap-2 text-[0.8125rem]"
              style={{
                height: rem(ROW),
                paddingLeft: rem(width + 6),
                translate: `0 ${rem(ROW * d.row)}`,
                ...slide("translate"),
              }}
            >
              <span className="hidden shrink-0 font-mono text-xs text-muted-foreground @md:inline">
                {d.short}
              </span>
              <span
                className={cn(
                  "min-w-0 flex-1 truncate",
                  d.lost && "text-muted-foreground"
                )}
              >
                {d.title}
                {d.by && (
                  <span className="text-muted-foreground"> {t.by(d.by)}</span>
                )}
                {d.lost && <span className="sr-only">. {t.lost}</span>}
              </span>
              {d.tags.map((tag) => (
                <Name key={tag.key} tag={tag} t={t} />
              ))}
            </li>
          ))}
        </ol>
      </div>
      {more > 0 && (
        <p className="pb-1 text-xs text-muted-foreground">{t.more(more)}</p>
      )}
    </>
  )
}

// --- Files ---

// Paper stays paper on a dark page.
const PAPER: Record<string, string> = {
  A: "oklch(0.982 0.002 250)",
  B: "oklch(0.93 0.09 95)",
  C: "oklch(0.9 0.06 235)",
  D: "oklch(0.92 0.06 350)",
}

// A sheet of paper with a letter: the same letter is the same text. It comes in from the
// place it was copied from.
function Paper({
  letter,
  from,
  t,
}: {
  letter?: string
  from: number
  t: GitWords
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const was = useRef(letter)
  useLayoutEffect(() => {
    if (was.current === letter) return
    was.current = letter
    if (!letter || reduceMotion()) return
    ref.current?.animate(
      [
        { translate: `${from * 100}% 0`, opacity: 0.2 },
        { translate: "0 0", opacity: 1 },
      ],
      { duration: 380, easing: EASE }
    )
  }, [letter, from])
  return (
    <span
      ref={ref}
      className={cn(
        "mx-auto grid h-6 w-5 place-items-center rounded-[3px] font-mono text-[0.6875rem] font-semibold",
        letter
          ? "text-[oklch(0.3_0.02_250)] ring-1 ring-foreground/30"
          : "border border-dashed border-foreground/20"
      )}
      style={letter ? { background: PAPER[letter] ?? PAPER.D } : undefined}
    >
      <span aria-hidden="true">{letter}</span>
      <span className="sr-only">{letter ? t.sheet(letter) : t.nothing}</span>
    </span>
  )
}

export function stateOf(f: FileRow): keyof GitWords["states"] {
  if (f.is) return f.is
  if (f.saved === undefined && f.staged === undefined) return "fresh"
  if (f.folder === undefined) return "gone"
  const inStage = f.staged !== f.saved
  const inFolder = f.folder !== f.staged
  if (f.staged === undefined) return "gone"
  return inStage
    ? inFolder
      ? "both"
      : "staged"
    : inFolder
      ? "changed"
      : "same"
}

const GRID =
  "grid grid-cols-[minmax(0,1fr)_repeat(3,3.125rem)] items-center gap-x-0.5 @md:grid-cols-[minmax(0,1fr)_repeat(3,3.5rem)]"

function Files({
  files,
  rows,
  open,
  onOpen,
  inside,
  t,
}: {
  files: FileRow[]
  rows: number
  open?: string
  // Leaves the names alone when there's nothing to open.
  onOpen?: (path?: string) => void
  // Under the one that's open.
  inside?: (file: FileRow) => ReactNode
  t: GitWords
}) {
  return (
    <div
      className="border-t border-foreground/10 px-3 pt-2 pb-2.5"
      style={{ minHeight: rem(38 + 36 * Math.max(rows, 1)) }}
    >
      <div className={cn(GRID, "h-5 text-[0.6875rem] text-muted-foreground")}>
        <span className="font-medium">{t.files}</span>
        {(["saved", "staged", "folder"] as const).map((place) => (
          <span key={place} className="text-center" aria-hidden="true">
            {t.places[place]}
          </span>
        ))}
      </div>
      {!files.length && (
        <p className="pt-1.5 text-[0.8125rem] text-muted-foreground">
          {t.noFiles}
        </p>
      )}
      <ul>
        {files.map((f) => {
          const state = stateOf(f)
          const isOpen = open === f.path
          const name = (
            <span className="flex min-w-0 flex-1 flex-col overflow-hidden leading-tight @md:flex-row @md:items-baseline @md:gap-x-2">
              <span
                className={cn(
                  "truncate font-mono text-[0.8125rem]",
                  state === "ignored" && "text-muted-foreground"
                )}
              >
                {f.path}
              </span>
              {state !== "same" && (
                <span
                  className={cn(
                    "shrink-0 text-[0.6875rem] text-muted-foreground",
                    state === "clash" && "font-medium text-bad"
                  )}
                >
                  {t.states[state]}
                </span>
              )}
            </span>
          )
          return (
            <Fragment key={f.path}>
              <li className={cn(GRID, "min-h-9")}>
                {onOpen ? (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => onOpen(isOpen ? undefined : f.path)}
                    className="-ml-1 flex h-9 min-w-0 items-center gap-1 rounded-md px-1 text-left outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ok/50"
                  >
                    <ChevronRightIcon
                      className={cn(
                        "size-3.5 shrink-0 text-muted-foreground transition-transform",
                        isOpen && "rotate-90"
                      )}
                      aria-hidden="true"
                    />
                    {name}
                  </button>
                ) : (
                  <span className="flex h-9 min-w-0 items-center">{name}</span>
                )}
                <Place t={t} is="saved" f={f} from={2} />
                <Place
                  t={t}
                  is="staged"
                  f={f}
                  from={f.staged === f.folder ? 2 : -2}
                />
                <Place
                  t={t}
                  is="folder"
                  f={f}
                  from={f.staged === f.folder ? -2 : 0}
                />
              </li>
              {isOpen && inside && <li>{inside(f)}</li>}
            </Fragment>
          )
        })}
      </ul>
    </div>
  )
}
const Place = ({
  f,
  is,
  from,
  t,
}: {
  f: FileRow
  is: "saved" | "staged" | "folder"
  from: number
  t: GitWords
}) => (
  <span>
    <span className="sr-only">{t.places[is]}: </span>
    {f.is === "clash" && is === "staged" ? (
      <TriangleAlertIcon
        className="mx-auto size-4 text-bad"
        aria-label={t.states.clash}
      />
    ) : (
      <Paper letter={f[is]} from={from} t={t} />
    )}
  </span>
)

// How much room a drawing takes, so it's there from the start.
export type Room = { commits: number; files: number; server: number }
export const roomOf = (...views: RepoView[]): Room => ({
  commits: Math.max(...views.map((v) => v.graph.dots.length)),
  files: Math.max(...views.map((v) => v.files.length)),
  server: Math.max(...views.map((v) => v.server?.dots.length ?? 0)),
})

export function RepoCard({
  view,
  see = ["graph", "files"],
  room = roomOf(view),
  open,
  onOpen,
  inside,
  className,
}: {
  view: RepoView
  see?: OnRepo["see"]
  room?: Room
  open?: string
  onOpen?: (path?: string) => void
  inside?: (file: FileRow) => ReactNode
  className?: string
}) {
  const t = useWords(words)
  const { graph, server, files, doing, stashed, isRepo, branch } = view
  const has = (part: "graph" | "files" | "server") => see.includes(part)
  return (
    <section
      aria-label={t.commits}
      className={cn(
        "@container min-w-0 overflow-hidden rounded-xl bg-background ring-1 ring-foreground/10",
        className
      )}
    >
      {has("graph") && (
        <div className="px-3 pt-2 pb-1.5">
          <div className="flex h-5 items-center gap-2 text-[0.6875rem] text-muted-foreground">
            <span className="shrink-0 font-medium">{t.commits}</span>
            {doing && (
              <span className="truncate font-medium text-bad">
                {t.doing[doing]}
              </span>
            )}
            {stashed > 0 && (
              <span className="ml-auto shrink-0">{t.stashed(stashed)}</span>
            )}
          </div>
          {isRepo ? (
            <Commits
              graph={graph}
              rows={room.commits}
              t={t}
              label={`${t.commits}${branch ? `, ${branch}` : ""}`}
            />
          ) : (
            <p
              className="flex items-center text-[0.8125rem] text-muted-foreground"
              style={{ height: rem(ROW * Math.max(room.commits, 1)) }}
            >
              {t.noRepo}
            </p>
          )}
        </div>
      )}
      {has("server") && server && (
        <div className="border-t border-foreground/10 bg-muted/50 px-3 pt-2 pb-1.5">
          <div className="flex h-5 items-center gap-1.5 text-[0.6875rem] font-medium text-muted-foreground">
            <CloudIcon className="size-3.5" aria-hidden="true" />
            {t.onServer}
          </div>
          <Commits graph={server} rows={room.server} t={t} label={t.onServer} />
        </div>
      )}
      {has("files") && (
        <Files
          files={files}
          rows={room.files}
          open={open}
          onOpen={onOpen}
          inside={inside}
          t={t}
        />
      )}
    </section>
  )
}

// The project of a step that only looks at it.
export const RepoFigure = ({ view, see }: Pick<OnRepo, "view" | "see">) =>
  view ? <RepoCard view={view} see={see} /> : null
