import { patch, statusLines } from "./inspect"
import { joinFiles } from "./join"
import {
  branchOf,
  commitAt,
  deltas,
  filesAt,
  headOf,
  makeCommit,
  moveHead,
  NO_ID,
  short,
  titleOf,
  type Commit,
  type Files,
  type Move,
  type Repo,
} from "./repo"
import {
  cant,
  fail,
  force,
  isDirty,
  loose,
  options,
  refuse,
  signer,
  stat,
  unstaged,
  type Ctx,
} from "./tools"

// stash: unsaved work on a pile, to take back later. Each one is a commit that no
// branch leads to.

const NAME = "refs/stash"
const pile = (repo: Repo): Move[] => repo.moves.get(NAME) ?? []
function keep(repo: Repo, all: Move[]) {
  if (!all.length) {
    repo.refs.delete(NAME)
    repo.moves.delete(NAME)
    return
  }
  repo.moves.set(NAME, all)
  repo.refs.set(NAME, all[0].to)
}

// The files Git knows, the way they are in the folder.
const folderFiles = ({ repo, folder }: Ctx): Files =>
  new Map(
    [...repo.index.keys()].flatMap((p) =>
      folder.files.has(p) ? [[p, folder.files.get(p)!] as const] : []
    )
  )

function push(ctx: Ctx, args: string[]) {
  const { repo, folder, say } = ctx
  const o = options("stash", args, ["-m= --message=", "-u --include-untracked"])
  if (o.rest.length || o.paths?.length) cant("stashPaths")
  const head = commitAt(repo, headOf(repo))
  if (!head) return fail(1, "You do not have the initial commit yet")
  if (repo.clashes.size)
    fail(
      1,
      ...[...repo.clashes.keys()].sort().map((p) => `${p}: needs merge`),
      "error: could not write index"
    )
  const deep = o.on.has("include-untracked")
  const fresh = deep ? loose(ctx) : []
  if (!isDirty(ctx) && !fresh.length) return say("No local changes to save")
  const me = signer(ctx)
  const branch = branchOf(repo) ?? "(no branch)"
  const at = `${branch}: ${short(head.id)} ${titleOf(head)}`
  const make = (
    message: string,
    parents: string[],
    files: Files,
    end?: string
  ) =>
    makeCommit(
      repo,
      { author: me, committer: me, message, parents, files },
      end
    ).id
  const index = make(`index on ${at}`, [head.id], repo.index)
  const others = deep
    ? [
        make(
          `untracked files on ${at}`,
          [],
          new Map(fresh.map((p) => [p, folder.files.get(p)!]))
        ),
      ]
    : []
  const said = o.get("message")
  const message = said === undefined ? `WIP on ${at}` : `On ${branch}: ${said}`
  const to = make(message, [head.id, index, ...others], folderFiles(ctx), "")
  const from = pile(repo).at(0)?.to ?? NO_ID
  keep(repo, [{ from, to, what: message }, ...pile(repo)])
  for (const p of fresh) folder.files.delete(p)
  force(ctx, head.files)
  moveHead(repo, head.id, "reset: moving to HEAD")
  if (repo.doing?.is !== "rebase") repo.doing = undefined
  say(`Saved working directory and index state ${message}`)
}

// Takes one back on top of what's here now. Gives whether that worked.
function apply(ctx: Ctx, kept: Commit) {
  const { repo, folder, say } = ctx
  if (repo.clashes.size) cant("stashTorn")
  const base = filesAt(repo, kept.parents[0])
  const mine = new Map(repo.index)
  const result = joinFiles(base, mine, kept.files, [
    "Updated upstream",
    "Stashed changes",
  ])
  const next = new Map([...result.files, ...result.torn])
  const touched = deltas(mine, next, false).map((d) => d.path)
  const dirty = unstaged(ctx).map((d) => d.path)
  const blocked = touched.filter((p) => dirty.includes(p))
  const loosely = touched.filter((p) => !mine.has(p) && folder.files.has(p))
  if (blocked.length || loosely.length) {
    say(
      ...refuse(
        { changed: blocked, edited: [], untracked: loosely },
        "merge",
        "merge"
      ),
      ...statusLines(ctx)
    )
    return false
  }
  say(...result.said)
  // Only files Git didn't know yet.
  if (!deltas(base, kept.files, false).length) say("Already up to date.")
  for (const p of touched) {
    const text = next.get(p)
    if (text === undefined) folder.files.delete(p)
    else folder.files.set(p, text)
    // A file that's new stays staged, or Git wouldn't know it anymore.
    if (text !== undefined && !mine.has(p)) repo.index.set(p, text)
  }
  const others = kept.parents.at(2)
  if (others) {
    const files = filesAt(repo, others)
    const inWay = [...files.keys()].filter((p) => folder.files.has(p))
    if (inWay.length) {
      say(
        ...inWay.map((p) => `${p} already exists, no checkout`),
        "error: could not restore untracked files from stash",
        ...statusLines(ctx)
      )
      return false
    }
    for (const [p, text] of files) folder.files.set(p, text)
  }
  if (result.clashes.size) {
    // What did fit is staged when something else doesn't.
    for (const p of touched) {
      const text = result.files.get(p)
      if (text !== undefined) repo.index.set(p, text)
      else if (!result.clashes.has(p)) repo.index.delete(p)
    }
    for (const [p, clash] of result.clashes) {
      repo.index.delete(p)
      repo.clashes.set(p, clash)
    }
  }
  say(...statusLines(ctx))
  return !result.clashes.size
}

export function stash(ctx: Ctx, args: string[]) {
  const { repo, say } = ctx
  const [verb, ...rest] =
    !args.length || args[0].startsWith("-") ? ["push", ...args] : args
  if (verb === "push") return push(ctx, rest)
  if (verb === "list")
    return say(...pile(repo).map((m, i) => `stash@{${i}}: ${m.what}`))
  if (verb === "clear") return keep(repo, [])
  if (!["pop", "apply", "drop", "show"].includes(verb)) cant("stashOther")
  const o = options("stash", rest, ["-p --patch"])
  if (o.on.has("patch") && verb !== "show") cant("stashOther")
  if (!pile(repo).length) fail(1, "No stash entries found.")
  const named = o.rest.at(0)
  const number = /^(?:stash@\{)?(\d+)\}?$/.exec(named ?? "0")?.[1]
  if (number === undefined)
    return fail(1, `error: '${named}' is not a stash reference`)
  const n = Number(number)
  const move = pile(repo).at(n)
  if (!move) return cant("stashNumber")
  const kept = commitAt(repo, move.to)!
  if (verb === "show") {
    const all = deltas(filesAt(repo, kept.parents[0]), kept.files)
    return say(...(o.on.has("patch") ? all.flatMap(patch) : stat(all)))
  }
  if (verb !== "drop" && !apply(ctx, kept)) {
    if (verb === "pop")
      say("The stash entry is kept in case you need it again.")
    fail(1)
  }
  if (verb === "apply") return
  keep(
    repo,
    pile(repo).filter((_, i) => i !== n)
  )
  say(
    `Dropped ${named === undefined ? "refs/stash@{0}" : `stash@{${n}}`} (${kept.id})`
  )
}
