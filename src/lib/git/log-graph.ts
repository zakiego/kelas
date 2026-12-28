import type { Commit } from "./repo"

// The lines and stars of `git log --graph`. A column is a line of history that waits for
// its next commit.

export function drawn(
  commits: Commit[],
  all: Commit[],
  said: string[][],
  gaps: boolean
): string[] {
  const known = new Set(all.map((c) => c.id))
  let columns: string[] = []
  const out: string[] = []
  commits.forEach((c, n) => {
    const at = columns.includes(c.id) ? columns.indexOf(c.id) : columns.length
    const before = columns.includes(c.id) ? columns : [...columns, c.id]
    const parents = c.parents.filter((p) => known.has(p))
    // What the columns wait for after this commit.
    const wide = before.flatMap((id, i) => (i === at ? parents : [id]))
    const next = wide.filter((id, i) => wide.indexOf(id) === i)
    const width =
      Math.max(
        before.length,
        // Where a merge reaches over, it needs no room for another line.
        parents.length > 1 && next.indexOf(parents[0]) < at
          ? wide.length - 1
          : wide.length,
        1
      ) * 2
    const lines = said[n]
    const star = before.map((_, i) => (i === at ? "* " : "| ")).join("")
    const moves = movesOf(before, wide, next, at, parents.length)
    const [first, ...rest] = lines
    if (gaps && n)
      out.push(
        columns
          .map(() => "| ")
          .join("")
          .padEnd(width)
      )
    out.push(star.padEnd(width) + first)
    // The turns come first, and the other lines of the commit stand next to them.
    const still = next.map(() => "| ").join("")
    for (let i = 0; i < Math.max(moves.length, rest.length); i++)
      out.push((moves[i] ?? still).padEnd(width) + (rest[i] ?? ""))
    columns = next
  })
  return out
}

// The lines between a commit and the next one, where columns split and come together.
function movesOf(
  before: string[],
  wide: string[],
  next: string[],
  at: number,
  parents: number
) {
  const out: string[] = []
  // A merge whose first line is already there, on its left, only has to reach over to it.
  const reach = parents > 1 && next.indexOf(wide[at]) < at
  if (parents > 1)
    // Otherwise a new line starts on its right, and what's further right steps aside.
    out.push(
      before
        .map((_, i) =>
          reach
            ? i === at - 1
              ? "|/"
              : "| "
            : i < at
              ? "| "
              : i === at
                ? "|\\"
                : " \\"
        )
        .join("")
    )
  // Lines that wait for the same commit come together, one place at a time. A place is
  // two letters wide.
  let edges = wide.map((id, i) => ({
    at: (reach && i >= at ? i - 1 : i) * 2,
    to: next.indexOf(id) * 2,
  }))
  while (edges.some((e) => e.at !== e.to)) {
    const row = new Array<string>((wide.length - (reach ? 1 : 0)) * 2).fill(" ")
    const first = edges.find((e) => e.at !== e.to)
    edges = edges.map((e) => {
      if (e.at === e.to) {
        row[e.at] = "|"
        return e
      }
      row[e.at - 1] = "/"
      if (e !== first) return { ...e, at: e.at - 2 }
      // The first one goes all the way in one row, under the lines in between.
      for (let x = e.to + 3; x < e.at - 2; x += 2) row[x] = "_"
      return { ...e, at: Math.max(e.to, Math.min(e.at - 2, e.to + 2)) }
    })
    edges = edges.filter(
      (e, i) => edges.findIndex((f) => f.at === e.at && f.to === e.to) === i
    )
    out.push(row.join(""))
  }
  return out
}
