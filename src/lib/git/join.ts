import { joinTexts } from "./diff"
import {
  branchOf,
  commitAt,
  deltas,
  filesAt,
  headOf,
  history,
  isIn,
  makeCommit,
  moveHead,
  noteMove,
  setRef,
  short,
  titleOf,
  upstreamOf,
  type Clash,
  type Commit,
  type Files,
  type Repo,
} from "./repo"
import { forkOf } from "./remote"
import { mustBeWhole, summary, tidy } from "./save"
import {
  baseOf,
  cant,
  fail,
  fatal,
  find,
  findRef,
  force,
  modes,
  mustFind,
  options,
  refuse,
  signer,
  staged,
  stat,
  switchFiles,
  unstaged,
  type Ctx,
} from "./tools"

// Joining two lines of work: merge, cherry-pick, revert and rebase.

type Result = {
  files: Files
  clashes: Map<string, Clash>
  // What's in the folder for the files that clash.
  torn: Files
  said: string[]
}

// Joins two sides that started from the same files. A file only one side touched is
// that side's.
export function joinFiles(
  base: Files,
  ours: Files,
  theirs: Files,
  names: [string, string]
): Result {
  const out: Result = {
    files: new Map(),
    clashes: new Map(),
    torn: new Map(),
    said: [],
  }
  // Git follows a file that got another name on one side. This terminal doesn't.
  for (const [side, other] of [
    [ours, theirs],
    [theirs, ours],
  ])
    for (const d of deltas(base, side))
      if (d.was !== undefined && other.get(d.was) !== base.get(d.was))
        cant("renameJoin")
  const paths = [...new Set([...base.keys(), ...ours.keys(), ...theirs.keys()])]
  for (const path of paths.sort()) {
    const [b, o, t] = [base, ours, theirs].map((side) => side.get(path))
    if (o === t || b === t) {
      if (o !== undefined) out.files.set(path, o)
      continue
    }
    if (b === o) {
      if (t !== undefined) out.files.set(path, t)
      continue
    }
    if (o === undefined || t === undefined) {
      const [gone, kept] = o === undefined ? names : [names[1], names[0]]
      out.said.push(
        `CONFLICT (modify/delete): ${path} deleted in ${gone} and modified in ${kept}.  Version ${kept} of ${path} left in tree.`
      )
      out.torn.set(path, (o ?? t)!)
      out.clashes.set(path, { base: b, ours: o, theirs: t })
      continue
    }
    const { text, clash } = joinTexts(b ?? "", o, t, names)
    out.said.push(`Auto-merging ${path}`)
    if (!clash) {
      out.files.set(path, text)
      continue
    }
    out.said.push(
      `CONFLICT (${b === undefined ? "add/add" : "content"}): Merge conflict in ${path}`
    )
    out.torn.set(path, text)
    out.clashes.set(path, { base: b, ours: o, theirs: t })
  }
  return out
}

// Brings the folder to the joined files, or says why it can't. Nothing changes then.
export function bring(ctx: Ctx, from: Files, result: Result, then: string) {
  const { repo, folder } = ctx
  const to = new Map([...result.files, ...result.torn])
  const early = staged(repo)
  if (early.length)
    return [
      "error: Your local changes to the following files would be overwritten by merge:",
      `  ${early.map((d) => d.path).join(" ")}`,
    ]
  const blocked = switchFiles(ctx, from, to)
  if (blocked) return refuse(blocked, "merge", then)
  for (const [path, clash] of result.clashes) {
    repo.index.delete(path)
    repo.clashes.set(path, clash)
    folder.files.set(path, result.torn.get(path)!)
  }
}

// --- merge ---

// What a merge calls the other side.
function nameFor(repo: Repo, text: string) {
  const ref = findRef(repo, text)
  const into = branchOf(repo)
  const end = into === "main" ? "" : ` into ${into ?? "HEAD"}`
  if (ref?.startsWith("refs/heads/")) return `Merge branch '${text}'${end}`
  if (ref?.startsWith("refs/remotes/"))
    return `Merge remote-tracking branch '${text}'${end}`
  if (ref?.startsWith("refs/tags/")) return `Merge tag '${text}'${end}`
  return `Merge commit '${text}'${end}`
}

