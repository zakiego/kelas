// What changed between two texts, line by line, and how to join two changes. All of it
// is ours, and `pnpm check:git` compares it with what Git says.

// Lines keep their line break, so a last line without one is another line.
export const linesOf = (text: string) => text.match(/[^\n]*\n|[^\n]+$/g) ?? []

// A stretch where the two differ: these lines of the old one became those of the new.
export type Change = { a: number; b: number; gone: number; came: number }

// Two texts are the same lines with changes in the gaps between them. `a[2]` is how many
// lines went in the gap after the second line that stayed, and `b[2]` how many came.
type Gaps = { a: number[]; b: number[] }

// The fewest lines that have to go and come.
function gapsOf(a: string[], b: string[]): Gaps {
  // The most lines that can stay, from here to the end.
  const stay = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0)
  )
  for (let x = a.length - 1; x >= 0; x--)
    for (let y = b.length - 1; y >= 0; y--)
      stay[x][y] =
        a[x] === b[y]
          ? stay[x + 1][y + 1] + 1
          : Math.max(stay[x + 1][y], stay[x][y + 1])
  const gaps: Gaps = { a: [0], b: [0] }
  let [x, y] = [0, 0]
  while (x < a.length || y < b.length) {
    if (x < a.length && y < b.length && a[x] === b[y]) {
      gaps.a.push(0)
      gaps.b.push(0)
      x++
      y++
    } else if (
      y >= b.length ||
      (x < a.length && stay[x + 1][y] >= stay[x][y + 1])
    ) {
      gaps.a[gaps.a.length - 1]++
      x++
    } else {
      gaps.b[gaps.b.length - 1]++
      y++
    }
  }
  return gaps
}

// The same change can often be marked in more than one place: of two equal lines, either
// can be the new one. Git takes the last place, or the one that lines up with a change on
// the other side, and so do we.
function settle(mine: number[], other: number[], lines: string[]) {
  const startOf = (g: number) => mine.slice(0, g).reduce((sum, n) => sum + n, g)
  // Moves the change in a gap past the line that stayed before or after it.
  const move = (g: number, by: 1 | -1) => {
    const start = startOf(g)
    const end = start + mine[g]
    const [from, to] = by > 0 ? [start, end] : [start - 1, end - 1]
    if (!(g + by in mine) || lines[from] !== lines[to]) return false
    mine[g + by] += mine[g]
    mine[g] = 0
    return true
  }
  for (let g = 0; g < mine.length; g++) {
    if (!mine[g]) continue
    let size
    let first
    let lined
    do {
      size = mine[g]
      while (move(g, -1)) g--
      first = g
      lined = other[g] ? g : -1
      while (move(g, 1)) {
        g++
        if (other[g]) lined = g
      }
    } while (mine[g] !== size)
    if (g === first) continue
    const end = startOf(g) + size
    const best = lined >= 0 ? lined : g - bestShift(lines, end, size, g - first)
    while (g > best && move(g, -1)) g--
  }
}

const isBlank = (line?: string) => line !== undefined && !line.trim()
const indent = (line = "") => line.length - line.trimStart().length

// New lines read best when they start where a block starts: after an empty line, or at
// a line that's further to the left. Gives how far up to go from the last place.
function bestShift(lines: string[], end: number, size: number, most: number) {
  const cost = (cut: number) => {
    let [above, below] = [cut, cut]
    while (isBlank(lines[above - 1])) above--
    while (isBlank(lines[below])) below++
    const next = below < lines.length ? indent(lines[below]) : -1
    const end = cut >= lines.length ? 21 : 0
    return next * 60 + end - (cut - above) * 30 - (below - cut) * 24
  }
  let [best, least] = [0, Infinity]
  for (let up = Math.min(most, size + 1); up >= 0; up--) {
    const sum = cost(end - up - size) + cost(end - up)
    if (sum <= least) [best, least] = [up, sum]
  }
  return best
}

