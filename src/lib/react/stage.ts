// Puts a page in the worker before React loads, and keeps an eye on it.
import {
  PageDocument,
  PageElement,
  PageEvent,
  PageField,
  PageNode,
  PageTarget,
  PageText,
  watchPage,
  type Change,
} from "./document"
import type { Host } from "./host"

export const host = (self as unknown as { $host: Host }).$host
export const page = new PageDocument()

let changes: Change[] = []
let draws = 0
const listeners = new Set<(change: Change) => void>()
const watchers = new Set<() => void>()
export const stage = {
  // React fixed the page by itself, like after server HTML that didn't match.
  recovered: [] as unknown[],
  takeChanges: () => {
    const taken = changes
    changes = []
    // React sets some things to what they were, or to something else for a moment.
    const known = new Map<object, Set<string>>()
    return taken.filter((change) => {
      if (!("was" in change)) return true
      const seen = known.get(change.node) ?? new Set()
      known.set(change.node, seen)
      const key = "name" in change ? change.name : "text"
      if (seen.has(key)) return false
      seen.add(key)
      return change.was !== nowIs(change)
    })
  },
  takeDraws: () => {
    const taken = draws
    draws = 0
    return taken
  },
  onChange: (fn: (change: Change) => void) => void listeners.add(fn),
  onDraw: (fn: () => void) => void watchers.add(fn),
}

const nowIs = (change: Extract<Change, { was: unknown }>) =>
  change.is === "text"
    ? change.node.data
    : change.is === "attr"
      ? change.node.getAttribute(change.name)
      : (change.node as PageField)[change.name]

watchPage({
  error: (err) => host.flawed(err),
  leave: () => {
    try {
      host.fail("pageLeft")
    } catch (err) {
      host.flawed(err)
    }
  },
  change: (change) => {
    // React builds a new part before it's on the page, and nobody sees that.
    const at = change.is === "out" ? change.parent : change.node
    if (at && !at.isConnected) return
    changes.push(change)
    listeners.forEach((fn) => fn(change))
  },
})

// The parts of React's own bookkeeping where state is. A hook with a queue is a
// useState or a useReducer.
type Hook = {
  memoizedState: unknown
  queue: { dispatch?: ((value: unknown) => void) | null } | null
  next: Hook | null
}
type Fiber = {
  tag: number
  memoizedState: Hook | null
  child: Fiber | null
  sibling: Fiber | null
}
const isPlain = (v: unknown): v is object => {
  if (typeof v !== "object" || v === null) return false
  const kind: unknown = Object.getPrototypeOf(v)
  return kind === Object.prototype || kind === Array.prototype
}
function freeze(value: unknown) {
  if (!isPlain(value) || Object.isFrozen(value)) return
  Object.freeze(value)
  Object.values(value).forEach(freeze)
}
// Only functions have hooks: a component, one with a ref, and one in memo.
const HAS_HOOKS = new Set([0, 11, 14, 15])
let drawn: Fiber | undefined
// From the top of the page down, so it's the one of the component a step shows.
export function firstState(at: Fiber | null = drawn ?? null): Hook | undefined {
  if (!at) return
  if (HAS_HOOKS.has(at.tag))
    for (let hook = at.memoizedState; hook; hook = hook.next)
      if (hook.queue?.dispatch) return hook
  return firstState(at.child) ?? firstState(at.sibling)
}

// Changing what's in state is the mistake React never tells anybody about. Here it's
// an error on the spot. The page a learner uses for real doesn't do this.
function freezeState(from: Fiber) {
  for (let at: Fiber | null = from; at; at = at.sibling) {
    if (HAS_HOOKS.has(at.tag))
      for (let hook = at.memoizedState; hook; hook = hook.next)
        if (hook.queue) freeze(hook.memoizedState)
    if (at.child) freezeState(at.child)
  }
}

const store = () => {
  const kept = new Map<string, string>()
  return {
    getItem: (key: string) => kept.get(String(key)) ?? null,
    setItem: (key: string, value: unknown) =>
      void kept.set(String(key), String(value)),
    removeItem: (key: string) => void kept.delete(String(key)),
    clear: () => kept.clear(),
    key: (i: number) => [...kept.keys()].at(i) ?? null,
    get length() {
      return kept.size
    },
  }
}

const RealFormData = self.FormData
// The real one asks for a real form.
class PageFormData extends RealFormData {
  constructor(form?: unknown, submitter?: unknown) {
    super()
    if (!(form instanceof PageElement)) return
    for (const field of form.elements) {
      if (!field.name || field.disabled) continue
      const box = field.type === "checkbox" || field.type === "radio"
      if (
        field instanceof PageField ? box && !field.checked : field !== submitter
      )
        continue
      this.append(
        field.name,
        field instanceof PageField
          ? field.value
          : (field.getAttribute("value") ?? "")
      )
    }
  }
}

class Watcher {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}

