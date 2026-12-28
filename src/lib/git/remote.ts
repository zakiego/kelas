import { setUpstream } from "./branches"
import { joinWith, mustBeClean, rebase } from "./join"
import {
  branchOf,
  filesAt,
  headOf,
  isIn,
  newRepo,
  NO_ID,
  noteMove,
  plainRef,
  reachable,
  setRef,
  short,
  target,
  upstreamOf,
  type Folder,
  type Repo,
  type World,
} from "./repo"
import {
  cant,
  fail,
  fatal,
  find,
  findRef,
  mustFind,
  options,
  type Ctx,
} from "./tools"

// Working with a copy on a server: clone, remote, fetch, pull and push. The server is
// another folder in the same tab, and nothing goes over a network.

const urlOf = (repo: Repo, remote: string) =>
  repo.config.get(`remote.${remote}.url`)
// The way fetch writes an address.
const bareUrl = (url: string) => url.replace(/\/+$/, "").replace(/\.git$/, "")

const notThere = (url: string): never =>
  fail(
    128,
    `fatal: '${url}' does not appear to be a git repository`,
    "fatal: Could not read from remote repository.",
    "",
    "Please make sure you have the correct access rights",
    "and the repository exists."
  )

function serverOf(world: World, repo: Repo, remote: string) {
  const url = urlOf(repo, remote) ?? remote
  const there = world.folders.get(url)?.repo
  return there ? { url, there } : notThere(url)
}

function copy(from: Repo, to: Repo, ...ids: (string | undefined)[]) {
  for (const id of ids) {
    const tag = from.tags.get(id ?? "")
    if (tag) to.tags.set(tag.id, tag)
  }
  for (const id of reachable(from, ...ids.map((id) => target(from, id))))
    to.commits.set(id, from.commits.get(id)!)
}

// How Git writes what became of a branch: a sign, what happened, and its two names.
const line = (sign: string, what: string, from: string, to: string, why = "") =>
  ` ${sign} ${what.padEnd(17)} ${from} -> ${to}${why}`

const isBranch = (ref: string) => ref.startsWith("refs/heads/")
const isTag = (ref: string) => ref.startsWith("refs/tags/")

// --- clone and remote ---

export function clone(world: World, args: string[], say: Ctx["say"]) {
  const o = options("clone", args, ["-b= --branch="])
  if (o.get("branch") !== undefined) cant("cloneBranch")
  const [url, named] = [o.rest.at(0), o.rest.at(1)]
  if (!url) return fatal("You must specify a repository to clone.")
  if (world.at) cant("cloneInside")
  const name = named ?? bareUrl(url).split("/").at(-1)!
  const there = world.folders.get(url)?.repo
  if (world.folders.has(name))
    fatal(
      `destination path '${name}' already exists and is not an empty directory.`
    )
  if (!there) return fatal(`repository '${url}' does not exist`)
  const repo = newRepo()
  const folder: Folder = { files: new Map(), dirs: new Set(), repo }
  world.folders.set(name, folder)
  repo.config.set("remote.origin.url", url)
  say(`Cloning into '${name}'...`)
  copy(there, repo, ...there.refs.values())
  for (const [ref, id] of there.refs) {
    if (isBranch(ref)) repo.refs.set(`refs/remotes/origin/${plainRef(ref)}`, id)
    if (isTag(ref)) repo.refs.set(ref, id)
  }
  const main = "ref" in there.head ? there.head.ref : "refs/heads/main"
  const at = there.refs.get(main)
  repo.head = { ref: main }
  if (!at) {
    setUpstream(repo, plainRef(main), `refs/remotes/origin/${plainRef(main)}`)
    say("warning: You appear to have cloned an empty repository.", "done.")
    return
  }
  const what = `clone: from ${url}`
  repo.refs.set("refs/remotes/origin/HEAD", at)
  repo.config.set("remote.origin.main", `refs/remotes/origin/${plainRef(main)}`)
  noteMove(repo, "refs/remotes/origin/HEAD", { from: NO_ID, to: at, what })
  setRef(repo, main, at, what)
  noteMove(repo, "HEAD", { from: NO_ID, to: at, what })
  setUpstream(repo, plainRef(main), `refs/remotes/origin/${plainRef(main)}`)
  repo.index = new Map(filesAt(repo, at))
  folder.files = new Map(repo.index)
  say("done.")
}

