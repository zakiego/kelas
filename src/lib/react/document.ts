// A small web page for the worker, where there is none. React draws into it like it
// does in a browser, so everything about React in a lesson is the real thing. Only
// layout is missing: nothing here has a size.

export type Change =
  | { is: "in"; node: PageNode; parent: PageNode; before: PageNode | null }
  | { is: "out"; node: PageNode; parent: PageNode }
  // `was` is what it said before.
  | { is: "text"; node: PageText; was: string }
  | { is: "attr"; node: PageElement; name: string; was: string | null }
  | {
      is: "prop"
      node: PageElement
      name: "value" | "checked"
      was: string | boolean
    }
  | { is: "focus"; node: PageElement | null }

type Listener = {
  type: string
  fn: ((e: PageEvent) => void) | { handleEvent: (e: PageEvent) => void }
  capture: boolean
  once: boolean
}
type ListenOptions =
  boolean | { capture?: boolean; once?: boolean; signal?: AbortSignal } | null

// Gets every error thrown by a listener. In a browser it goes to the console.
let onError: (err: unknown) => void = () => {}
let onChange: (change: Change) => void = () => {}
// A form nobody stopped. The browser sends it itself, and that's a new page.
let onLeave: () => void = () => {}
export const watchPage = (on: {
  error: typeof onError
  change: typeof onChange
  leave: typeof onLeave
}) => {
  onError = on.error
  onChange = on.change
  onLeave = on.leave
}
const changed = (change: Change) => onChange(change)

export class PageEvent {
  target: PageTarget | null = null
  currentTarget: PageTarget | null = null
  defaultPrevented = false
  eventPhase = 0
  bubbles: boolean
  cancelable: boolean
  composed = true
  isTrusted = true
  timeStamp = performance.now()
  stopped: "no" | "after" | "now" = "no";
  [key: string]: unknown
  constructor(
    readonly type: string,
    init: Record<string, unknown> = {}
  ) {
    this.bubbles = !!init.bubbles
    this.cancelable = !!init.cancelable
    for (const [key, value] of Object.entries(init))
      if (!(key in this)) this[key] = value
  }
  preventDefault() {
    if (this.cancelable) this.defaultPrevented = true
  }
  stopPropagation() {
    if (this.stopped === "no") this.stopped = "after"
  }
  stopImmediatePropagation() {
    this.stopped = "now"
  }
  composedPath() {
    return this.target ? pathOf(this.target) : []
  }
}

export class PageTarget {
  listeners: Listener[] = []
  addEventListener(
    type: string,
    fn: Listener["fn"] | null,
    options?: ListenOptions
  ) {
    if (!fn) return
    const {
      capture = false,
      once = false,
      signal,
    } = typeof options === "object" && options
      ? options
      : { capture: !!options, signal: undefined }
    if (signal?.aborted) return
    if (
      this.listeners.some(
        (l) => l.type === type && l.fn === fn && l.capture === capture
      )
    )
      return
    this.listeners.push({ type, fn, capture, once })
    signal?.addEventListener("abort", () =>
      this.removeEventListener(type, fn, capture)
    )
  }
  removeEventListener(
    type: string,
    fn: Listener["fn"] | null,
    options?: ListenOptions
  ) {
    const capture = typeof options === "object" ? !!options?.capture : !!options
    this.listeners = this.listeners.filter(
      (l) => l.type !== type || l.fn !== fn || l.capture !== capture
    )
  }
  // The way of a browser: down to the target, then up again.
  dispatchEvent(event: PageEvent) {
    const path = pathOf(this)
    const scope = self as unknown as { event?: PageEvent }
    const before = scope.event
    event.target = this
    scope.event = event
    const tell = (at: PageTarget, capture: boolean) => {
      event.currentTarget = at
      event.eventPhase = at === this ? 2 : capture ? 1 : 3
      for (const l of [...at.listeners]) {
        if (l.type !== event.type || l.capture !== capture) continue
        if (!at.listeners.includes(l)) continue
        if (l.once) at.listeners = at.listeners.filter((x) => x !== l)
        try {
          if (typeof l.fn === "function") l.fn.call(at, event)
          else l.fn.handleEvent(event)
        } catch (err) {
          onError(err)
        }
        if (event.stopped === "now") return
      }
    }
    for (const at of [...path].reverse())
      if (event.stopped === "no") tell(at, true)
    for (const at of path)
      if (event.stopped === "no" && (at === this || event.bubbles))
        tell(at, false)
    scope.event = before
    event.currentTarget = null
    return !event.defaultPrevented
  }
}