const place = {
  href: "https://example.com/",
  origin: "https://example.com",
  protocol: "https:",
  host: "example.com",
  hostname: "example.com",
  pathname: "/",
  search: "",
  hash: "",
}
// The class of one kind of element, for code that asks `instanceof`.
const kind = (tag: string, from: typeof PageElement = PageElement) => {
  const Kind = () => {}
  Kind.prototype = from.prototype
  Object.defineProperty(Kind, Symbol.hasInstance, {
    value: (n: unknown) => n instanceof PageElement && n.localName === tag,
  })
  return Kind
}

const view = page.defaultView
const own = {
  document: page,
  location: place,
  navigator: {
    onLine: true,
    language: "en",
    languages: ["en"],
    userAgent: "Kelas",
    platform: "",
    maxTouchPoints: 0,
  },
  localStorage: store(),
  sessionStorage: store(),
  innerWidth: 1024,
  innerHeight: 768,
  scrollX: 0,
  scrollY: 0,
  scrollTo: () => {},
  matchMedia: (media: string) =>
    Object.assign(new PageTarget(), { matches: false, media }),
  getComputedStyle: (node: PageElement) => node.style,
  getSelection: () => null,
  requestAnimationFrame: (fn: (at: number) => void) =>
    setTimeout(() => fn(performance.now()), 16),
  cancelAnimationFrame: (id: number) => clearTimeout(id),
  Node: PageNode,
  Element: PageElement,
  HTMLElement: PageElement,
  HTMLInputElement: kind("input", PageField),
  HTMLTextAreaElement: kind("textarea", PageField),
  HTMLSelectElement: kind("select", PageField),
  HTMLButtonElement: kind("button"),
  HTMLFieldSetElement: kind("fieldset"),
  HTMLFormElement: kind("form"),
  HTMLLabelElement: kind("label"),
  HTMLAnchorElement: kind("a"),
  HTMLImageElement: kind("img"),
  HTMLDialogElement: kind("dialog"),
  HTMLSlotElement: kind("slot"),
  HTMLOutputElement: kind("output"),
  HTMLMeterElement: kind("meter"),
  HTMLProgressElement: kind("progress"),
  ShadowRoot: class {},
  CSS: {
    escape: (text: string) => text.replace(/[^\w-]/g, "\\$&"),
    supports: () => false,
  },
  HTMLIFrameElement: class {},
  SVGElement: class {},
  Text: PageText,
  Event: PageEvent,
  CustomEvent: PageEvent,
  KeyboardEvent: PageEvent,
  MouseEvent: PageEvent,
  PointerEvent: PageEvent,
  FormData: PageFormData,
  MutationObserver: Watcher,
  ResizeObserver: Watcher,
  IntersectionObserver: Watcher,
}

for (const name of [
  "addEventListener",
  "removeEventListener",
  "dispatchEvent",
] as const)
  Object.assign(own, { [name]: view[name].bind(view) })
// Asked for by name, or with `window.` in front.
const put = (on: object, name: string, value: unknown) =>
  Object.defineProperty(on, name, { value, writable: true, configurable: true })
for (const [name, value] of Object.entries(own)) {
  put(self, name, value)
  put(view, name, value)
}
for (const name of [
  "setTimeout",
  "clearTimeout",
  "setInterval",
  "clearInterval",
  "queueMicrotask",
  "performance",
  "Date",
  "Promise",
  "Math",
  "JSON",
  "Array",
  "Object",
  "String",
  "Number",
  "Error",
])
  put(view, name, (self as unknown as Record<string, unknown>)[name])
put(view, "window", view)
put(view, "self", view)
put(self, "window", view)

// Nobody else's page, so nothing here may ask for one or keep anything.
for (const name of "fetch XMLHttpRequest WebSocket EventSource WebTransport importScripts indexedDB caches BroadcastChannel Worker SharedWorker navigation".split(
  " "
))
  put(self, name, undefined)

// React says what's wrong here, in the words people see in their own console.
put(self, "console", host.tell.console)
put(self, "reportError", host.flawed)
// Its work goes in line behind what's already waiting, like in a browser.
put(self, "setImmediate", host.task)
// React tells its developer tools about every time it was on the page.
put(self, "__REACT_DEVTOOLS_GLOBAL_HOOK__", {
  supportsFiber: true,
  renderers: new Map(),
  inject: () => 1,
  checkDCE: () => {},
  onScheduleFiberRoot: () => {},
  onCommitFiberUnmount: () => {},
  onPostCommitFiberRoot: () => {},
  onCommitFiberRoot: (_: number, root: { current: Fiber }) => {
    if (host.careful) freezeState(root.current)
    drawn = root.current
    draws++
    watchers.forEach((fn) => fn())
    host.drawn()
  },
})

// A server has none of this, not even the names. Gives back a function that brings it
// all back.
export function awayFromBrowser() {
  const kept = Object.getOwnPropertyDescriptors(self)
  const names = ["window", ...Object.keys(own)].filter((n) => n !== "FormData")
  for (const name of names) Reflect.deleteProperty(self, name)
  return () => {
    for (const name of names)
      Object.defineProperty(self, name, kept[name as keyof typeof kept])
  }
}
