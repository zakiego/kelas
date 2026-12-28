import { statusLines } from "./inspect"
import {
  branchOf,
  commitAt,
  deltas,
  filesAt,
  headOf,
  makeCommit,
  makeTag,
  moveHead,
  personOf,
  plainRef,
  short,
  titleOf,
  type Commit,
  type Repo,
} from "./repo"
import {
  cant,
  dateOf,
  fail,
  fatal,
  find,
  matcher,
  missed,
  modes,
  options,
  shortStat,
  signer,
  Unknown,
  type Ctx,
} from "./tools"

// commit, tag and config.

export const summary = (
  repo: Repo,
  c: Commit,
  dated = false,
  again = false
) => {
  const all =
    c.parents.length > 1 ? [] : deltas(filesAt(repo, c.parents.at(0)), c.files)
  const where = branchOf(repo) ?? "detached HEAD"
  return [
    `[${where}${c.parents.length || again ? "" : " (root-commit)"} ${short(c.id)}] ${titleOf(c)}`,
    ...(c.author.name !== c.committer.name ||
    c.author.email !== c.committer.email
      ? [` Author: ${c.author.name} <${c.author.email}>`]
      : []),
    ...(dated ? [` Date: ${dateOf(c.author.at)}`] : []),
    ...shortStat(all),
    ...modes(all),
  ]
}

// Git leaves out empty lines around a message, and the ones that are too many inside.
export const tidy = (message: string) =>
  message
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n")
    .replace(/^\n+|\n+$/g, "")
    .replace(/\n{3,}/g, "\n\n")

// Most commands have to wait until a conflict is solved.
export function mustBeWhole(repo: Repo, what: string) {
  if (repo.clashes.size)
    fail(
      128,
      ...(what === "Committing"
        ? [...repo.clashes.keys()].sort().map((p) => `U\t${p}`)
        : []),
      `error: ${what} is not possible because you have unmerged files.`,
      "hint: Fix them up in the work tree, and then use 'git add/rm <file>'",
      "hint: as appropriate to mark resolution and make a commit.",
      "fatal: Exiting because of an unresolved conflict."
    )
}

export function commit(ctx: Ctx, args: string[]) {
  const { repo, folder } = ctx
  const o = options("commit", args, [
    "-m= --message=",
    "-a --all",
    "--amend",
    "--no-edit",
    "--allow-empty",
    "-q --quiet",
  ])
  const words = [...o.rest, ...(o.paths ?? [])]
  if (words.length) {
    const known = [...repo.index.keys(), ...repo.clashes.keys()]
    const lost = missed(words, known)
    if (!lost.length) cant("commitPaths")
    // Nearly always a message without quotes around it.
    ctx.note("quotes")
    fail(
      1,
      ...lost.map(
        (w) => `error: pathspec '${w}' did not match any file(s) known to git`
      )
    )
  }
  const { doing } = repo
  const head = headOf(repo)
  const old = commitAt(repo, head)
  const amend = o.on.has("amend")
  if (amend && !old) fatal("You have nothing to amend.")
  if (doing?.is === "rebase") cant("commitInRebase")
  const picking = doing && doing.is !== "rebase" ? doing : undefined
  if (amend && picking && picking.is !== "revert")
    fatal(
      `You are in the middle of a ${picking.is === "merge" ? "merge" : "cherry-pick"} -- cannot amend.`
    )
  if (!o.on.has("all")) mustBeWhole(repo, "Committing")
  if (picking && picking.is !== "merge" && picking.left.length) cant("pickMore")

  const was = new Map(repo.index)
  if (o.on.has("all")) {
    for (const path of [...repo.index.keys(), ...repo.clashes.keys()]) {
      const text = folder.files.get(path)
      if (text === undefined) repo.index.delete(path)
      else repo.index.set(path, text)
    }
    repo.clashes.clear()
  }
  const parents = amend
    ? old!.parents
    : [
        ...(head ? [head] : []),
        ...(picking?.is === "merge" ? [picking.id] : []),
      ]
  const change = deltas(filesAt(repo, parents.at(0)), repo.index)
  if (!change.length && !o.on.has("allow-empty") && parents.length < 2) {
    if (picking || (amend && !parents.length)) cant("emptyPick")
    // Said before the staging area goes back, like Git does.
    const lines = statusLines(ctx, true)
    repo.index = was
    fail(
      1,
      ...lines,
      ...(amend
        ? [
            "You asked to amend the most recent commit, but doing so would make",
            "it empty. You can repeat your command with --allow-empty, or you can",
            'remove the commit entirely with "git reset HEAD^".',
          ]
        : [])
    )
  }
  const given = o.all("message")
  // Git asks for a message in a text editor, and starts it with this.
  // Its lines with # go away when the editor closes. Without an editor they stay.
  const torn = !amend && o.on.has("no-edit") ? (picking?.torn ?? []) : []
  const start = [
    amend ? old!.message : (picking?.message ?? ""),
    ...(torn.length
      ? [["# Conflicts:", ...torn.map((p) => `#\t${p}`)].join("\n")]
      : []),
  ].join("\n\n")
  if (!given.length && !o.on.has("no-edit")) ctx.note("editor")
  const message = tidy(given.length ? given.join("\n\n") : start)
  if (!message) {
    repo.index = was
    fail(1, "Aborting commit due to empty commit message.")
  }
  const me = signer(ctx)
  const author =
    (amend && old!.author) || (picking?.is === "pick" && picking.author) || me
  const c = makeCommit(repo, {
    parents,
    author,
    committer: me,
    message,
    files: new Map(repo.index),
  })
  const kind = amend
    ? " (amend)"
    : parents.length > 1
      ? " (merge)"
      : picking?.is === "pick"
        ? " (cherry-pick)"
        : head
          ? ""
          : " (initial)"
  moveHead(repo, c.id, `commit${kind}: ${titleOf(c)}`)
  if (picking) repo.doing = undefined
  if (!o.on.has("quiet")) ctx.say(...summary(repo, c, author !== me, amend))
}