// From a node up to the window.
function pathOf(from: PageTarget) {
  const path = [from]
  let at = from
  while (at instanceof PageNode && at.parentNode)
    path.push((at = at.parentNode))
  if (at instanceof PageDocument) path.push(at.defaultView)
  return path
}

export class PageNode extends PageTarget {
  static ELEMENT_NODE = 1
  static TEXT_NODE = 3
  static DOCUMENT_POSITION_PRECEDING = 2
  static DOCUMENT_POSITION_FOLLOWING = 4
  static DOCUMENT_POSITION_CONTAINS = 8
  static DOCUMENT_POSITION_CONTAINED_BY = 16
  parentNode: PageNode | null = null
  childNodes: PageNode[] = []
  nodeValue: string | null = null
  constructor(
    readonly nodeType: number,
    readonly nodeName: string,
    public ownerDocument: PageDocument | null
  ) {
    super()
  }
  get parentElement(): PageElement | null {
    return this.parentNode instanceof PageElement ? this.parentNode : null
  }
  get firstChild(): PageNode | null {
    return this.childNodes.at(0) ?? null
  }
  get lastChild(): PageNode | null {
    return this.childNodes.at(-1) ?? null
  }
  #next(by: number): PageNode | null {
    const all = this.parentNode?.childNodes ?? []
    const at = all.indexOf(this) + by
    return at < 0 ? null : (all[at] ?? null)
  }
  get nextSibling() {
    return this.#next(1)
  }
  get previousSibling() {
    return this.#next(-1)
  }
  get children(): PageElement[] {
    return this.childNodes.filter((n) => n instanceof PageElement)
  }
  get firstElementChild(): PageElement | null {
    return this.children.at(0) ?? null
  }
  #nextElement(by: number): PageElement | null {
    const all = this.parentNode?.children ?? []
    const at = all.indexOf(this as unknown as PageElement) + by
    return at < 0 ? null : (all.at(at) ?? null)
  }
  get nextElementSibling() {
    return this.#nextElement(1)
  }
  get previousElementSibling() {
    return this.#nextElement(-1)
  }
  get isConnected(): boolean {
    return this.getRootNode() instanceof PageDocument
  }
  hasChildNodes() {
    return this.childNodes.length > 0
  }
  getRootNode(): PageNode {
    return this.parentNode?.getRootNode() ?? this
  }
  contains(other: PageNode | null) {
    for (let at = other; at; at = at.parentNode) if (at === this) return true
    return false
  }
  compareDocumentPosition(other: PageNode) {
    if (other === this) return 0
    if (this.contains(other)) return 20
    if (other.contains(this)) return 10
    const all = everything(this.getRootNode())
    return all.indexOf(this) < all.indexOf(other) ? 4 : 2
  }
  appendChild<T extends PageNode>(node: T) {
    return this.insertBefore(node, null)
  }
  append(...nodes: (PageNode | string)[]) {
    for (const node of nodes)
      this.appendChild(
        typeof node === "string" ? new PageText(node, this.ownerDocument) : node
      )
  }
  prepend(...nodes: (PageNode | string)[]) {
    const first = this.firstChild
    for (const node of nodes)
      this.insertBefore(
        typeof node === "string"
          ? new PageText(node, this.ownerDocument)
          : node,
        first
      )
  }
  insertBefore<T extends PageNode>(node: T, before: PageNode | null) {
    // What's in a fragment moves over one by one.
    if (node.nodeType === 11) {
      for (const child of [...node.childNodes]) this.insertBefore(child, before)
      return node
    }
    if (node.contains(this)) throw new Error("A node can't go inside itself")
    node.remove()
    const at = before ? this.childNodes.indexOf(before) : -1
    if (before && at < 0)
      throw new Error("The node to insert before isn't a child of this node")
    this.childNodes.splice(before ? at : this.childNodes.length, 0, node)
    node.parentNode = this
    changed({ is: "in", node, parent: this, before })
    return node
  }
  removeChild<T extends PageNode>(node: T) {
    const at = this.childNodes.indexOf(node)
    if (at < 0) throw new Error("The node to remove isn't a child of this node")
    this.childNodes.splice(at, 1)
    node.parentNode = null
    const doc = this.ownerDocument
    if (doc && node.contains(doc.focused)) doc.focused = null
    changed({ is: "out", node, parent: this })
    return node
  }
  replaceChildren(...nodes: (PageNode | string)[]) {
    for (const child of [...this.childNodes]) this.removeChild(child)
    this.append(...nodes)
  }
  remove() {
    this.parentNode?.removeChild(this)
  }
  get textContent(): string | null {
    return this.childNodes
      .filter((n) => n.nodeType !== 8)
      .map((n) => n.textContent)
      .join("")
  }
  set textContent(text: string | null) {
    this.replaceChildren(...(text ? [String(text)] : []))
  }
}

