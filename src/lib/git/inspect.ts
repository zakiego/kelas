import { hunksOf } from "./diff"
import { drawn } from "./log-graph"
import {
  branchOf,
  commitAt,
  deltas,
  filesAt,
  headOf,
  history,
  inLines,
  isIn,
  NO_ID,
  plainRef,
  short,
  target,
  titleOf,
  type Commit,
  type Delta,
  type Files,
  type Repo,
} from "./repo"
import {
  apart,
  blobShort,
  cant,
  dateOf,
  fail,
  fatal,
  find,
  loose,
  matcher,
  missed,
  mustFind,
  options,
  shortStat,
  staged,
  stat,
  tracking,
  unstaged,
  type Ctx,
} from "./tools"

// The commands that only look: status, log, diff, show and reflog.

// --- status ---

const KINDS = (d: Delta) =>
  d.was !== undefined
    ? "renamed"
    : d.from === undefined
      ? "new file"
      : d.to === undefined
        ? "deleted"
        : "modified"
const row = (kind: string, name: string) => `\t${`${kind}:`.padEnd(12)}${name}`

const CLASHES = {
  both: "both modified",
  added: "both added",
  us: "deleted by us",
  them: "deleted by them",
}
export const clashKind = (c: {
  base?: string
  ours?: string
  theirs?: string
}) =>
  c.ours === undefined
    ? "us"
    : c.theirs === undefined
      ? "them"
      : c.base === undefined
        ? "added"
        : "both"

function doingLines(repo: Repo): string[] {
  const { doing } = repo
  const stuck = repo.clashes.size > 0
  if (!doing) return []
  if (doing.is === "merge")
    return stuck
      ? [
          "You have unmerged paths.",
          '  (fix conflicts and run "git commit")',
          '  (use "git merge --abort" to abort the merge)',
          "",
        ]
      : [
          "All conflicts fixed but you are still merging.",
          '  (use "git commit" to conclude merge)',
          "",
        ]
  if (doing.is === "rebase") {
    const line = (id: string) =>
      `   pick ${short(id)} # ${titleOf(repo.commits.get(id)!)}`
    const { done, left } = doing
    const many = (n: number) => `${n} command${n === 1 ? "" : "s"}`
    return [
      done.length > 1
        ? `Last commands done (${many(done.length)} done):`
        : `Last command done (${many(done.length)} done):`,
      ...done.slice(-2).map(line),
      ...(done.length > 2
        ? ["  (see more in file .git/rebase-merge/done)"]
        : []),
      ...(left.length
        ? [
            left.length > 1
              ? `Next commands to do (${left.length} remaining commands):`
              : "Next command to do (1 remaining command):",
            ...left.slice(0, 2).map(line),
            '  (use "git rebase --edit-todo" to view and edit)',
          ]
        : ["No commands remaining."]),
      `You are currently rebasing${doing.branch ? ` branch '${doing.branch}'` : ""} on '${short(doing.onto)}'.`,
      ...(stuck
        ? [
            '  (fix conflicts and then run "git rebase --continue")',
            '  (use "git rebase --skip" to skip this patch)',
            '  (use "git rebase --abort" to check out the original branch)',
          ]
        : ['  (all conflicts fixed: run "git rebase --continue")']),
      "",
    ]
  }
  const [ing, command] =
    doing.is === "pick"
      ? ["cherry-picking", "cherry-pick"]
      : ["reverting", "revert"]
  return [
    `You are currently ${ing} commit ${short(doing.id)}.`,
    stuck
      ? `  (fix conflicts and run "git ${command} --continue")`
      : `  (all conflicts fixed: run "git ${command} --continue")`,
    `  (use "git ${command} --skip" to skip this patch)`,
    `  (use "git ${command} --abort" to cancel the ${command} operation)`,
    "",
  ]
}

// New folders show as one line, until something in them is tracked.
export function looseShown(ctx: Ctx) {
  const known = [...ctx.repo.index.keys(), ...ctx.repo.clashes.keys()]
  const out = loose(ctx).map((path) => {
    const parts = path.split("/")
    for (let i = 1; i < parts.length; i++) {
      const dir = `${parts.slice(0, i).join("/")}/`
      if (!known.some((k) => k.startsWith(dir))) return dir
    }
    return path
  })
  return [...new Set(out)]
}

