import { computeAccessibleName } from "dom-accessibility-api"

// What a page is without looking at it: what each thing is, what it's called, and in
// which order a screen reader comes past it. Names follow the accname standard. Real
// screen readers use other words for the same facts.

const HEADING = /^h([1-6])$/
const INPUTS: Record<string, string> = {
  checkbox: "checkbox",
  radio: "radio",
  range: "slider",
  number: "spinbutton",
  search: "searchbox",
  button: "button",
  submit: "button",
  reset: "button",
  image: "button",
}
const TAG_ROLES: Record<string, string> = {
  article: "article",
  aside: "complementary",
  blockquote: "blockquote",
  button: "button",
  dialog: "dialog",
  fieldset: "group",
  figure: "figure",
  hr: "separator",
  main: "main",
  meter: "meter",
  menu: "list",
  nav: "navigation",
  ol: "list",
  option: "option",
  output: "status",
  p: "paragraph",
  progress: "progressbar",
  search: "search",
  summary: "button",
  table: "table",
  td: "cell",
  textarea: "textbox",
  th: "columnheader",
  tr: "row",
  ul: "list",
}
// A header or footer in one of these belongs to that part, not to the page.
const PARTS = "article, aside, main, nav, section"

export const clean = (s: string | null | undefined) =>
  (s ?? "").replace(/\s+/g, " ").trim()

export const nameOf = (el: Element) =>
  clean(computeAccessibleName(el)) ||
  // The library leaves these two out. Browsers use a placeholder when there's nothing
  // better, and a figure is called what's in its caption.
  clean(
    el.getAttribute("placeholder") ??
      (el.localName === "figure"
        ? el.querySelector(":scope > figcaption")?.textContent
        : "")
  )

export function roleOf(el: Element): string {
  const own = el.getAttribute("role")?.trim().split(/\s+/)[0]
  if (own) return own === "none" ? "presentation" : own
  const tag = el.localName
  if (HEADING.test(tag)) return "heading"
  switch (tag) {
    case "a":
      return el.hasAttribute("href") ? "link" : ""
    case "img":
      return el.getAttribute("alt") === "" ? "presentation" : "image"
    case "input": {
      const type = (el as HTMLInputElement).type
      return type === "hidden" ? "" : (INPUTS[type] ?? "textbox")
    }
    case "select":
      return el.hasAttribute("multiple") ? "listbox" : "combobox"
    case "li":
      return el.parentElement && roleOf(el.parentElement) === "list"
        ? "listitem"
        : ""
    case "header":
      return el.closest(PARTS) ? "" : "banner"
    case "footer":
      return el.closest(PARTS) ? "" : "contentinfo"
    // Only an area of the page when it has a name.
    case "section":
      return nameOf(el) ? "region" : ""
    case "form":
      return nameOf(el) ? "form" : ""
  }
  return TAG_ROLES[tag] ?? ""
}

export const levelOf = (el: Element) =>
  Number(el.getAttribute("aria-level") ?? HEADING.exec(el.localName)?.[1] ?? 2)

const viewOf = (el: Element) => el.ownerDocument.defaultView!

// Left out of the page for everyone, or only for screen readers.
export function isHidden(el: Element) {
  for (let at: Element | null = el; at; at = at.parentElement)
    if (
      at.getAttribute("aria-hidden") === "true" ||
      at.hasAttribute("inert") ||
      viewOf(at).getComputedStyle(at).display === "none"
    )
      return true
  return viewOf(el).getComputedStyle(el).visibility !== "visible"
}

// One thing a screen reader says. `role` is empty for text.
export type Heard = {
  el: Element
  role: string
  name: string
  level?: number
  // Items of a list.
  count?: number
  // Facts about a field: required, checked and so on.
  facts?: ("required" | "checked" | "unchecked" | "unavailable")[]
  value?: string
  // A picture without words. Then a screen reader makes do with the file's name.
  file?: string
  // The language the words are in, for the voice.
  lang?: string
}

