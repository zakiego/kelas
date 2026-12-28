import {
  branchOf,
  commitAt,
  history,
  isIn,
  plainRef,
  target,
  titleOf,
  type Commit,
  type Folder,
  type Repo,
  type World,
} from "./repo"
import { find, staged, unstaged } from "./tools"
import { changedBy } from "./view"

// What a step can ask about the project once the learner is done: which commits there
// are, what's in them, and where the names point. Never which commands were typed, so
// every way that ends up right is right.

export type Save = {
  id: string
  title: string
  message: string
  by: string
  parents: string[]
  files: Record<string, string>
  // The files that are different from the commit before it.
  changed: string[]
}

export type RepoLook = {
  // The branch you're on, or nothing on a loose commit.
  branch?: string
  branches: string[]
  tags: string[]
  // Every commit a name leads to, newest first. Without a name it's where you are.
  log: (name?: string) => Save[]
  at: (name?: string) => Save | undefined
  // Whether a commit is in the history of a name.
  has: (name: string, id?: string) => boolean
  // The files in the folder and in the staging area.
  folder: Record<string, string>
  staged: Record<string, string>
  // Nothing changed since the last commit. New files don't count, like in Git.
  clean: boolean
  // In the middle of a merge, a rebase and so on.
  busy: boolean
  stashed: number
  isRepo: boolean
}

const plain = (files: Map<string, string>) => Object.fromEntries(files)
const save = (repo: Repo, c: Commit): Save => ({
  id: c.id,
  title: titleOf(c),
  message: c.message,
  by: c.author.name,
  parents: c.parents,
  files: plain(c.files),
  changed: changedBy(repo, c),
})

function quietly(repo: Repo, name: string) {
  try {
    return find(repo, name)
  } catch {
    return
  }
}

function lookAt(folder: Folder | undefined): RepoLook {
  const { files = new Map<string, string>(), repo } = folder ?? {}
  const idOf = (name = "HEAD") => (repo ? quietly(repo, name) : undefined)
  const names = (start: string) =>
    repo
      ? [...repo.refs.keys()].filter((r) => r.startsWith(start)).map(plainRef)
      : []
  return {
    branch: repo && branchOf(repo),
    branches: names("refs/heads/"),
    tags: names("refs/tags/"),
    log: (name) => {
      const id = idOf(name)
      return repo && id ? history(repo, [id]).map((c) => save(repo, c)) : []
    },
    at: (name) => {
      const c = repo && commitAt(repo, target(repo, idOf(name)))
      return c && save(repo, c)
    },
    has: (name, id) => !!repo && !!id && isIn(repo, id, idOf(name)),
    folder: plain(files),
    staged: plain(repo?.index ?? new Map()),
    clean:
      !!repo &&
      !!folder &&
      !repo.clashes.size &&
      !staged(repo).length &&
      !unstaged({ repo, folder }).length,
    busy: !!repo && (!!repo.doing || repo.clashes.size > 0),
    stashed: repo?.moves.get("refs/stash")?.length ?? 0,
    isRepo: !!repo,
  }
}

// Everything a check can use.
export type Outcome = RepoLook & {
  // The same project before the learner touched it, and the server then.
  start: RepoLook & { server: RepoLook }
  // What the others have.
  in: (folder: string) => RepoLook
  server: RepoLook
  // The world after the step's `next` commands, and whether each of them worked.
  next: { in: (folder: string) => RepoLook; server: RepoLook; worked: boolean }
}

const serverOf = (world: World) =>
  [...world.folders].find(([name]) => name.startsWith(world.server))?.[1]
const inside = (world: World) => ({
  in: (name: string) => lookAt(world.folders.get(name)),
  server: lookAt(serverOf(world)),
})

export function outcome(
  start: World,
  now: World,
  next: { world: World; worked: boolean }
): Outcome {
  // Someone who went to another folder is still graded on the project of the step.
  const here = start.at || now.at
  return {
    ...lookAt(now.folders.get(here)),
    start: {
      ...lookAt(start.folders.get(start.at)),
      server: lookAt(serverOf(start)),
    },
    ...inside(now),
    next: { ...inside(next.world), worked: next.worked },
  }
}
