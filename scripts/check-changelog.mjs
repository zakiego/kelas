// Checks that every merged pull request is in CHANGELOG.md once, under the day it was
// merged. Run it with `pnpm check:changelog`. It needs the GitHub CLI (`gh`), signed in.
// The rules are in docs/CHANGELOG-RULES.md.
import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"

const LIMIT = 5000
const command = `pr list --repo zakiego/kelas --state merged --limit ${LIMIT} --json number,title,mergedAt,headRefName,url`
const merged = JSON.parse(
  execFileSync("gh", command.split(" "), {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  })
)
if (merged.length === LIMIT)
  throw new Error(`There may be more than ${LIMIT} pull requests, raise LIMIT`)

// The day in UTC+8, whatever the clock of this computer says.
const dayOf = (pr) =>
  new Date(Date.parse(pr.mergedAt) + 8 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10)

const prs = merged
  .filter((pr) => !pr.headRefName.startsWith("chore/changelog-"))
  .sort((a, b) => a.mergedAt.localeCompare(b.mergedAt))

// Every link in the file, by number, with the days it's under.
const listed = new Map()
const days = []
const text = readFileSync(new URL("../CHANGELOG.md", import.meta.url), "utf8")
for (const line of text.split("\n")) {
  if (line.startsWith("## ")) days.push(line.slice(3).trim())
  // The number has to be the same in the text and in the address.
  const links = line.matchAll(
    /\[#(\d+)\]\(https:\/\/github\.com\/zakiego\/kelas\/pull\/\1\)/g
  )
  for (const [, n] of links) {
    const number = Number(n)
    listed.set(number, [...(listed.get(number) ?? []), days.at(-1)])
  }
}

const problems = []
for (const pr of prs) {
  const under = listed.get(pr.number)
  const day = dayOf(pr)
  if (!under)
    problems.push(`missing: ${day} #${pr.number} ${pr.title} ${pr.url}`)
  else if (under.length === 1 && under[0] !== day)
    problems.push(`wrong day: #${pr.number} is under ${under[0]}, not ${day}`)
}
const known = new Set(prs.map((pr) => pr.number))
for (const [number, under] of listed) {
  if (under.length > 1)
    problems.push(`listed ${under.length} times: #${number}`)
  if (!known.has(number))
    problems.push(`doesn't belong: #${number} isn't merged, or is skipped`)
}
days.forEach((day, i) => {
  if (i > 0 && day >= days[i - 1])
    problems.push(`wrong order: ${day} comes after ${days[i - 1]}`)
})

if (problems.length) {
  console.error(problems.join("\n"))
  process.exit(1)
}
console.log(`${prs.length} merged pull requests, each in the changelog once`)