export function statusLines(ctx: Ctx, committing = false): string[] {
  const { repo } = ctx
  const head = headOf(repo)
  const branch = branchOf(repo)
  const [ready, changed, fresh] = [staged(repo), unstaged(ctx), looseShown(ctx)]
  const clashes = [...repo.clashes].sort(([a], [b]) => (a < b ? -1 : 1))
  const out: string[] = []
  if (repo.doing?.is === "rebase")
    out.push(`interactive rebase in progress; onto ${short(repo.doing.onto)}`)
  else if (branch === undefined) {
    const at = detachedAt(repo)
    out.push(
      at.id === head
        ? `HEAD detached at ${at.name}`
        : `HEAD detached from ${at.name}`
    )
  } else out.push(`On branch ${branch}`)
  const track = tracking(repo, committing)
  if (track.length) out.push(...track, "")
  const doing = doingLines(repo)
  out.push(...doing)
  if (!head) out.push("", committing ? "Initial commit" : "No commits yet", "")
  const undo = head
    ? '  (use "git restore --staged <file>..." to unstage)'
    : '  (use "git rm --cached <file>..." to unstage)'
  const inMerge = repo.doing?.is === "merge" || repo.doing?.is === "pick"
  if (ready.length) {
    out.push("Changes to be committed:")
    if (!inMerge) out.push(undo)
    for (const d of ready)
      out.push(
        row(KINDS(d), d.was === undefined ? d.path : `${d.was} -> ${d.path}`)
      )
    out.push("")
  }
  if (clashes.length) {
    const kinds = new Set(clashes.map(([, c]) => clashKind(c)))
    const gone = kinds.has("us") || kinds.has("them")
    out.push("Unmerged paths:")
    if (!inMerge) out.push(undo)
    out.push(
      gone
        ? kinds.size === 1 || !(kinds.has("both") || kinds.has("added"))
          ? '  (use "git add/rm <file>..." as appropriate to mark resolution)'
          : '  (use "git add/rm <file>..." as appropriate to mark resolution)'
        : '  (use "git add <file>..." to mark resolution)'
    )
    for (const [path, c] of clashes)
      out.push(`\t${`${CLASHES[clashKind(c)]}:`.padEnd(17)}${path}`)
    out.push("")
  }
  if (changed.length) {
    out.push(
      "Changes not staged for commit:",
      changed.some((d) => d.to === undefined)
        ? '  (use "git add/rm <file>..." to update what will be committed)'
        : '  (use "git add <file>..." to update what will be committed)',
      '  (use "git restore <file>..." to discard changes in working directory)',
      ...changed.map((d) => row(KINDS(d), d.path)),
      ""
    )
  }
  if (fresh.length)
    out.push(
      "Untracked files:",
      '  (use "git add <file>..." to include in what will be committed)',
      ...fresh.map((p) => `\t${p}`),
      ""
    )
  if (!ready.length) {
    if (changed.length || clashes.length)
      out.push(
        'no changes added to commit (use "git add" and/or "git commit -a")'
      )
    else if (fresh.length)
      out.push(
        'nothing added to commit but untracked files present (use "git add" to track)'
      )
    else if (!head)
      out.push(
        committing || !doing.length
          ? 'nothing to commit (create/copy files and use "git add" to track)'
          : "nothing to commit"
      )
    else out.push("nothing to commit, working tree clean")
  }
  return out
}

// Where a loose HEAD came from: the last time someone went to a commit by hand.
function detachedAt(repo: Repo) {
  const last = repo.moves
    .get("HEAD")
    ?.find((m) => m.what.startsWith("checkout: moving from"))
  const to = last && / to (\S+)$/.exec(last.what)?.[1]
  const id = last?.to ?? headOf(repo)!
  const ref =
    to &&
    [`refs/tags/${to}`, `refs/remotes/${to}`].find((r) => repo.refs.has(r))
  return {
    id,
    name: ref && target(repo, repo.refs.get(ref)) === id ? to : short(id),
  }
}

