import { MEMBERS } from "./suggest-words"

// Names the browser has that nobody would pick for a variable of their own. So no `let`
// for `lte` and no `const` for `cost`: that would send someone the wrong way.
const GLOBALS =
  "console Math JSON Promise undefined parseInt parseFloat isNaN setTimeout clearTimeout setInterval clearInterval document localStorage fetch".split(
    " "
  )

// One slip apart: a letter too many, too few, wrong, or two that changed places. Capitals
// don't count.
function near(a: string, b: string) {
  const [x, y] = [a.toLowerCase(), b.toLowerCase()]
  if (x === y) return true
  if (Math.abs(x.length - y.length) > 1) return false
  let i = 0
  while (x[i] === y[i]) i++
  const rest = (from: number, to: number) => x.slice(from) === y.slice(to)
  return (
    rest(i + 1, i + 1) ||
    rest(i + 1, i) ||
    rest(i, i + 1) ||
    (x[i] === y[i + 1] && x[i + 1] === y[i] && rest(i + 2, i + 2))
  )
}

export const nearest = (name: string, known: Iterable<string>) =>
  [...known].find((word) => word !== name && near(name, word))

const MISSING = [
  // Chrome and Firefox, then Safari.
  /^([\w$]+) is not defined/,
  /^Can't find variable: ([\w$]+)/,
]

// The name someone probably meant, from what the browser says about their code. Only
// names of the language itself, so it never points at an answer.
export function meant(text: string) {
  for (const re of MISSING) {
    const name = re.exec(text)?.[1]
    if (name) return nearest(name, GLOBALS)
  }
  const [, thing = "", member = ""] =
    /^(console|Math|JSON|Object|Promise|Array)\.(\w+) is not a function/.exec(
      text
    ) ?? []
  const right = member && nearest(member, MEMBERS[thing]?.keys() ?? [])
  return right ? `${thing}.${right}` : undefined
}
