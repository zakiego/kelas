import { sideOf, takeBack } from "./files"
import {
  branchOf,
  commitAt,
  filesAt,
  headOf,
  history,
  HOME,
  isIn,
  NO_ID,
  noteMove,
  plainRef,
  reachable,
  setRef,
  short,
  target,
  titleOf,
  upstreamOf,
  type Repo,
} from "./repo"
import { BAD_NAME } from "./save"
import {
  apart,
  cant,
  fail,
  fatal,
  find,
  findRef,
  mustFind,
  options,
  refuse,
  staged,
  switchFiles,
  tracking,
  unstaged,
  type Ctx,
} from "./tools"

// branch, switch and checkout: names for lines of work, and going from one to another.

const nameCheck = (name: string, repo?: Repo) => {
  // A name is a file for Git, so cakes/new can't be next to cakes.
  const near = [...(repo?.refs.keys() ?? [])]
    .filter((r) => r.startsWith("refs/heads/"))
    .map(plainRef)
  if (near.some((n) => name.startsWith(`${n}/`) || n.startsWith(`${name}/`)))
    cant("branchName")
  if (!name || name === "HEAD" || BAD_NAME.test(name))
    fail(
      128,
      `fatal: '${name}' is not a valid branch name`,
      "hint: See 'git help check-ref-format'",
      'hint: Disable this message with "git config set advice.refSyntax false"'
    )
}

// Where a new branch starts, and the branch on the server it goes with.
function startOf(repo: Repo, text: string | undefined) {
  const id = text === undefined ? headOf(repo) : find(repo, text)
  const ref = text === undefined ? undefined : findRef(repo, text)
  return { id, remote: ref?.startsWith("refs/remotes/") ? ref : undefined }
}

export function setUpstream(repo: Repo, branch: string, ref: string) {
  const [, remote, name] = /^refs\/remotes\/([^/]+)\/(.+)$/.exec(ref)!
  repo.config.set(`branch.${branch}.remote`, remote)
  repo.config.set(`branch.${branch}.merge`, `refs/heads/${name}`)
  return `branch '${branch}' set up to track '${remote}/${name}'.`
}
const SETTINGS = ["remote", "merge"]

export function branch(ctx: Ctx, args: string[]) {
  const { repo } = ctx
  const very = args.includes("-vv")
  const wanted = very ? [...args.filter((a) => a !== "-vv"), "-v"] : args
  const o = options("branch", wanted, [
    "-d --delete",
    "-D",
    "-m --move",
    "-M",
    "-a --all",
    "-r --remotes",
    "-v --verbose",
    "-f --force",
    "--show-current",
    "-l --list",
    "--merged",
    "--no-merged",
    "-u= --set-upstream-to=",
    "--unset-upstream",
  ])
  const now = branchOf(repo)
  if (o.on.has("show-current")) return now && ctx.say(now)
  const up = o.get("set-upstream-to")
  if (up !== undefined) {
    const ref = findRef(repo, up)
    if (!ref)
      return fail(
        1,
        `fatal: the requested upstream branch '${up}' does not exist`,
        "hint:",
        "hint: If you are planning on basing your work on an upstream",
        "hint: branch that already exists at the remote, you may need to",
        'hint: run "git fetch" to retrieve it.',
        "hint:",
        "hint: If you are planning to push out a new local branch that",
        "hint: will track its remote counterpart, you may want to use",
        'hint: "git push -u" to set the upstream config as you push.',
        'hint: Disable this message with "git config set advice.setUpstreamFailure false"'
      )
    if (!ref.startsWith("refs/remotes/")) cant("upstreamLocal")
    return ctx.say(setUpstream(repo, o.rest.at(0) ?? now!, ref))
  }
  if (o.on.has("unset-upstream")) {
    for (const key of SETTINGS) repo.config.delete(`branch.${now}.${key}`)
    return
  }
  if (o.on.has("delete") || o.on.has("D")) {
    if (o.on.has("remotes")) cant("branchRemotes")
    if (!o.rest.length) fatal("branch name required")
    const whatever = o.on.has("D") || o.on.has("force")
    if (o.rest.map((name) => drop(ctx, name, whatever)).includes(false)) fail(1)
    return
  }
  if (o.on.has("move") || o.on.has("M"))
    return rename(ctx, o.rest, o.on.has("M"))
  const listing = ["list", "merged", "no-merged", "all", "remotes"]
  if (!o.rest.length || listing.some((n) => o.on.has(n)))
    return ctx.say(...branches(repo, o.on, o.rest, very))

  const [name] = o.rest
  const from = o.rest.at(1)
  nameCheck(name, repo)
  const ref = `refs/heads/${name}`
  const exists = repo.refs.has(ref)
  if (exists && !o.on.has("force"))
    fatal(`a branch named '${name}' already exists`)
  if (exists && name === now)
    fatal(
      `cannot force update the branch '${name}' used by worktree at '${HOME}/${ctx.world.at}'`
    )
  const start = startOf(repo, from)
  if (!start.id) return fatal(`not a valid object name: '${from ?? now}'`)
  const what = exists ? "Reset to" : "Created from"
  setRef(repo, ref, start.id, `branch: ${what} ${from ?? now ?? "HEAD"}`)
  if (start.remote) ctx.say(setUpstream(repo, name, start.remote))
}