function shortStatus(ctx: Ctx, withBranch: boolean) {
  const { repo } = ctx
  const letter = (d?: Delta) =>
    !d
      ? " "
      : d.was !== undefined
        ? "R"
        : d.from === undefined
          ? "A"
          : d.to === undefined
            ? "D"
            : "M"
  const [ready, changed] = [staged(repo), unstaged(ctx)]
  const out: string[] = []
  if (withBranch) {
    const up = tracking(repo)
    const branch = branchOf(repo)
    const name = /'(.+?)'/.exec(up.at(0) ?? "")?.[1]
    const [mine, theirs] = [
      headOf(repo),
      name && repo.refs.get(`refs/remotes/${name}`),
    ]
    const { ahead, behind } =
      mine && theirs ? apart(repo, mine, theirs) : { ahead: 0, behind: 0 }
    const far = [ahead && `ahead ${ahead}`, behind && `behind ${behind}`]
      .filter(Boolean)
      .join(", ")
    const gone = name && !theirs ? " [gone]" : ""
    out.push(
      `## ${!mine ? `No commits yet on ${branch}` : (branch ?? "HEAD (no branch)")}${name && mine ? `...${name}` : ""}${far ? ` [${far}]` : gone}`
    )
  }
  const paths = [
    ...new Set([
      ...ready.map((d) => d.path),
      ...changed.map((d) => d.path),
      ...repo.clashes.keys(),
    ]),
  ].sort()
  for (const path of paths) {
    const c = repo.clashes.get(path)
    if (c) {
      out.push(
        `${{ both: "UU", added: "AA", us: "DU", them: "UD" }[clashKind(c)]} ${path}`
      )
      continue
    }
    const [x, y] = [ready, changed].map((all) =>
      all.find((d) => d.path === path)
    )
    const name = x?.was === undefined ? path : `${x.was} -> ${path}`
    out.push(`${letter(x)}${letter(y)} ${name}`)
  }
  return [...out, ...looseShown(ctx).map((p) => `?? ${p}`)]
}

export function status(ctx: Ctx, args: string[]) {
  const o = options("status", args, ["-s --short", "-b --branch", "--long"])
  if (o.rest.length || o.paths?.length) cant("statusPaths")
  ctx.say(
    ...(o.on.has("short")
      ? shortStatus(ctx, o.on.has("branch"))
      : statusLines(ctx))
  )
}

// --- diff ---

export function patch(d: Delta): string[] {
  const [a, b] = [d.was ?? d.path, d.path]
  const out = [`diff --git a/${a} b/${b}`]
  if (d.from === undefined) out.push("new file mode 100644")
  if (d.to === undefined) out.push("deleted file mode 100644")
  if (d.was !== undefined)
    out.push(
      `similarity index ${d.like}%`,
      `rename from ${d.was}`,
      `rename to ${d.path}`
    )
  if (d.from === d.to) return out
  const same = d.from !== undefined && d.to !== undefined
  out.push(
    `index ${blobShort(d.from)}..${blobShort(d.to)}${same ? " 100644" : ""}`
  )
  if (!d.from && !d.to) return out
  return [
    ...out,
    `--- ${d.from === undefined ? "/dev/null" : `a/${a}`}`,
    `+++ ${d.to === undefined ? "/dev/null" : `b/${b}`}`,
    ...hunksOf(d.from ?? "", d.to ?? ""),
  ]
}

const SHOWN = [
  "-p -u --patch",
  "--stat",
  "--shortstat",
  "--name-only",
  "--name-status",
]
function showDeltas(all: Delta[], on: Set<string>): string[] {
  const letter = (d: Delta) =>
    d.was !== undefined
      ? `R${String(d.like).padStart(3, "0")}\t${d.was}`
      : d.from === undefined
        ? "A"
        : d.to === undefined
          ? "D"
          : "M"
  const out: string[] = []
  if (on.has("name-only")) out.push(...all.map((d) => d.path))
  if (on.has("name-status"))
    out.push(...all.map((d) => `${letter(d)}\t${d.path}`))
  if (on.has("stat")) out.push(...stat(all))
  if (on.has("shortstat")) out.push(...shortStat(all))
  const other = ["name-only", "name-status", "stat", "shortstat"].some((n) =>
    on.has(n)
  )
  if (on.has("patch") || !other) {
    if (other && all.length) out.push("")
    out.push(...all.flatMap(patch))
  }
  return out
}

// Splits what's typed in commits and files, like Git does when there's no --.
function split(ctx: Ctx, rest: string[], paths?: string[]) {
  const { repo, folder } = ctx
  if (paths) return { revs: rest, files: paths }
  const at = rest.findIndex(
    (r) => !/\.\./.test(r) && !r.startsWith("^") && !find(repo, r)
  )
  if (at < 0) return { revs: rest, files: [] }
  const files = rest.slice(at)
  const known = new Set([...folder.files.keys(), ...repo.index.keys()])
  for (const f of files) {
    const here = [...known].some(
      (k) =>
        k === f.replace(/\/$/, "") || k.startsWith(`${f.replace(/\/$/, "")}/`)
    )
    if (!here && f !== "." && !/[*?]/.test(f)) mustFind(repo, f)
  }
  return { revs: rest.slice(0, at), files }
}