const remotesOf = (repo: Repo) =>
  [...repo.config.keys()]
    .flatMap((k) => /^remote\.(.+)\.url$/.exec(k)?.[1] ?? [])
    .sort()

export function remote(ctx: Ctx, args: string[]) {
  const { repo, say } = ctx
  const o = options("remote", args, ["-v --verbose"])
  const [verb, name, url] = [0, 1, 2].map((i) => o.rest.at(i))
  if (verb === undefined)
    return say(
      ...remotesOf(repo).flatMap((r) =>
        o.on.has("verbose")
          ? ["fetch", "push"].map((way) => `${r}\t${urlOf(repo, r)} (${way})`)
          : [r]
      )
    )
  const key = `remote.${name}.url`
  if (verb === "add" && name && url) {
    if (repo.config.has(key)) fail(3, `error: remote ${name} already exists.`)
    repo.config.set(key, url)
  } else if ((verb === "remove" || verb === "rm") && name) {
    if (!repo.config.has(key)) fail(2, `error: No such remote: '${name}'`)
    repo.config.delete(key)
    for (const ref of [...repo.refs.keys()])
      if (ref.startsWith(`refs/remotes/${name}/`)) {
        repo.refs.delete(ref)
        repo.moves.delete(ref)
      }
    for (const [k, v] of [...repo.config])
      if (/^branch\..+\.remote$/.test(k) && v === name) {
        repo.config.delete(k)
        repo.config.delete(k.replace(/remote$/, "merge"))
      }
  } else if (verb === "get-url" && name) {
    const at = urlOf(repo, name)
    if (at === undefined) fail(2, `error: No such remote '${name}'`)
    say(at!)
  } else if (verb === "set-url" && name && url) {
    if (!repo.config.has(key)) fail(2, `error: No such remote '${name}'`)
    repo.config.set(key, url)
  } else cant("remoteOther")
}

// --- fetch ---

