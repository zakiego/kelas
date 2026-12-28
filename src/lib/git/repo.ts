import { alike } from "./diff"
import { bytesOf, nameOf } from "./sha1"

// What Git keeps: commits, names that point at them, the staging area and the files. All
// of it is plain data in the browser tab. Nothing is ever run or sent.

export type Files = Map<string, string>
export type Person = { name: string; email: string }
export type Signed = Person & { at: number }
export type Commit = {
  id: string
  tree: string
  parents: string[]
  author: Signed
  committer: Signed
  message: string
  files: Files
}
// An annotated tag has a name and a message of its own.
export type Tag = { id: string; to: string; by: Signed; message: string }
export type Move = { from: string; to: string; what: string }
// A file both sides changed. A side without a text doesn't have the file.
export type Clash = { base?: string; ours?: string; theirs?: string }

// What Git is in the middle of.
export type Doing =
  | { is: "merge"; id: string; message: string; torn: string[] }
  | {
      is: "pick" | "revert"
      id: string
      message: string
      // The files that clashed, for the message.
      torn: string[]
      author?: Signed
      left: string[]
      // Where it started, for --abort.
      start: string
    }
  | {
      is: "rebase"
      // The branch, or nothing on a loose commit.
      branch?: string
      start: string
      onto: string
      done: string[]
      left: string[]
      id: string
    }

export type Repo = {
  bare?: true
  // The full name of a branch, or a commit when no branch is checked out.
  head: { ref: string } | { id: string }
  refs: Map<string, string>
  commits: Map<string, Commit>
  tags: Map<string, Tag>
  index: Files
  clashes: Map<string, Clash>
  // By the full name of a ref, or HEAD. The newest comes first.
  moves: Map<string, Move[]>
  config: Map<string, string>
  doing?: Doing
  // ORIG_HEAD, from before the last big step.
  before?: string
}
// A folder on the learner's computer, or one on a server.
export type Folder = { files: Files; dirs: Set<string>; repo?: Repo }

export type World = {
  // The name of a folder, or nothing in the home folder.
  at: string
  folders: Map<string, Folder>
  // Where the addresses of servers start.
  server: string
  // Seconds. Every command takes a minute, so a commit always gets the same name.
  now: number
}

export const HOME = "/home/you"
export const SERVER = "https://git.example/"
// Monday 2 March 2026, 9 in the morning in Jakarta.
const START = 1772416800
export const NO_ID = "0".repeat(40)

export const newWorld = (server = SERVER): World => ({
  server,
  at: "",
  folders: new Map([["", { files: new Map(), dirs: new Set() }]]),
  now: START,
})
export const newRepo = (): Repo => ({
  head: { ref: "refs/heads/main" },
  refs: new Map(),
  commits: new Map(),
  tags: new Map(),
  index: new Map(),
  clashes: new Map(),
  moves: new Map(),
  config: new Map(),
})

// A copy that can change without changing this one. Commits never change, so they're shared,
// and a long session stays quick.
export function copyWorld(world: World): World {
  const copyRepo = (repo: Repo): Repo => ({
    ...repo,
    refs: new Map(repo.refs),
    commits: new Map(repo.commits),
    tags: new Map(repo.tags),
    index: new Map(repo.index),
    clashes: new Map(repo.clashes),
    moves: new Map([...repo.moves].map(([ref, all]) => [ref, [...all]])),
    config: new Map(repo.config),
  })
  return {
    ...world,
    folders: new Map(
      [...world.folders].map(([name, { files, dirs, repo }]) => [
        name,
        {
          files: new Map(files),
          dirs: new Set(dirs),
          ...(repo && { repo: copyRepo(repo) }),
        },
      ])
    ),
  }
}

export const short = (id: string) => id.slice(0, 7)
export const titleOf = (c: { message: string }) =>
  c.message.split("\n\n")[0].split("\n").join(" ")
export const branchOf = (repo: Repo) =>
  "ref" in repo.head ? repo.head.ref.slice("refs/heads/".length) : undefined
export const headOf = (repo: Repo) =>
  "ref" in repo.head ? repo.refs.get(repo.head.ref) : repo.head.id
export const commitAt = (repo: Repo, id?: string) =>
  id === undefined ? undefined : repo.commits.get(id)
export const filesAt = (repo: Repo, id?: string): Files =>
  commitAt(repo, id)?.files ?? new Map()

