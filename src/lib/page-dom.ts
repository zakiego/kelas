// Puts somebody's page into a frame from PageFrame. The page is untrusted, so nothing
// is copied as text: every element and attribute is made again, and only the ones on
// these lists. The frame itself can't run scripts or load anything either way.

const words = (s: string) => new Set(s.split(" "))

export const TAGS = words(
  "a abbr address article aside b bdi bdo blockquote br button caption cite code col colgroup data datalist dd del details dfn dialog div dl dt em fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr i img input ins kbd label legend li main mark menu meter nav ol optgroup option output p picture pre progress q s samp search section select small span strong style sub summary sup table tbody td textarea tfoot th thead time tr u ul var wbr"
)
const ATTRIBUTES = words(
  "id class title lang dir hidden inert tabindex role style alt width height type value placeholder required disabled checked selected readonly multiple min max step minlength maxlength pattern autocomplete inputmode enterkeyhint rows cols size for open label start reversed colspan rowspan scope headers datetime list popover popovertarget popovertargetaction"
)
// On a form or a picture, a name hides the document's own properties.
const NAMED = words("input select textarea button details")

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
  matchAttributes(page.documentElement, doc.documentElement)
  matchAttributes(page.body, doc.body)
  doc.title = page.title
  const styles = page.head.querySelectorAll("style")
  doc.body.replaceChildren(
    ...copyNodes(doc, styles),
    ...copyNodes(doc, page.body.childNodes, pics)
  )
}