const everything = (node: PageNode): PageNode[] => [
  node,
  ...node.childNodes.flatMap(everything),
]
export const elementsIn = (node: PageNode) =>
  everything(node).filter((n) => n instanceof PageElement)

export class PageText extends PageNode {
  #data: string
  constructor(data: string, doc: PageDocument | null, comment = false) {
    super(comment ? 8 : 3, comment ? "#comment" : "#text", doc)
    this.#data = data
    Object.defineProperty(this, "nodeValue", {
      get: () => this.#data,
      set: (text: string) => {
        const was = this.#data
        this.#data = String(text)
        if (was !== this.#data) changed({ is: "text", node: this, was })
      },
    })
  }
  get data() {
    return this.#data
  }
  set data(text: string) {
    this.nodeValue = text
  }
  get textContent() {
    return this.#data
  }
  set textContent(text: string | null) {
    this.nodeValue = text ?? ""
  }
}

const kebab = (name: string) =>
  name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

// `style.color` and `style.setProperty("color")` both end up in the attribute.
function makeStyle(node: PageElement) {
  const rules = new Map<string, string>()
  const put = (name: string, value: unknown) => {
    if (value === "" || value === null || value === undefined)
      rules.delete(name)
    else rules.set(name, String(value))
    const was = node.getAttribute("style")
    const css = [...rules].map(([k, v]) => `${k}: ${v}`).join("; ")
    node.attrs.set("style", css)
    if (was !== css) changed({ is: "attr", node, name: "style", was })
  }
  const methods = {
    setProperty: put,
    removeProperty: (name: string) => put(name, ""),
    getPropertyValue: (name: string) => rules.get(name) ?? "",
    getPropertyPriority: () => "",
    read: (css: string) => {
      rules.clear()
      for (const rule of css.split(";")) {
        const at = rule.indexOf(":")
        if (at > 0)
          rules.set(rule.slice(0, at).trim(), rule.slice(at + 1).trim())
      }
    },
  }
  const all: typeof methods & Record<string, unknown> = methods
  return new Proxy(all, {
    get: (_, key: string) =>
      key in methods
        ? methods[key as keyof typeof methods]
        : key === "cssText"
          ? (node.attrs.get("style") ?? "")
          : (rules.get(kebab(key)) ?? ""),
    set: (_, key: string, value) => {
      if (key === "cssText") node.setAttribute("style", String(value))
      else put(kebab(key), value)
      return true
    },
  })
}

const HTML = "http://www.w3.org/1999/xhtml"
const FOCUSABLE = /^(?:A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY)$/

export class PageElement extends PageNode {
  attrs = new Map<string, string>()
  style = makeStyle(this)
  // None of these are here, and asking is fine.
  shadowRoot = null
  assignedSlot = null
  isContentEditable = false
  scrollTop = 0
  scrollLeft = 0
  constructor(
    readonly localName: string,
    doc: PageDocument,
    readonly namespaceURI = HTML
  ) {
    super(1, namespaceURI === HTML ? localName.toUpperCase() : localName, doc)
  }
  get tagName() {
    return this.nodeName
  }
  get attributes() {
    return [...this.attrs].map(([name, value]) => ({ name, value }))
  }
  getAttribute(name: string) {
    return this.attrs.get(name.toLowerCase()) ?? null
  }
  hasAttribute(name: string) {
    return this.attrs.has(name.toLowerCase())
  }
  getAttributeNames() {
    return [...this.attrs.keys()]
  }
  setAttribute(given: string, value: unknown) {
    const name = this.namespaceURI === HTML ? given.toLowerCase() : given
    const was = this.attrs.get(name) ?? null
    this.attrs.set(name, String(value))
    if (name === "style") this.style.read(String(value))
    if (was !== String(value)) changed({ is: "attr", node: this, name, was })
  }
  setAttributeNS(_: string | null, name: string, value: unknown) {
    this.setAttribute(name, value)
  }
  removeAttribute(given: string) {
    const name = given.toLowerCase()
    const was = this.attrs.get(name)
    if (was === undefined) return
    this.attrs.delete(name)
    if (name === "style") this.style.read("")
    changed({ is: "attr", node: this, name, was })
  }
  toggleAttribute(name: string, on = !this.hasAttribute(name)) {
    if (on) this.setAttribute(name, "")
    else this.removeAttribute(name)
    return on
  }
  get id() {
    return this.getAttribute("id") ?? ""
  }
  set id(value) {
    this.setAttribute("id", value)
  }
  get className() {
    return this.getAttribute("class") ?? ""
  }
  set className(value) {
    this.setAttribute("class", value)
  }
  get classList() {
    const all = () => this.className.split(/\s+/).filter(Boolean)
    const put = (list: string[]) => {
      this.className = [...new Set(list)].join(" ")
    }
    return {
      contains: (name: string) => all().includes(name),
      add: (...names: string[]) => put([...all(), ...names]),
      remove: (...names: string[]) =>
        put(all().filter((n) => !names.includes(n))),
      toggle: (name: string, on = !all().includes(name)) => {
        put(on ? [...all(), name] : all().filter((n) => n !== name))
        return on
      },
    }
  }
  get dataset() {
    const all: Record<string, string | undefined> = {}
    return new Proxy(all, {
      get: (_, key: string) => this.attrs.get(`data-${kebab(key)}`),
      set: (_, key: string, value) => {
        this.setAttribute(`data-${kebab(key)}`, value)
        return true
      },
    })
  }
  get innerHTML(): string {
    return this.childNodes.map(htmlOf).join("")
  }
  set innerHTML(html: string) {
    this.replaceChildren(...readHtml(String(html), this.ownerDocument!))
  }
  get outerHTML(): string {
    return htmlOf(this)
  }
  get inert() {
    return this.hasAttribute("inert")
  }
  set inert(on) {
    this.toggleAttribute("inert", on)
  }
  get hidden() {
    return this.hasAttribute("hidden")
  }
  set hidden(on) {
    this.toggleAttribute("hidden", on)
  }
  get tabIndex() {
    const given = this.getAttribute("tabindex")
    return given === null ? (FOCUSABLE.test(this.nodeName) ? 0 : -1) : +given
  }
  set tabIndex(value) {
    this.setAttribute("tabindex", value)
  }
  get type() {
    const given = this.getAttribute("type")
    return given ?? { BUTTON: "submit", INPUT: "text" }[this.nodeName] ?? ""
  }
  set type(value) {
    this.setAttribute("type", value)
  }
  get name() {
    return this.getAttribute("name") ?? ""
  }
  set name(value) {
    this.setAttribute("name", value)
  }
  get href() {
    return this.getAttribute("href") ?? ""
  }
  get disabled() {
    return this.hasAttribute("disabled")
  }
  set disabled(on) {
    this.toggleAttribute("disabled", on)
  }
  get open() {
    return this.hasAttribute("open")
  }
  set open(on) {
    this.toggleAttribute("open", on)
  }
  matches(query: string) {
    return matches(this, query)
  }
  closest(query: string) {
    for (let at: PageElement | null = this; at; at = at.parentElement)
      if (matches(at, query)) return at
    return null
  }
  querySelectorAll(query: string): PageElement[] {
    return elementsIn(this).filter((n) => n !== this && matches(n, query))
  }
  querySelector(query: string): PageElement | null {
    return this.querySelectorAll(query).at(0) ?? null
  }
  getElementsByTagName(name: string) {
    return this.querySelectorAll(name)
  }
  get labels() {
    return elementsIn(this.getRootNode()).filter(
      (n) => n.localName === "label" && labeled(n) === this
    )
  }
  get form(): PageElement | null {
    const id = this.getAttribute("form")
    return id
      ? (this.ownerDocument?.getElementById(id) ?? null)
      : this.closest("form")
  }
  get elements(): PageElement[] {
    return this.querySelectorAll("input, select, textarea, button")
  }
  requestSubmit(submitter: PageElement | null = null) {
    const go = this.dispatchEvent(
      new PageEvent("submit", { bubbles: true, cancelable: true, submitter })
    )
    if (go) onLeave()
  }
  reset() {
    for (const field of this.elements) {
      if (field instanceof PageField) field.reset()
    }
  }
  click() {
    clickOn(this, BY_KEY)
  }
  focus() {
    const doc = this.ownerDocument!
    if (doc.focused === this || this.disabled) return
    if (
      this.getAttribute("tabindex") === null &&
      !FOCUSABLE.test(this.nodeName)
    )
      return
    if (!this.isConnected) return
    const from = doc.focused
    from?.blur()
    doc.focused = this
    changed({ is: "focus", node: this })
    this.dispatchEvent(new PageEvent("focus", { relatedTarget: from }))
    this.dispatchEvent(
      new PageEvent("focusin", { bubbles: true, relatedTarget: from })
    )
  }
  blur() {
    const doc = this.ownerDocument!
    if (doc.focused !== this) return
    doc.focused = null
    changed({ is: "focus", node: null })
    this.dispatchEvent(new PageEvent("blur"))
    this.dispatchEvent(new PageEvent("focusout", { bubbles: true }))
  }
  // Nothing has a size here.
  getBoundingClientRect() {
    const at = { x: 0, y: 0, top: 0, left: 0, right: 0, bottom: 0 }
    return { ...at, width: 0, height: 0, toJSON: () => at }
  }
  getClientRects() {
    return []
  }
  checkVisibility() {
    return this.isConnected && !isHidden(this)
  }
  scrollIntoView() {}
  scrollTo() {}
  setPointerCapture() {}
  releasePointerCapture() {}
  hasPointerCapture() {
    return false
  }
  getAnimations() {
    return []
  }
}
for (const size of [
  "offsetWidth",
  "offsetHeight",
  "offsetTop",
  "offsetLeft",
  "clientWidth",
  "clientHeight",
  "scrollWidth",
  "scrollHeight",
])
  Object.defineProperty(PageElement.prototype, size, { get: () => 0 })

// An input, a select or a textarea. React puts its own `value` on each one and looks
// for this one on the class, so it can't be on the object.
export class PageField extends PageElement {
  // What someone typed or picked, once that's more than what it started with.
  #value: string | null = null
  #checked: boolean | null = null
  selectionStart: number | null = null
  selectionEnd: number | null = null
  multiple = false
  reset() {
    const { value, checked } = this
    this.#value = null
    this.#checked = null
    this.#moved("value", value)
    this.#moved("checked", checked)
  }
  #moved(name: "value" | "checked", was: string | boolean) {
    if (this[name] !== was) changed({ is: "prop", node: this, name, was })
  }
  get options(): PageOption[] {
    return this.querySelectorAll("option").filter(
      (o) => o instanceof PageOption
    )
  }
  get defaultValue() {
    return this.localName === "textarea"
      ? (this.textContent ?? "")
      : (this.getAttribute("value") ?? "")
  }
  set defaultValue(text) {
    if (this.localName === "textarea") this.textContent = String(text)
    else this.setAttribute("value", text)
  }
  get defaultChecked() {
    return this.hasAttribute("checked")
  }
  set defaultChecked(on) {
    this.toggleAttribute("checked", on)
  }
  get value() {
    if (this.localName === "select") {
      const all = this.options
      return (all.find((o) => o.selected) ?? all.at(0))?.value ?? ""
    }
    const box = this.type === "checkbox" || this.type === "radio"
    if (box) return this.getAttribute("value") ?? "on"
    return this.#value ?? this.defaultValue
  }
  // Anything can be put here, also nothing.
  set value(given: string) {
    const text = String((given as unknown) ?? "")
    if (this.localName === "select") {
      for (const o of this.options) o.selected = o.value === text
      return
    }
    if (this.type === "checkbox" || this.type === "radio") {
      this.setAttribute("value", text)
      return
    }
    const was = this.value
    this.#value = text
    this.selectionStart = this.selectionEnd = text.length
    this.#moved("value", was)
  }
  get checked() {
    return this.#checked ?? this.defaultChecked
  }
  set checked(on) {
    const was = this.checked
    this.#checked = !!on
    if (on && this.type === "radio" && this.name)
      for (const other of elementsIn(this.form ?? this.getRootNode()))
        if (
          other !== this &&
          other instanceof PageField &&
          other.type === "radio" &&
          other.name === this.name &&
          other.checked
        )
          other.checked = false
    this.#moved("checked", was)
  }
  select() {
    this.focus()
  }
  setSelectionRange(from: number, to: number) {
    this.selectionStart = from
    this.selectionEnd = to
  }
}