// --- Names of things ---

const blobs = new Map<string, string>()
export function blobOf(text: string) {
  const had = blobs.get(text)
  if (had) return had
  const id = nameOf("blob", bytesOf(text))
  blobs.set(text, id)
  return id
}

export function treeOf(files: Files): string {
  const inside = new Map<string, Files>()
  const entries: { mode: string; name: string; id: string }[] = []
  for (const [path, text] of files) {
    const cut = path.indexOf("/")
    if (cut < 0) entries.push({ mode: "100644", name: path, id: blobOf(text) })
    else {
      const dir = path.slice(0, cut)
      if (!inside.has(dir)) inside.set(dir, new Map())
      inside.get(dir)!.set(path.slice(cut + 1), text)
    }
  }
  for (const [name, all] of inside)
    entries.push({ mode: "40000", name, id: treeOf(all) })
  // Git sorts a folder as if its name ends with a slash.
  const key = (e: (typeof entries)[number]) =>
    e.mode === "40000" ? `${e.name}/` : e.name
  entries.sort((a, b) => (key(a) < key(b) ? -1 : 1))
  const parts = entries.map(({ mode, name, id }) => [
    ...bytesOf(`${mode} ${name}\0`),
    ...id.match(/../g)!.map((h) => parseInt(h, 16)),
  ])
  return nameOf("tree", Uint8Array.from(parts.flat()))
}

const signed = ({ name, email, at }: Signed) => `${name} <${email}> ${at} +0700`

export function makeCommit(
  repo: Repo,
  made: Omit<Commit, "id" | "tree">,
  // Git ends every message with a line break, but not the ones it makes for a stash.
  end = "\n"
): Commit {
  const files: Files = new Map(
    [...made.files].sort(([a], [b]) => (a < b ? -1 : 1))
  )
  const tree = treeOf(files)
  const text = [
    `tree ${tree}`,
    ...made.parents.map((p) => `parent ${p}`),
    `author ${signed(made.author)}`,
    `committer ${signed(made.committer)}`,
    "",
    `${made.message}${end}`,
  ].join("\n")
  const commit = { ...made, files, tree, id: nameOf("commit", bytesOf(text)) }
  repo.commits.set(commit.id, commit)
  return commit
}

export function makeTag(repo: Repo, name: string, tag: Omit<Tag, "id">) {
  const text = `object ${tag.to}\ntype commit\ntag ${name}\ntagger ${signed(tag.by)}\n\n${tag.message}\n`
  const made = { ...tag, id: nameOf("tag", bytesOf(text)) }
  repo.tags.set(made.id, made)
  return made
}

// --- Moving names ---

// The commit a ref points at. An annotated tag stands in between.
export const target = (repo: Repo, id?: string) =>
  id === undefined ? undefined : (repo.tags.get(id)?.to ?? id)

export function noteMove(repo: Repo, ref: string, move: Move) {
  if (repo.bare) return
  if (!repo.moves.has(ref)) repo.moves.set(ref, [])
  repo.moves
    .get(ref)!
    .unshift({ ...move, what: move.what.replace(/\s+/g, " ").trimEnd() })
}

export function setRef(repo: Repo, ref: string, to: string, what: string) {
  const from = repo.refs.get(ref) ?? NO_ID
  repo.refs.set(ref, to)
  // The server's main branch has a second name here, like origin/HEAD.
  const [, remote] = /^refs\/remotes\/([^/]+)\//.exec(ref) ?? []
  if (remote && repo.config.get(`remote.${remote}.main`) === ref)
    repo.refs.set(`refs/remotes/${remote}/HEAD`, to)
  if (ref.startsWith("refs/tags/") || from === to) return
  noteMove(repo, ref, { from, to, what })
}

// Moves where you are: the branch you're on, or only HEAD on a loose commit.
export function moveHead(repo: Repo, to: string, what: string) {
  const from = headOf(repo) ?? NO_ID
  if ("ref" in repo.head) setRef(repo, repo.head.ref, to, what)
  else repo.head = { id: to }
  noteMove(repo, "HEAD", { from, to, what })
}

// --- History ---

export function reachable(repo: Repo, ...from: (string | undefined)[]) {
  const seen = new Set<string>()
  const todo = from.filter((id) => id !== undefined)
  while (todo.length) {
    const id = todo.pop()!
    if (seen.has(id) || !repo.commits.has(id)) continue
    seen.add(id)
    todo.push(...repo.commits.get(id)!.parents)
  }
  return seen
}

