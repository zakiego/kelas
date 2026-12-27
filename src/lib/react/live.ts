// A component that someone can use for real. The worker keeps the page, and the app
// shows a copy of it: every change goes out as a small message, and clicks and keys
// come back as one. So the learner's code never gets near the app.
import { host, page, stage } from "./stage"
import {
  clickOn,
  PageElement,
  PageEvent,
  PageField,
  setField,
  type Change,
  type PageNode,
} from "./document"

export type Copy =
  | { id: number; text: string }
  | {
      id: number
      tag: string
      ns?: string
      attrs: [name: string, value: string][]
      value?: string
      checked?: boolean
      kids: Copy[]
    }
export type LiveChange =
  | { put: Copy; into: number; before: number | null }
  | { drop: number }
  | { text: number; is: string }
  | { attr: number; name: string; is: string | null }
  | { value: number; is: string }
  | { checked: number; is: boolean }
  | { focus: number | null }
  // The answer to something typed. `is` is what the field has after React had its say.
  | { typed: number; nth: number; is: string }

export type LiveEvent = {
  id: number
  type: string
  key?: string
  shiftKey?: boolean
  value?: string
  nth?: number
}

const HTML = "http://www.w3.org/1999/xhtml"

export function live(tell: (changes: LiveChange[]) => void) {
  const ids = new Map<PageNode, number>()
  const nodes = new Map<number, PageNode>()
  const idOf = (node: PageNode) => {
    const known = ids.get(node)
    if (known !== undefined) return known
    const id = ids.size
    ids.set(node, id)
    nodes.set(id, node)
    return id
  }
  // The app knows this one as 0.
  idOf(page.body)

  const copy = (node: PageNode): Copy => {
    const id = idOf(node)
    if (!(node instanceof PageElement))
      return { id, text: node.nodeType === 3 ? (node.nodeValue ?? "") : "" }
    return {
      id,
      tag: node.localName,
      ...(node.namespaceURI !== HTML && { ns: node.namespaceURI }),
      attrs: node.attributes.map((a) => [a.name, a.value]),
      ...(node instanceof PageField && {
        value: node.value,
        checked: node.checked,
      }),
      kids: node.childNodes.map(copy),
    }
  }

  let waiting: LiveChange[] = []
  const send = (...changes: LiveChange[]) => {
    if (!waiting.length)
      queueMicrotask(() => {
        tell(waiting)
        waiting = []
      })
    waiting.push(...changes)
  }
  const pass = (change: Change) => {
    switch (change.is) {
      case "in":
        return send({
          put: copy(change.node),
          into: idOf(change.parent),
          before: change.before && idOf(change.before),
        })
      case "out":
        return send({ drop: idOf(change.node) })
      case "text":
        return send({ text: idOf(change.node), is: change.node.data })
      case "attr":
        return send({
          attr: idOf(change.node),
          name: change.name,
          is: change.node.getAttribute(change.name),
        })
      case "prop": {
        const field = change.node as PageField
        return send(
          change.name === "value"
            ? { value: idOf(field), is: field.value }
            : { checked: idOf(field), is: field.checked }
        )
      }
      case "focus":
        return send({ focus: change.node && idOf(change.node) })
    }
  }
  stage.onChange((change) => {
    // Nothing the learner put outside the body is on the copy.
    const at = change.is === "out" ? change.parent : change.node
    if (!at || page.body.contains(at)) pass(change)
  })

  return (event: LiveEvent) => {
    const node = nodes.get(event.id)
    if (!(node instanceof PageElement) || !node.isConnected) return
    const { type, key, shiftKey } = event
    if (type === "click") clickOn(node)
    else if (type === "focus") node.focus()
    else if (type === "blur") node.blur()
    else if (type === "submit") node.requestSubmit()
    else if (type === "input" && node instanceof PageField) {
      setField(node, event.value ?? "")
      void host
        .settle()
        .then(() =>
          send({ typed: event.id, nth: event.nth ?? 0, is: node.value })
        )
    } else {
      const init = { bubbles: true, cancelable: true, key, shiftKey, code: key }
      node.dispatchEvent(new PageEvent(type, init))
    }
  }
}
