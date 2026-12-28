// Compares the small Git of the lessons with the real one: what every command says, its
// exit code, and afterwards every commit, name, staged file, file and reflog line, down
// to the ids. Run it with `pnpm check:git` after changing src/lib/git or a git step.
// `--fuzz=200` tries that many made-up sessions too, `--only=merge` the ones with that in
// their name, and `--show` prints what the real one says.
import { load, vite } from "./app.mjs"
import { madeUp } from "./git/fuzz.mjs"
import { newPlace, realVersion, runReal, serversIn } from "./git/real.mjs"
import { SESSIONS } from "./git/sessions.mjs"

const flag = (name) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3)
const only = flag("only")
const brief = process.argv.includes("--brief")
const showAll = process.argv.includes("--show")

const { play } = await load("/src/lib/git/play.ts")
const { blobOf, newWorld, SERVER } = await load("/src/lib/git/repo.ts")

const version = await realVersion()
if (!version) {
  console.error("There's no git here to compare with")
  process.exit(1)
}

const isServerHead = (ref) => /^refs\/remotes\/.*\/HEAD$/.test(ref)
const byName = (map) => [...map].sort(([a], [b]) => (a < b ? -1 : 1))

function repoLines({ head, refs, index, moves, clashes, bare }) {
  const lines = [`head ${head.ref ?? head.id}`]
  for (const [ref, id] of byName(refs))
    if (!isServerHead(ref)) lines.push(`ref ${ref} ${id}`)
  if (bare) return lines
  for (const [p, text] of index)
    lines.push(`index 100644 ${blobOf(text)} 0\t${p}`)
  for (const [p, { base, ours, theirs }] of clashes)
    for (const [i, text] of [base, ours, theirs].entries())
      if (text !== undefined)
        lines.push(`index 100644 ${blobOf(text)} ${i + 1}\t${p}`)
  for (const [ref, all] of moves)
    if (!isServerHead(ref))
      for (const m of all) lines.push(`log ${ref} ${m.from} ${m.to} ${m.what}`)
  return lines
}

const stateOf = (world) =>
  Object.fromEntries(
    [...world.folders].flatMap(([name, { files, repo }]) =>
      name
        ? [
            [
              name,
              [
                ...(repo ? repoLines(repo) : []),
                ...[...files].map(([p, text]) => `file ${p} ${blobOf(text)}`),
              ].join("\n"),
            ],
          ]
        : []
    )
  )

// Who moved a name and when isn't kept here, because nothing shows it. The order of the
// lines says nothing either: a reflog line has the ids before and after it.
const sorted = (text) =>
  text
    .split("\n")
    .map((l) =>
      l.replace(
        /^(log \S+ [0-9a-f]{40} [0-9a-f]{40}) .*? \d+ [+-]\d{4}(?:\t(.*))?$/,
        (_, start, what = "") => `${start} ${what}`
      )
    )
    .filter(Boolean)
    .sort()

const problems = []
let commands = 0
let unknown = 0
async function compare(name, given) {
  const root = await newPlace()
  const servers = serversIn(root)
  const src = given.replaceAll(SERVER, servers)
  const plain = (text) => text.replaceAll(servers, SERVER)
  const { world, answers: all } = play(src, newWorld(servers))
  // What it doesn't know does nothing here, so the real one doesn't get it either.
  const answers = all.filter((a) => a.code !== 127)
  const lines = answers.map((a) => a.typed)
  for (const { typed, code, notes } of all) {
    if (code !== 127) continue
    unknown++
    if (!name.startsWith("made up"))
      problems.push(`${name}: doesn't know "${typed}" (${notes.at(-1).key})`)
  }
  const real = await runReal(root, lines)
  commands += lines.length
  const tell = (what, ours, theirs, at) => {
    const typed = lines
      .slice(brief ? Math.max(0, at - 5) : 0, at)
      .map((l) => `  $ ${plain(l)}`)
    problems.push(
      `${name}: ${what}\n${typed.join("\n")}\n--- ours\n${ours}\n--- real\n${theirs}\n`
    )
  }
  for (const [i, answer] of answers.entries()) {
    const theirs = real.answers[i]
    const ours = `${plain(answer.lines.join("\n"))}\nexit ${answer.code}`
    const want = `${theirs?.lines.join("\n")}\nexit ${theirs?.code}`
    if (showAll) console.log(`$ ${lines[i]}\n${want}`)
    // The shell has its own words for its own mistakes.
    const same = /\bgit\b/.test(lines[i])
      ? ours === want
      : !answer.code === !theirs?.code
    if (!same) return tell("says something else", ours, want, i + 1)
  }
  const ours = Object.fromEntries(
    Object.entries(stateOf(world)).map(([k, v]) => [plain(k), v])
  )
  for (const folder of Object.keys({ ...ours, ...real.state })) {
    const [a, b] = [ours, real.state].map((s) => sorted(plain(s[folder] ?? "")))
    if (a.join("\n") === b.join("\n")) continue
    // A line that's there twice counts twice.
    const without = (x, y) => {
      const left = [...y]
      return x.filter((l) => {
        const i = left.indexOf(l)
        if (i >= 0) left.splice(i, 1)
        return i < 0
      })
    }
    return tell(
      `${folder} is different afterwards`,
      without(a, b).join("\n"),
      without(b, a).join("\n"),
      lines.length
    )
  }
}

// Everything the lessons do: the projects they start with, their samples, their
// solutions and every other answer in scripts/tries/git.mjs.
const { buildLessons } = await load("/src/lessons/all.ts")
const TRIES = await import("./tries/git.mjs").then(
  (m) => m.default,
  () => ({})
)
const ofLessons = buildLessons().paths.flatMap((path) =>
  path.levels
    .flatMap((l) => l.lessons)
    .flatMap((lesson) =>
      lesson.blocks.flatMap((b, i) => {
        const at = `${path.slug}/${lesson.slug} step ${i + 1}`
        const { right = [], wrong = [] } = TRIES[at] ?? {}
        const isStep = b.kind === "write" && b.lang === "git"
        const typed = [
          ...(isStep ? [b.solution, ...right, ...wrong] : []),
          ...(b.code?.lang === "git" && b.code.run ? [b.code.src] : []),
          ...(b.setup && !isStep ? [""] : []),
        ]
        return typed.map((one, n) => [
          `${at}${n ? `, ${n}` : ""}`,
          [b.setup, one.src ?? one, isStep && b.next]
            .filter(Boolean)
            .join("\n"),
        ])
      })
    )
)
const sessions = [...Object.entries(SESSIONS), ...ofLessons].filter(
  ([name]) => !only || name.includes(only)
)
const seed = Number(flag("seed") ?? 1)
const random = Array.from({ length: Number(flag("fuzz") ?? 0) }, (_, i) => [
  `made up ${seed + i}`,
  madeUp(seed + i),
])
// A few at a time: every session is a handful of short programs.
const todo = [...sessions, ...random]
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let one; (one = todo.shift());) await compare(...one)
  })
)

await vite.close()
if (problems.length) {
  console.error(problems.slice(0, Number(flag("most") ?? 8)).join("\n"))
  console.error(`\n${problems.length} problems, with ${version}`)
  process.exit(1)
}
const stopped = unknown ? `. ${unknown} more it doesn't know, and says so` : ""
console.log(
  `${sessions.length + random.length} sessions and ${commands} commands do the same as ${version}${stopped}`
)
process.exit(0)
