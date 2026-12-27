import type { Found } from "./suggest"

// Names for a page and its styles. The order is how often people use each one, and it's
// the same in every step, so it never points at the answer.

const words = (s: string) => s.split(" ")

const TAGS = words(
  "a p h1 h2 h3 ul ol li img button input label form main header nav footer section article aside figure figcaption strong em span div select option textarea fieldset legend table thead tbody tr th td caption time address small blockquote cite code details summary dl dt dd br hr picture source html head body title meta link style"
)
const EVERY = words("class id lang hidden role aria-label aria-describedby")
const ATTRIBUTES: Record<string, string[]> = {
  a: words("href"),
  img: words("src alt width height loading"),
  input: words(
    "id type name autocomplete required placeholder value min max step checked disabled aria-describedby"
  ),
  label: words("for"),
  button: words("type disabled aria-expanded"),
  textarea: words("id name rows required placeholder"),
  select: words("id name required autocomplete"),
  option: words("value selected"),
  html: words("lang"),
  meta: words("name content charset"),
  link: words("rel href"),
  th: words("scope"),
  td: words("colspan rowspan"),
  ol: words("start reversed"),
  time: words("datetime"),
  details: words("open name"),
}
const VALUES: Record<string, string[]> = {
  type: words(
    "text email tel number date checkbox radio submit button search url password time"
  ),
  autocomplete: words(
    "name email tel street-address postal-code country-name given-name family-name username new-password current-password one-time-code off"
  ),
  name: words("viewport description"),
  rel: words("stylesheet icon"),
  loading: words("lazy eager"),
  scope: words("col row"),
}

const VOID = /^(?:br|hr|img|input|link|meta|source|wbr|col|area|base)$/

const PROPERTIES = words(
  "color background display padding margin gap font-size font-family font-weight line-height width max-width min-width height min-height border border-radius text-align flex-wrap flex justify-content align-items grid-template-columns grid-template-areas grid-area grid-column position top inset max-inline-size inline-size min-inline-size block-size min-block-size margin-inline margin-block padding-inline padding-block margin-block-start margin-block-end margin-inline-start margin-inline-end inset-block-start border-block-end border-block-start border-inline-start accent-color aspect-ratio object-fit outline outline-offset text-decoration text-wrap overflow overflow-wrap cursor container-type container-name color-scheme flex-direction flex-grow flex-shrink flex-basis order grid-template-rows grid-auto-rows grid-row place-items justify-items justify-self align-self align-content list-style opacity box-shadow z-index scroll-padding-top scroll-padding-block-start scroll-margin-top scroll-margin-block-start transition transform translate visibility white-space letter-spacing background-color bottom left right margin-top margin-bottom margin-left margin-right padding-top padding-bottom padding-left padding-right box-sizing"
)
const COLORS = words("white black transparent currentColor")
const SIZES = words("auto min-content max-content fit-content")
const OF: Record<string, string[]> = {
  display: words("flex grid block inline-block inline none"),
  position: words("sticky relative static fixed absolute"),
  "flex-wrap": words("wrap nowrap"),
  "flex-direction": words("row column row-reverse column-reverse"),
  "justify-content": words(
    "space-between center start end space-around space-evenly"
  ),
  "align-items": words("center start end stretch baseline"),
  "align-self": words("center start end stretch"),
  "justify-self": words("center start end stretch"),
  "place-items": words("center start end stretch"),
  "text-align": words("start center end"),
  "text-decoration": words("underline none"),
  "text-wrap": words("balance pretty nowrap"),
  "font-weight": words("bold normal"),
  "font-family": words("system-ui sans-serif serif monospace"),
  "grid-template-columns": words("repeat() minmax() auto-fit auto-fill min()"),
  "container-type": words("inline-size"),
  "color-scheme": ["light dark", "light", "dark"],
  "object-fit": words("cover contain"),
  "overflow-wrap": words("anywhere break-word"),
  overflow: words("auto hidden visible clip"),
  cursor: words("pointer default"),
  outline: words("solid none"),
  border: words("solid none dashed"),
}
const AT = words("@media @container @layer @supports")

function pick(names: string[], typed: string) {
  const low = typed.toLowerCase()
  return [...new Set(names)].filter(
    (n) => n !== typed && n.toLowerCase().startsWith(low)
  )
}
const matches = (text: string, find: RegExp) =>
  [...text.matchAll(find)].map((m) => m[1])

type Part = {
  src: string
  caret: number
  before?: string
  after?: string
  // The step's other file: a style sheet can name what's in the page.
  other?: string
}

const SHORT = 6