export const isIn = (repo: Repo, id: string, of?: string) =>
  reachable(repo, of).has(id)

// Newest first, and a commit only after everything that was built on it was looked at.
export function history(repo: Repo, from: string[], without: string[] = []) {
  const skip = reachable(repo, ...without)
  const seen = new Set<string>()
  const queue: Commit[] = []
  const add = (id: string) => {
    if (seen.has(id) || skip.has(id)) return
    seen.add(id)
    const c = repo.commits.get(id)
    if (!c) return
    const at = queue.findIndex((q) => q.committer.at < c.committer.at)
    queue.splice(at < 0 ? queue.length : at, 0, c)
  }
  from.forEach(add)
  const out: Commit[] = []
  while (queue.length) {
    const c = queue.shift()!
    out.push(c)
    c.parents.forEach(add)
  }
  return out
}

// The same commits, but every line of work stays together. That's how --graph has them.
export function inLines(commits: Commit[]) {
  const mine = new Map(commits.map((c) => [c.id, c]))
  const waits = new Map(commits.map((c) => [c.id, 0]))
  for (const c of commits)
    for (const p of c.parents) if (waits.has(p)) waits.set(p, waits.get(p)! + 1)
  const ready = commits.filter((c) => !waits.get(c.id)).reverse()
  const out: Commit[] = []
  while (ready.length) {
    const c = ready.pop()!
    out.push(c)
    for (const p of c.parents) {
      if (!waits.has(p)) continue
      waits.set(p, waits.get(p)! - 1)
      if (!waits.get(p)) ready.push(mine.get(p)!)
    }
  }
  return out
}

// Where two lines of history split. More than one when they were joined both ways.
export function basesOf(repo: Repo, a: string, b: string) {
  const both = [...reachable(repo, a)].filter((id) => isIn(repo, id, b))
  const older = new Set<string>()
  for (const id of both)
    for (const p of reachable(repo, ...repo.commits.get(id)!.parents))
      older.add(p)
  return both.filter((id) => !older.has(id))
}

// --- What differs ---

export type Delta = {
  path: string
  // Its old name, when it was renamed.
  was?: string
  like?: number
  from?: string
  to?: string
}

export function deltas(from: Files, to: Files, renames = true): Delta[] {
  const all = [...new Set([...from.keys(), ...to.keys()])].sort((a, b) =>
    a < b ? -1 : 1
  )
  const out: Delta[] = all.flatMap((path) =>
    from.get(path) === to.get(path)
      ? []
      : [{ path, from: from.get(path), to: to.get(path) }]
  )
  if (!renames) return out
  const gone = out.filter((d) => d.to === undefined && d.from)
  const came = out.filter((d) => d.from === undefined && d.to)
  const base = (p: string) => p.slice(p.lastIndexOf("/") + 1)
  const pairs = came
    .flatMap((c) =>
      gone.map((g) => ({
        c,
        g,
        like: alike(g.from!, c.to!),
        same: base(c.path) === base(g.path),
      }))
    )
    .filter((p) => p.like >= 50)
    .sort((a, b) => b.like - a.like || Number(b.same) - Number(a.same))
  const used = new Set<Delta>()
  for (const { c, g, like } of pairs) {
    if (used.has(c) || used.has(g)) continue
    used.add(c).add(g)
    Object.assign(c, { was: g.path, like, from: g.from })
  }
  return out.filter((d) => !(used.has(d) && d.to === undefined))
}

// --- Settings ---

export const personOf = (repo: Repo): Person => ({
  name: repo.config.get("user.name") ?? "You",
  email: repo.config.get("user.email") ?? "you@kelas.example",
})

// The branch on the server that a branch goes with, like "origin/main".
export function upstreamOf(repo: Repo, branch?: string) {
  const remote = repo.config.get(`branch.${branch}.remote`)
  const merge = repo.config.get(`branch.${branch}.merge`)
  if (!branch || !remote || !merge) return
  const name = merge.slice("refs/heads/".length)
  return { remote, name, ref: `refs/remotes/${remote}/${name}` }
}

// How a ref is written: without refs/heads/ and the like.
export const plainRef = (ref: string) =>
  ref.replace(/^refs\/(?:heads|tags|remotes)\//, "")
