// What a person gets from a page: what's on it for someone who looks, and what a
// screen reader calls each part. Steps are checked with these two, so any markup that
// works for people passes.
import {
  elementsIn,
  isHidden,
  labeled,
  PageElement,
  PageField,
  type PageNode,
} from "./document"

// The words of every label that belongs to a field.
const labelsOf = (node: PageElement) =>
  tidy(
    elementsIn(node.getRootNode())
      .filter((n) => n.localName === "label" && labeled(n) === node)
      .map(wordsIn)
      .join(" ")
  )

const tidy = (text: string) => text.replace(/\s+/g, " ").trim()

const INPUTS: Record<string, string> = {
  checkbox: "checkbox",
  radio: "radio",
  range: "slider",
  number: "spinbutton",
  search: "searchbox",
  button: "button",
  submit: "button",
  reset: "button",
}
const TAGS: Record<string, string> = {
  button: "button",
  select: "combobox",
  textarea: "textbox",
  img: "img",
  ul: "list",
  ol: "list",
  li: "listitem",
  nav: "navigation",
  main: "main",
  form: "form",
  table: "table",
  dialog: "dialog",
  progress: "progressbar",
  output: "status",
  summary: "button",
  option: "option",
  article: "article",
}
export function roleOf(node: PageElement) {
  const given = node.getAttribute("role")
  if (given) return given
  if (/^h[1-6]$/.test(node.localName)) return "heading"
  if (node.localName === "a") return node.hasAttribute("href") ? "link" : ""
  if (node.localName === "input") return INPUTS[node.type] ?? "textbox"
  return TAGS[node.localName] ?? ""
}

// The words inside, the way a screen reader puts a name together.
function wordsIn(node: PageNode): string {
  if (!(node instanceof PageElement))
    return node.nodeType === 3 ? (node.nodeValue ?? "") : ""
  if (node.getAttribute("aria-hidden") === "true" || isHidden(node)) return ""
  if (node.localName === "img" || node.getAttribute("role") === "img")
    return ` ${node.getAttribute("alt") ?? node.getAttribute("aria-label") ?? ""} `
  const label = node.getAttribute("aria-label")
  if (label) return ` ${label} `
  if (node instanceof PageField) return ""
  if (node.localName === "title" && node.parentElement?.localName !== "svg")
    return ""
  const inside = node.childNodes.map(wordsIn).join("")
  return BLOCKS.test(node.localName) ? ` ${inside} ` : inside
}

export function nameOf(node: PageElement): string {
  const by = node.getAttribute("aria-labelledby")
  if (by) {
    const all = by
      .split(/\s+/)
      .map((id) => node.ownerDocument?.getElementById(id))
    const text = tidy(all.map((n) => (n ? wordsIn(n) : "")).join(" "))
    if (text) return text
  }
  const label = tidy(node.getAttribute("aria-label") ?? "")
  if (label) return label
  if (node instanceof PageField) {
    if (/^(?:button|submit|reset)$/.test(node.type) && node.value)
      return tidy(node.value)
    const text = labelsOf(node)
    if (text) return text
  } else if (node.localName === "img")
    return tidy(node.getAttribute("alt") ?? "")
  else {
    // A label goes before what's in the button itself, like in a browser.
    const text =
      (node.localName === "button" && labelsOf(node)) || tidy(wordsIn(node))
    if (text) return text
  }
  return tidy(
    node.getAttribute("title") ?? node.getAttribute("placeholder") ?? ""
  )
}

export const isTicked = (node: PageElement) =>
  node instanceof PageField
    ? node.checked
    : /^(?:true|mixed)$/.test(
        node.getAttribute("aria-checked") ??
          node.getAttribute("aria-pressed") ??
          node.getAttribute("aria-selected") ??
          ""
      )

const BLOCKS =
  /^(?:address|article|aside|blockquote|body|dd|details|dialog|div|dl|dt|fieldset|figcaption|figure|footer|form|h[1-6]|header|hr|label|legend|li|main|nav|ol|p|pre|section|summary|table|tr|ul)$/