const only = (files: Files, specs: string[]): Files =>
  specs.length ? new Map([...files].filter(([p]) => matcher(specs)(p))) : files

export function diff(ctx: Ctx, args: string[]) {
  const { repo, folder } = ctx
  const o = options("diff", args, [
    ...SHOWN,
    "--staged --cached",
    "--color",
    "--no-color",
  ])
  const { revs, files } = split(ctx, o.rest, o.paths)
  const now: Files = new Map(
    [...repo.index.keys()].flatMap((p) =>
      folder.files.has(p) ? [[p, folder.files.get(p)!] as const] : []
    )
  )
  let [from, to]: Files[] = [repo.index, now]
  const range = /^(.*?)(\.{2,3})(.*)$/.exec(revs[0] ?? "")
  if (o.on.has("cached")) {
    from = filesAt(repo, revs[0] ? mustFind(repo, revs[0]) : headOf(repo))
    to = repo.index
  } else if (range) {
    const [a, b] = [range[1], range[3]].map((r) => mustFind(repo, r || "HEAD"))
    if (range[2] === "...") {
      const all = history(repo, [a]).find((c) => isIn(repo, c.id, b))
      from = filesAt(repo, all?.id)
    } else from = filesAt(repo, a)
    to = filesAt(repo, b)
  } else if (revs.length > 1) {
    ;[from, to] = revs.map((r) => filesAt(repo, mustFind(repo, r)))
  } else if (revs.length) from = filesAt(repo, mustFind(repo, revs[0]))
  else if (repo.clashes.size) {
    const chosen = matcher(files.length ? files : ["."])
    if ([...repo.clashes.keys()].some(chosen)) cant("combined")
  }
  const torn =
    o.on.has("cached") && !files.length ? [...repo.clashes.keys()] : []
  if (!torn.length)
    return ctx.say(
      ...showDeltas(deltas(only(from, files), only(to, files)), o.on)
    )
  // A file in a conflict isn't staged, so there's nothing to compare.
  if (o.on.size > 1) cant("combined")
  const without = (all: Files): Files =>
    new Map([...all].filter(([p]) => !torn.includes(p)))
  const said = [
    ...torn.map((path) => ({ path, lines: [`* Unmerged path ${path}`] })),
    ...deltas(without(from), without(to)).map((d) => ({
      path: d.path,
      lines: patch(d),
    })),
  ].sort((a, b) => (a.path < b.path ? -1 : 1))
  ctx.say(...said.flatMap((f) => f.lines))
}

// --- log and show ---

// Which names point at a commit, the way log shows them.
export function namesAt(repo: Repo, id: string) {
  const out = [...repo.refs.keys()]
    .filter((ref) => target(repo, repo.refs.get(ref)) === id)
    .sort()
    .reverse()
    .map((ref) => ({
      ref,
      name: ref.startsWith("refs/tags/")
        ? `tag: ${plainRef(ref)}`
        : ref === "refs/stash"
          ? ref
          : plainRef(ref),
    }))
  if (headOf(repo) !== id) return out.map((r) => r.name)
  const mine = "ref" in repo.head ? repo.head.ref : undefined
  return [
    mine ? `HEAD -> ${plainRef(mine)}` : "HEAD",
    ...out.filter((r) => r.ref !== mine).map((r) => r.name),
  ]
}
const decor = (repo: Repo, id: string) => {
  const names = namesAt(repo, id)
  return names.length ? ` (${names.join(", ")})` : ""
}

const indented = (message: string) =>
  message.split("\n").map((l) => (l ? `    ${l}` : "    "))

function full(repo: Repo, c: Commit): string[] {
  return [
    `commit ${c.id}${decor(repo, c.id)}`,
    ...(c.parents.length > 1
      ? [`Merge: ${c.parents.map(short).join(" ")}`]
      : []),
    `Author: ${c.author.name} <${c.author.email}>`,
    `Date:   ${dateOf(c.author.at)}`,
    "",
    ...indented(c.message),
  ]
}

const changedIn = (repo: Repo, c: Commit, files: string[] = []) =>
  deltas(only(filesAt(repo, c.parents.at(0)), files), only(c.files, files))

