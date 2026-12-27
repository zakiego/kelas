// Puts somebody's page into a frame from PageFrame. The page is untrusted, so nothing
// is copied as text: every element and attribute is made again, and only the ones on
// these lists. The frame itself can't run scripts or load anything either way.

// Nothing loads, nothing runs, and no form or link leads out. The base sends every link
// to a new tab, and the sandbox has no permission to open one.
export const EMPTY_PAGE = `<!doctype html>
<html><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'none'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'">
<base target="_blank">
<style>:where(html) { background: #fff; color-scheme: light }</style>
<style id="css"></style>
</head><body></body></html>`

const words = (s: string) => new Set(s.split(" "))

export const TAGS = words(
  "a abbr address article aside b bdi bdo blockquote br button caption cite code col colgroup data datalist dd del details dfn dialog div dl dt em fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr i img input ins kbd label legend li main mark menu meter nav ol optgroup option output p picture pre progress q s samp search section select small span strong style sub summary sup table tbody td textarea tfoot th thead time tr u ul var wbr"
)
const ATTRIBUTES = words(
  "id class title lang dir hidden inert tabindex role style alt width height type value placeholder required disabled checked selected readonly multiple min max step minlength maxlength pattern autocomplete inputmode enterkeyhint rows cols size for open label start reversed colspan rowspan scope headers datetime list popover popovertarget popovertargetaction"
)
// On a form or a picture, a name hides the document's own properties too.
const NAMED = words("input select textarea button details")

// A form gives its fields' names and ids as properties of its own. These are common and
// nobody asks a form for them, and any other one would hide what we do ask.
const FINE = words("name id title action method target length lang dir")
const hides = (el: Element, name: string, value: string) =>
  (name === "name" || name === "id") &&
  !FINE.has(value) &&
  ((NAMED.has(el.localName) && value in HTMLFormElement.prototype) ||
    // Safari does the same for the document, with the id of a form or a picture.
    (/^(?:form|img)$/.test(el.localName) && value in Document.prototype))

// Where a link really goes. In the frame it goes nowhere.
const links = new WeakMap<Element, string>()
export const hrefOf = (el: Element) => links.get(el)

export type Pics = Record<string, string>

// Reads a page without running it or loading anything from it.
export const readPage = (html: string) =>
  new DOMParser().parseFromString(html, "text/html")

export const allowed = (name: string) =>
  ATTRIBUTES.has(name) || /^(?:aria|data)-[\w-]+$/.test(name)

function copyAttributes(from: Element, to: Element, pics: Pics) {
  for (const { name, value } of from.attributes) {
    if (hides(from, name, value)) continue
    if (allowed(name) || (name === "name" && NAMED.has(from.localName)))
      to.setAttribute(name, value)
  }
  if (from.localName === "a" && from.hasAttribute("href")) {
    const href = from.getAttribute("href")!.trim()
    links.set(to, href)
    // Another part of the same page. This is the only address the frame can go to.
    if (/^#./.test(href)) {
      to.setAttribute("href", `about:srcdoc${href}`)
      to.setAttribute("target", "_self")
    } else to.setAttribute("href", "about:invalid")
  }
  if (from.localName === "img" && from.hasAttribute("src")) {
    const name = from
      .getAttribute("src")!
      .trim()
      .replace(/^\.?\//, "")
    to.setAttribute("data-file", name)
    // A picture that isn't there is broken, like on a real page.
    to.setAttribute("src", Object.hasOwn(pics, name) ? pics[name] : "data:,")
  }
}

const HTML = "http://www.w3.org/1999/xhtml"

function copyNode(doc: Document, node: Node, pics: Pics): Node | null {
  if (node.nodeType === Node.TEXT_NODE)
    return doc.createTextNode(node.nodeValue ?? "")
  if (node.nodeType !== Node.ELEMENT_NODE) return null
  const from = node as Element
  if (from.namespaceURI !== HTML) return null
  const to = doc.createElement(from.localName)
  // A tag with a typo is an element too, and browsers show what's in it.
  const unknown = Object.prototype.toString.call(to)
  if (
    !TAGS.has(from.localName) &&
    unknown !== "[object HTMLUnknownElement]" &&
    !from.localName.includes("-")
  )
    return null
  copyAttributes(from, to, pics)
  // `append` has another type here, from the Workers types.
  to.replaceChildren(...copyNodes(doc, from.childNodes, pics))
  return to
}

export const copyNodes = (
  doc: Document,
  nodes: Iterable<Node>,
  pics: Pics = {}
): Node[] => [...nodes].flatMap((n) => copyNode(doc, n, pics) ?? [])

function matchAttributes(from: Element, to: Element) {
  for (const { name } of [...to.attributes]) to.removeAttribute(name)
  copyAttributes(from, to, {})
}

// Shows a page in the frame. `doc` is the frame's document, from PageFrame's onReady.
export function showPage(doc: Document, page: Document, pics: Pics = {}) {
  // Asked this way, because `page.body` can be a form that's called body.
  const root = page.documentElement
  const body = root.querySelector(":scope > body")
  matchAttributes(root, doc.documentElement)
  if (body) matchAttributes(body, doc.body)
  doc.title = titleOf(page)
  doc.body.replaceChildren(
    ...copyNodes(doc, root.querySelectorAll(":scope > head style")),
    ...copyNodes(doc, body?.childNodes ?? [], pics)
  )
}

export const titleOf = (page: Document) =>
  page.documentElement
    .querySelector("title")
    ?.textContent.replace(/\s+/g, " ")
    .trim() ?? ""