// The page as lines of text: `[Add]` is a button, `[x]` a tick and `(…)` a picture.
export function linesOf(root: PageNode) {
  const lines: string[] = []
  let line = ""
  const cut = () => {
    if (tidy(line)) lines.push(tidy(line))
    line = ""
  }
  const walk = (node: PageNode) => {
    if (!(node instanceof PageElement)) {
      if (node.nodeType === 3) line += node.nodeValue
      else node.childNodes.forEach(walk)
      return
    }
    const own = node.classList
    if (isHidden(node) || own.contains("sr-only")) return
    if (node.style.getPropertyValue("opacity") === "0") return
    if (/^(?:script|style|title|head|datalist)$/.test(node.localName)) return
    const block = BLOCKS.test(node.localName)
    // A label next to its field is read together with that field.
    if (node.localName === "label" && labeled(node)?.closest("label") === null)
      return
    if (block || node.localName === "br") cut()
    const role = roleOf(node)
    // What a label next to it says. One around it is on the screen by itself.
    const beside =
      node instanceof PageField && !node.closest("label") && labelsOf(node)
    if (role === "checkbox" || role === "radio" || role === "switch") {
      line += isTicked(node) ? " [x] " : " [ ] "
      if (beside) line += beside
    } else if (node instanceof PageField) {
      const { value, type } = node
      const says =
        node.localName === "select"
          ? node.options.find((o) => o.value === value)?.textContent
          : type === "password"
            ? "•".repeat(value.length)
            : value || node.getAttribute("placeholder")
      if (beside) line += ` ${beside}`
      line += ` [${says || "_"}] `
    } else if (node.localName === "img")
      line += ` (${node.getAttribute("alt") || "picture"}) `
    else if (node.localName === "svg") line += " "
    else if (role === "button") line += ` [${tidy(seen(node))}] `
    else {
      if (node.localName === "li") {
        const list = node.parentElement
        const at = list?.children.indexOf(node) ?? 0
        const mark = list?.localName === "ol" ? `${at + 1}.` : "-"
        const from = lines.length
        node.childNodes.forEach(walk)
        cut()
        // An item with nothing in it is still on the screen.
        lines[from] = lines[from] ? `${mark} ${lines[from]}` : mark
        return
      }
      node.childNodes.forEach(walk)
      // A tick goes in front of its words, on whichever side of them it is.
      if (node.localName === "label")
        line = tidy(line).replace(/^(.+) (\[[x ]\])$/, "$2 $1")
    }
    if (block) cut()
    else if (/^(?:td|th)$/.test(node.localName)) line += " | "
  }
  walk(root)
  cut()
  return lines
}

// What's written in a node, as someone sees it.
export function seen(node: PageNode): string {
  return linesOf(node.nodeType === 1 ? wrap(node) : node).join(" ")
}
// A button's own brackets don't belong in what's written on it.
const wrap = (node: PageNode) =>
  ({ nodeType: 11, childNodes: node.childNodes }) as PageNode

// What Tailwind puts in front of a class, as a question about the element. What needs a
// mouse or another screen isn't true here.
function holds(node: PageElement, variant: string): boolean {
  if (variant.startsWith("not-")) return !holds(node, variant.slice(4))
  if (variant === "open") return node.hasAttribute("open")
  const own = /^\[&(\[.+\])\]$/.exec(variant)
  if (own) return node.matches(own[1])
  const [, kind, name] =
    /^(data|aria)-\[?([^\]]+)\]?$/.exec(variant) ?? ([] as string[])
  if (!kind) return false
  const [key, value] = name.split("=") as [string, string?]
  const is = node.getAttribute(`${kind}-${key}`)
  if (value !== undefined) return is === value.replace(/["']/g, "")
  return kind === "aria" ? is === "true" : is !== null
}
export function backgroundOf(node: PageElement) {
  let plain = "none"
  let special: string | undefined
  for (const one of node.className.split(/\s+/)) {
    const variants = one.replace(/^!|!$/g, "").split(/:(?![^[]*\])/)
    const last = variants.pop()!.replace(/^!/, "")
    if (!last.startsWith("bg-")) continue
    if (!variants.length) plain = last
    else if (variants.every((v) => holds(node, v))) special = last
  }
  return special ?? plain
}