// Gets what's new from the server. Your own branches and files stay as they are.
function getNew(
  ctx: Ctx,
  remote: string,
  {
    prune = false,
    only,
    log,
    code = 1,
  }: { prune?: boolean; only?: string; log: string; code?: number }
) {
  const { repo, world, say } = ctx
  const { url, there } = serverOf(world, repo, remote)
  const wanted = [...there.refs.keys()].filter(isBranch).sort()
  if (only !== undefined && !there.refs.has(`refs/heads/${only}`))
    fail(code, `fatal: couldn't find remote ref ${only}`)
  const news: {
    sign: string
    what: string
    from: string
    to: string
    why?: string
  }[] = []
  if (prune)
    for (const ref of [...repo.refs.keys()].sort()) {
      if (!ref.startsWith(`refs/remotes/${remote}/`) || ref.endsWith("/HEAD"))
        continue
      const name = ref.slice(`refs/remotes/${remote}/`.length)
      if (there.refs.has(`refs/heads/${name}`)) continue
      repo.refs.delete(ref)
      repo.moves.delete(ref)
      news.push({
        sign: "-",
        what: "[deleted]",
        from: "(none)",
        to: `${remote}/${name}`,
      })
    }
  const get = only === undefined ? wanted : [`refs/heads/${only}`]
  if (only !== undefined)
    news.push({ sign: "*", what: "branch", from: only, to: "FETCH_HEAD" })
  for (const ref of get) {
    const id = there.refs.get(ref)!
    const name = plainRef(ref)
    const mine = `refs/remotes/${remote}/${name}`
    const old = repo.refs.get(mine)
    copy(there, repo, id)
    if (old === id) continue
    const isNew = old === undefined
    const ahead = !isNew && isIn(repo, old, id)
    news.push({
      sign: isNew ? "*" : ahead ? " " : "+",
      what: isNew
        ? "[new branch]"
        : `${short(old)}${ahead ? ".." : "..."}${short(id)}`,
      from: name,
      to: `${remote}/${name}`,
      why: isNew || ahead ? undefined : "  (forced update)",
    })
    const what = isNew
      ? "storing head"
      : ahead
        ? "fast-forward"
        : "forced-update"
    setRef(repo, mine, id, `${log}: ${what}`)
  }
  // Tags on commits that came along come too.
  for (const ref of [...there.refs.keys()].filter(isTag).sort()) {
    const id = there.refs.get(ref)!
    if (repo.refs.has(ref) || !repo.commits.has(target(there, id)!)) continue
    if (only !== undefined && !news.some((n) => n.sign !== "*")) continue
    copy(there, repo, id)
    repo.refs.set(ref, id)
    news.push({
      sign: "*",
      what: "[new tag]",
      from: plainRef(ref),
      to: plainRef(ref),
    })
  }
  // The first time, Git also looks which branch is the server's main one.
  const main = `remote.${remote}.main`
  if (only === undefined && !repo.config.has(main) && "ref" in there.head) {
    const ref = `refs/remotes/${remote}/${plainRef(there.head.ref)}`
    if (repo.refs.has(ref)) {
      repo.config.set(main, ref)
      repo.refs.set(`refs/remotes/${remote}/HEAD`, repo.refs.get(ref)!)
    }
  }
  if (!news.length) return url
  const width = Math.max(10, ...news.map((n) => n.from.length))
  say(
    `From ${bareUrl(url)}`,
    ...news.map((n) => line(n.sign, n.what, n.from.padEnd(width), n.to, n.why))
  )
  return url
}

// Where your work left what you once got from the server. A rebase starts there, so a
// commit that somebody threw off the server is dropped from yours too.
export function forkOf(repo: Repo, ref: string) {
  const head = headOf(repo)
  const now = repo.refs.get(ref)
  if (!head || !now) return
  const moves = repo.moves.get(ref) ?? []
  const seen = moves.length
    ? [...moves.map((m) => m.to), moves.at(-1)!.from]
    : [now]
  const mine = reachable(repo, head)
  const both = [...reachable(repo, ...seen)].filter((id) => mine.has(id))
  const under = reachable(
    repo,
    ...both.flatMap((id) => repo.commits.get(id)!.parents)
  )
  const best = both.filter((id) => !under.has(id))
  return best.length === 1 && seen.includes(best[0]) ? best[0] : undefined
}

const remoteFor = (repo: Repo) =>
  repo.config.get(`branch.${branchOf(repo)}.remote`) ?? "origin"

export function fetch(ctx: Ctx, args: string[]) {
  const { repo } = ctx
  const o = options("fetch", args, ["--all", "-p --prune"])
  const [name, only] = [o.rest.at(0), o.rest.at(1)]
  if (only?.includes(":")) cant("fetchInto")
  const all = o.on.has("all") ? remotesOf(repo) : [name ?? remoteFor(repo)]
  for (const remote of all)
    getNew(ctx, remote, {
      prune: o.on.has("prune"),
      only,
      code: 128,
      log: ["fetch", ...args].join(" "),
    })
}

