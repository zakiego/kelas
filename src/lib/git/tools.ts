import { countOf } from "./diff"
import {
  basesOf,
  blobOf,
  branchOf,
  commitAt,
  deltas,
  filesAt,
  headOf,
  isIn,
  personOf,
  short,
  target,
  upstreamOf,
  type Delta,
  type Files,
  type Folder,
  type Repo,
  type Signed,
  type World,
} from "./repo"
import { pattern } from "./shell"

// What this terminal says itself, next to what Git says. The words are in words.ts.
export type NoteKey =
  | "command"
  | "option"
  | "program"
  | "sign"
  | "openQuote"
  | "editor"
  | "cant"
  | "outside"
  | "folder"
  | "dollar"
  | "prompt"
  | "number"
  | "quotes"
export type Note = { key: NoteKey; args: string[] }

export type Ctx = {
  world: World
  folder: Folder
  repo: Repo
  say: (...lines: string[]) => void
  note: (key: NoteKey, ...args: string[]) => void
}

// Ends a command, with what it says and its exit code.
export class Stop extends Error {
  lines: string[]
  code: number
  constructor(lines: string[], code = 128) {
    super(lines[0])
    this.lines = lines
    this.code = code
  }
}
// Something real Git can do and this terminal can't. It changes nothing, and it never
// counts as a wrong answer.
export class Unknown extends Error {
  note: Note
  constructor(key: NoteKey, ...args: string[]) {
    super(key)
    this.note = { key, args }
  }
}

export const fatal = (...lines: string[]): never => {
  throw new Stop([`fatal: ${lines[0]}`, ...lines.slice(1)])
}
export const fail = (code: number, ...lines: string[]): never => {
  throw new Stop(lines, code)
}
export const cant = (what: string): never => {
  throw new Unknown("cant", what)
}

// --- Options ---

export type Opts = {
  on: Set<string>
  // The last one wins, and -m can come more than once.
  get: (name: string) => string | undefined
  all: (name: string) => string[]
  rest: string[]
  // What comes after --, or nothing when there is no --.
  paths?: string[]
}

// `known` is "-a --all" for a switch, and "-m= --message=" for one with a value. The last
// name is what the command calls it.
export function options(
  command: string,
  args: string[],
  known: string[]
): Opts {
  const names = new Map<string, { name: string; value: boolean }>()
  for (const line of known) {
    const all = line.split(" ")
    const name = all.at(-1)!.replace(/^-+|=$/g, "")
    for (const one of all)
      names.set(one.replace(/=$/, ""), { name, value: one.endsWith("=") })
  }
  const on = new Set<string>()
  const values = new Map<string, string[]>()
  const rest: string[] = []
  let paths: string[] | undefined
  const unknown = (option: string): never => {
    throw new Unknown("option", option, command)
  }
  const put = (name: string, value: string) =>
    values.set(name, [...(values.get(name) ?? []), value])
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]
    if (arg === "--") {
      paths = args.slice(i + 1)
      break
    }
    if (!arg.startsWith("-") || arg === "-") {
      rest.push(arg)
      continue
    }
    if (arg.startsWith("--")) {
      const cut = arg.indexOf("=")
      const option = cut < 0 ? arg : arg.slice(0, cut)
      const value = cut < 0 ? undefined : arg.slice(cut + 1)
      const hit = names.get(option)
      if (!hit || (!hit.value && value !== undefined)) return unknown(option)
      if (!hit.value) on.add(hit.name)
      else if (value !== undefined) put(hit.name, value)
      else if (i + 1 < args.length) put(hit.name, args[++i])
      else fail(129, `error: option \`${option.slice(2)}' requires a value`)
      continue
    }
    // -5 is short for -n 5.
    if (/^-\d+$/.test(arg) && names.has("-n")) {
      put(names.get("-n")!.name, arg.slice(1))
      continue
    }
    // Short ones can stand together: -am "text".
    for (let j = 1; j < arg.length; j++) {
      const hit = names.get(`-${arg[j]}`)
      if (!hit) return unknown(arg.length > 2 ? `-${arg[j]}` : arg)
      if (!hit.value) {
        on.add(hit.name)
        continue
      }
      const value = arg.slice(j + 1) || args.at(++i)
      if (value === undefined)
        return fail(129, `error: switch \`${arg[j]}' requires a value`)
      put(hit.name, value)
      break
    }
  }
  return {
    on,
    get: (name) => values.get(name)?.at(-1),
    all: (name) => values.get(name) ?? [],
    rest,
    paths,
  }
}