function found(caret: number, typed: string, names: string[]): Found | null {
  const hits = pick(names, typed).slice(0, SHORT)
  return hits.length
    ? { from: caret - typed.length, to: caret, names: hits }
    : null
}

// The tag that would be closed next.
function openTag(html: string) {
  const open: string[] = []
  for (const [, slash, name, self] of html.matchAll(
    /<(\/?)([a-z][\w-]*)(?:"[^"]*"|'[^']*'|[^'"<>])*?(\/?)>/gi
  )) {
    if (slash) {
      const at = open.lastIndexOf(name)
      if (at >= 0) open.length = at
    } else if (!self && !VOID.test(name)) open.push(name)
  }
  return open.at(-1)
}

export function suggestHtml({ src, caret, before = "", other = "" }: Part) {
  // In the middle of a word there's nothing to finish.
  if (/[\w-]/.test(src.charAt(caret))) return null
  const head = `${before}\n${src.slice(0, caret)}`
  if (head.lastIndexOf("<!--") > head.lastIndexOf("-->")) return null
  const start = head.lastIndexOf("<")
  if (start < 0) return null
  const tag = head.slice(start)

  const closing = /^<\/([\w-]*)$/.exec(tag)
  if (closing) {
    const name = openTag(head.slice(0, start))
    return name ? found(caret, closing[1], [`${name}>`]) : null
  }
  const opening = /^<([a-z][\w-]*)$/i.exec(tag)
  if (opening) return found(caret, opening[1], TAGS)

  const inside =
    /^<([a-z][\w-]*)((?:\s+[\w-]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s+([\w-]*(?:\s*=\s*["'][^"']*)?)$/i.exec(
      tag
    )
  if (!inside) return null
  const [, name, used, last] = inside
  const value = /^([\w-]+)\s*=\s*["']([^"']*)$/.exec(last)
  if (!value) {
    if (!last) return null
    const had = new Set(matches(used, /\s([\w-]+)/g))
    const names = [...(ATTRIBUTES[name.toLowerCase()] ?? []), ...EVERY]
    return found(
      caret,
      last,
      names.filter((n) => !had.has(n))
    )
  }
  const [, attribute, typed] = value
  const word = /\S*$/.exec(typed)![0]
  if (attribute === "for" || attribute === "aria-describedby")
    return found(caret, word, matches(before + src, /\sid\s*=\s*["']([^"']+)/g))
  if (attribute === "class")
    return found(caret, word, matches(other, /\.([a-z][\w-]*)/gi))
  return word ? found(caret, word, VALUES[attribute] ?? []) : null
}

export function suggestCss({
  src,
  caret,
  before = "",
  after,
  other = "",
}: Part) {
  if (/[\w-]/.test(src.charAt(caret))) return null
  const head = `${before}\n${src.slice(0, caret)}`
  if (head.lastIndexOf("/*") > head.lastIndexOf("*/")) return null
  const all = [before, src, after].join("\n")
  const typed = /[@\w-]*$/.exec(head)![0]
  const rule = head.slice(
    Math.max(
      head.lastIndexOf("{"),
      head.lastIndexOf("}"),
      head.lastIndexOf(";")
    ) + 1
  )
  const depth = head.split("{").length - head.split("}").length
  const inner =
    /@(?:media|container|layer|supports)[^{}]*\{[^{}]*(?:\{[^{}]*\}[^{}]*)*$/.test(
      head
    )
  // Between rules, or right inside an @media: what the rule is about.
  if (depth === 0 || (depth === 1 && inner)) {
    if (!typed) return null
    if (typed.startsWith("@")) return found(caret, typed, AT)
    const mark = head.charAt(head.length - typed.length - 1)
    if (mark === ".")
      return found(
        caret,
        typed,
        matches(other, /class\s*=\s*["']([^"']+)/g).flatMap((c) =>
          c.trim().split(/\s+/)
        )
      )
    if (mark === ":")
      return found(
        caret,
        typed,
        words(
          "hover focus-visible root focus-within active disabled first-child last-child"
        )
      )
    return found(caret, typed, matches(other, /<([a-z][\w-]*)/gi))
  }

  const colon = rule.indexOf(":")
  if (!typed) return null
  if (colon < 0) return found(caret, typed, PROPERTIES)
  const property = rule.slice(0, colon).trim()
  const variables = matches(all, /(--[\w-]+)\s*:/g)
  if (/var\(\s*[\w-]*$/.test(rule)) return found(caret, typed, variables)
  const names = [
    ...(OF[property] ?? []),
    ...(/color|background|border|outline/.test(property) ? COLORS : []),
    ...(/size|width|height|basis|margin/.test(property) ? SIZES : []),
    ...(variables.length ? ["var()"] : []),
  ]
  return found(caret, typed, names)
}