class PageOption extends PageElement {
  #selected: boolean | null = null
  get selected() {
    return this.#selected ?? this.hasAttribute("selected")
  }
  set selected(on) {
    const box = this.closest("select")
    const was = box instanceof PageField ? box.value : ""
    this.#selected = !!on
    if (on && box instanceof PageField && !box.multiple)
      for (const o of box.options)
        if (o !== this && o instanceof PageOption && o.selected)
          o.selected = false
    if (box instanceof PageField && box.value !== was)
      changed({ is: "prop", node: box, name: "value", was })
  }
  get defaultSelected() {
    return this.hasAttribute("selected")
  }
  set defaultSelected(on) {
    this.toggleAttribute("selected", on)
  }
  get value() {
    return this.getAttribute("value") ?? this.textContent ?? ""
  }
  set value(text) {
    this.setAttribute("value", text)
  }
}

// --- What a browser does by itself ---

// How a click says that no mouse was involved.
const BY_KEY = { detail: 0 }
const fire = (node: PageElement, type: string, init = {}) =>
  node.dispatchEvent(
    new PageEvent(type, { bubbles: true, cancelable: true, ...init })
  )

// Past what React puts on a field to see what changed, or it wouldn't see this.
const setProp = (node: PageElement, name: "value" | "checked", to: unknown) =>
  Object.getOwnPropertyDescriptor(PageField.prototype, name)!.set!.call(
    node,
    to
  )

