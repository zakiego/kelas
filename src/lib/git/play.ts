import { branch, checkout, switchTo } from "./branches"
import { add, clean, moveFile, removeFiles, reset, restore } from "./files"
import { diff, log, reflog, show, status } from "./inspect"
import { merge, pick, rebase } from "./join"
import {
  clone,
  fetch,
  initServer,
  onServer,
  pull,
  push,
  remote,
} from "./remote"
import { HOME, newRepo, newWorld, type Folder, type World } from "./repo"
import { commit, config, tag } from "./save"
import { pattern, readLine, splitLines, type Command } from "./shell"
import { stash } from "./stash"
import { cant, options, Stop, Unknown, type Ctx, type Note } from "./tools"

// A terminal in the tab. It reads a line, does what Git would do to the data in repo.ts,
// and says what Git would say. No program runs, and nothing leaves the page.

export type Answer = {
  typed: string
  lines: string[]
  // 0 when it worked, like in a real terminal.
  code: number
  notes: Note[]
}

const GIT: Record<string, (ctx: Ctx, args: string[]) => unknown> = {
  add,
  branch,
  checkout,
  "cherry-pick": (ctx, args) => pick(ctx, "pick", args),
  clean,
  commit,
  config,
  diff,
  fetch,
  log,
  merge: (ctx, args) =>
    merge(ctx, args) === "commit" ? commit(ctx, []) : undefined,
  mv: moveFile,
  pull,
  push,
  rebase: (ctx, args) => rebase(ctx, args),
  reflog,
  remote,
  reset,
  restore,
  revert: (ctx, args) => pick(ctx, "revert", args),
  rm: removeFiles,
  show,
  stash,
  status,
  switch: switchTo,
  tag,
}
export const GIT_COMMANDS = [...Object.keys(GIT), "clone", "init"].sort()

// Real ones that this terminal doesn't have, so nobody thinks they made it up.
const REAL =
  "am apply archive bisect blame bundle describe difftool filter-branch format-patch fsck gc grep gui help lfs ls-files mergetool notes range-diff rerere rev-list rev-parse shortlog show-branch submodule subtree update-index whatchanged worktree cat-file hash-object maintenance sparse-checkout symbolic-ref update-ref for-each-ref ls-remote ls-tree".split(
    " "
  )

// How many letters are off, to find the command someone meant.
function off(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      )
    row = next
  }
  return row[b.length]
}

type Out = Pick<Ctx, "say" | "note">

function runGit(world: World, folder: Folder, args: string[], out: Out) {
  const name = args.at(0)
  const rest = args.slice(1)
  if (name === undefined) throw new Unknown("command", "git")
  if (name === "--version" || name === "version")
    return out.say("git version 2.54.0")
  if (name.startsWith("-")) throw new Unknown("option", name, "git")
  if (name === "init") return init(world, folder, rest, out)
  if (name === "clone") return clone(world, rest, out.say)
  if (REAL.includes(name)) throw new Unknown("command", `git ${name}`)
  if (!Object.hasOwn(GIT, name)) {
    const close = GIT_COMMANDS.filter((c) => off(name, c) <= 2)
      .sort((a, b) => off(name, a) - off(name, b))
      .slice(0, 1)
    throw new Stop(
      [
        `git: '${name}' is not a git command. See 'git --help'.`,
        ...(close.length
          ? ["", "The most similar command is", ...close.map((c) => `\t${c}`)]
          : []),
      ],
      1
    )
  }
  const { repo } = folder
  if (!repo)
    throw new Stop([
      "fatal: not a git repository (or any of the parent directories): .git",
    ])
  GIT[name]({ world, folder, repo, ...out }, rest)
}

function init(world: World, folder: Folder, args: string[], { say }: Out) {
  const o = options("init", args, ["-b= --initial-branch=", "--bare"])
  const where = o.rest.at(0)
  if (o.on.has("bare") && where && onServer(world, where))
    return initServer(world, where, say)
  if (where || o.on.has("bare")) cant("initWhere")
  if (!world.at) cant("initHome")
  const path = `${HOME}/${world.at}/.git/`
  if (folder.repo)
    return say(`Reinitialized existing Git repository in ${path}`)
  folder.repo = newRepo()
  const name = o.get("initial-branch")
  if (name) folder.repo.head = { ref: `refs/heads/${name}` }
  say(`Initialized empty Git repository in ${path}`)
}

// --- The few other programs a lesson needs ---

const trim = (path: string) => path.replace(/^(?:\.\/)+/, "").replace(/\/$/, "")
const dirOf = (path: string) =>
  path.slice(0, Math.max(0, path.lastIndexOf("/")))
const isDir = (folder: Folder, path: string) =>
  path === "." ||
  folder.dirs.has(path) ||
  [...folder.files.keys()].some((p) => p.startsWith(`${path}/`))

// The files that stay on their own place: only inside this folder.
function here(paths: string[]) {
  const out = paths.find(
    (p) =>
      p.startsWith("/") || p.startsWith("~") || /(?:^|\/)\.\.(?:\/|$)/.test(p)
  )
  if (out !== undefined) throw new Unknown("outside", out)
  if (paths.some((p) => /^(?:\.\/)?\.git(?:\/|$)/.test(p)))
    throw new Unknown("cant", "gitFolder")
  return paths.map(trim)
}