export function log(ctx: Ctx, args: string[]) {
  const { repo } = ctx
  const o = options("log", args, [
    ...SHOWN,
    "--oneline",
    "--graph",
    "--all",
    "--decorate",
    "--no-decorate",
    "--reverse",
    "--merges",
    "--no-merges",
    "--first-parent",
    "-n= --max-count=",
    "--author=",
    "--grep=",
    "-S=",
  ])
  const { revs, files } = split(ctx, o.rest, o.paths)
  if (!headOf(repo) && !revs.length && !o.on.has("all"))
    fatal(
      `your current branch '${branchOf(repo)}' does not have any commits yet`
    )
  const from: string[] = []
  const without: string[] = []
  for (const r of revs) {
    const range = /^(.*?)\.\.(\.?)(.*)$/.exec(r)
    if (range?.[2]) cant("threeDots")
    if (range) {
      without.push(mustFind(repo, range[1] || "HEAD"))
      from.push(mustFind(repo, range[3] || "HEAD"))
    } else if (r.startsWith("^")) without.push(mustFind(repo, r.slice(1)))
    else from.push(mustFind(repo, r))
  }
  if (o.on.has("all")) {
    for (const ref of [...repo.refs.keys()].sort())
      from.push(target(repo, repo.refs.get(ref))!)
    if (headOf(repo)) from.push(headOf(repo)!)
  }
  if (!from.length) from.push(headOf(repo)!)
  let commits = history(repo, from, without)
  if (o.on.has("first-parent")) {
    const line = new Set<string>()
    for (const start of from)
      for (
        let id: string | undefined = start;
        id;
        id = commitAt(repo, id)?.parents[0]
      )
        line.add(id)
    commits = commits.filter((c) => line.has(c.id))
  }
  const graph = o.on.has("graph")
  if (
    graph &&
    (files.length || o.on.has("reverse") || o.on.has("first-parent"))
  )
    cant("graphWith")
  if (graph) commits = inLines(commits)
  if (files.length)
    commits = commits.filter((c) =>
      c.parents.length > 1
        ? c.parents.every(
            (p) =>
              deltas(only(filesAt(repo, p), files), only(c.files, files)).length
          )
        : changedIn(repo, c, files).length
    )
  if (files.length && commits.some((c) => c.parents.length > 1))
    cant("logMerges")
  const search = (text?: string) => {
    if (text === undefined) return () => true
    // Only plain words, because Git reads anything else as a pattern of its own kind.
    if (/[\\^$.*[\]]/.test(text)) cant("logPattern")
    return (line: string) => line.includes(text)
  }
  const [words, who] = [o.get("grep"), o.get("author")]
  const [says, isBy] = [search(words), search(who)]
  const piece = o.get("S")
  commits = commits.filter(
    (c) =>
      says(c.message) &&
      isBy(`${c.author.name} <${c.author.email}>`) &&
      (!piece ||
        (c.parents.length < 2 &&
          changedIn(repo, c, files).some(
            (d) =>
              (d.from ?? "").split(piece).length !==
              (d.to ?? "").split(piece).length
          ))) &&
      (!o.on.has("merges") || c.parents.length > 1) &&
      (!o.on.has("no-merges") || c.parents.length < 2)
  )
  if (
    graph &&
    (words || who || piece || o.on.has("merges") || o.on.has("no-merges"))
  )
    cant("graphWith")
  const most = o.get("max-count")
  if (most !== undefined && !/^-?\d+$/.test(most))
    fatal(`'${most}': not an integer`)
  const all = commits
  if (most !== undefined)
    commits = commits.slice(0, Number(most) < 0 ? undefined : Number(most))
  if (o.on.has("reverse")) commits = commits.reverse()

  const one = o.on.has("oneline")
  const plain = o.on.has("no-decorate")
  const asked = ["patch", "stat", "shortstat", "name-only", "name-status"].some(
    (n) => o.on.has(n)
  )
  const said = commits.map((c) => {
    const lines = one
      ? [`${short(c.id)}${plain ? "" : decor(repo, c.id)} ${titleOf(c)}`]
      : full(repo, c)
    if (plain && !one) lines[0] = `commit ${c.id}`
    if (!asked || c.parents.length > 1) return lines
    const changes = showDeltas(changedIn(repo, c, files), o.on)
    return changes.length ? [...lines, ...(one ? [] : [""]), ...changes] : lines
  })
  if (graph) return ctx.say(...drawn(commits, all, said, !one))
  ctx.say(...said.flatMap((lines, i) => (i && !one ? ["", ...lines] : lines)))
}

