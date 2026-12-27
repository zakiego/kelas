// The app's half of a live component: puts the worker's page into the frame, and tells
// the worker what the person does there. Every element is made here and only from the
// lists in page-dom.ts, so nothing the learner wrote can run or load anything.
import type { Copy, LiveChange, LiveEvent } from "./react/live"
import { allowed, TAGS } from "./page-dom"

const SVG = "http://www.w3.org/2000/svg"
const SVG_TAGS = new Set(
  "svg g path circle ellipse rect line polyline polygon text title".split(" ")
)
const SVG_ATTRIBUTES =
  /^(?:viewBox|d|x|y|x1|x2|y1|y2|r|rx|ry|cx|cy|points|fill|stroke|transform|opacity|(?:fill|stroke|clip|text|font)-[a-z-]+|width|height|class)$/
// These say where to load something from, or where to go.
const PICTURE = /^data:image\//

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
const isField = (node: unknown): node is Field =>
  /^(?:INPUT|SELECT|TEXTAREA)$/.test((node as Element | null)?.nodeName ?? "")

export function startCopy(doc: Document, send: (event: LiveEvent) => void) {
  const nodes = new Map<number, Node>([[0, doc.body]])
  const ids = new WeakMap<Node, number>([[doc.body, 0]])
  doc.body.replaceChildren()

  const setAttribute = (el: Element, name: string, is: string | null) => {
    if (el.namespaceURI === SVG) {
      if (!SVG_ATTRIBUTES.test(name) && !allowed(name)) return
    } else if (name === "href" && el.localName === "a") {
      // Looks like a link. A click on it never gets past `onClick`.
      if (is !== null) return el.setAttribute("href", "about:invalid")
    } else if (name === "src" && el.localName === "img") {
      if (is !== null && !PICTURE.test(is)) return
    } else if (!allowed(name) && name !== "name") return
    if (is === null) el.removeAttribute(name)
    else el.setAttribute(name, is)
  }

  const make = (copy: Copy): Node => {
    let node: Node
    if ("text" in copy) node = doc.createTextNode(copy.text)
    else {
      const drawn = copy.ns === SVG
      const known = (drawn ? SVG_TAGS : TAGS).has(copy.tag)
      const el = drawn
        ? doc.createElementNS(SVG, known ? copy.tag : "g")
        : doc.createElement(known ? copy.tag : "span")
      if (known) for (const [name, is] of copy.attrs) setAttribute(el, name, is)
      el.replaceChildren(...copy.kids.map(make))
      if (isField(el)) {
        if (copy.value !== undefined && el.value !== copy.value)
          el.value = copy.value
        if (copy.checked !== undefined && "checked" in el)
          el.checked = copy.checked
      }
      node = el
    }
    nodes.set(copy.id, node)
    ids.set(node, copy.id)
    return node
  }

  // What's typed is on screen before the worker hears about it. Its answer to an older
  // letter must not take a newer one away.
  const typed = new Map<number, number>()
  const setValue = (id: number, is: string) => {
    const node = nodes.get(id)
    if (!isField(node) || node.value === is) return
    const at = "selectionStart" in node ? node.selectionStart : null
    const atEnd = at === node.value.length
    node.value = is
    // Text that was changed keeps the caret where it was.
    if (at !== null && !atEnd && doc.activeElement === node)
      (node as HTMLInputElement).setSelectionRange(at, at)
  }

  const apply = (change: LiveChange) => {
    if ("put" in change) {
      const old = nodes.get(change.put.id)
      // A node that only moved stays the same one, with its focus and its text.
      const node = old?.parentNode ? old : make(change.put)
      const before =
        change.before === null ? null : (nodes.get(change.before) ?? null)
      nodes.get(change.into)?.insertBefore(node, before)
    } else if ("drop" in change) {
      const node = nodes.get(change.drop)
      node?.parentNode?.removeChild(node)
    } else if ("text" in change) {
      const node = nodes.get(change.text)
      if (node) node.nodeValue = change.is
    } else if ("attr" in change) {
      const node = nodes.get(change.attr)
      if (node instanceof doc.defaultView!.Element)
        setAttribute(node, change.name, change.is)
    } else if ("value" in change) {
      if (!typed.has(change.value)) setValue(change.value, change.is)
    } else if ("checked" in change) {
      const node = nodes.get(change.checked) as HTMLInputElement | undefined
      if (node) node.checked = change.is
    } else if ("typed" in change) {
      if (typed.get(change.typed) !== change.nth) return
      typed.delete(change.typed)
      setValue(change.typed, change.is)
    } else if ("focus" in change && change.focus !== null) {
      // Never away from the editor.
      const node = nodes.get(change.focus) as HTMLElement | undefined
      if (doc.hasFocus() && node !== doc.activeElement) node?.focus()
    }
  }

  const idOf = (target: EventTarget | null) => ids.get(target as Node)
  const tell = (e: Event, more: Partial<LiveEvent> = {}) => {
    const id = idOf(e.target)
    if (id !== undefined) send({ id, type: e.type, ...more })
  }

  // The worker decides what a click does, also for a box, a label and a link.
  const onClick = (e: Event) => {
    const el = e.target as Element
    if (el.closest("a, label, summary, input, button")) {
      const text = isField(el) && !/^(?:checkbox|radio|submit)$/.test(el.type)
      if (!text) e.preventDefault()
    }
    tell(e)
  }
  let nth = 0
  const onInput = (e: Event) => {
    const id = idOf(e.target)
    const field = e.target
    if (id === undefined || !isField(field)) return
    if (field.type === "checkbox" || field.type === "radio") return
    typed.set(id, ++nth)
    send({ id, type: "input", value: field.value, nth })
  }
  const onKey = (e: KeyboardEvent) => {
    // Shortcuts of the browser and of the lesson aren't for the page.
    if (e.metaKey || e.ctrlKey || e.isComposing) return
    tell(e, { key: e.key, shiftKey: e.shiftKey })
    const el = e.target as Element
    const form = el.closest("form")
    // With a button in the form, the browser presses that one.
    if (e.type !== "keydown" || e.key !== "Enter" || !form) return
    if (el.localName !== "input" || form.querySelector("button, [type=submit]"))
      return
    const id = ids.get(form)
    if (id !== undefined) send({ id, type: "submit" })
  }

  const listeners = {
    click: onClick,
    dblclick: tell,
    input: onInput,
    keydown: onKey,
    keyup: onKey,
    mouseover: tell,
    mouseout: tell,
    submit: (e: Event) => e.preventDefault(),
  }
  const passed = {
    focusin: (e: Event) => tell(e, { type: "focus" }),
    focusout: (e: Event) => tell(e, { type: "blur" }),
  }
  const all = Object.entries({ ...listeners, ...passed }) as [
    string,
    (e: Event) => void,
  ][]
  for (const [type, fn] of all) doc.addEventListener(type, fn, true)

  return {
    apply: (changes: LiveChange[]) => changes.forEach(apply),
    stop: () => {
      for (const [type, fn] of all) doc.removeEventListener(type, fn, true)
    },
  }
}