const CONTROLS = "button, input, select, textarea, a"
const isOff = (node: PageElement) =>
  !!node.closest(CONTROLS)?.disabled || !!node.closest("fieldset")?.disabled

// A press with a mouse, from the button going down until the click.
export function pressOn(node: PageElement) {
  if (isOff(node)) return
  const at = { button: 0, clientX: 0, clientY: 0, pointerType: "mouse" }
  for (const type of ["pointerdown", "mousedown", "pointerup", "mouseup"])
    fire(node, type, at)
  clickOn(node)
}

// A click with everything that comes with it, also when a key made it.
export function clickOn(node: PageElement, init = {}) {
  if (isOff(node)) return
  const box =
    node instanceof PageField &&
    (node.type === "checkbox" || node.type === "radio")
  const was = box && node.checked
  // A browser moves the tick first, and takes it back when the click is refused.
  if (box) setProp(node, "checked", node.type === "radio" || !was)
  const go = fire(node, "click", { button: 0, detail: 1, ...init })
  if (box) {
    if (!go) setProp(node, "checked", was)
    else if (node.checked !== was) {
      fire(node, "input", { cancelable: false })
      fire(node, "change", { cancelable: false })
    }
    return
  }
  if (!go) return
  const label = node.closest("label")
  const inside = node.closest(CONTROLS)
  if (label && !inside) {
    const field = labeled(label)
    if (field) {
      field.focus()
      clickOn(field)
    }
    return
  }
  const button = node.closest("button, input")
  if (button && button.form) {
    if (button.type === "submit") button.form.requestSubmit(button)
    if (button.type === "reset") button.form.reset()
  }
  const summary = node.closest("summary")
  const details = summary?.parentElement
  if (details?.localName === "details") {
    details.open = !details.open
    details.dispatchEvent(new PageEvent("toggle"))
  }
}

