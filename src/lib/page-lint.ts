// Finds the slips that make a page do nothing, which a browser never tells you: a tag
// that isn't closed, a property that doesn't exist. Only asked after a wrong answer,
// because browsers forgive a lot and a right page is right.

export type PageFault =
  | {
      key: "openTag" | "strayTag" | "noTag" | "notClosed" | "quote"
      what: string
    }
  | { key: "noProperty" | "noBrace" | "noSelector"; what: string }
  | { key: "noValue"; what: string; value: string }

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
      const at = open.lastIndexOf(name)
      if (at < 0) return [{ key: "strayTag", what: name }]
      const skipped = open.slice(at + 1).find((n) => !LOOSE.test(n))
      if (skipped) return [{ key: "openTag", what: skipped }]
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
  for (const [, text, end] of src.matchAll(/([^{};]*)([{};]|$)/g)) {
    const part = text.trim()
    if (part && end !== "{" && at > 0) {
      const colon = part.indexOf(":")
      const name = part.slice(0, colon < 0 ? undefined : colon).trim()
      const value = part
        .slice(colon + 1)
        .replace(/!\s*important\s*$/i, "")
        .trim()
      if (!name.startsWith("--") && !part.startsWith("@")) {
        if (colon < 0 || !CSS.supports(name, "inherit"))
          return [{ key: "noProperty", what: name.split("\n")[0] }]
        if (!value || !CSS.supports(name, value))
          return [{ key: "noValue", what: name, value: value.split("\n")[0] }]
      }
    }
    if (end === "{") at++
    if (end === "}") at--
  }
  return []
}
