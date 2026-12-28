import { badPath, looseShown } from "./inspect"
import {
  commitAt,
  filesAt,
  headOf,
  moveHead,
  short,
  titleOf,
  type Files,
} from "./repo"
import {
  cant,
  fail,
  fatal,
  find,
  force,
  ignoring,
  loose,
  matcher,
  missed,
  mustFind,
  options,
  unstaged,
  type Ctx,
} from "./tools"

// The commands about files: what's staged, what's in the folder, and going back.

export function add(ctx: Ctx, args: string[]) {
  const { repo, folder } = ctx
  const o = options("add", args, ["-A --all", "-u --update", "-f --force"])
  const specs = [...o.rest, ...(o.paths ?? [])]
  const everything = o.on.has("all") || o.on.has("update")
  if (!specs.length && !everything)
    fail(
      0,
      "Nothing specified, nothing added.",
      "hint: Maybe you wanted to say 'git add .'?",
      'hint: Disable this message with "git config set advice.addEmptyPathspec false"'
    )
  const chosen = matcher(specs.length ? specs : ["."])
  const ignored = o.on.has("force") ? () => false : ignoring(folder.files)
  const known = (p: string) => repo.index.has(p) || repo.clashes.has(p)
  const skipped = specs.filter(
    (s) => folder.files.has(s) && !known(s) && ignored(s)
  )
  const all = [...folder.files.keys()].filter(
    (p) =>
      known(p) || (!o.on.has("update") && (!ignored(p) || skipped.includes(p)))
  )
  const lost = missed(
    specs.filter((s) => s !== "."),
    [...all, ...repo.index.keys(), ...repo.clashes.keys(), ...folder.dirs]
  ).at(0)
  if (lost !== undefined) fatal(`pathspec '${lost}' did not match any files`)
  for (const path of [...repo.index.keys(), ...repo.clashes.keys()])
    if (chosen(path) && !folder.files.has(path)) {
      repo.index.delete(path)
      repo.clashes.delete(path)
    }
  for (const path of all)
    if (chosen(path) && !skipped.includes(path)) {
      repo.index.set(path, folder.files.get(path)!)
      repo.clashes.delete(path)
    }
  if (skipped.length)
    fail(
      1,
      "The following paths are ignored by one of your .gitignore files:",
      ...skipped,
      "hint: Use -f if you really want to add them.",
      'hint: Disable this message with "git config set advice.addIgnoredFile false"'
    )
}

export function removeFiles(ctx: Ctx, args: string[]) {
  const { repo, folder } = ctx
  const o = options("rm", args, ["-r", "-f --force", "--cached", "-q --quiet"])
  const specs = [...o.rest, ...(o.paths ?? [])]
  if (!specs.length)
    fatal("No pathspec was given. Which files should I remove?")
  const paths = [
    ...new Set([...repo.index.keys(), ...repo.clashes.keys()]),
  ].sort()
  const lost = missed(specs, paths).at(0)
  if (lost !== undefined) fatal(`pathspec '${lost}' did not match any files`)
  const dir = specs.find((s) => !paths.includes(s) && !/[*?]/.test(s))
  if (dir !== undefined && !o.on.has("r"))
    fatal(`not removing '${dir}' recursively without -r`)
  const chosen = paths.filter(matcher(specs))
  if (!o.on.has("force")) {
    const head = filesAt(repo, headOf(repo))
    const cached = o.on.has("cached")
    const both: string[] = []
    const inStage: string[] = []
    const inFolder: string[] = []
    for (const p of chosen) {
      if (repo.clashes.has(p)) continue
      const [i, w] = [repo.index.get(p), folder.files.get(p)]
      const isStaged = i !== head.get(p)
      const isChanged = w !== undefined && w !== i
      if (isStaged && isChanged) both.push(p)
      else if (!cached && isStaged) inStage.push(p)
      else if (!cached && isChanged) inFolder.push(p)
    }
    const say = (all: string[], what: string[], help: string) =>
      all.length
        ? [
            `error: the following file${all.length > 1 ? "s have" : " has"} ${what[0]}`,
            ...what.slice(1),
            ...all.map((p) => `    ${p}`),
            help,
          ]
        : []
    const help = "(use --cached to keep the file, or -f to force removal)"
    const lines = [
      ...say(
        both,
        ["staged content different from both the", "file and the HEAD:"],
        "(use -f to force removal)"
      ),
      ...say(inStage, ["changes staged in the index:"], help),
      ...say(inFolder, ["local modifications:"], help),
    ]
    if (lines.length) fail(1, ...lines)
  }
  for (const p of chosen) {
    repo.index.delete(p)
    repo.clashes.delete(p)
    if (!o.on.has("cached")) folder.files.delete(p)
    if (!o.on.has("quiet")) ctx.say(`rm '${p}'`)
  }
}