// The field a label belongs to.
export function labeled(label: PageElement) {
  const id = label.getAttribute("for")
  return id
    ? (label.ownerDocument?.getElementById(id) ?? null)
    : label.querySelector("input, select, textarea, button")
}

// Sets what's in a field and says so, like typing does.
export function setField(node: PageElement, text: string) {
  setProp(node, "value", text)
  fire(node, "input", { cancelable: false, inputType: "insertText" })
  if (node.localName === "select") fire(node, "change", { cancelable: false })
}

const isTextField = (node: PageElement) =>
  node.localName === "textarea" ||
  (node.localName === "input" &&
    !/^(?:checkbox|radio|button|submit|reset|range|file)$/.test(node.type))

// One key, and what a browser does when nobody refuses it.
export function pressKey(node: PageElement, key: string, init = {}) {
  const code = /^[a-z]$/i.test(key) ? `Key${key.toUpperCase()}` : key
  const named = { key, code: key === " " ? "Space" : code, ...init }
  const go = fire(node, "keydown", named)
  if (go) {
    const typing = isTextField(node) && !isOff(node)
    const field = node as PageField
    if (typing && key.length === 1) setField(node, field.value + key)
    else if (typing && key === "Backspace")
      setField(node, field.value.slice(0, -1))
    else if (key === "Enter" && node.localName === "input" && node.form) {
      const all = node.form.elements
      const button = all.find((n) => n.type === "submit")
      if (button) clickOn(button)
      else if (all.filter(isTextField).length === 1) node.form.requestSubmit()
    } else if (key === "Enter" && /^(?:BUTTON|A|SUMMARY)$/.test(node.nodeName))
      clickOn(node, BY_KEY)
    else if (key === "Tab") moveFocus(node, "shiftKey" in init)
  }
  const up = fire(node, "keyup", named)
  const spaced = node.localName === "button" || node.type === "checkbox"
  if (go && up && key === " " && spaced) clickOn(node, BY_KEY)
}