export function merge(ctx: Ctx, args: string[]) {
  const { repo } = ctx
  const o = options("merge", args, [
    "-m= --message=",
    "--no-ff",
    "--ff",
    "--ff-only",
    "--squash",
    "--abort",
    "--continue",
    "--no-edit",
    "--edit",
    "--stat",
    "--no-commit",
  ])
  const going = repo.doing?.is === "merge"
  if (o.on.has("abort")) {
    if (!going) fatal("There is no merge to abort (MERGE_HEAD missing).")
    backOut(ctx, headOf(repo)!)
    moveHead(repo, headOf(repo)!, "reset: moving to HEAD")
    return
  }
  if (o.on.has("continue")) {
    if (!going) fatal("There is no merge in progress (MERGE_HEAD missing).")
    return "commit"
  }
  if (o.on.has("squash") || o.on.has("no-commit")) cant("mergeSquash")
  mustBeWhole(repo, "Merging")
  if (going)
    fatal(
      "You have not concluded your merge (MERGE_HEAD exists).",
      "Please, commit your changes before you merge."
    )
  if (repo.doing) cant("mergeInside")
  if (o.rest.length > 1) cant("octopus")
  const branch = branchOf(repo)
  const text = o.rest.at(0) ?? upstreamOf(repo, branch)?.ref
  if (text === undefined)
    return fatal(
      branch ? "No remote for the current branch." : "No current branch."
    )
  if (text === "-") cant("mergeDash")
  const id = find(repo, text)
  if (!id)
    return fail(
      1,
      `merge: ${text} - not something we can merge`,
      ...(repo.refs.has(`refs/remotes/origin/${text}`)
        ? ["", "Did you mean this?", `\torigin/${text}`]
        : [])
    )
  const given = o.all("message")
  joinWith(ctx, id, {
    message: given.length ? tidy(given.join("\n\n")) : nameFor(repo, text),
    asked: given.length > 0,
    ff: o.on.has("no-ff") ? "never" : o.on.has("ff-only") ? "only" : "may",
    log: `merge ${text}`,
    name: text,
  })
}

export function joinWith(
  ctx: Ctx,
  id: string,
  how: {
    message: string
    // Someone typed the message, so there's no editor for it.
    asked?: boolean
    ff: "may" | "only" | "never"
    // The start of the line in the reflog.
    log: string
    name: string
  }
) {
  const { repo, say } = ctx
  const head = headOf(repo)
  if (!head) return cant("mergeEmpty")
  if (isIn(repo, id, head)) return say("Already up to date.")
  const [mine, theirs] = [filesAt(repo, head), filesAt(repo, id)]
  const changes = deltas(mine, theirs)
  const quick = isIn(repo, head, id)
  repo.before = head
  if (quick && how.ff !== "never") {
    say(`Updating ${short(head)}..${short(id)}`)
    const blocked = switchFiles(ctx, mine, theirs)
    if (blocked) fail(1, ...refuse(blocked, "merge", "merge"))
    say("Fast-forward", ...stat(changes), ...modes(changes))
    moveHead(repo, id, `${how.log}: Fast-forward`)
    return
  }
  if (how.ff === "only")
    fail(
      128,
      "hint: Diverging branches can't be fast-forwarded, you need to either:",
      "hint:",
      "hint: \tgit merge --no-ff",
      "hint:",
      "hint: or:",
      "hint:",
      "hint: \tgit rebase",
      "hint:",
      'hint: Disable this message with "git config set advice.diverging false"',
      "fatal: Not possible to fast-forward, aborting."
    )
  const base = baseOf(repo, head, id)
  if (!base) fatal("refusing to merge unrelated histories")
  const result = joinFiles(filesAt(repo, base), mine, theirs, [
    "HEAD",
    how.name,
  ])
  const no = bring(ctx, mine, result, "merge")
  if (no) fail(2, ...no, "Merge with strategy ort failed.")
  say(...result.said)
  const torn = [...result.clashes.keys()]
  repo.doing = { is: "merge", id, message: how.message, torn }
  if (result.clashes.size)
    fail(1, "Automatic merge failed; fix conflicts and then commit the result.")
  if (!how.asked) ctx.note("editor", "ready")
  const me = signer(ctx)
  const c = makeCommit(repo, {
    parents: [head, id],
    author: me,
    committer: me,
    message: how.message,
    files: repo.index,
  })
  repo.doing = undefined
  const done = "Merge made by the 'ort' strategy."
  moveHead(repo, c.id, `${how.log}: ${done}`)
  const all = deltas(mine, c.files)
  say(done, ...stat(all), ...modes(all))
}