export function moveFile(ctx: Ctx, args: string[]) {
  const { repo, folder } = ctx
  const o = options("mv", args, ["-f --force"])
  if (o.rest.length !== 2) cant("mvMany")
  const [from, given] = o.rest.map((p) =>
    p.replace(/^\.\//, "").replace(/\/$/, "")
  )
  const isDir = (name: string) =>
    folder.dirs.has(name) ||
    [...folder.files.keys()].some((p) => p.startsWith(`${name}/`))
  if (isDir(from)) cant("mvFolder")
  const to = isDir(given)
    ? `${given}/${from.slice(from.lastIndexOf("/") + 1)}`
    : given
  const no = (why: string) => fatal(`${why}, source=${from}, destination=${to}`)
  if (!folder.files.has(from)) no("bad source")
  if (!repo.index.has(from)) no("not under version control")
  if (folder.files.has(to) && !o.on.has("force")) no("destination exists")
  const into = to.includes("/") ? to.slice(0, to.lastIndexOf("/")) : ""
  if (into && !isDir(into))
    fatal(`renaming '${from}' failed: No such file or directory`)
  repo.index.set(to, repo.index.get(from)!)
  repo.index.delete(from)
  folder.files.set(to, folder.files.get(from)!)
  folder.files.delete(from)
}

type Side = "ours" | "theirs"
export const sideOf = (on: Set<string>): Side | undefined =>
  on.has("ours") ? "ours" : on.has("theirs") ? "theirs" : undefined

// Puts files back the way they are in a commit, or the way they're staged. Gives how
// many.
export function takeBack(
  { repo, folder }: Ctx,
  specs: string[],
  to: {
    from?: Files
    inStage: boolean
    inFolder: boolean
    side?: Side
    // The old checkout only brings files, and never takes one away.
    only?: boolean
  }
) {
  const { from, inStage, inFolder, side, only } = to
  const files = from ?? repo.index
  const known = only ? [] : [...repo.index.keys(), ...repo.clashes.keys()]
  badPath(specs, from ? [...files.keys(), ...known] : known)
  const chosen = matcher(specs)
  const paths = [...new Set([...files.keys(), ...known])].filter(chosen).sort()
  const torn = from ? [] : paths.filter((p) => repo.clashes.has(p))
  if (torn.length && !side)
    fail(1, ...torn.map((p) => `error: path '${p}' is unmerged`))
  for (const p of torn) {
    const text = repo.clashes.get(p)![side!]
    if (text === undefined)
      fail(
        1,
        `error: path '${p}' does not have ${side === "ours" ? "our" : "their"} version`
      )
    folder.files.set(p, text!)
  }
  let changed = torn.length
  for (const p of paths) {
    if (torn.includes(p)) continue
    const text = files.get(p)
    if (folder.files.get(p) !== text) changed++
    if (inStage) {
      repo.clashes.delete(p)
      if (text === undefined) repo.index.delete(p)
      else repo.index.set(p, text)
    }
    if (inFolder) {
      if (text === undefined) folder.files.delete(p)
      else folder.files.set(p, text)
    }
  }
  return changed
}

export function restore(ctx: Ctx, args: string[]) {
  const { repo } = ctx
  const o = options("restore", args, [
    "-S --staged",
    "-W --worktree",
    "-s= --source=",
    "--ours",
    "--theirs",
  ])
  const specs = [...o.rest, ...(o.paths ?? [])]
  if (!specs.length) fatal("you must specify path(s) to restore")
  const inStage = o.on.has("staged")
  const source = o.get("source")
  const id = source === undefined ? undefined : find(repo, source)
  if (source !== undefined && !id) fatal(`could not resolve '${source}'`)
  if (inStage && !source && !headOf(repo)) fatal("could not resolve 'HEAD'")
  takeBack(ctx, specs, {
    from: id
      ? filesAt(repo, id)
      : inStage
        ? filesAt(repo, headOf(repo))
        : undefined,
    inStage,
    inFolder: o.on.has("worktree") || !inStage,
    side: sideOf(o.on),
  })
}

export function reset(ctx: Ctx, args: string[]) {
  const { repo, folder } = ctx
  const o = options("reset", args, [
    "--soft",
    "--mixed",
    "--hard",
    "--keep",
    "-q --quiet",
  ])
  if (o.on.has("keep")) cant("resetKeep")
  const first = o.rest.at(0)
  const isRev = first !== undefined && !!find(repo, first)
  const paths = [...o.rest.slice(isRev ? 1 : 0), ...(o.paths ?? [])]
  const how = ["soft", "hard", "mixed"].find((h) => o.on.has(h))
  const isPath = (p: string) =>
    p === "." || folder.files.has(p) || repo.index.has(p)
  if (first !== undefined && !isRev && !isPath(first)) mustFind(repo, first)
  const to = isRev ? find(repo, first) : headOf(repo)
  const after = () => {
    if (o.on.has("quiet")) return
    const left = [
      ...[...repo.clashes.keys()].map((path) => ({ path, letter: "U" })),
      ...unstaged(ctx).map(({ path, to: text }) => ({
        path,
        letter: text === undefined ? "D" : "M",
      })),
    ].sort((a, b) => (a.path < b.path ? -1 : 1))
    if (left.length)
      ctx.say(
        "Unstaged changes after reset:",
        ...left.map((l) => `${l.letter}\t${l.path}`)
      )
  }
  if (paths.length) {
    if (how) fatal(`Cannot do ${how} reset with paths.`)
    const files = filesAt(repo, to)
    const chosen = matcher(paths)
    for (const p of new Set([
      ...files.keys(),
      ...repo.index.keys(),
      ...repo.clashes.keys(),
    ])) {
      if (!chosen(p)) continue
      repo.clashes.delete(p)
      if (files.has(p)) repo.index.set(p, files.get(p)!)
      else repo.index.delete(p)
    }
    return after()
  }
  if (how === "soft" && (repo.clashes.size || repo.doing?.is === "merge"))
    fatal("Cannot do a soft reset in the middle of a merge.")
  if (how === "hard") force(ctx, filesAt(repo, to))
  else if (how !== "soft") {
    repo.index = new Map(filesAt(repo, to))
    repo.clashes.clear()
  }
  if (to) {
    repo.before = headOf(repo)
    moveHead(repo, to, `reset: moving to ${first ?? "HEAD"}`)
  }
  if (repo.doing && repo.doing.is !== "rebase") repo.doing = undefined
  if (how === "hard") {
    const c = commitAt(repo, to)
    if (c && !o.on.has("quiet"))
      ctx.say(`HEAD is now at ${short(c.id)} ${titleOf(c)}`)
  } else if (how !== "soft") after()
}

export function clean(ctx: Ctx, args: string[]) {
  const o = options("clean", args, [
    "-n --dry-run",
    "-f --force",
    "-d",
    "-x",
    "-X",
  ])
  if (o.on.has("x") || o.on.has("X") || o.rest.length || o.paths?.length)
    cant("cleanIgnored")
  const dry = o.on.has("dry-run")
  if (!dry && !o.on.has("force"))
    fatal("clean.requireForce is true and -f not given: refusing to clean")
  for (const shown of looseShown(ctx)) {
    const isDir = shown.endsWith("/")
    if (isDir && !o.on.has("d")) continue
    if (!dry)
      for (const path of loose(ctx))
        if (isDir ? path.startsWith(shown) : path === shown)
          ctx.folder.files.delete(path)
    ctx.say(`${dry ? "Would remove" : "Removing"} ${shown}`)
  }
}
