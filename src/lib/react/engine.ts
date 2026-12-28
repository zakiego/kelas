// The worker's half of a React step: real React on the small page of `document.ts`,
// and the hands and eyes a step uses to try a component. It's bundled into one file
// (scripts/react), and runs again from the start for every Run, so nothing of the
// run before is left.
//
// The import order matters: React looks for a page as soon as it loads.
import { awayFromBrowser, firstState, host, page, stage } from "./stage"
import * as React from "react"
import * as jsxRuntime from "react/jsx-runtime"
import * as compilerRuntime from "react/compiler-runtime"
import * as ReactDOM from "react-dom"
import { createRoot, hydrateRoot, type Root } from "react-dom/client"
import {
  canFocus,
  pressOn,
  elementsIn,
  isHidden,
  PageElement,
  type PageField,
  PageEvent,
  pressKey,
  readHtml,
  setField,
  type Change,
  type PageNode,
} from "./document"
import { backgroundOf, isTicked, linesOf, nameOf, roleOf, seen } from "./screen"

const { fail, flawed, tell } = host

const MODULES: Record<string, object> = {
  react: React,
  "react-dom": ReactDOM,
  "react-dom/client": { createRoot, hydrateRoot },
  "react/jsx-runtime": jsxRuntime,
  "react/compiler-runtime": compilerRuntime,
}
// A file that came along as text and shares this React. It gets the browser's own
// promises, because one that never settles there isn't the learner's.
const unpack = (name: "$server" | "$ui") => {
  const src = (self as unknown as Record<string, string | undefined>)[name]
  return (
    src &&
    (
      new Function("$modules", "Promise", src) as (
        ...own: [object, PromiseConstructor]
      ) => unknown
    )(MODULES, host.Promise)
  )
}
type Parts = Record<string, object | undefined>
let ui: Parts | undefined
const inUi = (name: string) => {
  ui ??= (unpack("$ui") as { parts: Parts } | undefined)?.parts ?? {}
  return ui[name]
}
export const modules = (name: string) => {
  const found = (MODULES[name] as object | undefined) ?? inUi(name)
  return found && { __esModule: true, default: found, ...found }
}

const PRESSABLE = [
  "button",
  "link",
  "checkbox",
  "radio",
  "switch",
  "tab",
  "option",
  "menuitem",
]
const TYPABLE = ["textbox", "searchbox", "spinbutton", "combobox", "slider"]

const NATIVE = /^(?:button|a|input|summary|select|option)$/

const slotOf = (name: string) =>
  name.replace(/(?!^)[A-Z]/g, "-$&").toLowerCase()
const iconOf = (node: PageElement) => {
  const [, name] = /\blucide-([\w-]+)/.exec(node.className) ?? []
  return name && `${name[0].toUpperCase()}${name.slice(1)} icon`
}

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase()

// Shows something on the page, and gives a way to use it. With `html` it's a page that
// came from a server, and React only has to join it.
export async function mount(
  shown: React.ReactNode,
  strict = false,
  html?: string
) {
  const box = page.createElement("div")
  box.setAttribute("id", "root")
  page.body.appendChild(box)
  const options = {
    onUncaughtError: (err: unknown) => flawed(err),
    // Caught by an error boundary, so it's not the end of the program.
    onCaughtError: () => {},
    onRecoverableError: (err: unknown) => void stage.recovered.push(err),
  }
  // Like on people's own computer, so a draw that isn't clean shows itself.
  const strictly = (node: React.ReactNode) =>
    strict && host.careful
      ? React.createElement(React.StrictMode, null, node)
      : node
  let root: Root
  let first = ""
  if (html === undefined) {
    root = createRoot(box as unknown as Element, options)
    root.render(strictly(shown))
  } else {
    box.replaceChildren(...readHtml(html, page))
    first = linesOf(page.body).join(" · ")
    root = hydrateRoot(box as unknown as Element, strictly(shown), options)
  }
  // `first` is what the server's page said, before React joined it.
  const app = { ...handle(box, root, strictly), first }
  await app.settle()
  app.changes()
  app.draws()
  return app
}