export function show(ctx: Ctx, args: string[]) {
  const { repo } = ctx
  const o = options("show", args, [...SHOWN, "--oneline"])
  const things = o.rest.length ? o.rest : ["HEAD"]
  const isFile = (p: string) =>
    !find(repo, p) && (ctx.folder.files.has(p) || repo.index.has(p))
  if (o.paths?.length || o.rest.some(isFile)) cant("showPaths")
  if (!headOf(repo) && !o.rest.length)
    fatal(
      `your current branch '${branchOf(repo)}' does not have any commits yet`
    )
  things.forEach((thing, i) => {
    const cut = thing.indexOf(":")
    const rev = cut < 0 ? thing : thing.slice(0, cut)
    const path = cut < 0 ? undefined : thing.slice(cut + 1)
    if (path !== undefined) {
      const id = rev === "" ? undefined : find(repo, rev)
      if (rev !== "" && !id) fatal(`invalid object name '${rev}'.`)
      const files = rev === "" ? repo.index : filesAt(repo, id)
      const text = files.get(path.replace(/^\.\//, ""))
      if (text === undefined)
        fatal(
          ctx.folder.files.has(path)
            ? `path '${path}' exists on disk, but not in '${rev}'`
            : `path '${path}' does not exist in '${rev}'`
        )
      ctx.say(...text!.replace(/\n$/, "").split("\n"))
      return
    }
    const c = commitAt(repo, mustFind(repo, thing))!
    if (repo.tags.has(repo.refs.get(`refs/tags/${thing}`) ?? "")) {
      const tag = repo.tags.get(repo.refs.get(`refs/tags/${thing}`)!)!
      ctx.say(
        `tag ${thing}`,
        `Tagger: ${tag.by.name} <${tag.by.email}>`,
        `Date:   ${dateOf(tag.by.at)}`,
        "",
        ...tag.message.split("\n"),
        ""
      )
    }
    if (
      c.parents.length > 1 &&
      deltas(filesAt(repo, c.parents[1]), c.files).length
    ) {
      const both = c.parents.map((p) =>
        deltas(filesAt(repo, p), c.files, false)
      )
      if (both[0].some((d) => both[1].some((e) => e.path === d.path)))
        cant("combined")
    }
    const lines = o.on.has("oneline")
      ? [`${short(c.id)}${decor(repo, c.id)} ${titleOf(c)}`]
      : full(repo, c)
    const changes =
      c.parents.length > 1 && !o.on.has("stat")
        ? []
        : showDeltas(changedIn(repo, c), o.on)
    if (i && !o.on.has("oneline")) ctx.say("")
    ctx.say(
      ...lines,
      ...(changes.length || c.parents.length > 1
        ? [...(o.on.has("oneline") ? [] : [""]), ...changes]
        : [])
    )
  })
}

export function reflog(ctx: Ctx, args: string[]) {
  const { repo } = ctx
  const o = options("reflog", args[0] === "show" ? args.slice(1) : args, [
    "-n= --max-count=",
    "--oneline",
  ])
  const name = o.rest.at(0) ?? "HEAD"
  if (["expire", "delete", "exists", "list"].includes(name)) cant("reflogOther")
  const ref =
    name === "HEAD"
      ? "HEAD"
      : [`refs/heads/${name}`, `refs/remotes/${name}`, `refs/${name}`].find(
          (r) => repo.refs.has(r)
        )
  if (!ref) mustFind(repo, name)
  if (name === "HEAD" && !headOf(repo) && !repo.moves.get("HEAD")?.length)
    fatal(
      `your current branch '${branchOf(repo)}' does not have any commits yet`
    )
  const most = Number(o.get("max-count") ?? Infinity)
  ctx.say(
    ...(repo.moves.get(ref!) ?? [])
      .map((m, i) => ({ ...m, i }))
      .filter((m) => m.to !== NO_ID)
      .slice(0, most)
      .map(
        (m) =>
          `${short(m.to)}${decor(repo, m.to)} ${ref!.startsWith("refs/remotes/") ? ref : name}@{${m.i}}: ${m.what}`
      )
  )
}

export const badPath = (specs: string[], files: Iterable<string>) => {
  const first = missed(specs, files).at(0)
  if (first !== undefined)
    fail(1, `error: pathspec '${first}' did not match any file(s) known to git`)
}
