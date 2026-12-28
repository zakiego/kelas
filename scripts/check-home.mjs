// Checks what Home, the roadmap and the finish screen offer next, for every goal: for
// someone new, someone halfway, someone who just passed a level, someone who opened
// another path and someone with old progress. Run it with `pnpm check:home` after
// changing learner.ts or tracks.ts. `--print` shows the route through every goal.
import { load, vite } from "./app.mjs"

const { afterLesson, allStats, homeStats, trackStats } = await load(
  "/src/lib/learner.ts"
)
const { lessonsIn } = await load("/src/i18n/index.tsx")
const { paths, tracks } = lessonsIn("en")

const problems = []
const same = (where, got, want) => {
  if (got !== want) problems.push(`${where}: ${got}, and not ${want}`)
}

const levelOf = (path, id) =>
  paths.find((p) => p.slug === path).levels.find((l) => l.id === id)
const steps = (lesson, n = lesson.steps) => ({
  [lesson.key]: [...Array(n).keys()],
})
// Every lesson of a level, or only its checkpoint.
const whole = (level) =>
  Object.assign({}, ...level.lessons.map((l) => steps(l)))
const skipped = (level) => steps(level.lessons.at(-1))
const at = (path, lesson) => ({ path, lesson: lesson.slug })
const say = (s) => (s?.at ? `${s.path.slug} ${s.at.level.id}` : "nothing")
const home = (goal, progress, last = null) =>
  homeStats(paths, tracks, goal, { progress, last })
const finish = (goal, progress, path, lesson) => {
  const all = allStats(paths, { progress, last: at(path, lesson) })
  const next = afterLesson(
    tracks,
    goal,
    all,
    all.find((s) => s.path.slug === path),
    lesson.slug
  )
  return next?.at ? `${next.stats.path.slug} ${next.at.level.id}` : "nothing"
}

for (const track of tracks) {
  const goal = track.slug
  const route = track.stages.flatMap((s) =>
    s.parts.flatMap((p) =>
      p.levels.map((level) => ({ path: p.path.slug, level }))
    )
  )
  const name = (i) =>
    route[i] ? `${route[i].path} ${route[i].level.id}` : "nothing"
  if (process.argv.includes("--print"))
    console.log(`${goal}: ${route.map((_, i) => name(i)).join(", ")}`)

  // Someone new.
  same(`${goal}, new`, say(home(goal, {}).current), name(0))
  same(
    `${goal}, new, first lesson`,
    home(goal, {}).current.next.lesson.slug,
    route[0].level.lessons[0].slug
  )

  // From start to end, by the lessons and by the checkpoints only.
  for (const [how, pass] of Object.entries({ lessons: whole, skipped })) {
    let progress = {}
    for (const [i, { path, level }] of route.entries()) {
      const where = `${goal}, ${how}, ${name(i)}`
      const [first, second] = level.lessons
      // Halfway. Opening a lesson of another path without doing a step changes nothing.
      const half = { ...progress, ...steps(first, 1) }
      same(
        `${where}, halfway`,
        say(home(goal, half, at(path, first)).current),
        name(i)
      )
      const started = { ...progress, ...steps(first) }
      same(
        `${where}, one lesson done`,
        home(goal, started, at(path, first)).current.next.lesson.slug,
        second.slug
      )
      // After the last one it goes on to a path outside the goal.
      if (i < route.length - 1)
        same(
          `${where}, what follows`,
          say(home(goal, half, at(path, first)).after),
          name(i + 1)
        )
      // Just passed.
      progress = { ...progress, ...pass(level) }
      const last = level.lessons.at(-1)
      if (i === route.length - 1) continue
      const now = home(goal, progress, at(path, last))
      same(`${where}, passed, Home`, say(now.current), name(i + 1))
      same(`${where}, passed, note`, now.justPassed?.level.level.id, level.id)
      same(
        `${where}, passed, finish screen`,
        finish(goal, progress, path, last),
        name(i + 1)
      )
      const { next } = trackStats(track, now.stats)
      same(`${where}, passed, roadmap`, next?.path.slug, route[i + 1].path)
    }
  }

  // Old progress from before they picked this goal: JavaScript Basic is done.
  const js = levelOf("javascript", "basic")
  const old = home(goal, whole(js), at("javascript", js.lessons.at(-1)))
  const left = route.findIndex((r) => r.level !== js)
  same(`${goal}, JavaScript Basic done before`, say(old.current), name(left))

  // A path they opened themselves, that isn't part of the goal.
  for (const path of paths) {
    if (route.some((r) => r.path === path.slug)) continue
    const [level, up] = path.levels
    const [first] = level.lessons
    const where = `${goal}, opened ${path.slug}`
    same(
      `${where}, no step done`,
      say(home(goal, {}, at(path.slug, first)).current),
      name(0)
    )
    same(
      where,
      say(home(goal, steps(first, 1), at(path.slug, first)).current),
      `${path.slug} ${level.id}`
    )
    const last = level.lessons.at(-1)
    const then = up ? `${path.slug} ${up.id}` : name(0)
    same(
      `${where} and passed it`,
      say(home(goal, whole(level), at(path.slug, last)).current),
      then
    )
    same(
      `${where} and passed it, finish screen`,
      finish(goal, whole(level), path.slug, last),
      then
    )
  }
}

// Somebody who did Intermediate and never the checkpoint below it isn't pulled back.
const [basic, more] = paths.find((p) => p.slug === "javascript").levels
const { [basic.lessons.at(-1).key]: _, ...lessonsOnly } = whole(basic)
const above = home(
  "web",
  { ...lessonsOnly, ...whole(more) },
  at("javascript", more.lessons.at(-1))
)
same(
  "web, checkpoint left below",
  above.current.path.slug === "javascript",
  false
)

// Looking back at an old lesson keeps the level they're in.
const looking = home(
  "web",
  { ...whole(basic), ...steps(more.lessons[0]) },
  at("javascript", basic.lessons[1])
)
same("web, looking back", say(looking.current), "javascript intermediate")

// Without a goal it goes by path, as it always did.
same("no goal, new", say(home(undefined, {}).current), "javascript basic")
same(
  "no goal, passed a level",
  say(
    home(undefined, whole(basic), at("javascript", basic.lessons.at(-1)))
      .current
  ),
  "javascript intermediate"
)
same(
  "no goal, passed a level, finish screen",
  finish(undefined, whole(basic), "javascript", basic.lessons.at(-1)),
  "javascript intermediate"
)

// Everything done.
const everything = Object.assign(
  {},
  ...paths.flatMap((p) => p.levels.map(whole))
)
for (const goal of [undefined, ...tracks.map((t) => t.slug)])
  same(`${goal}, all done`, say(home(goal, everything).current), "nothing")

await vite.close()
if (problems.length) {
  console.error(problems.join("\n"))
  console.error(`\n${problems.length} problems`)
  process.exit(1)
}
console.log(
  `Home, the roadmap and the finish screen agree on ${tracks.length} goals`
)
process.exit(0)
