// The imports are in the given code, above the learner's part. When they use another
// package of Go's library it's added there, and one that their answer doesn't need is
// taken out, the way editors do it for Go people. No line moves.

const PACKAGES: Partial<Record<string, string>> = Object.fromEntries(
  "bufio bytes cmp context errors fmt io iter log maps math math/rand os slices sort strconv strings sync sync/atomic time unicode unicode/utf8"
    .split(" ")
    .map((path) => [path.slice(path.lastIndexOf("/") + 1), path])
)

const bare = (src: string) =>
  src.replace(
    /"(?:\\.|[^"\\\n])*"|`[^`]*`|'(?:\\.|[^'\\\n])*'|\/\*[\s\S]*?\*\/|\/\/.*/g,
    '""'
  )

export function fixImports(whole: string, mine: string) {
  const src = dropUnused(whole, mine)
  const code = bare(src)
  const spot = /^import\b/m.exec(src)
  if (!spot) return src
  const missing = [
    ...new Set(
      [...bare(mine).matchAll(/(?<![\w.)\]])([a-z]\w*)\.[A-Z]/g)].map(
        (m) => m[1]
      )
    ),
  ].flatMap((name) => {
    const path = PACKAGES[name]
    if (!path || new RegExp(`"${path}"`).test(src)) return []
    // A name of their own comes first.
    const own = new RegExp(
      `\\b${name}\\b(?:\\s*,\\s*\\w+)*\\s*:=|,\\s*${name}\\s*:=|\\bvar\\s+${name}\\b|[(,]\\s*${name}\\s+[\\w*\\[]`
    )
    return own.test(code) ? [] : [`import ${JSON.stringify(path)}; `]
  })
  return src.slice(0, spot.index) + missing.join("") + src.slice(spot.index)
}

function dropUnused(src: string, mine: string) {
  const [head] = /^import\s*(?:\([^)]*\)|"[^"\n]+")/m.exec(src) ?? []
  // Theirs to get right when they write it themselves.
  if (!head || mine.includes("import")) return src
  const code = bare(src)
  const kept = head.replace(/"([^"\n]+)"/g, (spec, path: string) => {
    const name = path
      .replace(/\/v\d+$/, "")
      .split("/")
      .at(-1)
    return new RegExp(`(?<![\\w.])${name}\\s*\\.`).test(code) ? spec : ""
  })
  return src.replace(head, () =>
    /^import\s*$/.test(kept.trim()) ? "import ()" : kept
  )
}