export function pull(ctx: Ctx, args: string[]) {
  const { repo, say } = ctx
  const o = options("pull", args, [
    "--ff-only",
    "--no-ff",
    "-r --rebase",
    "--no-rebase",
    "--no-edit",
    "--ff",
    "-p --prune",
  ])
  if (repo.clashes.size)
    fail(
      128,
      "error: Pulling is not possible because you have unmerged files.",
      "hint: Fix them up in the work tree, and then use 'git add/rm <file>'",
      "hint: as appropriate to mark resolution and make a commit.",
      "fatal: Exiting because of an unresolved conflict."
    )
  if (repo.doing?.is === "merge")
    fatal(
      "You have not concluded your merge (MERGE_HEAD exists).",
      "Please, commit your changes before you merge."
    )
  if (repo.doing) cant("mergeInside")
  const [name, only] = [o.rest.at(0), o.rest.at(1)]
  const branch = branchOf(repo)
  const up = upstreamOf(repo, branch)
  const log = ["pull", ...args].join(" ")
  const setting = repo.config.get("pull.rebase")
  const how = o.on.has("rebase")
    ? "rebase"
    : o.on.has("no-rebase") || o.on.has("no-ff")
      ? "merge"
      : o.on.has("ff-only")
        ? "only"
        : setting === "true"
          ? "rebase"
          : setting === "false"
            ? "merge"
            : repo.config.get("pull.ff") === "only"
              ? "only"
              : undefined
  if (how === "rebase") mustBeClean(ctx, "pull with rebase")
  const remote = name ?? up?.remote ?? "origin"
  const from = only ?? (name && name !== up?.remote ? undefined : up?.name)
  const old = `refs/remotes/${remote}/${from}`
  const fork = how === "rebase" ? forkOf(repo, old) : undefined
  const url = getNew(ctx, remote, { only, log, prune: o.on.has("prune") })
  if (from === undefined) {
    if (!branch)
      fail(
        1,
        "You are not currently on a branch.",
        `Please specify which branch you want to ${how === "rebase" ? "rebase against" : "merge with"}.`,
        "See git-pull(1) for details.",
        "",
        "    git pull <remote> <branch>",
        ""
      )
    fail(
      1,
      "There is no tracking information for the current branch.",
      `Please specify which branch you want to ${how === "rebase" ? "rebase against" : "merge with"}.`,
      "See git-pull(1) for details.",
      "",
      "    git pull <remote> <branch>",
      "",
      "If you wish to set tracking information for this branch you can do so with:",
      "",
      `    git branch --set-upstream-to=${remote}/<branch> ${branch}`,
      ""
    )
  }
  const id = serverOf(ctx.world, repo, remote).there.refs.get(
    `refs/heads/${from}`
  )
  if (!id)
    return fail(
      1,
      `Your configuration specifies to merge with the ref 'refs/heads/${from}'`,
      "from the remote, but no such ref was fetched."
    )
  const head = headOf(repo)
  if (!head) return cant("mergeEmpty")
  const apart = !isIn(repo, id, head) && !isIn(repo, head, id)
  if (apart && !how)
    fail(
      128,
      "hint: You have divergent branches and need to specify how to reconcile them.",
      "hint: You can do so by running one of the following commands sometime before",
      "hint: your next pull:",
      "hint:",
      "hint:   git config pull.rebase false  # merge",
      "hint:   git config pull.rebase true   # rebase",
      "hint:   git config pull.ff only       # fast-forward only",
      "hint:",
      'hint: You can replace "git config" with "git config --global" to set a default',
      "hint: preference for all repositories. You can also pass --rebase, --no-rebase,",
      "hint: or --ff-only on the command line to override the configured default per",
      "hint: invocation.",
      "fatal: Need to specify how to reconcile divergent branches."
    )
  if (head === id) return say("Already up to date.")
  if (how === "rebase") {
    if (isIn(repo, head, id) && head !== id)
      return joinWith(ctx, id, { message: "", ff: "may", log, name: id })
    const since = fork && !isIn(repo, fork, id) ? fork : id
    return rebase(ctx, ["--onto", id, since], log)
  }
  if (isIn(repo, id, head)) return say("Already up to date.")
  const into = branch === "main" ? "" : ` into ${branch ?? "HEAD"}`
  joinWith(ctx, id, {
    message: `Merge branch '${from}' of ${bareUrl(url)}${into}`,
    ff: o.on.has("no-ff") ? "never" : how === "only" ? "only" : "may",
    log,
    name: id,
  })
}

// --- push ---