export function changesOf(a: string[], b: string[]): Change[] {
  const gaps = gapsOf(a, b)
  settle(gaps.a, gaps.b, a)
  settle(gaps.b, gaps.a, b)
  let [x, y] = [0, 0]
  return gaps.a.flatMap((gone, g) => {
    const change = { a: x, b: y, gone, came: gaps.b[g] }
    x += gone + 1
    y += change.came + 1
    return gone || change.came ? [change] : []
  })
}

const NO_BREAK = "\\ No newline at end of file"
const show = (sign: string, line: string) =>
  line.endsWith("\n") ? [sign + line.slice(0, -1)] : [sign + line, NO_BREAK]

// The parts that changed, with three lines around them.
export function hunksOf(from: string, to: string, around = 3) {
  const [a, b] = [linesOf(from), linesOf(to)]
  const groups: Change[][] = []
  for (const change of changesOf(a, b)) {
    const last = groups.at(-1)?.at(-1)
    if (last && change.a - (last.a + last.gone) <= around * 2)
      groups.at(-1)!.push(change)
    else groups.push([change])
  }
  const range = (start: number, count: number) =>
    `${count ? start + 1 : start}${count === 1 ? "" : `,${count}`}`
  return groups.flatMap((group) => {
    const [first, last] = [group[0], group.at(-1)!]
    const startA = Math.max(0, first.a - around)
    const startB = Math.max(0, first.b - around)
    const endA = Math.min(a.length, last.a + last.gone + around)
    const endB = Math.min(b.length, last.b + last.came + around)
    // Git also says which function it's in: the last line above that starts with a
    // letter.
    const title = a
      .slice(0, startA)
      .findLast((l) => /^[A-Za-z_$]/.test(l))
      ?.trimEnd()
      .slice(0, 80)
    const out = [
      `@@ -${range(startA, endA - startA)} +${range(startB, endB - startB)} @@${title ? ` ${title}` : ""}`,
    ]
    let x = startA
    for (const { a: at, b: to, gone, came } of group) {
      for (; x < at; x++) out.push(...show(" ", a[x]))
      for (; x < at + gone; x++) out.push(...show("-", a[x]))
      for (let y = to; y < to + came; y++) out.push(...show("+", b[y]))
    }
    for (; x < endA; x++) out.push(...show(" ", a[x]))
    return out
  })
}

// How many lines came and went.
export function countOf(from: string, to: string) {
  const all = changesOf(linesOf(from), linesOf(to))
  return {
    came: all.reduce((n, c) => n + c.came, 0),
    gone: all.reduce((n, c) => n + c.gone, 0),
  }
}

// How much of a file is still in another one, from 0 to 100, to see that it was renamed.
export function alike(from: string, to: string) {
  if (from === to) return 100
  const [a, b] = [bytes(from), bytes(to)]
  const most = Math.max(a.size, b.size)
  if (!most || !a.size || !b.size) return 0
  let same = 0
  for (const [line, n] of a.lines) same += Math.min(n, b.lines.get(line) ?? 0)
  return Math.floor((same * 100) / most)
}
function bytes(text: string) {
  const lines = new Map<string, number>()
  let size = 0
  for (const line of linesOf(text)) {
    for (const piece of line.match(/[\s\S]{1,64}/g) ?? []) {
      lines.set(piece, (lines.get(piece) ?? 0) + piece.length)
      size += piece.length
    }
  }
  return { lines, size }
}

export type Joined = { text: string; clash: boolean }