export const canFocus = (node: PageElement) =>
  node.tabIndex >= 0 &&
  !isOff(node) &&
  !isHidden(node) &&
  !(node.localName === "a" && !node.hasAttribute("href"))

export const isHidden = (node: PageElement): boolean =>
  node.hidden ||
  node.style.getPropertyValue("display") === "none" ||
  node.style.getPropertyValue("visibility") === "hidden" ||
  node.type === "hidden" ||
  (!!node.parentElement && isHidden(node.parentElement))

function moveFocus(from: PageElement, back: boolean) {
  const all = elementsIn(from.ownerDocument!).filter(canFocus)
  if (back) all.reverse()
  const next = all[all.indexOf(from) + 1] as PageElement | undefined
  if (next) next.focus()
  else from.blur()
}

// --- The page ---

const TAGS: Partial<Record<string, typeof PageElement>> = {
  input: PageField,
  select: PageField,
  textarea: PageField,
  option: PageOption,
}

export class PageDocument extends PageNode {
  focused: PageElement | null = null
  readyState = "complete"
  visibilityState = "visible"
  title = ""
  cookie = ""
  // React looks for it to know if a field tells when it changes.
  oninput = null
  defaultView = new PageTarget() as PageTarget & Record<string, unknown>
  documentElement: PageElement
  head: PageElement
  body: PageElement
  constructor() {
    super(9, "#document", null)
    this.documentElement = this.createElement("html")
    this.head = this.createElement("head")
    this.body = this.createElement("body")
    this.documentElement.append(this.head, this.body)
    this.appendChild(this.documentElement)
  }
  get activeElement() {
    return this.focused ?? this.body
  }
  hasFocus() {
    return true
  }
  createElement(name: string) {
    const Kind = TAGS[name.toLowerCase()] ?? PageElement
    return new Kind(name.toLowerCase(), this)
  }
  createElementNS(ns: string, name: string) {
    return ns === HTML
      ? this.createElement(name)
      : new PageElement(name, this, ns)
  }
  createTextNode(text: string) {
    return new PageText(String(text), this)
  }
  createComment(text: string) {
    return new PageText(text, this, true)
  }
  createDocumentFragment() {
    return new PageNode(11, "#document-fragment", this)
  }
  getElementById(id: string) {
    return elementsIn(this).find((n) => n.id === id) ?? null
  }
  querySelectorAll(query: string) {
    return elementsIn(this).filter((n) => matches(n, query))
  }
  querySelector(query: string) {
    return this.querySelectorAll(query).at(0) ?? null
  }
  getElementsByTagName(name: string) {
    return this.querySelectorAll(name)
  }
  getSelection() {
    return null
  }
}

// --- Selectors ---