function drop({ repo, world, say }: Ctx, name: string, whatever: boolean) {
  const ref = `refs/heads/${name}`
  const id = repo.refs.get(ref)
  if (!id) {
    say(`error: branch '${name}' not found`)
    return false
  }
  const moving = repo.doing?.is === "rebase" && repo.doing.branch === name
  if (moving || name === branchOf(repo)) {
    say(
      `error: cannot delete branch '${name}' used by worktree at '${HOME}/${world.at}'`
    )
    return false
  }
  if (!whatever) {
    const up = upstreamOf(repo, name)
    const theirs = up && repo.refs.get(up.ref)
    if (!isIn(repo, id, theirs ?? headOf(repo))) {
      if (theirs && isIn(repo, id, headOf(repo)))
        say(
          `warning: not deleting branch '${name}' that is not yet merged to`,
          `         '${up.ref}', even though it is merged to HEAD`
        )
      say(
        `error: the branch '${name}' is not fully merged`,
        `hint: If you are sure you want to delete it, run 'git branch -D ${name}'`,
        'hint: Disable this message with "git config set advice.forceDeleteBranch false"'
      )
      return false
    }
    const here = isIn(repo, id, headOf(repo))
    if (theirs && !here)
      say(
        `warning: deleting branch '${name}' that has been merged to`,
        `         '${up.ref}', but not yet merged to HEAD`
      )
  }
  repo.refs.delete(ref)
  repo.moves.delete(ref)
  for (const key of SETTINGS) repo.config.delete(`branch.${name}.${key}`)
  say(`Deleted branch ${name} (was ${short(id)}).`)
  return true
}

function rename({ repo }: Ctx, names: string[], over: boolean) {
  const now = branchOf(repo)
  const [from, to] = names.length > 1 ? names : [now!, names.at(0)]
  if (!to) return fatal("branch name required")
  nameCheck(to)
  const [a, b] = [`refs/heads/${from}`, `refs/heads/${to}`]
  const id = repo.refs.get(a)
  if (!id && from !== now) fatal(`no branch named '${from}'`)
  if (repo.refs.has(b) && a !== b && !over)
    fatal(`a branch named '${to}' already exists`)
  if (id) {
    const moves = repo.moves.get(a) ?? []
    repo.refs.delete(a)
    repo.moves.delete(a)
    repo.refs.set(b, id)
    repo.moves.set(b, moves)
    const what = `Branch: renamed ${a} to ${b}`
    noteMove(repo, b, { from: id, to: id, what })
    // Git takes the old name away first, and writes that down too.
    if (from === now) {
      noteMove(repo, "HEAD", { from: id, to: NO_ID, what })
      noteMove(repo, "HEAD", { from: a === b ? id : NO_ID, to: id, what })
    }
  }
  for (const key of SETTINGS) {
    const value = repo.config.get(`branch.${from}.${key}`)
    if (value === undefined) continue
    repo.config.delete(`branch.${from}.${key}`)
    repo.config.set(`branch.${to}.${key}`, value)
  }
  if (from === now) repo.head = { ref: b }
}

