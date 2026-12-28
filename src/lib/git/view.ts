import {
  branchOf,
  commitAt,
  deltas,
  filesAt,
  headOf,
  history,
  plainRef,
  reachable,
  short,
  target,
  titleOf,
  type Commit,
  type Folder,
  type Repo,
  type World,
} from "./repo"
import { ignoring } from "./tools"

// What the drawing next to the terminal shows. It's plain data, so a step that only
// looks at a project gets it from the build and needs no Git in the browser.

export type Tag = {
  // Unique, so a name slides to its new commit instead of blinking.
  key: string
  name: string
  is: "branch" | "server" | "tag" | "head"
  // The branch you're on.
  here?: true
}
export type Dot = {
  id: string
  short: string
  title: string
  // Only when somebody else made it.
  by?: string
  row: number
  lane: number
  // No name leads to it anymore, but Git still has it.
  lost?: true
  tags: Tag[]
}
export type Line = { from: string; to: string; lost?: true }

// The three places a file is in. The same letter means the same text.
export type Sheet = string | undefined
export type FileRow = {
  path: string
  saved: Sheet
  staged: Sheet
  folder: Sheet
  is?: "clash" | "ignored"
  text?: string
}
export type Graph = { dots: Dot[]; lines: Line[]; lanes: number; more: number }
export type RepoView = {
  // The name of the folder, and of the branch.
  at: string
  branch?: string
  isRepo: boolean
  doing?: "merge" | "pick" | "revert" | "rebase"
  graph: Graph
  files: FileRow[]
  stashed: number
  server?: Graph
}

const MOST_ROWS = 14
const MOST_LOST = 4

function tagsOf(repo: Repo) {
  const out = new Map<string, Tag[]>()
  const put = (id: string | undefined, tag: Tag) => {
    if (id) out.set(id, [...(out.get(id) ?? []), tag])
  }
  const here = branchOf(repo)
  if (here === undefined)
    put(headOf(repo), { key: "HEAD", name: "HEAD", is: "head", here: true })
  const refs = [...repo.refs.keys()].sort()
  const order = (r: string) =>
    r === `refs/heads/${here}` && !repo.bare
      ? 0
      : r.startsWith("refs/heads/")
        ? 1
        : r.startsWith("refs/remotes/")
          ? 2
          : 3
  for (const ref of refs.sort((a, b) => order(a) - order(b))) {
    if (ref === "refs/stash" || ref.endsWith("/HEAD")) continue
    const name = plainRef(ref)
    put(target(repo, repo.refs.get(ref)), {
      key: ref,
      name,
      is: ref.startsWith("refs/heads/")
        ? "branch"
        : ref.startsWith("refs/tags/")
          ? "tag"
          : "server",
      ...(name === here && ref.startsWith("refs/heads/") && !repo.bare
        ? { here: true as const }
        : {}),
    })
  }
  return out
}

// Commits that were yours and that nothing leads to now. Not the ones a stash is made of.
function lostOf(repo: Repo, kept: Set<string>) {
  const was = (repo.moves.get("HEAD") ?? []).map((m) => m.to)
  const all = history(
    repo,
    was.filter((id) => repo.commits.has(id) && !kept.has(id))
  ).filter((c) => !kept.has(c.id))
  return all.slice(0, MOST_LOST)
}

export function graphOf(repo: Repo): Graph {
  const refs = [...repo.refs].filter(([ref]) => ref !== "refs/stash")
  const tips = [
    headOf(repo),
    ...refs.map(([, id]) => target(repo, id)),
    repo.doing?.is === "merge" ? repo.doing.id : undefined,
  ].filter((id) => id !== undefined)
  const kept = reachable(repo, ...tips)
  const lost = lostOf(repo, kept)
  const isLost = new Set(lost.map((c) => c.id))
  const all = history(repo, [...tips, ...lost.map((c) => c.id)]).filter(
    (c) => kept.has(c.id) || isLost.has(c.id)
  )
  const shown = all.slice(0, MOST_ROWS)
  const row = new Map(shown.map((c, i) => [c.id, i]))
  const { lanes, count } = lanesOf(repo, shown, row, isLost)
  const tags = tagsOf(repo)
  const me = repo.config.get("user.name") ?? "You"
  return {
    dots: shown.map((c) => ({
      id: c.id,
      short: short(c.id),
      title: titleOf(c),
      ...(!repo.bare && c.author.name === me ? {} : { by: c.author.name }),
      row: row.get(c.id)!,
      lane: lanes.get(c.id)!,
      ...(isLost.has(c.id) ? { lost: true as const } : {}),
      tags: tags.get(c.id) ?? [],
    })),
    lines: shown.flatMap((c) =>
      c.parents
        .filter((p) => row.has(p))
        .map((to) => ({
          from: c.id,
          to,
          ...(isLost.has(c.id) ? { lost: true as const } : {}),
        }))
    ),
    lanes: count,
    more: all.length - shown.length,
  }
}