function write(folder: Folder, path: string, text: string, program: string) {
  if (isDir(folder, path))
    throw new Stop([`${program}: ${path}: Is a directory`], 1)
  if (path.includes("/") && !isDir(folder, dirOf(path)))
    throw new Stop([`${program}: ${path}: No such file or directory`], 1)
  folder.files.set(path, text)
}

type Program = (
  world: World,
  folder: Folder,
  args: string[],
  out: Out,
  given?: string
) => unknown

const none = (args: string[], program: string, allowed = "") => {
  const option = args.find(
    (a) => /^-./.test(a) && ![...a.slice(1)].every((c) => allowed.includes(c))
  )
  if (option) throw new Unknown("option", option, program)
  return args.filter((a) => !/^-./.test(a))
}

const PROGRAMS: Record<string, Program> = {
  pwd: (world, _folder, _args, { say }) =>
    say(world.at ? `${HOME}/${world.at}` : HOME),
  echo: (_world, _folder, args, { say }) => {
    if (args[0]?.startsWith("-")) throw new Unknown("option", args[0], "echo")
    say(args.join(" "))
  },
  clear: () => {},
  cd: (world, _folder, args) => {
    const [to = "~"] = none(args, "cd")
    const name = trim(to)
      .replace(/^\.\.\/?/, "")
      .replace(/^~\/?/, "")
      .replace(new RegExp(`^${HOME}/?`), "")
    const leaves = /^(?:\.\.|~|\/)/.test(to)
    if (to === ".") return
    if (!leaves && world.at) {
      if (isDir(world.folders.get(world.at)!, name))
        throw new Unknown("folder", to)
      throw new Stop([`cd: no such file or directory: ${to}`], 1)
    }
    if (!world.folders.has(name))
      throw new Stop([`cd: no such file or directory: ${to}`], 1)
    world.at = name
  },
  ls: (world, folder, args, { say }) => {
    const asked = here(none(args, "ls", "a1"))
    const [only, more] = [asked.at(0), asked.at(1)]
    if (more !== undefined) throw new Unknown("cant", "lsMany")
    const all = args.some((a) => /^-1*a/.test(a))
    if (only !== undefined && folder.files.has(only)) return say(only)
    if (only !== undefined && !isDir(folder, only))
      throw new Stop([`ls: ${only}: No such file or directory`], 1)
    const from = only === undefined || only === "." ? "" : `${only}/`
    const paths = [...folder.files.keys(), ...folder.dirs]
      .filter((p) => p.startsWith(from))
      .map((p) => p.slice(from.length).split("/")[0])
    const names = new Set(paths.filter(Boolean))
    if (!world.at)
      for (const f of world.folders.keys())
        if (f && !onServer(world, f)) names.add(f)
    if (all && folder.repo && !from) names.add(".git")
    if (all) names.add(".").add("..")
    say(...[...names].filter((n) => all || !n.startsWith(".")).sort())
  },
  cat: (_world, folder, args, { say }, given) => {
    const paths = here(none(args, "cat"))
    if (!paths.length && given === undefined)
      throw new Unknown("cant", "catNothing")
    if (!paths.length) return say(...given!.replace(/\n$/, "").split("\n"))
    for (const path of paths) {
      const text = folder.files.get(path)
      if (isDir(folder, path))
        throw new Stop([`cat: ${path}: Is a directory`], 1)
      if (text === undefined)
        throw new Stop([`cat: ${path}: No such file or directory`], 1)
      if (text) say(...text.replace(/\n$/, "").split("\n"))
    }
  },
  touch: (_world, folder, args) => {
    for (const path of here(none(args, "touch")))
      if (!folder.files.has(path) && !isDir(folder, path))
        write(folder, path, "", "touch")
  },
  mkdir: (world, folder, args) => {
    const paths = here(none(args, "mkdir", "p"))
    const deep = args.includes("-p")
    for (const path of paths) {
      const there = isDir(folder, path) || folder.files.has(path)
      if ((there || (!world.at && world.folders.has(path))) && !deep)
        throw new Stop([`mkdir: ${path}: File exists`], 1)
      if (path.includes("/") && !isDir(folder, dirOf(path)) && !deep)
        throw new Stop([`mkdir: ${dirOf(path)}: No such file or directory`], 1)
      if (!world.at && !path.includes("/")) {
        if (!world.folders.has(path))
          world.folders.set(path, { files: new Map(), dirs: new Set() })
        continue
      }
      path
        .split("/")
        .forEach((_, i, all) => folder.dirs.add(all.slice(0, i + 1).join("/")))
    }
  },
  rm: (_world, folder, args) => {
    for (const path of here(none(args, "rm", "rf"))) {
      if (folder.files.delete(path)) {
        keepDir(folder, path)
        continue
      }
      const flags = args.filter((a) => a.startsWith("-")).join("")
      if (!isDir(folder, path)) {
        if (flags.includes("f")) continue
        throw new Stop([`rm: ${path}: No such file or directory`], 1)
      }
      if (!flags.includes("r"))
        throw new Stop([`rm: ${path}: is a directory`], 1)
      if (path === ".")
        throw new Stop([`rm: "." and ".." may not be removed`], 1)
      for (const p of [...folder.files.keys()])
        if (p.startsWith(`${path}/`)) folder.files.delete(p)
      for (const p of [...folder.dirs])
        if (p === path || p.startsWith(`${path}/`)) folder.dirs.delete(p)
    }
  },
  mv: (_world, folder, args) => {
    const { from, to } = pair(folder, none(args, "mv"), "mv")
    write(folder, to, folder.files.get(from)!, "mv")
    if (from !== to) folder.files.delete(from)
    keepDir(folder, from)
  },
  cp: (_world, folder, args) => {
    const { from, to } = pair(folder, none(args, "cp"), "cp")
    write(folder, to, folder.files.get(from)!, "cp")
  },
}
// A folder doesn't go away with its last file. Only Git takes empty ones along.
const keepDir = (folder: Folder, path: string) => {
  const dir = dirOf(path)
  if (dir)
    dir
      .split("/")
      .forEach((_, i, all) => folder.dirs.add(all.slice(0, i + 1).join("/")))
}
function pair(folder: Folder, args: string[], program: string) {
  if (args.length !== 2) throw new Unknown("cant", "mvMany")
  const [from, given] = here(args)
  if (isDir(folder, from)) throw new Unknown("cant", "mvFolder")
  if (!folder.files.has(from))
    throw new Stop([`${program}: ${from}: No such file or directory`], 1)
  const to = isDir(folder, given)
    ? `${given === "." ? "" : `${given}/`}${from.split("/").at(-1)}`
    : given
  return { from, to }
}