// --- Finding a commit ---

// The full name of a ref, however it was written.
export function findRef(repo: Repo, name: string) {
  if (name === "HEAD" || name === "@")
    return "ref" in repo.head ? repo.head.ref : undefined
  return [
    name,
    `refs/${name}`,
    `refs/tags/${name}`,
    `refs/heads/${name}`,
    `refs/remotes/${name}`,
    `refs/remotes/${name}/HEAD`,
  ].find((ref) => ref.startsWith("refs/") && repo.refs.has(ref))
}

const base = (repo: Repo, name: string): string | undefined => {
  if (name === "HEAD" || name === "@") return headOf(repo)
  if (name === "ORIG_HEAD") return repo.before
  if (name === "FETCH_HEAD") cant("fetchHead")
  if (name === "MERGE_HEAD" && repo.doing?.is === "merge") return repo.doing.id
  const ref = findRef(repo, name)
  if (ref) return target(repo, repo.refs.get(ref))
  if (!/^[0-9a-f]{4,40}$/.test(name)) return
  const hits = [...repo.commits.keys()].filter((id) => id.startsWith(name))
  return hits.length === 1 ? hits[0] : undefined
}

// The commit someone means: a name, a piece of an id, and what's behind it, like ~2.
export function find(repo: Repo, text: string): string | undefined {
  const [, name, places] = /^(.*?)((?:\^\d*|~\d*)*)$/.exec(text)!
  let id: string | undefined
  const moment = /^(.*)@\{(.*)\}$/.exec(name)
  const of = moment?.[1] ?? ""
  const inside = moment?.[2]
  if (inside === undefined) id = base(repo, name)
  else if (/^\d+$/.test(inside)) {
    const ref =
      of === ""
        ? ("ref" in repo.head && repo.head.ref) || "HEAD"
        : of === "HEAD"
          ? "HEAD"
          : findRef(repo, of)
    const moves = repo.moves.get(ref ?? "")
    const n = Number(inside)
    const at = moves?.at(n)
    if (at) id = at.to
    else if (moves && n === moves.length && moves.length)
      id = /^0+$/.test(moves.at(-1)!.from) ? undefined : moves.at(-1)!.from
    else if (moves)
      fatal(
        `log for '${of || branchOf(repo) || "HEAD"}' only has ${moves.length} entries`
      )
  } else if (inside === "u" || inside === "upstream") {
    const up = upstreamOf(repo, of && of !== "HEAD" ? of : branchOf(repo))
    if (!up)
      fatal(`no upstream configured for branch '${of || branchOf(repo)}'`)
    id = repo.refs.get(up!.ref)
  }
  for (const [, sign, n] of places.matchAll(/([~^])(\d*)/g)) {
    const count = n === "" ? 1 : Number(n)
    if (sign === "^") {
      if (count) id = commitAt(repo, id)?.parents[count - 1]
    } else
      for (let i = 0; id !== undefined && i < count; i++)
        id = commitAt(repo, id)?.parents.at(0)
  }
  return id && repo.commits.has(id) ? id : undefined
}

export const mustFind = (repo: Repo, text: string) =>
  find(repo, text) ??
  fatal(
    `ambiguous argument '${text}': unknown revision or path not in the working tree.`,
    "Use '--' to separate paths from revisions, like this:",
    "'git <command> [<revision>...] -- [<file>...]'"
  )

// --- Finding files ---

const clean = (path: string) =>
  path.replace(/^(?:\.\/)+/, "").replace(/\/+$/, "")