// --- tag ---

export const BAD_NAME =
  /(?:^[-.])|\.\.|[\s~^:?*[\\]|\/$|\.lock$|@\{|^@$|\/\/|\.$/

export function tag(ctx: Ctx, args: string[]) {
  const { repo } = ctx
  const o = options("tag", args, [
    "-a --annotate",
    "-m= --message=",
    "-d --delete",
    "-l --list",
    "-f --force",
  ])
  if (o.on.has("delete")) {
    const lost: string[] = []
    for (const name of o.rest) {
      const id = repo.refs.get(`refs/tags/${name}`)
      if (id) {
        repo.refs.delete(`refs/tags/${name}`)
        ctx.say(`Deleted tag '${name}' (was ${short(id)})`)
      } else {
        ctx.say(`error: tag '${name}' not found.`)
        lost.push(name)
      }
    }
    if (lost.length) fail(1)
    return
  }
  if (!o.rest.length || o.on.has("list")) {
    const all = [...repo.refs.keys()]
      .filter((r) => r.startsWith("refs/tags/"))
      .map(plainRef)
      .sort()
    return ctx.say(...(o.rest.length ? all.filter(matcher(o.rest)) : all))
  }
  const [name] = o.rest
  const at = o.rest.at(1)
  const ref = `refs/tags/${name}`
  if (BAD_NAME.test(name)) fatal(`'${name}' is not a valid tag name.`)
  const to = at === undefined ? headOf(repo) : find(repo, at)
  if (!to) return fatal(`Failed to resolve '${at ?? "HEAD"}' as a valid ref.`)
  const old = repo.refs.get(ref)
  if (old && !o.on.has("force")) fatal(`tag '${name}' already exists`)
  const said = o.all("message")
  if (o.on.has("annotate") && !said.length) {
    ctx.note("editor")
    fatal("no tag message?")
  }
  const next = said.length
    ? makeTag(repo, name, {
        to,
        by: signer(ctx),
        message: tidy(said.join("\n\n")),
      }).id
    : to
  repo.refs.set(ref, next)
  if (old && old !== next) ctx.say(`Updated tag '${name}' (was ${short(old)})`)
}

// --- config ---

const KEYS = /^(?:user\.(?:name|email)|pull\.(?:ff|rebase)|advice\.[\w.]+)$/

export function config(ctx: Ctx, args: string[]) {
  const { repo } = ctx
  const o = options("config", args, [
    "--global",
    "--local",
    "--unset",
    "--get",
    "-l --list",
  ])
  if (o.on.has("list") || o.rest[0] === "list") cant("configList")
  const [verb] = o.rest
  const said = ["set", "get", "unset"].includes(verb)
  const rest = said ? o.rest.slice(1) : o.rest
  const [key, value] = [rest.at(0), rest.at(1)]
  if (!key) return cant("configList")
  if (!key.includes("."))
    fail(1, `error: key does not contain a section: ${key}`)
  if (!KEYS.test(key)) throw new Unknown("cant", "configKey")
  if (verb === "unset" || o.on.has("unset")) return void repo.config.delete(key)
  if (value !== undefined) return void repo.config.set(key, value)
  const { name, email } = personOf(repo)
  const got =
    key === "user.name"
      ? name
      : key === "user.email"
        ? email
        : repo.config.get(key)
  if (got === undefined) return fail(1)
  ctx.say(got)
}