const far = (repo: Repo, mine: string, theirs?: string) => {
  if (!theirs) return ""
  const { ahead, behind } = apart(repo, mine, theirs)
  return [ahead && `ahead ${ahead}`, behind && `behind ${behind}`]
    .filter(Boolean)
    .join(", ")
}

function branches(repo: Repo, on: Set<string>, rest: string[], very: boolean) {
  const all = [...repo.refs.keys()]
    .filter((r) =>
      r.startsWith("refs/heads/")
        ? !on.has("remotes")
        : r.startsWith("refs/remotes/") && (on.has("remotes") || on.has("all"))
    )
    .sort()
  const against = rest.length ? mustFind(repo, rest[0]) : headOf(repo)
  const merged = on.has("merged") ? true : on.has("no-merged") ? false : null
  const mine = branchOf(repo)
  const rows = all
    .filter(
      (r) =>
        merged === null || isIn(repo, repo.refs.get(r)!, against) === merged
    )
    .map((ref) => {
      const local = ref.startsWith("refs/heads/")
      return {
        ref,
        name:
          !local && on.has("all") ? ref.slice("refs/".length) : plainRef(ref),
        id: repo.refs.get(ref)!,
        here: local && plainRef(ref) === mine,
      }
    })
  const at = headOf(repo)
  if (mine === undefined && at && !on.has("remotes"))
    rows.unshift({
      ref: "HEAD",
      name:
        repo.doing?.is === "rebase"
          ? `(no branch, rebasing ${repo.doing.branch ?? short(repo.doing.start)})`
          : `(HEAD detached at ${short(at)})`,
      id: at,
      here: true,
    })
  const width = Math.max(0, ...rows.map((r) => r.name.length))
  return rows.map(({ ref, name, id, here }) => {
    const sign = here ? "* " : "  "
    const wide = on.has("verbose") ? name.padEnd(width) : name
    // The branch the server calls its main one.
    if (/^refs\/remotes\/[^/]+\/HEAD$/.test(ref))
      return `${sign}${wide} -> ${plainRef(repo.config.get(`remote.${ref.split("/")[2]}.main`)!)}`
    if (!on.has("verbose")) return sign + name
    const up = upstreamOf(repo, plainRef(ref))
    const theirs = up && repo.refs.get(up.ref)
    const state = up && !theirs ? "gone" : far(repo, id, theirs)
    const apartBy =
      very && up ? `${up.remote}/${up.name}${state && `: ${state}`}` : state
    return `${sign}${wide} ${short(id)} ${apartBy && `[${apartBy}] `}${titleOf(commitAt(repo, id)!)}`
  })
}

// --- Going somewhere else ---

const ADVICE = (to: string) => [
  `Note: switching to '${to}'.`,
  "",
  "You are in 'detached HEAD' state. You can look around, make experimental",
  "changes and commit them, and you can discard any commits you make in this",
  "state without impacting any branches by switching back to a branch.",
  "",
  "If you want to create a new branch to retain commits you create, you may",
  "do so (now or later) by using -c with the switch command. Example:",
  "",
  "  git switch -c <new-branch-name>",
  "",
  "Or undo this operation with:",
  "",
  "  git switch -",
  "",
  "Turn off this advice by setting config variable advice.detachedHead to false",
  "",
]

type Place = {
  id: string
  branch?: string
  name: string
  // Someone asked to go without a branch, so they don't need to be told.
  onPurpose?: boolean
  // The old checkout looks at conflicts first.
  old?: boolean
}