// Says yes to the files somebody means: a file, a folder, everything, or a pattern. One
// that starts with :! leaves files out.
const isOut = (spec: string) => /^:[!^]/.test(spec)
function oneMatcher(spec: string) {
  if (/^:[^!^]/.test(spec)) cant("pathMagic")
  const path = clean(isOut(spec) ? spec.slice(2) : spec)
  if (path === "." || path === "") return () => true
  const glob = /[*?[]/.test(path) ? pattern(path, true) : undefined
  return (file: string) =>
    file === path || file.startsWith(`${path}/`) || !!glob?.(file)
}
export function matcher(specs: string[]) {
  const take = specs.filter((s) => !isOut(s)).map(oneMatcher)
  const leave = specs.filter(isOut).map(oneMatcher)
  return (file: string) =>
    (!take.length || take.some((t) => t(file))) && !leave.some((t) => t(file))
}
// The ones that mean no file at all.
export const missed = (specs: string[], files: Iterable<string>) => {
  const all = [...files]
  return specs.filter((s) => !isOut(s) && !all.some(matcher([s])))
}

// --- Ignored files ---

export function ignoring(files: Files) {
  // A list counts for its own folder and what's in it, and the deepest one decides.
  const rules = [...files.keys()]
    .filter((p) => p === ".gitignore" || p.endsWith("/.gitignore"))
    .sort((a, b) => a.length - b.length)
    .flatMap((list) => {
      const root = list.slice(0, -".gitignore".length)
      return files
        .get(list)!
        .split("\n")
        .map((l) => l.trimEnd())
        .filter((l) => l && !l.startsWith("#"))
        .map((l) => {
          const not = l.startsWith("!")
          const body = not ? l.slice(1) : l
          return {
            root,
            not,
            dir: body.endsWith("/"),
            test: pattern(body.replace(/^\/|\/$/g, "")),
            here: body.slice(0, -1).includes("/"),
          }
        })
    })
  if (!rules.length) return () => false
  const hit = (path: string, isDir: boolean) => {
    const name = path.slice(path.lastIndexOf("/") + 1)
    return rules.findLast(
      (r) =>
        path.startsWith(r.root) &&
        (!r.dir || isDir) &&
        r.test(r.here ? path.slice(r.root.length) : name)
    )
  }
  return (path: string) => {
    const parts = path.split("/")
    for (let i = 1; i <= parts.length; i++) {
      const rule = hit(parts.slice(0, i).join("/"), i < parts.length)
      if (rule && !rule.not) return true
    }
    return false
  }
}

// --- Where things stand ---

export const tracked = (repo: Repo) =>
  new Set([...repo.index.keys(), ...repo.clashes.keys()])

export function loose({ repo, folder }: Pick<Ctx, "repo" | "folder">) {
  const known = tracked(repo)
  const ignored = ignoring(folder.files)
  return [...folder.files.keys()]
    .filter((p) => !known.has(p) && !ignored(p))
    .sort((a, b) => (a < b ? -1 : 1))
}

// What's staged, and what isn't yet.
export const staged = (repo: Repo) => {
  const head = new Map(filesAt(repo, headOf(repo)))
  for (const path of repo.clashes.keys()) head.delete(path)
  return deltas(head, repo.index)
}
export function unstaged({ repo, folder }: Pick<Ctx, "repo" | "folder">) {
  const now: Files = new Map(
    [...repo.index.keys()].flatMap((p) =>
      folder.files.has(p) ? [[p, folder.files.get(p)!] as const] : []
    )
  )
  return deltas(repo.index, now, false)
}
export const isDirty = (ctx: Ctx) =>
  !!ctx.repo.clashes.size || !!staged(ctx.repo).length || !!unstaged(ctx).length

export const signer = ({
  repo,
  world,
}: Pick<Ctx, "repo" | "world">): Signed => ({
  ...personOf(repo),
  at: world.now,
})

export const nameHead = (repo: Repo) => {
  const branch = branchOf(repo)
  return branch === undefined ? `detached HEAD` : branch
}

// --- Going to other files ---

// Files with something staged, with something that isn't, and ones Git doesn't know.
export type Blocked = {
  changed: string[]
  edited: string[]
  untracked: string[]
}

// Brings the staging area and the folder from one commit to another. What wasn't saved
// comes along when it's about other files, and stops it when it isn't. Nothing changes
// then.
export function switchFiles(
  { repo, folder }: Pick<Ctx, "repo" | "folder">,
  from: Files,
  to: Files
): Blocked | undefined {
  const blocked: Blocked = { changed: [], edited: [], untracked: [] }
  const set: [string, string | undefined][] = []
  const ignored = ignoring(folder.files)
  const paths = [...new Set([...from.keys(), ...to.keys()])].sort()
  for (const path of paths) {
    const [h, t] = [from.get(path), to.get(path)]
    const [i, w] = [repo.index.get(path), folder.files.get(path)]
    if (h === t || i === t) continue
    if (i !== h) blocked.changed.push(path)
    else if (i === undefined) {
      // Git thinks nothing of a file you told it to ignore, and writes over it.
      if (w !== undefined && !ignored(path)) blocked.untracked.push(path)
      else set.push([path, t])
    } else if (w !== i && w !== undefined) blocked.edited.push(path)
    else set.push([path, t])
  }
  if (Object.values(blocked).some((all) => all.length)) return blocked
  for (const [path, text] of set) put({ repo, folder }, path, text)
}

export function put(
  { repo, folder }: Pick<Ctx, "repo" | "folder">,
  path: string,
  text?: string
) {
  if (text === undefined) {
    repo.index.delete(path)
    folder.files.delete(path)
  } else {
    repo.index.set(path, text)
    folder.files.set(path, text)
  }
}

// Throws away everything that isn't in a commit, for files Git knows.
export function force(
  { repo, folder }: Pick<Ctx, "repo" | "folder">,
  to: Files
) {
  for (const path of [...tracked(repo), ...filesAt(repo, headOf(repo)).keys()])
    if (!to.has(path)) folder.files.delete(path)
  repo.index = new Map(to)
  repo.clashes.clear()
  for (const [path, text] of to) folder.files.set(path, text)
}

const list = (paths: string[]) => paths.map((p) => `\t${p}`)
export const refuse = (
  { changed, edited, untracked }: Blocked,
  by: "checkout" | "merge",
  then: string
) => [
  ...[changed, edited].flatMap((all) =>
    all.length
      ? [
          `error: Your local changes to the following files would be overwritten by ${by}:`,
          ...list(all),
          `Please commit your changes or stash them before you ${then}.`,
        ]
      : []
  ),
  ...(untracked.length
    ? [
        `error: The following untracked working tree files would be overwritten by ${by}:`,
        ...list(untracked),
        `Please move or remove them before you ${then}.`,
      ]
    : []),
  "Aborting",
]

// --- Counting lines ---

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`

// How Git writes a file that got another name: src/{old.js => new.js}.
export function renamed(from: string, to: string) {
  const [a, b] = [from.split("/"), to.split("/")]
  let start = 0
  while (start < Math.min(a.length, b.length) - 1 && a[start] === b[start])
    start++
  let end = 0
  while (
    end < Math.min(a.length, b.length) - start &&
    a.at(-1 - end) === b.at(-1 - end)
  )
    end++
  if (!start && !end) return `${from} => ${to}`
  const mid = (all: string[]) => all.slice(start, all.length - end).join("/")
  const head = a
    .slice(0, start)
    .map((p) => `${p}/`)
    .join("")
  const tail = end ? `/${a.slice(-end).join("/")}` : ""
  return `${head}{${mid(a)} => ${mid(b)}}${tail}`
}

export const nameIn = (d: Delta) =>
  d.was === undefined ? d.path : renamed(d.was, d.path)

const WIDE = 80
export function stat(all: Delta[]) {
  const rows = all.map((d) => ({
    name: nameIn(d),
    ...countOf(d.from ?? "", d.to ?? ""),
  }))
  if (!rows.length) return []
  const names = Math.max(...rows.map((r) => r.name.length))
  const most = Math.max(...rows.map((r) => r.came + r.gone))
  const digits = String(most).length
  // Long rows get shorter, so they fit.
  const room = WIDE - names - digits - 6
  const scale = (n: number) =>
    most <= room || !n ? n : 1 + Math.floor((n * (room - 1)) / most)
  return [
    ...rows.map(({ name, came, gone }) => {
      const total = came + gone
      let [plus, minus] = [came, gone]
      if (most > room) {
        const all = Math.max(scale(total), came && gone ? 2 : 0)
        if (came < gone) {
          plus = scale(came)
          minus = all - plus
        } else {
          minus = scale(gone)
          plus = all - minus
        }
      }
      const marks = "+".repeat(plus) + "-".repeat(minus)
      return ` ${name.padEnd(names)} | ${String(total).padStart(digits)}${marks && ` ${marks}`}`
    }),
    ...shortStat(all),
  ]
}

export function shortStat(all: Delta[]) {
  if (!all.length) return []
  const sum = { came: 0, gone: 0 }
  for (const d of all) {
    const { came, gone } = countOf(d.from ?? "", d.to ?? "")
    sum.came += came
    sum.gone += gone
  }
  const { came, gone } = sum
  return [
    [
      ` ${plural(all.length, "file")} changed`,
      ...(came || !gone ? [`${plural(came, "insertion")}(+)`] : []),
      ...(gone || !came ? [`${plural(gone, "deletion")}(-)`] : []),
    ].join(", "),
  ]
}

// Files that came, went or got another name.
export const modes = (all: Delta[]) =>
  all.flatMap((d) =>
    d.was !== undefined
      ? [` rename ${nameIn(d)} (${d.like}%)`]
      : d.from === undefined
        ? [` create mode 100644 ${d.path}`]
        : d.to === undefined
          ? [` delete mode 100644 ${d.path}`]
          : []
  )

// --- Dates ---

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")
export function dateOf(at: number) {
  const d = new Date((at + 7 * 3600) * 1000)
  const two = (n: number) => String(n).padStart(2, "0")
  return `${DAYS[d.getUTCDay()]} ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()} ${two(d.getUTCHours())}:${two(d.getUTCMinutes())}:${two(d.getUTCSeconds())} ${d.getUTCFullYear()} +0700`
}

// --- A branch and the one on the server ---

export function apart(repo: Repo, mine: string, theirs: string) {
  const [a, b] = [mine, theirs].map((id) => {
    const seen = new Set<string>()
    const todo = [id]
    while (todo.length) {
      const next = todo.pop()!
      if (seen.has(next)) continue
      seen.add(next)
      todo.push(...(repo.commits.get(next)?.parents ?? []))
    }
    return seen
  })
  return {
    ahead: [...a].filter((id) => !b.has(id)).length,
    behind: [...b].filter((id) => !a.has(id)).length,
  }
}

export function tracking(repo: Repo, committing = false): string[] {
  const up = upstreamOf(repo, branchOf(repo))
  if (!up) return []
  const name = `${up.remote}/${up.name}`
  const theirs = repo.refs.get(up.ref)
  const mine = headOf(repo)
  if (!mine) return []
  if (!theirs)
    return [
      `Your branch is based on '${name}', but the upstream is gone.`,
      '  (use "git branch --unset-upstream" to fixup)',
    ]
  const { ahead, behind } = apart(repo, mine, theirs)
  if (!ahead && !behind) return [`Your branch is up to date with '${name}'.`]
  if (!behind)
    return [
      `Your branch is ahead of '${name}' by ${plural(ahead, "commit")}.`,
      '  (use "git push" to publish your local commits)',
    ]
  if (!ahead)
    return [
      `Your branch is behind '${name}' by ${plural(behind, "commit")}, and can be fast-forwarded.`,
      '  (use "git pull" to update your local branch)',
    ]
  return [
    `Your branch and '${name}' have diverged,`,
    `and have ${ahead} and ${behind} different commits each, respectively.`,
    ...(committing
      ? []
      : [
          '  (use "git pull" if you want to integrate the remote branch with yours)',
        ]),
  ]
}

export const blobShort = (text?: string) =>
  text === undefined ? "0000000" : short(blobOf(text))

// One place where the two split, or a plain no.
export function baseOf(repo: Repo, a: string, b: string) {
  if (isIn(repo, b, a)) return b
  const all = basesOf(repo, a, b)
  if (all.length > 1) cant("crossed")
  return all.at(0)
}