// Joins what two sides did to the same file. Where both changed the same lines, or lines
// next to each other, somebody has to decide.
export function joinTexts(
  base: string,
  ours: string,
  theirs: string,
  names: [ours: string, theirs: string]
): Joined {
  const [o, a, b] = [base, ours, theirs].map(linesOf)
  const [mine, yours] = [changesOf(o, a), changesOf(o, b)]
  // Stretches of the three texts. A clash is where both changed.
  type Part = {
    from: number
    to: number
    a: [number, number]
    b: [number, number]
    is: "a" | "b" | "both" | "clash"
  }
  const parts: Part[] = []
  let [i, j] = [0, 0]
  // How far each side has shifted from the base so far.
  let [shiftA, shiftB] = [0, 0]
  while (i < mine.length || j < yours.length) {
    const m = mine.at(i)
    const y = yours.at(j)
    const start = Math.min(m?.a ?? Infinity, y?.a ?? Infinity)
    let end = start
    const [i0, j0] = [i, j]
    const [sa, sb] = [shiftA, shiftB]
    // Take in everything that touches.
    for (;;) {
      const next = mine.at(i)
      if (
        i < mine.length &&
        next &&
        (next.a <= end || (i === i0 && next.a === start))
      ) {
        end = Math.max(end, next.a + next.gone)
        shiftA += next.came - next.gone
        i++
        continue
      }
      const other = yours.at(j)
      if (
        j < yours.length &&
        other &&
        (other.a <= end || (j === j0 && other.a === start))
      ) {
        end = Math.max(end, other.a + other.gone)
        shiftB += other.came - other.gone
        j++
        continue
      }
      break
    }
    parts.push({
      from: start,
      to: end,
      a: [start + sa, end + shiftA],
      b: [start + sb, end + shiftB],
      is: i === i0 ? "b" : j === j0 ? "a" : "clash",
    })
  }
  // The same change on both sides is no clash. And lines that are the same at the start
  // or the end of one don't need deciding.
  const small: Part[] = []
  for (const part of parts) {
    if (part.is !== "clash") {
      small.push(part)
      continue
    }
    const [x, y] = [a.slice(...part.a), b.slice(...part.b)]
    if (x.join("") === y.join("")) {
      small.push({ ...part, is: "both" })
      continue
    }
    const pairs = same(x, y)
    // Between what's the same, each piece that differs is a clash of its own.
    let [px, py] = [0, 0]
    for (const [sx, sy, n] of [...pairs, [x.length, y.length, 0]]) {
      if (sx > px || sy > py)
        small.push({
          from: part.from,
          to: part.from,
          a: [part.a[0] + px, part.a[0] + sx],
          b: [part.b[0] + py, part.b[0] + sy],
          is: "clash",
        })
      if (n)
        small.push({
          from: part.from,
          to: part.from,
          a: [part.a[0] + sx, part.a[0] + sx + n],
          b: [part.b[0] + sy, part.b[0] + sy + n],
          is: "both",
        })
      ;[px, py] = [sx + n, sy + n]
    }
    small.at(-1)!.to = part.to
  }
  // Two clashes with three lines or fewer between them are easier to read as one.
  const out: Part[] = []
  for (const part of small) {
    const last = out.at(-1)
    if (
      part.is === "clash" &&
      last?.is === "clash" &&
      part.a[0] - last.a[1] <= 3
    ) {
      last.a[1] = part.a[1]
      last.b[1] = part.b[1]
      last.to = Math.max(part.to, last.to)
    } else if (part.is !== "both") out.push(part)
  }
  const [us, them] = names
  let text = ""
  let at = 0
  for (const part of out) {
    text += a.slice(at, part.a[0]).join("")
    if (part.is === "clash") {
      const [x, y] = [a.slice(...part.a).join(""), b.slice(...part.b).join("")]
      const closed = (s: string) => (s && !s.endsWith("\n") ? `${s}\n` : s)
      text += `<<<<<<< ${us}\n${closed(x)}=======\n${closed(y)}>>>>>>> ${them}\n`
    } else
      text +=
        part.is === "a"
          ? a.slice(...part.a).join("")
          : b.slice(...part.b).join("")
    at = part.a[1]
  }
  return {
    text: text + a.slice(at).join(""),
    clash: out.some((p) => p.is === "clash"),
  }
}

// Stretches that are the same in both.
function same(a: string[], b: string[]) {
  const out: [number, number, number][] = []
  let [x, y] = [0, 0]
  for (const c of [
    ...changesOf(a, b),
    { a: a.length, b: b.length, gone: 0, came: 0 },
  ]) {
    if (c.a > x) out.push([x, y, c.a - x])
    ;[x, y] = [c.a + c.gone, c.b + c.came]
  }
  return out
}