// Back to how it was before a merge or a pick stopped halfway.
function backOut(ctx: Ctx, to: string) {
  const { repo, folder } = ctx
  const files = filesAt(repo, to)
  // What wasn't part of it stays the way it is.
  const mine = new Map(
    unstaged(ctx)
      .filter((d) => !repo.clashes.has(d.path) && files.get(d.path) === d.from)
      .map((d) => [d.path, d.to] as const)
  )
  force(ctx, files)
  for (const [path, text] of mine)
    if (text === undefined) folder.files.delete(path)
    else folder.files.set(path, text)
  repo.doing = undefined
}

// --- cherry-pick and revert ---

const NAMES = { pick: "cherry-pick", revert: "revert" } as const
type Pick = keyof typeof NAMES

const undone = (c: Commit) => {
  const title = titleOf(c)
  const again = /^Revert "(?!Revert ")(.*)"$/.exec(title)?.[1]
  return again === undefined ? `Revert "${title}"` : `Reapply "${again}"`
}

type Plan = {
  is: Pick
  // The commits after this one, and where it all started.
  left: string[]
  start: string
  // Which side of a merge to go back to.
  line?: number
  // Say where it came from.
  x?: boolean
  noEdit?: boolean
}

function pickOne(ctx: Ctx, id: string, plan: Plan) {
  const { is, left, start, line, x, noEdit } = plan
  const { repo, say } = ctx
  const c = commitAt(repo, id)!
  const command = NAMES[is]
  if (c.parents.length > 1 && line === undefined)
    fail(
      128,
      `error: commit ${id} is a merge but no -m option was given.`,
      `fatal: ${command} failed`
    )
  if (c.parents.length < 2 && line !== undefined)
    fail(
      128,
      `error: mainline was specified but commit ${id} is not a merge.`,
      `fatal: ${command} failed`
    )
  const parent = c.parents.at((line ?? 1) - 1)
  const before = filesAt(repo, parent)
  const head = headOf(repo)
  if (!head) return cant("mergeEmpty")
  const mine = filesAt(repo, head)
  const label = `${short(id)} (${titleOf(c)})`
  const [base, theirs, name] =
    is === "pick"
      ? [before, c.files, label]
      : [
          c.files,
          before,
          parent === undefined ? "(empty tree)" : `parent of ${label}`,
        ]
  const message =
    is === "pick"
      ? x
        ? `${c.message}\n\n(cherry picked from commit ${id})`
        : c.message
      : `${undone(c)}\n\nThis reverts commit ${id}${line === undefined ? "" : `, reversing\nchanges made to ${parent}`}.`
  if (staged(repo).length)
    fail(
      128,
      `error: your local changes would be overwritten by ${command}.`,
      "hint: commit your changes or stash them to proceed.",
      `fatal: ${command} failed`
    )
  const result = joinFiles(base, mine, theirs, ["HEAD", name])
  const no = bring(ctx, mine, result, "merge")
  if (no) fail(128, ...no, `fatal: ${command} failed`)
  say(...result.said)
  const doing = {
    is,
    id,
    message,
    torn: [...result.clashes.keys()],
    author: is === "pick" ? c.author : undefined,
    left,
    start,
  }
  if (result.clashes.size) {
    repo.doing = doing
    fail(
      1,
      `error: could not ${is === "pick" ? "apply" : "revert"} ${short(id)}... ${titleOf(c)}`,
      "hint: After resolving the conflicts, mark them with",
      'hint: "git add/rm <pathspec>", then run',
      `hint: "git ${command} --continue".`,
      `hint: You can instead skip this commit with "git ${command} --skip".`,
      `hint: To abort and get back to the state before "git ${command}",`,
      `hint: run "git ${command} --abort".`,
      'hint: Disable this message with "git config set advice.mergeConflict false"'
    )
  }
  if (!deltas(mine, repo.index).length) {
    repo.doing = doing
    cant("emptyPick")
  }
  if (is === "revert" && !noEdit) ctx.note("editor", "ready")
  finishPick(ctx, doing, noEdit)
}