// Which column every commit is in. The main branch keeps the first one, and every other
// line of work gets the nearest one that's free as long as it lasts.
function lanesOf(
  repo: Repo,
  shown: Commit[],
  row: Map<string, number>,
  lost: Set<string>
) {
  const lanes = new Map<string, number>()
  const busy: { lane: number; from: number; to: number }[] = []
  const main = repo.refs.get("refs/heads/main") ?? headOf(repo)
  const server = repo.refs.get("refs/remotes/origin/main")
  const starts = [
    main,
    server,
    ...shown.filter((c) => !lost.has(c.id)).map((c) => c.id),
    ...shown.map((c) => c.id),
  ]
  for (const start of starts) {
    if (start === undefined || !row.has(start) || lanes.has(start)) continue
    const line: string[] = []
    let at: string | undefined = start
    while (at !== undefined && row.has(at) && !lanes.has(at)) {
      line.push(at)
      at = commitAt(repo, at)?.parents.at(0)
    }
    // From the merge that takes it in, down to where it began.
    const into = shown.filter((c) => c.parents.slice(1).includes(line[0]))
    const from = Math.min(row.get(line[0])!, ...into.map((c) => row.get(c.id)!))
    const to =
      at !== undefined && row.has(at) ? row.get(at)! : row.get(line.at(-1)!)!
    let lane = 0
    while (
      busy.some((b) => b.lane === lane && b.from < to && from < b.to) ||
      line.some((id) =>
        busy.some(
          (b) =>
            b.lane === lane && b.from <= row.get(id)! && row.get(id)! <= b.to
        )
      )
    )
      lane++
    busy.push({ lane, from, to: Math.max(to - 1, row.get(line.at(-1)!)!) })
    for (const id of line) lanes.set(id, lane)
  }
  return { lanes, count: Math.max(0, ...lanes.values()) + 1 }
}

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

function filesOf({ files, repo }: Folder): FileRow[] {
  const head = repo ? filesAt(repo, headOf(repo)) : new Map<string, string>()
  const index = repo?.index ?? new Map<string, string>()
  const ignored = ignoring(files)
  const paths = [
    ...new Set([
      ...head.keys(),
      ...index.keys(),
      ...files.keys(),
      ...(repo?.clashes.keys() ?? []),
    ]),
  ].sort()
  return paths.map((path) => {
    const texts = [head.get(path), index.get(path), files.get(path)]
    const kinds = [...new Set(texts.filter((t) => t !== undefined))]
    const [saved, staged, folder] = texts.map((t) =>
      t === undefined ? undefined : LETTERS[kinds.indexOf(t)]
    )
    const is = repo?.clashes.has(path)
      ? "clash"
      : repo && saved === undefined && staged === undefined && ignored(path)
        ? "ignored"
        : undefined
    return {
      path,
      saved,
      staged,
      folder,
      ...(is ? { is } : {}),
      text: files.get(path),
    }
  })
}

export function viewOf(world: World): RepoView {
  const folder = world.folders.get(world.at)!
  const { repo } = folder
  const url = repo?.config.get("remote.origin.url")
  const server = url === undefined ? undefined : world.folders.get(url)?.repo
  return {
    at: world.at,
    branch: repo && branchOf(repo),
    isRepo: !!repo,
    doing: repo?.doing?.is,
    graph: repo ? graphOf(repo) : { dots: [], lines: [], lanes: 1, more: 0 },
    files: world.at ? filesOf(folder) : [],
    stashed: repo?.moves.get("refs/stash")?.length ?? 0,
    server: server && graphOf(server),
  }
}

// Files that differ between two commits, for whoever reads the drawing.
export const changedBy = (repo: Repo, c: Commit) =>
  deltas(filesAt(repo, c.parents.at(0)), c.files, false).map((d) => d.path)
