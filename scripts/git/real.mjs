// Runs commands in the real Git of this computer, in a folder of its own that's gone
// afterwards. It's how the small Git of the lessons is compared with the real one.
import { spawn } from "node:child_process"
import { mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"

const START = 1772416800
const SERVER = "https://git.example/"
const HOME = "/home/you"

const CONFIG = `[user]
	name = You
	email = you@kelas.example
[init]
	defaultBranch = main
[color]
	ui = false
[protocol "file"]
	allow = always
[gc]
	auto = 0
[maintenance]
	auto = false
`

// What a transfer says while it's busy. On a real server there's even more of it.
const BUSY =
  /^(?:remote: )?(?:Enumerating|Counting|Compressing|Writing|Receiving|Resolving|Delta|Total|Unpacking) .*$|^hint: Waiting for your editor/

// What a terminal shows once a line that kept changing is done.
const settled = (line) =>
  line.replace(/\r+$/, "").split("\r").at(-1).replaceAll("\x1b[K", "")

// The state of every folder as text, the same way check-git.mjs writes ours.
const LOOK = `
look() {
  printf '\\002%s\\n' "$1"
  cd "$2" || return
  if git rev-parse --git-dir > /dev/null 2>&1; then
    printf 'head %s\\n' "$(git symbolic-ref -q HEAD || git rev-parse HEAD)"
    git for-each-ref --format='ref %(refname) %(objectname)' | grep -v 'refs/remotes/.*/HEAD '
    if [ "$(git rev-parse --is-bare-repository)" = false ]; then
      git ls-files -s | sed 's/^/index /'
      for log in $(cd .git/logs 2>/dev/null && find . -type f | sort | grep -v 'remotes/.*/HEAD$'); do
        sed "s|^|log \${log#./} |" ".git/logs/$log"
      done
    fi
  fi
  if [ ! -f HEAD ]; then
    find . -type f -not -path './.git/*' | sort | while read -r f; do
      printf 'file %s %s\\n' "\${f#./}" "$(git hash-object "$f")"
    done
  fi
}
`

// Only what Git needs, so nobody's own settings change the answers.
const { PATH } = process.env
const settingsFor = (root) => ({
  // Without the extra commands somebody installed, because Git suggests those for a typo.
  PATH: `/usr/bin:/bin:${PATH.split(":")
    .filter((p) => !/brew|cargo|\.bun/.test(p))
    .join(":")}`,
  HOME: root,
  TERM: "dumb",
  LC_ALL: "en_US.UTF-8",
  GIT_CONFIG_GLOBAL: join(root, "config"),
  GIT_CONFIG_NOSYSTEM: "1",
  GIT_PAGER: "cat",
  // An editor that's closed again without a change.
  GIT_EDITOR: "true",
  // So it never finds a repository above its own folder.
  GIT_CEILING_DIRECTORIES: root,
})

function runScript(root, file) {
  // In a terminal of its own, because Git says things in another order without one.
  const args =
    process.platform === "darwin"
      ? ["-q", "/dev/null", "bash", file]
      : ["-qec", `bash ${file}`, "/dev/null"]
  return new Promise((resolve, reject) => {
    const child = spawn("script", args, {
      stdio: ["ignore", "pipe", "ignore"],
      env: settingsFor(root),
    })
    let said = ""
    child.stdout.setEncoding("utf8").on("data", (d) => (said += d))
    child.on("error", reject).on("close", () => resolve(said))
  })
}

export const newPlace = async () =>
  realpath(await mkdtemp(join(tmpdir(), "kelas-git-")))
// Where the servers are in that place. The address of one ends up in the message of a
// merge, so the small Git has to use the same.
export const serversIn = (root) => `${root}/srv/`

export async function runReal(root, lines) {
  const ours = (text) =>
    text.replaceAll(serversIn(root), SERVER).replaceAll(`${root}/home`, HOME)
  try {
    await mkdir(join(root, "home"))
    await mkdir(join(root, "srv"))
    await writeFile(join(root, "config"), CONFIG)
    const file = join(root, "run.sh")
    const script = [
      `cd ${root}/home`,
      ...lines.flatMap((line, i) => {
        const at = `${START + (i + 1) * 60} +0700`
        return [
          `export GIT_AUTHOR_DATE='${at}' GIT_COMMITTER_DATE='${at}'`,
          `printf '\\001S\\n'`,
          line,
          `printf '\\001E%d\\n' $?`,
        ]
      }),
      LOOK,
      `shopt -s nullglob`,
      `for d in ${root}/home/*/; do look "$(basename "$d")" "$d"; done`,
      `for d in ${root}/srv/*/; do look "${SERVER}$(basename "$d")" "$d"; done`,
    ]
    await writeFile(file, script.join("\n"))
    const out = (await runScript(root, file)).replace(/\r+\n/g, "\n")
    const [talk, ...looks] = out.split("\x02")
    const answers = talk
      .split("\x01S\n")
      .slice(1)
      .map((part) => {
        const [said, code] = part.split("\x01E")
        const shown = said
          .replace(/\n$/, "")
          .split("\n")
          .map(settled)
          .filter((l) => !BUSY.test(l))
        return { code: Number(code?.trim()), lines: shown.map(ours) }
      })
    const state = Object.fromEntries(
      looks.map((l) => {
        const [name, ...rest] = l.trimEnd().split("\n")
        return [name, ours(rest.join("\n"))]
      })
    )
    return { answers, state }
  } finally {
    // Its own temporary folder, made above.
    await rm(root, { recursive: true, force: true })
  }
}

export const realVersion = () =>
  new Promise((resolve) => {
    let said = ""
    const child = spawn("git", ["--version"])
    child.stdout.on("data", (d) => (said += d))
    child
      .on("error", () => resolve(undefined))
      .on("close", () => resolve(said.trim()))
  })