function finishPick(
  ctx: Ctx,
  doing: { is: Pick; message: string; author?: Commit["author"] },
  noEdit = false,
  after = false
) {
  const { repo } = ctx
  const me = signer(ctx)
  const c = makeCommit(repo, {
    parents: [headOf(repo)!],
    author: doing.author ?? me,
    committer: me,
    message: doing.message,
    files: repo.index,
  })
  repo.doing = undefined
  const kind = !after
    ? NAMES[doing.is]
    : doing.is === "pick"
      ? "commit (cherry-pick)"
      : "commit"
  moveHead(repo, c.id, `${kind}: ${titleOf(c)}`)
  ctx.say(...summary(repo, c, !!doing.author || noEdit))
}

export function pick(ctx: Ctx, is: Pick, args: string[]) {
  const { repo } = ctx
  const command = NAMES[is]
  const o = options(command, args, [
    "--continue",
    "--abort",
    "--skip",
    "--no-edit",
    "-e --edit",
    "-n --no-commit",
    "-m= --mainline=",
    ...(is === "pick" ? ["-x"] : []),
  ])
  const { doing } = repo
  // The two finish each other's work.
  const going =
    doing?.is === "pick" || doing?.is === "revert" ? doing : undefined
  const verb = ["continue", "abort", "skip"].find((v) => o.on.has(v))
  if (verb && !going)
    fail(
      128,
      ...(verb === "skip"
        ? [`error: no ${command} in progress`]
        : [`error: no cherry-pick or revert in progress`]),
      `fatal: ${command} failed`
    )
  if (going && verb === "abort") {
    backOut(ctx, going.start)
    return moveHead(repo, going.start, `reset: moving to ${going.start}`)
  }
  if (going && verb) {
    if (verb === "continue") {
      mustBeWhole(repo, "Committing")
      if (!staged(repo).length) cant("emptyPick")
      ctx.note("editor", "ready")
      finishPick(ctx, going, false, true)
    } else {
      const head = headOf(repo)!
      backOut(ctx, head)
      moveHead(repo, head, `reset: moving to ${head}`)
    }
    going.left.forEach((id, i) =>
      pickOne(ctx, id, {
        is: going.is,
        left: going.left.slice(i + 1),
        start: going.start,
      })
    )
    return
  }
  if (o.on.has("no-commit")) cant("pickNoCommit")
  if (!o.rest.length) cant("pickNothing")
  const ids = o.rest.flatMap((text) => {
    const [from, to] = text.split("..")
    if (!text.includes("..")) {
      const id = find(repo, text)
      return id ?? fatal(`bad revision '${text}'`)
    }
    const all = history(
      repo,
      [mustFind(repo, to || "HEAD")],
      [mustFind(repo, from || "HEAD")]
    ).map((c) => c.id)
    return is === "pick" ? all.reverse() : all
  })
  if (repo.clashes.size)
    fail(
      128,
      `error: ${is === "pick" ? "Cherry-picking" : "Reverting"} is not possible because you have unmerged files.`,
      "hint: Fix them up in the work tree, and then use 'git add/rm <file>'",
      "hint: as appropriate to mark resolution and make a commit.",
      `fatal: ${command} failed`
    )
  if (doing) cant("mergeInside")
  const line = o.get("mainline")
  const start = headOf(repo)!
  ids.forEach((id, i) =>
    pickOne(ctx, id, {
      is,
      left: ids.slice(i + 1),
      start,
      line: line === undefined ? undefined : Number(line),
      x: o.on.has("x"),
      noEdit: o.on.has("no-edit"),
    })
  )
}

// --- rebase ---

