// Stands in for a web page when a js step needs one: `document`, `localStorage`
// and the like. Nothing is drawn. `page` tells the step's `sim` whether a visitor's
// text ran as code, so a step can be checked by what the page would do.
export const PAGE_RUNTIME = String.raw`
const { window, self, globalThis, document, localStorage, sessionStorage, page } = (() => {
  const page = { ran: false }
  const store = () => {
    const items = Object.create({
      getItem: (key) => Object.hasOwn(items, key) ? items[key] : null,
      setItem: (key, value) => { items[key] = String(value) },
      removeItem: (key) => { delete items[key] },
      clear: () => { for (const key of Object.keys(items)) delete items[key] },
      key: (i) => Object.keys(items)[i] ?? null,
      get length() { return Object.keys(items).length },
    })
    return new Proxy(items, { set: (_, key, value) => { items[key] = String(value); return true } })
  }
  const NAMES = { lt: "<", gt: ">", amp: "&", quot: '"', "#39": "'", "#039": "'", "#x27": "'" }
  // The text a visitor sees from a piece of HTML.
  const words = (html) => html
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/&(lt|gt|amp|quot|#0?39|#x27);/gi, (_, name) => NAMES[name.toLowerCase()])
  const parse = (html) => {
    if (/<[a-z][^>]*\son\w+\s*=/i.test(html)) page.ran = true
    return words(html)
  }
  class Box {
    #text = ""
    get textContent() { return this.#text }
    set textContent(value) { this.#text = String(value ?? "") }
    get innerText() { return this.#text }
    set innerText(value) { this.#text = String(value ?? "") }
    get innerHTML() { return this.#text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") }
    set innerHTML(value) { this.#text = parse(String(value ?? "")) }
    setHTML(value) { this.#text = words(String(value)) }
    append(...nodes) { for (const node of nodes) this.#text += node instanceof Box ? node.textContent : String(node) }
    prepend(...nodes) { const old = this.#text; this.#text = ""; this.append(...nodes); this.#text += old }
    replaceChildren(...nodes) { this.#text = ""; this.append(...nodes) }
    appendChild(node) {
      if (!(node instanceof Box)) throw new TypeError("appendChild needs an element, not text")
      this.append(node)
      return node
    }
    insertAdjacentText(_, value) { this.append(value) }
    insertAdjacentHTML(_, value) { this.#text += parse(String(value)) }
  }
  const box = new Box()
  const document = {
    cookie: "",
    body: box,
    querySelector: () => box,
    getElementById: () => box,
    createElement: () => new Box(),
    createTextNode: (value) => { const node = new Box(); node.textContent = value; return node },
  }
  const window = { document, localStorage: store(), sessionStorage: store() }
  window.window = window.self = window.globalThis = window
  return { ...window, page }
})()
`