// Read as one thing: what's inside them is their name.
const WHOLE = new Set([
  "heading",
  "link",
  "button",
  "image",
  "textbox",
  "searchbox",
  "spinbutton",
  "combobox",
  "listbox",
  "checkbox",
  "radio",
  "slider",
  "meter",
  "progressbar",
  "separator",
])
// Said when you get to them, and then what's in them.
const AREAS = new Set([
  "banner",
  "navigation",
  "main",
  "contentinfo",
  "complementary",
  "region",
  "search",
  "form",
  "list",
  "group",
  "article",
  "figure",
  "table",
  "dialog",
  "blockquote",
])
const FIELDS = /^(?:textbox|searchbox|spinbutton|combobox)$/

export function readAloud(root: Element): Heard[] {
  const heard: Heard[] = []
  let text = ""
  let from: Element | undefined
  const langOf = (el: Element) =>
    el.closest("[lang]")?.getAttribute("lang") || undefined
  const flush = () => {
    if (clean(text) && from)
      heard.push({ el: from, role: "", name: clean(text), lang: langOf(from) })
    text = ""
    from = undefined
  }

  const walk = (el: Element) => {
    for (const node of el.childNodes) {
      if (node.nodeType === 3) {
        if (clean(node.nodeValue)) from ??= el
        text += node.nodeValue
        continue
      }
      if (node.nodeType !== 1) continue
      const child = node as Element
      if (child.localName === "br") {
        text += " "
        continue
      }
      if (child.localName === "style" || isHidden(child)) continue
      const role = roleOf(child)
      const inline = viewOf(child)
        .getComputedStyle(child)
        .display.startsWith("inline")
      if (WHOLE.has(role)) {
        flush()
        heard.push(whole(child, role, langOf(child)))
        // A heading can hold a link, and it's still worth its own stop.
        if (role === "heading")
          for (const link of child.querySelectorAll("a[href], button"))
            heard.push(whole(link, roleOf(link), langOf(link)))
        continue
      }
      // A label is said with its field.
      if (child.localName === "label" && (child as HTMLLabelElement).control) {
        for (const field of child.querySelectorAll("input, select, textarea"))
          if (!isHidden(field)) {
            flush()
            heard.push(whole(field, roleOf(field), langOf(field)))
          }
        continue
      }
      if (AREAS.has(role)) {
        flush()
        const area: Heard = { el: child, role, name: nameOf(child) }
        if (role === "list")
          area.count = [...child.children].filter(
            (c) => roleOf(c) === "listitem" && !isHidden(c)
          ).length
        heard.push(area)
        // Its name was just said.
        const said = child.querySelector(
          ":scope > legend, :scope > caption, :scope > figcaption"
        )
        walkWithout(child, said)
        flush()
        continue
      }
      if (!inline) flush()
      walk(child)
      if (!inline) flush()
    }
  }
  const walkWithout = (el: Element, skip: Element | null) => {
    if (!skip) return walk(el)
    skip.setAttribute("aria-hidden", "true")
    walk(el)
    skip.removeAttribute("aria-hidden")
  }
  walk(root)
  flush()
  return heard
}

function whole(el: Element, role: string, lang?: string): Heard {
  const out: Heard = { el, role, name: nameOf(el), lang }
  if (role === "heading") out.level = levelOf(el)
  if (role === "image" && !out.name)
    out.file = clean(el.getAttribute("data-file"))
  const facts: Heard["facts"] = []
  const field = el as HTMLInputElement
  if (role === "checkbox" || role === "radio")
    facts.push(field.checked ? "checked" : "unchecked")
  if (field.required || el.getAttribute("aria-required") === "true")
    facts.push("required")
  if (field.disabled) facts.push("unavailable")
  if (facts.length) out.facts = facts
  if (FIELDS.test(role) && clean(field.value))
    out.value =
      role === "combobox" && el.localName === "select"
        ? clean(el.querySelector("option:checked")?.textContent)
        : clean(field.value)
  return out
}