const samePatch = (repo: Repo, a: Commit, b: Commit) => {
  const [x, y] = [a, b].map((c) =>
    deltas(filesAt(repo, c.parents.at(0)), c.files, false)
  )
  return (
    x.length === y.length &&
    x.every(
      (d, i) => d.path === y[i].path && d.from === y[i].from && d.to === y[i].to
    )
  )
}

// Moving commits only starts when everything is saved.
export function mustBeClean(ctx: Ctx, what: "rebase" | "pull with rebase") {
  const { repo } = ctx
  const [dirty, ready] = [unstaged(ctx).length, staged(repo).length]
  if (dirty || ready || repo.clashes.size)
    fail(
      what === "rebase" ? 1 : 128,
      ...(dirty || repo.clashes.size
        ? [`error: cannot ${what}: You have unstaged changes.`]
        : []),
      ...(ready
        ? [
            dirty
              ? "error: additionally, your index contains uncommitted changes."
              : `error: cannot ${what}: Your index contains uncommitted changes.`,
          ]
        : []),
      "error: Please commit or stash them."
    )
}

export function rebase(ctx: Ctx, args: string[], log = "rebase") {
  const { repo, say } = ctx
  const o = options("rebase", args, [
    "--continue",
    "--abort",
    "--skip",
    "--onto=",
  ])
  const { doing } = repo
  const going = doing?.is === "rebase" ? doing : undefined
  const verb = ["continue", "abort", "skip"].find((v) => o.on.has(v))
  if (verb && !going) fatal("no rebase in progress")
  if (going && !verb) cant("rebaseTwice")
  if (going && verb === "abort") {
    force(ctx, filesAt(repo, going.start))
    const what = `rebase (abort): returning to ${going.branch ? `refs/heads/${going.branch}` : going.start}`
    noteMove(repo, "HEAD", { from: headOf(repo)!, to: going.start, what })
    repo.head = going.branch
      ? { ref: `refs/heads/${going.branch}` }
      : { id: going.start }
    repo.doing = undefined
    return
  }
  if (going) {
    if (verb === "continue") {
      if (repo.clashes.size)
        fail(
          1,
          ...[...repo.clashes.keys()].sort().map((p) => `${p}: needs merge`),
          "You must edit all merge conflicts and then",
          "mark them as resolved using git add"
        )
      if (unstaged(ctx).length) cant("rebaseUnstaged")
      if (staged(repo).length) {
        ctx.note("editor", "ready")
        const was = commitAt(repo, going.id)!
        const c = makeCommit(repo, {
          parents: [headOf(repo)!],
          author: was.author,
          committer: signer(ctx),
          message: was.message,
          files: repo.index,
        })
        moveHead(repo, c.id, `rebase (continue): ${titleOf(c)}`)
        say(...summary(repo, c, false))
      }
    } else force(ctx, filesAt(repo, headOf(repo)))
    return pickAll(ctx, going.left, going, "rebase")
  }

  if (doing) cant("mergeInside")
  if (o.rest.length > 1) cant("rebaseOther")
  const branch = branchOf(repo)
  const upstream = o.rest.at(0) ?? upstreamOf(repo, branch)?.ref
  if (upstream === undefined)
    return fail(
      1,
      ...(branch
        ? ["There is no tracking information for the current branch."]
        : ["You are not currently on a branch."]),
      "Please specify which branch you want to rebase against.",
      "See git-rebase(1) for details.",
      "",
      "    git rebase '<branch>'",
      "",
      ...(branch
        ? [
            "If you wish to set tracking information for this branch you can do so with:",
            "",
            `    git branch --set-upstream-to=origin/<branch> ${branch}`,
            "",
          ]
        : [])
    )
  const head = headOf(repo)
  const base = find(repo, upstream)
  if (!base) return fatal(`invalid upstream '${upstream}'`)
  const target = o.get("onto")
  const onto = target === undefined ? base : find(repo, target)
  if (!onto) return fatal(`Does not point to a valid commit: ${target}`)
  if (!head) return cant("mergeEmpty")
  mustBeClean(ctx, "rebase")
  // Without a name, what the server had once and threw away stays behind.
  const fork = o.rest.length ? undefined : forkOf(repo, upstream)
  const mine = history(repo, [head], [base, ...(fork ? [fork] : [])]).reverse()
  const split = baseOf(repo, head, base)
  const linear = mine.every((c) => c.parents.length < 2)
  const whole = !fork || isIn(repo, fork, base)
  if (split === onto && base === onto && linear && whole)
    return say(
      branch ? `Current branch ${branch} is up to date.` : "HEAD is up to date."
    )
  const theirs = history(repo, [base], [head]).filter(
    (c) => c.parents.length < 2
  )
  const single = mine.filter((c) => c.parents.length < 2)
  const known = single.filter((c) => theirs.some((t) => samePatch(repo, c, t)))
  if (known.length)
    say(
      ...known.map(
        (c) => `warning: skipped previously applied commit ${short(c.id)}`
      ),
      "hint: use --reapply-cherry-picks to include skipped commits",
      'hint: Disable this message with "git config set advice.skippedCherryPicks false"'
    )
  const todo = single.filter((c) => !known.includes(c)).map((c) => c.id)
  const blocked = switchFiles(ctx, filesAt(repo, head), filesAt(repo, onto))
  if (blocked)
    fail(
      1,
      ...refuse(blocked, "checkout", "switch branches"),
      "error: could not detach HEAD"
    )
  // Commits that are in the right place already stay the same commits.
  const done: string[] = []
  let at = onto
  while (commitAt(repo, todo[0])?.parents.at(0) === at) {
    at = todo.shift()!
    done.push(at)
  }
  switchFiles(ctx, filesAt(repo, onto), filesAt(repo, at))
  repo.before = head
  repo.head = { id: at }
  noteMove(repo, "HEAD", {
    from: head,
    to: at,
    what: `${log} (start): checkout ${log.includes("pull") ? onto : (target ?? upstream)}`,
  })
  pickAll(ctx, todo, { branch, start: head, onto, done }, log)
}

