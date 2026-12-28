// Checks that text and signs stand out enough in both themes, from the values in
// src/styles.css. Run it with `pnpm check:colors` after changing a color there.
// `--print` shows every number.
import { readFile } from "node:fs/promises"

const file = new URL("../src/styles.css", import.meta.url)
const css = await readFile(file, "utf8")

// The values of one block: `:root {` and the like, with or without its `@variant dark`.
function block(start, from = css) {
  const at = from.indexOf(start)
  if (at < 0) throw new Error(`No ${start} in styles.css`)
  const open = from.indexOf("{", at)
  let depth = 0
  for (let i = open; i < from.length; i++) {
    if (from[i] === "{") depth++
    if (from[i] === "}" && --depth === 0) return from.slice(open + 1, i)
  }
}
const values = (text) =>
  Object.fromEntries(
    [
      ...text
        .replace(/\/\*[^]*?\*\//g, "")
        .replace(/[^;{}]*\{[^{}]*\}/g, "")
        .matchAll(/(--[\w-]+):\s*([^;]+);/g),
    ].map(([, name, value]) => [name, value.trim()])
  )

const light = values(block(":root {\n  --brand"))
const dark = {
  ...light,
  ...values(block("@variant dark {", block(":root {\n  color-scheme"))),
}
const mist = values(block(".landing {\n  --scene"))
const themes = {
  light,
  dark,
  "landing light": { ...light, ...mist },
  "landing dark": {
    ...dark,
    ...mist,
    ...values(block("@variant dark {", block(".landing {\n  @variant"))),
  },
}

// --- Colors ---

const byte = (hex) => parseInt(hex, 16) / 255
const toLinear = (c) =>
  c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
const clamp = (c) => Math.min(1, Math.max(0, c))
const toGamma = (c) =>
  c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055

// Red, green, blue and how solid it is, from 0 to 1.
function read(text, theme, hue) {
  const name = /^var\((--[\w-]+)\)$/.exec(text)?.[1]
  if (name) {
    if (!theme[name]) throw new Error(`No value for ${name}`)
    return read(theme[name], theme, hue)
  }
  if (text === "transparent") return [0, 0, 0, 0]
  if (text === "white") return [1, 1, 1, 1]
  if (/^#\w{6}$/.test(text))
    return [1, 3, 5].map((i) => byte(text.slice(i, i + 2))).concat(1)
  // Part of a color on nothing is that color, less solid.
  const part = /^color-mix\(in \w+, (.+) (\d+)%, transparent\)$/.exec(text)
  if (part) {
    const [r, g, b, a] = read(part[1], theme, hue)
    return [r, g, b, (a * part[2]) / 100]
  }
  const found = /^oklch\(([\d.]+) ([\d.]+) (\S+?)\)$/.exec(
    text.replace(/var\(--(pic|g)-hue(-pop)?\)/, hue)
  )
  if (!found) throw new Error(`Can't read the color ${text}`)
  const [L, C, h] = found.slice(1).map(Number)
  const [a, b] = [Math.cos, Math.sin].map((f) => C * f((h * Math.PI) / 180))
  const [l, m, s] = [
    L + 0.3963377774 * a + 0.2158037573 * b,
    L - 0.1055613458 * a - 0.0638541728 * b,
    L - 0.0894841775 * a - 1.291485548 * b,
  ].map((c) => c ** 3)
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
    .map((c) => clamp(toGamma(clamp(c))))
    .concat(1)
}
const over = ([r, g, b, a], under) =>
  [r, g, b].map((c, i) => c * a + under[i] * (1 - a)).concat(1)
const brightness = ([r, g, b]) =>
  0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
function contrast(one, other) {
  const [high, low] = [one, other].map(brightness).sort((a, b) => b - a)
  return (high + 0.05) / (low + 0.05)
}

// --- What stands on what ---

const v = (name) => `var(--${name})`
const some = (name, percent) =>
  `color-mix(in oklab, ${v(name)} ${percent}%, transparent)`
const PAGE = [v("background")]
const CARD = [v("card"), ...PAGE]
const CODE = [v("code"), ...PAGE]
// The given code in the editor.
const GIVEN = [some("muted", 70), ...CODE]
const FIGURE = [some("muted", 60), ...PAGE]
const TEXT = 4.5
// Signs, lines and what's filled without words.
const SHAPE = 3

const SYNTAX = Object.keys(light).filter((n) => n.startsWith("--syntax-"))
const app = [
  ...[PAGE, CARD, [v("popover")], [v("muted")], [v("sidebar")], FIGURE].flatMap(
    (on) => [
      [v("foreground"), on, TEXT],
      [v("muted-foreground"), on, TEXT],
    ]
  ),
  [v("sidebar-foreground"), [v("sidebar-accent")], TEXT],
  [v("secondary-foreground"), [v("secondary")], TEXT],
  [v("accent-foreground"), [v("accent")], TEXT],
  [v("primary-foreground"), [v("primary")], TEXT],
  [v("background"), [v("foreground")], TEXT],
  // Fields and outline buttons, at rest and under the mouse.
  [v("muted-foreground"), [v("field"), ...PAGE], TEXT],
  [v("foreground"), [v("outline"), ...CARD], TEXT],
  [v("foreground"), [v("outline-hover"), ...CARD], TEXT],
  // Right and wrong.
  ...[PAGE, CARD, CODE, FIGURE].flatMap((on) => [
    [v("ok-text"), on, TEXT],
    [v("bad-text"), on, TEXT],
  ]),
  [v("ok-text"), [v("ok-soft")], TEXT],
  [v("bad-text"), [v("bad-soft")], TEXT],
  [v("foreground"), [v("ok-soft")], TEXT],
  [v("foreground"), [v("bad-soft")], TEXT],
  [v("muted-foreground"), [v("ok-soft")], TEXT],
  ["white", [v("ok-strong")], TEXT],
  ["white", [v("ok")], SHAPE],
  ["white", [v("bad")], SHAPE],
  [v("ok"), PAGE, SHAPE],
  [v("bad"), PAGE, SHAPE],
  [v("brand"), PAGE, SHAPE],
  [v("brand"), FIGURE, SHAPE],
  [some("foreground", 50), PAGE, SHAPE],
  // Code.
  [v("code-foreground"), GIVEN, TEXT],
  [v("code-muted"), CODE, TEXT],
  ...SYNTAX.map((name) => [`var(${name})`, GIVEN, TEXT]),
]
const landing = [
  [v("foreground"), PAGE, TEXT],
  [v("foreground"), [v("scene")], TEXT],
  [v("muted-foreground"), PAGE, TEXT],
  [v("muted-foreground"), [v("scene")], TEXT],
  [v("primary-foreground"), [v("primary")], TEXT],
  [v("brand"), PAGE, TEXT],
  // Big words.
  [v("quiet"), PAGE, SHAPE],
]
// A picture's colors at every hue there is, with the words on a path's tile.
const picture = [
  [v("pic-ink"), [v("pic-bg")], TEXT],
  [v("pic-ink"), [v("pic-card")], TEXT],
  [v("foreground"), [v("pic-bg")], TEXT],
]
const art = values(block(".path-art {"))
const artDark = {
  ...art,
  ...values(block("@variant dark {", block(".path-art {"))),
}

const problems = []
let count = 0
function check(where, theme, pairs, hue) {
  for (const [front, grounds, least] of pairs) {
    const ground = grounds
      .map((g) => read(g, theme, hue))
      .reduceRight((under, top) => over(top, under))
    const is = contrast(over(read(front, theme, hue), ground), ground)
    count++
    const line = `${where}: ${front} on ${grounds[0]} is ${is.toFixed(2)}, and needs ${least}`
    if (process.argv.includes("--print")) console.log(line)
    if (is < least) problems.push(line)
  }
}
check("light", themes.light, app)
check("dark", themes.dark, app)
check("landing light", themes["landing light"], landing)
check("landing dark", themes["landing dark"], landing)
for (let hue = 0; hue < 360; hue += 5) {
  check(`path hue ${hue} light`, { ...light, ...art }, picture, hue)
  check(`path hue ${hue} dark`, { ...dark, ...artDark }, picture, hue)
}

// Every value a dark page changes has to be one a light page has too.
for (const name of Object.keys(dark))
  if (!(name in light)) problems.push(`${name} is only there in dark`)

if (problems.length) {
  console.error(problems.join("\n"))
  process.exit(1)
}
console.log(`${count} pairs of colors stand out enough`)