function handle(
  box: PageElement,
  root: Root,
  strictly: (node: React.ReactNode) => React.ReactNode
) {
  // Portals land next to it, so the whole page counts.
  const everyone = () =>
    elementsIn(page.body).filter((n) => n !== page.body && !isHidden(n))
  const all = (role: string | string[], name?: string) =>
    everyone().filter(
      (n) =>
        [role].flat().includes(roleOf(n)) &&
        (name === undefined || same(nameOf(n), name))
    )
  const settle = async () => {
    await host.settle()
    host.check()
  }

  const find = (roles: string[], name: string | PageElement, nth = 0) => {
    if (typeof name !== "string")
      return (name as PageElement | undefined) ?? fail("notOnScreen", roles[0])
    const found = all(roles, name).at(nth)
    if (found && (NATIVE.test(found.localName) || canFocus(found))) return found
    if (found) return fail("notAButton", name)
    if (roles !== TYPABLE && all(roles).some((n) => !nameOf(n)))
      return fail("noName", name)
    // It's on screen, but a keyboard or a screen reader can't use it.
    const lookalike = everyone().some(
      (n) =>
        n.childNodes.length > 0 &&
        same(seen(n), name) &&
        !n.closest("button, a, label")
    )
    const typing = roles === TYPABLE
    if (lookalike && !typing) return fail("notAButton", name)
    if (typing) return fail("noField", name)
    return fail("noButton", name)
  }

  const app = {
    // What's on screen, as text.
    screen: () => linesOf(page.body).join("\n"),
    lines: () => linesOf(page.body),
    line: () => linesOf(page.body).join(" · "),
    has: (text: string) => linesOf(page.body).join("\n").includes(text),
    // Every element with this role, and this name if there is one.
    all,
    get: (role: string, name?: string) => all(role, name).at(0),
    query: (selector: string) => box.querySelectorAll(selector),
    // A part of ui-sdk by the name it has in the code, like "DialogTrigger".
    part: (name: string) =>
      everyone().find((n) => n.getAttribute("data-slot") === slotOf(name)) ??
      fail("noPart", name),
    hasPart: (name: string) =>
      everyone().some((n) => n.getAttribute("data-slot") === slotOf(name)),
    name: nameOf,
    // What it looks like, with the names of its icons.
    looks: (node: PageElement) =>
      [...node.querySelectorAll("svg").map(iconOf), seen(node)]
        .filter(Boolean)
        .join(" "),
    // The Tailwind background it has right now.
    background: backgroundOf,
    text: (node?: PageNode) => (node ? seen(node) : "nothing"),
    ticked: isTicked,
    value: (name: string) => (find(TYPABLE, name) as PageField).value,
    focused: () => (page.focused ? nameOf(page.focused) : "nothing"),
    canReach: (name: string) => {
      const node = all(PRESSABLE, name).at(0)
      return !!node && canFocus(node)
    },

    settle,
    // Lets time pass, for a server that takes a second.
    wait: async (ms: number) => {
      await host.wait(ms)
      await settle()
    },
    press: async (name: string | PageElement, nth?: number) => {
      const node = find(PRESSABLE, name, nth)
      if (canFocus(node)) node.focus()
      // Something that only looks like a button has to work without a mouse too.
      if (typeof name !== "string" || NATIVE.test(node.localName)) pressOn(node)
      else pressKey(node, "Enter")
      await settle()
    },
    // A letter at a time, with a new draw after each one, like a person.
    type: async (name: string | PageElement, text: string, nth?: number) => {
      const node = find(TYPABLE, name, nth)
      node.focus()
      for (const letter of text) {
        pressKey(node, letter)
        await settle()
      }
    },
    // The same without waiting for what comes of it, for a person who doesn't either.
    now: {
      press: (name: string) => pressOn(find(PRESSABLE, name)),
    },
    letter: (name: string, letter: string) => {
      const node = find(TYPABLE, name)
      node.focus()
      pressKey(node, letter)
    },
    // Tells every time React was on the page.
    watch: (fn: () => void) => stage.onDraw(fn),
    // Replaces what's there.
    fill: async (name: string | PageElement, text: string, nth?: number) => {
      const node = find(TYPABLE, name, nth)
      node.focus()
      if (!node.disabled) setField(node, text)
      await settle()
    },
    key: async (key: string, name?: string | PageElement) => {
      const node = name
        ? find([...PRESSABLE, ...TYPABLE], name)
        : page.activeElement
      if (name) node.focus()
      pressKey(node, key)
      await settle()
    },
    // Something the browser tells the page, like "online" or a wider window.
    tell: async (type: string, changes: Record<string, unknown> = {}) => {
      Object.assign(page.defaultView, changes)
      page.defaultView.dispatchEvent(new PageEvent(type))
      await settle()
    },
    // The first piece of state on the page, when nothing on screen says it.
    state: () => firstState()?.memoizedState,
    // Changes it like the component's own code would.
    setState: async (value: unknown) => {
      firstState()?.queue?.dispatch?.(value)
      await settle()
    },
    // The same component again with other props, like when its parent changed.
    draw: async (next: React.ReactNode) => {
      root.render(strictly(next))
      await settle()
    },
    leave: async () => {
      root.unmount()
      box.remove()
      await settle()
    },

    // What React changed on the page since the last time this was asked.
    changes: () => stage.takeChanges().map(sayChange),
    // How many times React went over the page since then.
    draws: () => stage.takeDraws(),
    warnings: () => [...tell.warnings],
    // Whether the server's page and the first draw said the same.
    matched: () => !stage.recovered.length && !tell.warnings.length,
    recovered: () => stage.recovered.map((e) => String((e as Error).message)),
  }
  return app
}

const word = (node: PageNode) =>
  node instanceof PageElement ? `<${node.localName}>` : `"${node.nodeValue}"`

function sayChange(change: Change) {
  switch (change.is) {
    case "in":
      return `added ${word(change.node)}`
    case "out":
      return `removed ${word(change.node)}`
    case "text":
      return `text ${word(change.node)}`
    case "attr":
      return `${change.name} of ${word(change.node)}`
    case "prop":
      return `${change.name} of ${word(change.node)}`
    case "focus":
      return change.node ? `focus on ${word(change.node)}` : "focus gone"
  }
}

// Draws it as HTML, where there's no page and nothing that belongs to a browser.
export function onServer(shown: React.ReactNode) {
  const server = unpack("$server") as
    { renderToString: (node: React.ReactNode) => string } | undefined
  if (!server) throw new Error("This step has no server")
  const back = awayFromBrowser()
  try {
    return server.renderToString(shown)
  } finally {
    back()
  }
}

export { live } from "./live"