// Leaves for another commit, with or without a branch. `make` is for a branch that's
// new, and only happens when the files could change.
function go(
  ctx: Ctx,
  to: Place,
  make?: {
    how: "a new branch" | "and reset branch"
    run: () => string[]
    // It starts right here, so nothing has to move.
    still: boolean
  }
) {
  const { repo, say } = ctx
  const from = headOf(repo)
  const was = branchOf(repo)
  if (repo.clashes.size && (to.old || !repo.doing))
    fail(
      1,
      ...[...repo.clashes.keys()].sort().map((p) => `${p}: needs merge`),
      "error: you need to resolve your current index first"
    )
  if (repo.doing && to.old) cant("leaveHalfway")
  if (repo.doing) {
    const { is } = repo.doing
    const what = {
      merge: "merging",
      pick: "cherry-picking",
      revert: "reverting",
      rebase: "rebasing",
    }[is]
    const quit = {
      merge: "merge",
      pick: "cherry-pick",
      revert: "revert",
      rebase: "rebase",
    }[is]
    fatal(
      `cannot switch branch while ${what}`,
      `Consider "git ${quit} --quit" or "git worktree add".`
    )
  }
  if (to.id !== from) {
    const blocked = switchFiles(ctx, filesAt(repo, from), filesAt(repo, to.id))
    if (blocked) fail(1, ...refuse(blocked, "checkout", "switch branches"))
  }
  const linked = make?.run() ?? []
  const left =
    was === undefined && from && to.id !== from ? leaving(repo, from, to) : []
  repo.head = to.branch ? { ref: `refs/heads/${to.branch}` } : { id: to.id }
  say(...(make?.still ? [] : along(ctx)), ...left)
  noteMove(repo, "HEAD", {
    from: from ?? NO_ID,
    to: to.id,
    what: `checkout: moving from ${was ?? from} to ${to.name}`,
  })
  if (to.branch) {
    say(
      ...linked,
      make
        ? `Switched to ${make.how} '${to.branch}'`
        : was === to.branch
          ? `Already on '${to.branch}'`
          : `Switched to branch '${to.branch}'`
    )
    if (!make) say(...tracking(repo))
    return
  }
  if (was !== undefined && !to.onPurpose) say(...ADVICE(to.name))
  say(`HEAD is now at ${short(to.id)} ${titleOf(commitAt(repo, to.id)!)}`)
}

// What wasn't saved yet and comes along.
export function along(ctx: Ctx) {
  const { repo, folder } = ctx
  const head = filesAt(repo, headOf(repo))
  const paths = [...staged(repo), ...unstaged(ctx)].flatMap((d) => [
    d.path,
    ...(d.was === undefined ? [] : [d.was]),
  ])
  return [...new Set(paths)].sort().map((path) => {
    const gone = !repo.index.has(path) || !folder.files.has(path)
    return `${gone ? "D" : head.has(path) ? "M" : "A"}\t${path}`
  })
}

// Commits that no name leads to once you leave.
function leaving(repo: Repo, from: string, to: Place) {
  const named = reachable(
    repo,
    to.id,
    ...[...repo.refs.values()].map((id) => target(repo, id))
  )
  const lost = history(repo, [from]).filter((c) => !named.has(c.id))
  if (!lost.length)
    return [
      `Previous HEAD position was ${short(from)} ${titleOf(commitAt(repo, from)!)}`,
    ]
  const many = lost.length > 1
  return [
    `Warning: you are leaving ${lost.length} commit${many ? "s" : ""} behind, not connected to`,
    "any of your branches:",
    "",
    ...lost.slice(0, 4).map((l) => `  ${short(l.id)} ${titleOf(l)}`),
    ...(lost.length > 4 ? [` ... and ${lost.length - 4} more.`] : []),
    "",
    `If you want to keep ${many ? "them" : "it"} by creating a new branch, this may be a good time`,
    "to do so with:",
    "",
    ` git branch <new-branch-name> ${short(from)}`,
    "",
  ]
}

// The name behind "-": where you were before.
const backTo = (repo: Repo) => {
  const last = repo.moves
    .get("HEAD")
    ?.find((m) => m.what.startsWith("checkout: moving from"))
  return last && /from (\S+) to/.exec(last.what)?.[1]
}

function start(
  ctx: Ctx,
  name: string,
  from: string | undefined,
  over: boolean
) {
  const { repo } = ctx
  nameCheck(name, repo)
  const ref = `refs/heads/${name}`
  const exists = repo.refs.has(ref)
  if (exists && !over) fatal(`a branch named '${name}' already exists`)
  const { id, remote } = startOf(repo, from)
  if (!id) {
    if (from !== undefined) fatal(`invalid reference: ${from}`)
    repo.head = { ref }
    return ctx.say(`Switched to a new branch '${name}'`)
  }
  go(
    ctx,
    { id, branch: name, name },
    {
      how: exists ? "and reset branch" : "a new branch",
      still: from === undefined,
      run: () => {
        const what = exists ? "Reset to" : "Created from"
        const full = from ?? remote ?? "HEAD"
        setRef(repo, ref, id, `branch: ${what} ${full}`)
        return remote ? [setUpstream(repo, name, remote)] : []
      },
    }
  )
}

