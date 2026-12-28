import { fail } from "./fault"

// Reads a Dockerfile, or a .dockerignore, and works out what would be in the image, what
// is built again after a change, and if the app starts. No container runs here, and a
// lesson never shows this as what Docker prints: it's said in sentences.

// `list` is the form with brackets, like CMD ["node", "server.js"].
type Line = { word: string; rest: string; list?: string[] }
type Files = { dockerfile: Line[]; ignore: string[] }

const WORDS = new Set(
  "FROM WORKDIR COPY ADD RUN ENV EXPOSE USER CMD ENTRYPOINT ARG LABEL VOLUME HEALTHCHECK SHELL STOPSIGNAL ONBUILD".split(
    " "
  )
)
const LISTS = new Set(["COPY", "ADD", "RUN", "CMD", "ENTRYPOINT"])

function listOf(text: string) {
  try {
    const list: unknown = JSON.parse(text)
    if (Array.isArray(list) && list.every((x) => typeof x === "string"))
      return list
  } catch {
    // Docker takes it for a command then, and that never starts.
  }
  return fail("dockerList")
}

export function readDockerfile(src: string): Line[] {
  const lines = src
    // A comment between two parts of a long line is left out, like Docker does.
    .split("\n")
    .filter((l) => !/^\s*#/.test(l))
    .join("\n")
    .replace(/\\\s*\n/g, " ")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
  const out = lines.map((l): Line => {
    const [, first, rest] = /^(\S+)\s*([\s\S]*)$/.exec(l)!
    const word = first.toUpperCase()
    if (!WORDS.has(word)) fail("dockerWord", first)
    if (!rest) fail("dockerEmpty", word)
    if (/<<-?["']?\w/.test(rest)) fail("dockerHere")
    const body = LISTS.has(word) ? rest.replace(/^(?:--\S+\s+)+/, "") : rest
    if (/(?:^|\s)--from=/.test(rest) && word === "COPY") fail("dockerStages")
    const list =
      LISTS.has(word) && body.startsWith("[") ? listOf(body) : undefined
    return { word, rest: body.trim(), list }
  })
  if (out.find((l) => l.word !== "ARG")?.word !== "FROM") fail("dockerFrom")
  if (out.filter((l) => l.word === "FROM").length > 1) fail("dockerStages")
  for (const { word, rest, list } of out)
    if (word === "COPY" || word === "ADD")
      if ((list ?? rest.split(/\s+/)).length < 2) fail("dockerCopy", rest)
  return out
}

function readIgnore(src: string) {
  const lines = src
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
  for (const l of lines) if (/[\s,"']/.test(l)) fail("dockerName", l)
  return lines
}

// The learner writes one of the two, and the other one is given in the step.
export function dockerToJs(src: string, file = "Dockerfile") {
  const files: Partial<Files> =
    file === ".dockerignore"
      ? { ignore: readIgnore(src) }
      : { dockerfile: readDockerfile(src) }
  return `${RUNTIME}
const $mine = ${JSON.stringify(files)}
const $read = ${JSON.stringify(
    Object.fromEntries(
      GIVEN.map((text) => [text, readDockerfile(text)] as const)
    )
  )}`
}

// The file a step gives when the learner writes the other one.
const GIVEN = [
  `FROM node:24
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "server.js"]`,
]

// `$image({ dockerfile, ignore, files })` builds one, and `$start(image)` says if the app
// starts. A step's hidden code gives what the learner didn't write. The seconds are made
// up, and the lessons say so.
const RUNTIME = String.raw`
const $FOLDER = ["package.json", "package-lock.json", "server.js", "menu.js", "photos/soup.jpg", ".env", "node_modules/express/index.js"]

// A pattern of Docker's as a test for a path. It also fits everything in a folder it names.
const $fits = (glob, path) => {
  const clean = glob.replace(/^\.?\//, "").replace(/\/+$/, "")
  if (clean === "" || clean === ".") return true
  const re = new RegExp("^" + clean
    .replace(/[.+^$(){}|\\]/g, "\\$&")
    .replace(/\*\*\/|\*\*|\*|\?/g, (s) => ({ "**/": "(?:.*/)?", "**": ".*", "*": "[^/]*", "?": "[^/]" })[s]) + "$")
  const parts = path.split("/")
  return parts.some((_, i) => re.test(parts.slice(0, i + 1).join("/")))
}
const $at = (from, to) => {
  const out = []
  for (const part of (to.startsWith("/") ? to : from + "/" + to).split("/")) {
    if (part === "..") out.pop()
    else if (part && part !== ".") out.push(part)
  }
  return "/" + out.join("/")
}
const $folderOf = (path) => path.slice(0, path.lastIndexOf("/")) || "/"
const $PROGRAMS = new Set("apt apt-get apk echo mkdir chmod chown ls cat touch cp mv curl wget true test sh bash set corepack npx sed tar find useradd adduser addgroup groupadd printf env sleep".split(" "))
const $words = (text) => text.trim().split(/\s+/).map((w) => w.replace(/^(["'])(.*)\1$/, "$2"))

const $image = ({ dockerfile, ignore = [], files = $FOLDER } = {}) => {
  const lines = typeof dockerfile === "string" ? $read[dockerfile] : dockerfile
  const left = (path) => {
    let out = false
    for (const rule of ignore)
      if ($fits(rule.replace(/^!/, ""), path)) out = !rule.startsWith("!")
    return out
  }
  const context = files.filter((f) => !left(f))
  const inside = new Set()
  // The folders where npm put libraries.
  const libraries = new Set()
  let cwd = "/"
  let entry
  let cmd
  let trouble
  const stop = (is, what, where) => {
    trouble = trouble ?? { is, what, where }
  }
  // Where a file is, when it isn't where it's looked for.
  const elsewhere = (name) => [...inside].find((p) => p.endsWith("/" + name) && !p.includes("/node_modules/"))

  const run = (text) => {
    let at = cwd
    let seconds = 0
    for (const part of text.split(/&&|\|\||;/)) {
      if (/^\s*(["']).*\1\s*$/.test(part)) {
        stop("program", part.trim().slice(1, -1))
        continue
      }
      const words = $words(part).filter((w, i, all) => !all.slice(0, i + 1).every((x) => /^\w+=/.test(x)))
      const [program, ...args] = words
      if (!program) continue
      const plain = args.filter((a) => !a.startsWith("-"))
      seconds = Math.max(seconds, 2)
      if (program === "cd") at = $at(at, plain[0] ?? "/")
      else if (program === "rm")
        for (const name of plain) {
          const gone = $at(at, name)
          for (const p of [...inside]) if (p === gone || p.startsWith(gone + "/")) inside.delete(p)
          if (name.replace(/^\.\//, "").replace(/\/$/, "") === "node_modules") libraries.delete(at)
        }
      else if (program === "yarn" || program === "pnpm" || program === "bun") stop("tool", program)
      else if (program === "npm") {
        const verb = plain[0]
        const ci = ["ci", "clean-install", "ic", "install-clean"].includes(verb)
        if (ci || ["install", "i", "add"].includes(verb)) {
          if (args.includes("-g") || args.includes("--global")) continue
          for (const name of ci ? ["package.json", "package-lock.json"] : ["package.json"])
            if (!inside.has($at(at, name))) stop("install", name, elsewhere(name))
          for (const p of [...inside]) if (ci && p.startsWith($at(at, "node_modules") + "/")) inside.delete(p)
          libraries.add(at)
          seconds = 60
        } else if (verb === "start" || (verb === "run" && plain[1] === "start")) stop("forever")
      } else if (program === "node") {
        if (plain.length && /^(\.|(\.\/)?server(\.js)?)$/.test(plain[0])) stop("forever")
      } else if (!$PROGRAMS.has(program) && !program.includes("/")) stop("program", program)
    }
    return seconds
  }

  const layers = lines.map(({ word, rest, list }) => {
    if (word === "WORKDIR") cwd = $at(cwd, rest)
    if (word === "COPY" || word === "ADD") {
      const parts = list ?? $words(rest)
      const to = parts.at(-1)
      const from = parts.slice(0, -1)
      if (files.some((f) => f === to.replace(/^\.\//, ""))) stop("target", to)
      const got = new Map()
      for (const g of from) {
        const name = g.replace(/^\.?\//, "").replace(/\/+$/, "")
        const all = context.filter((f) => $fits(g, f))
        if (!all.length && !/[*?]/.test(g)) stop("copy", g)
        for (const f of all) {
          // A folder gives what's in it, a file gives itself.
          const whole = name === "" || name === "."
          got.set(f, whole ? f : f.startsWith(name + "/") ? f.slice(name.length + 1) : f.split("/").slice(name.split("/").length - 1).join("/"))
        }
      }
      if (!got.size) stop("copy", from.join(" "))
      const folder = $at(cwd, to)
      const single = from.length === 1 && got.size === 1 && context.includes(from[0].replace(/^\.\//, ""))
      const file = single && !/(^|\/)\.{0,2}$/.test(to) && folder !== cwd && !to.endsWith("/")
      for (const [f, name] of got) {
        inside.add(file ? folder : $at(folder, name))
        if (f.startsWith("node_modules/")) libraries.add($folderOf($at(folder, "node_modules")))
      }
      return { from: [...got.keys()], seconds: 1 }
    }
    if (word === "RUN") return { from: [], seconds: run(list ? list.join(" ") : rest) }
    if (word === "CMD") cmd = list ?? rest
    if (word === "ENTRYPOINT") entry = list ?? rest
    return { from: [], seconds: 0 }
  })

  // What a container runs, word by word.
  const start = () => {
    const main = entry ?? cmd
    if (main === undefined) return stop("command")
    const words = typeof main === "string"
      ? /^\s*(["']).*\1\s*$/.test(main) ? [main.trim().slice(1, -1)] : $words(main)
      : [...main, ...(entry && Array.isArray(cmd) ? cmd : [])]
    const [program, ...args] = words
    const plain = args.filter((a) => !a.startsWith("-"))
    if (!program) return stop("command")
    if (/\s/.test(program)) return stop("quotes", program)
    let file = "server.js"
    if (program === "npm") {
      if (plain[0] !== "start" && !(plain[0] === "run" && plain[1] === "start")) return stop("wrong", words.join(" "))
      if (!inside.has($at(cwd, "package.json"))) return stop("start", "package.json", elsewhere("package.json"))
    } else if (program === "node") {
      if (!plain.length) return stop("command")
      if (plain[0] !== ".") file = /\.\w+$/.test(plain[0]) ? plain[0] : plain[0] + ".js"
    } else return stop("program", program)
    const path = $at(cwd, file)
    if (!inside.has(path)) return stop("start", file, elsewhere(file.split("/").at(-1)))
    if (!path.endsWith("/server.js")) return stop("wrong", file)
    let folder = $folderOf(path)
    while (!libraries.has(folder) && folder !== "/") folder = $folderOf(folder)
    if (!libraries.has(folder)) return stop("libraries")
    const menu = $at($folderOf(path), "menu.js")
    if (!inside.has(menu)) stop("start", "menu.js", elsewhere("menu.js"))
  }
  if (!trouble) start()

  const seconds = (from) => layers.slice(from).reduce((n, l) => n + l.seconds, 0)
  const has = (l, name) => l.from.some((f) => f === name || f.startsWith(name + "/"))
  return {
    layers,
    // A file that was removed later is still in the layer it came with.
    had: (name) => layers.some((l) => has(l, name)),
    seconds: seconds(0),
    // How long a build takes after one of these files changed.
    after: (...names) => {
      const at = layers.findIndex((l) => names.some((n) => has(l, n)))
      return at < 0 ? 0 : seconds(at)
    },
    // Why it doesn't start, or nothing when it does.
    trouble,
  }
}
const $start = ({ trouble: t }) => {
  if (!t) return "The app starts"
  const there = t.where ? ", it's at " + t.where : ""
  return {
    copy: "The build stops: there's no " + t.what + " to copy",
    target: "The build isn't right: the last name on a COPY line is where it goes, and this one says " + t.what,
    install: "The build stops: npm finds no " + t.what + " in its folder" + there,
    forever: "The build never ends: RUN waits for a server that doesn't stop",
    tool: "The build stops: this project uses npm, and has no list for " + t.what,
    program: "It stops: there's no program called " + t.what,
    quotes: "The app stops: there's no program called " + t.what + ". Every word gets its own quotes",
    command: "The container stops right away: nothing says what to run",
    wrong: "The container starts, but " + t.what + " isn't what runs the site",
    libraries: "The app stops: the libraries aren't in the image",
    start: "The app stops: there's no " + t.what + " in its folder" + there,
  }[t.is]
}
`
