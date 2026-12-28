// Finds the slips that make a page do nothing, which a browser never tells you: a tag
// that isn't closed, a property that doesn't exist. Only asked after a wrong answer,
// because browsers forgive a lot and a right page is right.

export type PageFault =
  | {
      key:
        | "openTag"
        | "strayTag"
        | "noTag"
        | "notClosed"
        | "quote"
        | "noClosing"
        | "noProperty"
        | "noBrace"
        | "noSelector"
        | "noSemicolon"
        | "noMatch"
        | "noDot"
      what: string
    }
  | { key: "crossed" | "noValue"; what: string; value: string }

const VOID =
  /^(?:area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/
// Browsers close these by themselves.
const LOOSE =
  /^(?:li|p|dt|dd|option|tr|td|th|thead|tbody|tfoot|html|head|body)$/

const isTag = (name: string) =>
  name.includes("-") ||
  Object.prototype.toString.call(document.createElement(name)) !==
    "[object HTMLUnknownElement]"

export function findFaults(
  src: string,
  lang: "html" | "css",
  around: { before?: string; after?: string } = {}
): PageFault[] {
  const found = lang === "html" ? htmlFaults(src) : cssFaults(src, around)
  return found.slice(0, 1)
}

// Broken for every browser and every checker, so not even a page that looks right gets
// away with these. The rest is only told when something is wrong.
export const isBroken = ({ key }: PageFault) =>
  /^(?:openTag|crossed|strayTag|notClosed|quote|noClosing)$/.test(key)

// A rule that's about nothing on the page. `finds` says how many elements a selector has.
export function lostRule(
  src: string,
  finds: (selector: string) => number
): PageFault[] {
  const plain = src.replace(/\/\*[\s\S]*?\*\//g, " ")
  for (const [, part] of plain.matchAll(/([^{};]+)\{/g)) {
    const selector = part.trim()
    if (!selector || selector.startsWith("@") || /[&:]/.test(selector)) continue
    if (finds(selector)) continue
    if (/^[\w-]+$/.test(selector) && finds(`.${selector}`))
      return [{ key: "noDot", what: selector }]
    return [{ key: "noMatch", what: selector }]
  }
  return []
}

const TAG =
  /<!--[\s\S]*?(?:-->|$)|<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'"<>])*)(>?)/g

function htmlFaults(src: string): PageFault[] {
  const open: string[] = []
  for (const m of src.matchAll(TAG)) {
    const [all, slash, rawName, rest, end] = m
    if (!rawName) continue
    const name = rawName.toLowerCase()
    if (!isTag(name)) return [{ key: "noTag", what: name }]
    if (!end) {
      const next = src.charAt(m.index + all.length)
      const key = next === '"' || next === "'" ? "quote" : "notClosed"
      return [{ key, what: `<${slash}${name}` }]
    }
    if (slash) {
      if (VOID.test(name)) return [{ key: "noClosing", what: name }]
      const at = open.lastIndexOf(name)
      if (at < 0) return [{ key: "strayTag", what: name }]
      const skipped = open.slice(at + 1).find((n) => !LOOSE.test(n))
      if (skipped) {
        const later = src.slice(m.index).toLowerCase().includes(`</${skipped}`)
        return later
          ? [{ key: "crossed", what: skipped, value: name }]
          : [{ key: "openTag", what: skipped }]
      }
      open.length = at
    } else if (!VOID.test(name) && !/\/\s*$/.test(rest)) open.push(name)
    else if (!VOID.test(name)) return [{ key: "openTag", what: name }]
  }
  const left = open.find((n) => !LOOSE.test(n))
  return left ? [{ key: "openTag", what: left }] : []
}

function cssFaults(
  mine: string,
  { before = "", after = "" }: { before?: string; after?: string }
): PageFault[] {
  const src = mine.replace(/\/\*[\s\S]*?(?:\*\/|$)/g, " ")
  const depth = (s: string) =>
    (s.match(/\{/g)?.length ?? 0) - (s.match(/\}/g)?.length ?? 0)
  const inside = depth(before) > 0
  if (depth(before + src + after) !== 0) return [{ key: "noBrace", what: "" }]
  if (!inside && src.trim() && !src.includes("{"))
    return [{ key: "noSelector", what: "" }]

  let at = inside ? 1 : 0
  // What each open { belongs to. A line right in an @media is about nothing.
  const open = [before.split("}").at(-1)?.split("{")[0].trim() ?? ""].slice(
    0,
    at
  )
  for (const [, text, end] of src.matchAll(/([^{};]*)([{};]|$)/g)) {
    const part = text.trim()
    if (part && end !== "{" && at > 0) {
      if (
        open.every((rule) => /^@(?:media|container|supports|layer)/.test(rule))
      )
        return [{ key: "noSelector", what: "" }]
      const colon = part.indexOf(":")
      const name = part.slice(0, colon < 0 ? undefined : colon).trim()
      const value = part
        .slice(colon + 1)
        .replace(/!\s*important\s*$/i, "")
        .trim()
      if (!name.startsWith("--") && !part.startsWith("@")) {
        if (colon < 0 || !CSS.supports(name, "inherit"))
          return [{ key: "noProperty", what: name.split("\n")[0] }]
        // Without a semicolon, the next line is part of this value.
        const [, own] = /^([^\n:]*?)\s*(?:\n|\s[\w-]+\s*:)/.exec(value) ?? []
        if (own && !CSS.supports(name, value) && CSS.supports(name, own))
          return [{ key: "noSemicolon", what: `${name}: ${own}` }]
        if (!value || !CSS.supports(name, value))
          return [{ key: "noValue", what: name, value: value.split("\n")[0] }]
      }
    }
    if (end === "{") {
      at++
      open.push(part)
    }
    if (end === "}") {
      at--
      open.pop()
    }
  }
  return []
}