// A branch that's only on the server, by its plain name.
const remotesWith = (repo: Repo, name: string) =>
  [...repo.refs.keys()]
    .filter(
      (r) =>
        r.startsWith("refs/remotes/") &&
        name !== "HEAD" &&
        r.split("/").slice(3).join("/") === name
    )
    .map(plainRef)

export function switchTo(ctx: Ctx, args: string[]) {
  const { repo } = ctx
  const o = options("switch", args, [
    "-c= --create=",
    "-C= --force-create=",
    "-d --detach",
    "-f --force --discard-changes",
  ])
  if (o.on.has("discard-changes")) cant("switchForce")
  const [make, over] = [o.get("create"), o.get("force-create")]
  const fresh = make ?? over
  if (fresh !== undefined)
    return start(ctx, fresh, o.rest.at(0), over !== undefined)
  if (!o.rest.length) fatal("missing branch or commit argument")
  if (o.rest.length > 1) fatal("only one reference expected")
  const name = o.rest[0] === "-" ? backTo(repo) : o.rest[0]
  if (name === undefined) return fatal("invalid reference: @{-1}")
  const loose = find(repo, name)
  if (o.on.has("detach")) {
    if (!loose) return fatal(`invalid reference: ${name}`)
    return go(ctx, { id: loose, name, onPurpose: true })
  }
  const id = repo.refs.get(`refs/heads/${name}`)
  if (id) return go(ctx, { id, branch: name, name })
  const [remote, another] = remotesWith(repo, name)
  if (remote && !another)
    return start(ctx, name, `refs/remotes/${remote}`, false)
  if (!loose) return fatal(`invalid reference: ${name}`)
  if (o.rest[0] === "-") return go(ctx, { id: loose, name })
  const ref = findRef(repo, name)
  const what = ref?.startsWith("refs/tags/")
    ? "tag"
    : ref?.startsWith("refs/remotes/")
      ? "remote branch"
      : "commit"
  fatal(
    `a branch is expected, got ${what} '${name}'`,
    "hint: If you want to detach HEAD at the commit, try again with the --detach option."
  )
}

// The old one that does two jobs: going somewhere, and taking files back.
export function checkout(ctx: Ctx, args: string[]) {
  const { repo, folder } = ctx
  const o = options("checkout", args, [
    "-b=",
    "-B=",
    "-f --force",
    "--detach",
    "--ours",
    "--theirs",
  ])
  if (o.on.has("force")) cant("switchForce")
  const [make, over] = [o.get("b"), o.get("B")]
  const fresh = make ?? over
  if (fresh !== undefined)
    return start(ctx, fresh, o.rest.at(0), over !== undefined)
  const first = o.rest.at(0)
  const more = o.rest.slice(1)
  const give = (specs: string[], rev?: string) => {
    const id = rev === undefined ? undefined : mustFind(repo, rev)
    const n = takeBack(ctx, specs, {
      from: id ? filesAt(repo, id) : undefined,
      inStage: !!id,
      inFolder: true,
      side: sideOf(o.on),
      only: !!id,
    })
    // After -- it does the same without a word.
    if (!o.paths)
      ctx.say(
        `Updated ${n} path${n === 1 ? "" : "s"} from ${id ? short(commitAt(repo, id)!.tree) : "the index"}`
      )
  }
  if (o.paths) return give(o.paths, first)
  if (first === undefined) return ctx.say(...along(ctx), ...tracking(repo))
  const name = first === "-" ? backTo(repo) : first
  if (name === undefined) return fatal("invalid reference: @{-1}")
  const loose = find(repo, name)
  if (more.length) return loose ? give(more, name) : give(o.rest)
  const id = repo.refs.get(`refs/heads/${name}`)
  const onPurpose = o.on.has("detach")
  if (id && !onPurpose) return go(ctx, { id, branch: name, name, old: true })
  if (loose) return go(ctx, { id: loose, name, onPurpose, old: true })
  const known = repo.index.has(name) || folder.files.has(name)
  const [remote, another] = remotesWith(repo, name)
  if (remote && !another && !known)
    return start(ctx, name, `refs/remotes/${remote}`, false)
  give([name])
}