// One element's part: a tag, ids, classes, attributes, :not() and :disabled.
const PART =
  /^(?:(\*|[\w-]+)|#([\w-]+)|\.([\w-]+)|\[([\w-]+)(?:([~|^$*]?=)["']?([^"'\]]*)["']?)?\]|:not\(([^)]*)\)|:([\w-]+))/

function fits(node: PageElement, part: string): boolean {
  let rest = part
  while (rest) {
    const m = PART.exec(rest)
    if (!m) throw new Error(`Can't read the selector ${part}`)
    const [all, tag, id, cls, attr, how, want] = m
    const [not, state] = m.slice(7) as (string | undefined)[]
    rest = rest.slice(all.length)
    const has = attr ? node.getAttribute(attr) : null
    const ok = tag
      ? tag === "*" || node.localName === tag.toLowerCase()
      : id
        ? node.id === id
        : cls
          ? node.classList.contains(cls)
          : attr
            ? has !== null &&
              (!how ||
                (how === "="
                  ? has === want
                  : how === "^="
                    ? has.startsWith(want)
                    : how === "$="
                      ? has.endsWith(want)
                      : how === "~="
                        ? has.split(/\s+/).includes(want)
                        : has.includes(want)))
            : not !== undefined
              ? !matches(node, not)
              : state === "disabled"
                ? node.disabled
                : state === "enabled"
                  ? !node.disabled
                  : state === "checked"
                    ? node instanceof PageField && node.checked
                    : // Like :focus-visible or :modal, which need a real page.
                      state === "focus" && node.ownerDocument?.focused === node
    if (!ok) return false
  }
  return true
}

function matches(node: PageElement, query: string): boolean {
  return query.split(/,(?![^([]*[)\]])/).some((one) => {
    const steps = one
      .trim()
      .split(/\s*(>)\s*|\s+/)
      .filter(Boolean)
    const up = (at: PageElement | null, i: number): boolean => {
      if (i < 0) return true
      const child = steps[i] === ">"
      const part = child ? steps[--i] : steps[i]
      for (let n = at; n; n = child ? null : n.parentElement)
        if (fits(n, part) && up(n.parentElement, i - 1)) return true
      return false
    }
    return fits(node, steps.at(-1)!) && up(node.parentElement, steps.length - 2)
  })
}

// --- HTML as text ---

const VOID =
  /^(?:area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/
const safe = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

function htmlOf(node: PageNode): string {
  if (node.nodeType === 8) return `<!--${node.nodeValue}-->`
  if (!(node instanceof PageElement)) return safe(node.nodeValue ?? "")
  const attrs = node.attributes
    .map((a) => ` ${a.name}="${safe(a.value).replace(/"/g, "&quot;")}"`)
    .join("")
  const open = `<${node.localName}${attrs}>`
  if (VOID.test(node.localName)) return open
  return `${open}${node.innerHTML}</${node.localName}>`
}

const NAMES: Record<string, string> = {
  lt: "<",
  gt: ">",
  amp: "&",
  quot: '"',
  "#x27": "'",
  "#39": "'",
  nbsp: "\u00a0",
}
const unsafe = (text: string) =>
  text.replace(/&(\w+|#\w+);/g, (all, name: string) => NAMES[name] ?? all)

// Reads what `renderToString` writes. That's always tidy, so this doesn't have to
// guess like a browser does.
export function readHtml(html: string, doc: PageDocument) {
  const top = doc.createDocumentFragment()
  type Pieces = (string | undefined)[]
  let at: PageNode = top
  const PIECE =
    /<!--([\s\S]*?)-->|<!doctype[^>]*>|<\/([\w-]+)>|<([\w-]+)((?:\s+[\w:-]+(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/gi
  for (const found of html.matchAll(PIECE)) {
    const [, comment, end, tag, attrs = "", shut, text] = found as Pieces
    if (comment !== undefined) at.appendChild(doc.createComment(comment))
    else if (end) at = at.parentNode ?? top
    else if (tag) {
      const node = doc.createElement(tag)
      for (const one of attrs.matchAll(
        /([\w:-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g
      )) {
        const [, name = "", a, b, c] = one as Pieces
        node.setAttribute(name, unsafe(a ?? b ?? c ?? ""))
      }
      at.appendChild(node)
      if (!shut && !VOID.test(tag)) at = node
    } else if (text) at.appendChild(doc.createTextNode(unsafe(text)))
  }
  return [...top.childNodes]
}
