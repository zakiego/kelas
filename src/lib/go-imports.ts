// The imports are in the given code, above the learner's part. When they use another
// package of Go's library, it's added there, the way editors do it for Go people. It
// goes on a line that's there already, so no line moves.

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

export function addImports(src: string, mine: string) {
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