const HINTS = {
  "fetch first": [
    "hint: Updates were rejected because the remote contains work that you do not",
    "hint: have locally. This is usually caused by another repository pushing to",
    "hint: the same ref. If you want to integrate the remote changes, use",
    "hint: 'git pull' before pushing again.",
    "hint: See the 'Note about fast-forwards' in 'git push --help' for details.",
  ],
  "non-fast-forward": [
    "hint: Updates were rejected because the tip of your current branch is behind",
    "hint: its remote counterpart. If you want to integrate the remote changes,",
    "hint: use 'git pull' before pushing again.",
    "hint: See the 'Note about fast-forwards' in 'git push --help' for details.",
  ],
  // The same, for a branch you're not on.
  other: [
    "hint: Updates were rejected because a pushed branch tip is behind its remote",
    "hint: counterpart. If you want to integrate the remote changes, use 'git pull'",
    "hint: before pushing again.",
    "hint: See the 'Note about fast-forwards' in 'git push --help' for details.",
  ],
}

export function push(ctx: Ctx, args: string[]) {
  const { repo, world, say } = ctx
  const o = options("push", args, [
    "-u --set-upstream",
    "-f --force",
    "--force-with-lease",
    "-d --delete",
    "--tags",
    "--all",
  ])
  if (o.on.has("all")) cant("pushAll")
  const branch = branchOf(repo)
  const up = upstreamOf(repo, branch)
  const named = o.rest.at(0)
  const specs = o.rest.slice(1)
  const remote = named ?? up?.remote ?? "origin"
  if (named === undefined && !up && !urlOf(repo, "origin"))
    fail(
      128,
      "fatal: No configured push destination.",
      "Either specify the URL from the command-line or configure a remote repository using",
      "",
      "    git remote add <name> <url>",
      "",
      "and then push using the remote name",
      "",
      "    git push <name>",
      ""
    )
  if (!specs.length && !o.on.has("tags")) {
    if (!branch)
      fatal(
        "You are not currently on a branch.",
        "To push the history leading to the current (detached HEAD)",
        "state now, use",
        "",
        `    git push ${remote} HEAD:<name-of-remote-branch>`,
        ""
      )
    if (!up)
      fatal(
        `The current branch ${branch} has no upstream branch.`,
        "To push the current branch and set the remote as upstream, use",
        "",
        `    git push --set-upstream ${remote} ${branch}`,
        "",
        "To have this happen automatically for branches without a tracking",
        "upstream, see 'push.autoSetupRemote' in 'git help config'.",
        ""
      )
    if (up && up.name !== branch) cant("pushOtherName")
  }
  const { url, there } = serverOf(world, repo, remote)
  if (!specs.length && !headOf(repo))
    fail(
      1,
      `error: src refspec ${up ? "refs/heads/" : ""}${branch} does not match any`,
      `error: failed to push some refs to '${url}'`
    )
  type Job = {
    from?: string
    id?: string
    to: string
    force: boolean
    // What push calls it, when that's not the name of the branch.
    shown?: string
  }
  const wanted = specs.length || o.on.has("tags") ? specs : [branch!]
  const jobs: Job[] = wanted.map((spec) => {
    const over = spec.startsWith("+")
    const [a, ...after] = spec.replace(/^\+/, "").split(":")
    const b = after.at(0)
    if (o.on.has("delete") || a === "") {
      const name = o.on.has("delete") ? a : b
      const ref = there.refs.has(`refs/heads/${name}`)
        ? `refs/heads/${name}`
        : `refs/tags/${name}`
      return { to: ref, force: over }
    }
    const ref = findRef(repo, a)
    const id = ref ? repo.refs.get(ref) : find(repo, a)
    if (!id)
      return fail(
        1,
        `error: src refspec ${a} does not match any`,
        `error: failed to push some refs to '${url}'`
      )
    const to =
      b !== undefined
        ? b.startsWith("refs/")
          ? b
          : `refs/heads/${b}`
        : (ref ?? mustFind(repo, a))
    const from = ref ? plainRef(ref) : a
    return { from, id, to, force: over, shown: a === "HEAD" ? a : from }
  })
  if (o.on.has("tags"))
    for (const ref of [...repo.refs.keys()].filter(isTag).sort())
      jobs.push({
        from: plainRef(ref),
        id: repo.refs.get(ref),
        to: ref,
        force: false,
      })

  const rows: string[] = []
  const linked: string[] = []
  const said: string[] = []
  let why: keyof typeof HINTS | "stale info" | "already exists" | undefined
  let missing = false
  for (const job of jobs) {
    const old = there.refs.get(job.to)
    const name = plainRef(job.to)
    const seen = `refs/remotes/${remote}/${name}`
    if (job.id === undefined) {
      if (!old) {
        rows.push(
          `error: unable to delete '${name}': remote ref does not exist`
        )
        missing = true
        continue
      }
      if ("ref" in there.head && there.head.ref === job.to) {
        said.push(
          `remote: error: refusing to delete the current branch: ${job.to}`
        )
        rows.push(
          ` ! [remote rejected] ${name} (deletion of the current branch prohibited)`
        )
        missing = true
        continue
      }
      there.refs.delete(job.to)
      repo.refs.delete(seen)
      repo.moves.delete(seen)
      rows.push(` - [deleted]         ${name}`)
      continue
    }
    const { from, id, to } = job
    const shown = job.shown ?? from!
    const link = () => {
      if (o.on.has("set-upstream") && isBranch(to) && from)
        linked.push(setUpstream(repo, from, seen))
    }
    if (old === id) {
      if (isBranch(to) && repo.refs.get(seen) !== id)
        setRef(repo, seen, id, "update by push")
      link()
      continue
    }
    const known = old !== undefined && repo.commits.has(target(repo, old)!)
    const quick =
      old === undefined || (known && isBranch(to) && isIn(repo, old, id))
    const lease = o.on.has("force-with-lease")
    const forced = job.force || o.on.has("force")
    const refuse = (reason: NonNullable<typeof why>) => {
      why = reason
      rows.push(line("!", "[rejected]", shown, name, ` (${reason})`))
    }
    if (!quick && !forced) {
      if (isTag(to)) {
        refuse("already exists")
        continue
      }
      if (lease) {
        if (repo.refs.get(seen) !== old) {
          refuse("stale info")
          continue
        }
      } else {
        refuse(known ? "non-fast-forward" : "fetch first")
        continue
      }
    }
    copy(repo, there, id)
    there.refs.set(to, id)
    if (isBranch(to)) setRef(repo, seen, id, "update by push")
    rows.push(
      old === undefined
        ? line("*", isTag(to) ? "[new tag]" : "[new branch]", shown, name)
        : quick
          ? line(" ", `${short(old)}..${short(id)}`, shown, name)
          : line(
              "+",
              `${short(old)}...${short(id)}`,
              shown,
              name,
              " (forced update)"
            )
    )
    link()
  }
  if (!rows.length) {
    say(...linked, "Everything up-to-date")
    return
  }
  const lost = rows.filter((r) => r.startsWith("error:"))
  const told = rows.filter((r) => !r.startsWith("error:"))
  say(
    ...said,
    ...lost,
    ...(told.length ? [`To ${url}`, ...told] : []),
    ...linked
  )
  if (!why && !missing) return
  const onIt = jobs.some((j) => j.from === branch)
  fail(
    1,
    `error: failed to push some refs to '${url}'`,
    ...(why === "already exists"
      ? [
          "hint: Updates were rejected because the tag already exists in the remote.",
        ]
      : why === "non-fast-forward"
        ? HINTS[onIt ? "non-fast-forward" : "other"]
        : why === "fetch first"
          ? HINTS["fetch first"]
          : [])
  )
}

// A repository without files of its own, the way a server has one. Only for setting up a
// step.
export function initServer(world: World, url: string, say: Ctx["say"]) {
  world.folders.set(url, {
    files: new Map(),
    dirs: new Set(),
    repo: { ...newRepo(), bare: true },
  })
  say(`Initialized empty Git repository in ${url}/`)
}

export const onServer = (world: World, url: string) =>
  url.startsWith(world.server)