function pickAll(
  ctx: Ctx,
  todo: string[],
  plan: { branch?: string; start: string; onto: string; done: string[] },
  log: string
) {
  const { repo, say } = ctx
  const { branch, start, onto } = plan
  const done = [...plan.done]
  for (const [i, id] of todo.entries()) {
    const c = commitAt(repo, id)!
    done.push(id)
    const head = headOf(repo)!
    const mine = filesAt(repo, head)
    const label = `${short(id)} (${titleOf(c)})`
    const base = filesAt(repo, c.parents.at(0))
    const result = joinFiles(base, mine, c.files, ["HEAD", label])
    const no = bring(ctx, mine, result, "merge")
    if (no) cant("rebaseUntracked")
    if (result.clashes.size) {
      say(...result.said)
      repo.doing = {
        is: "rebase",
        branch,
        start,
        onto,
        done,
        left: todo.slice(i + 1),
        id,
      }
      fail(
        1,
        `error: could not apply ${short(id)}... ${titleOf(c)}`,
        "hint: Resolve all conflicts manually, mark them as resolved with",
        'hint: "git add/rm <conflicted_files>", then run "git rebase --continue".',
        'hint: You can instead skip this commit: run "git rebase --skip".',
        'hint: To abort and get back to the state before "git rebase", run "git rebase --abort".',
        'hint: Disable this message with "git config set advice.mergeConflict false"',
        `Could not apply ${short(id)}... # ${titleOf(c)}`
      )
    }
    if (!deltas(mine, repo.index).length && deltas(base, c.files).length) {
      say(`dropping ${id} ${titleOf(c)} -- patch contents already upstream`)
      continue
    }
    const next = makeCommit(repo, {
      parents: [head],
      author: c.author,
      committer: signer(ctx),
      message: c.message,
      files: repo.index,
    })
    moveHead(repo, next.id, `${log} (pick): ${titleOf(c)}`)
  }
  repo.doing = undefined
  const at = headOf(repo)!
  if (!branch) return say("Successfully rebased and updated detached HEAD.")
  const ref = `refs/heads/${branch}`
  setRef(repo, ref, at, `${log} (finish): ${ref} onto ${onto}`)
  repo.head = { ref }
  noteMove(repo, "HEAD", {
    from: at,
    to: at,
    what: `${log} (finish): returning to ${ref}`,
  })
  say(`Successfully rebased and updated ${ref}.`)
}