const EDITORS = ["nano", "vim", "vi", "code", "emacs", "pico", "subl", "open"]

// Names with a * in them become the files they fit, before a program sees them.
function spread(folder: Folder, { words, quoted }: Command) {
  return words.flatMap((word, i) => {
    if (!i || quoted[i] || !/[*?]/.test(word)) return [word]
    const all = [...folder.files.keys(), ...folder.dirs].filter(
      (p) => pattern(word).test(p) && (!p.startsWith(".") || word[0] === ".")
    )
    return all.length ? [...new Set(all)].sort() : [word]
  })
}

function runOne(world: World, command: Command, answer: Answer) {
  const folder = world.folders.get(world.at)!
  const lines: string[] = []
  const said = command.into ? lines : answer.lines
  const out: Out = {
    say: (...more) => void said.push(...more.flatMap((l) => l.split("\n"))),
    note: (key, ...args) => void answer.notes.push({ key, args }),
  }
  const [name = "", ...args] = spread(folder, command)
  answer.code = 0
  try {
    if (name === "git") runGit(world, folder, args, out)
    else if (Object.hasOwn(PROGRAMS, name))
      PROGRAMS[name](world, folder, args, out, command.given)
    else if (EDITORS.includes(name)) throw new Unknown("cant", "editorProgram")
    else if (name) throw new Unknown("program", name)
  } catch (err) {
    if (err instanceof Stop) {
      // Errors go to the screen, also when the rest goes to a file.
      answer.lines.push(...err.lines.flatMap((l) => l.split("\n")))
      answer.code = err.code
    } else if (err instanceof Unknown) {
      answer.notes.push(err.note)
      answer.code = 127
      return
    } else throw err
  }
  if (!command.into) return
  const [path] = here([command.into.path])
  const old = command.into.add ? (folder.files.get(path) ?? "") : ""
  try {
    write(folder, path, old + lines.map((l) => `${l}\n`).join(""), "zsh")
  } catch (err) {
    if (!(err instanceof Stop)) throw err
    answer.lines.push(...err.lines)
    answer.code = err.code
  }
}

// Runs what someone typed at the prompt. The world changes.
export function runLine(world: World, typed: string): Answer {
  const answer: Answer = { typed, lines: [], code: 0, notes: [] }
  const commands = readLine(typed)
  if (!Array.isArray(commands)) {
    answer.code = 127
    answer.notes.push(
      commands.is === "open"
        ? { key: "openQuote", args: [commands.quote] }
        : {
            key: commands.sign === "$" ? "dollar" : "sign",
            args: [commands.sign],
          }
    )
    return answer
  }
  if (!commands.length) return answer
  // What it doesn't know changes nothing, however far it got.
  const before = structuredClone(world)
  const undo = () => void Object.assign(world, before)
  world.now += 60
  try {
    for (const command of commands) {
      if (command.when === "worked" && answer.code) continue
      if (command.when === "failed" && !answer.code) continue
      runOne(world, command, answer)
      if (answer.code !== 127) continue
      undo()
      break
    }
  } catch (err) {
    if (!(err instanceof Unknown)) throw err
    answer.notes.push(err.note)
    answer.code = 127
    undo()
  }
  return answer
}

// Runs a whole script and gives the world it leaves, with every answer.
export function play(src: string, world = newWorld()) {
  const answers = splitLines(src).map((line) => runLine(world, line))
  return { world, answers }
}
