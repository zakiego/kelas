// Stands in for React and ui-sdk when a lesson runs a component. Nothing is drawn:
// it calls the learner's component, then presses and types on what came back, so a
// step can be checked by how the component behaves, however it was written.
export const UI_RUNTIME = `
const exports = {}
const React = {
  Fragment: "Fragment",
  createElement: (type, props, ...children) => ({ type, props: { ...props, children: children.length ? children.flat(Infinity) : [props?.children].flat(Infinity) } }),
}
const __states = []
let __at = 0
const useState = (init) => {
  const i = __at++
  if (!(i in __states)) __states[i] = typeof init === "function" ? init() : init
  return [__states[i], (v) => { __states[i] = typeof v === "function" ? v(__states[i]) : v }]
}
const require = (path) => path === "react"
  ? { __esModule: true, default: React, ...React, useState }
  : new Proxy({}, { get: (_, key) => key === "__esModule" ? true : key })
const __ui = (App) => {
  const own = {}
  const walk = (el) => {
    if (Array.isArray(el)) return el.flatMap(walk)
    if (!el || typeof el !== "object") return []
    if (typeof el.type === "function") return walk(el.type(el.props))
    return [el, ...walk(el.props.children)]
  }
  const get = (type) => {
    __at = 0
    const hit = walk(App()).find((e) => e.type === type)
    if (!hit) throw new Error("There is no " + type + " in what you return")
    return hit.props
  }
  const words = (node, skip) => {
    if (Array.isArray(node)) return node.map((n) => words(n, skip)).filter(Boolean).join(" ")
    if (typeof node === "string" || typeof node === "number") return String(node).trim()
    if (!node || typeof node !== "object" || skip(node.props)) return ""
    return node.type === "XIcon" ? skip.icon ?? "" : words(node.props.children, skip)
  }
  const shown = Object.assign((p) => /\\bsr-only\\b/.test(p.className ?? ""), { icon: "X icon" })
  const spoken = (p) => p["aria-hidden"] === true || p["aria-hidden"] === "true"
  const cls = (p, open) => String(typeof p.className === "function" ? p.className({ open }) : p.className ?? "").split(/\\s+/).filter(Boolean)
  const ui = {
    state: (i = 0) => { __at = 0; App(); return __states[i] },
    value: (type) => { const p = get(type); return "value" in p ? p.value : own[type] ?? p.defaultValue ?? "" },
    checked: (type) => { const p = get(type); return !!("checked" in p ? p.checked : own[type] ?? p.defaultChecked) },
    type: (type, text) => {
      const p = get(type)
      own[type] = text
      const event = { target: { value: text }, currentTarget: { value: text } }
      p.onValueChange?.(text, {})
      p.onChange?.(event)
      p.onInput?.(event)
    },
    click: (type) => {
      const p = get(type)
      const next = !ui.checked(type)
      own[type] = next
      p.onClick?.({ preventDefault() {} })
      p.onCheckedChange?.(next, {})
    },
    openChange: (open) => get("Dialog").onOpenChange?.(open, {}),
    // Whether a prop shows the component's first piece of state.
    follows: (type, prop) => get(type)[prop] === __states[0],
    has: (type) => { try { return !!get(type) } catch { return false } },
    text: (type) => words(get(type).children, shown),
    name: (type) => { const p = get(type); return String(p["aria-label"] ?? "").trim() || words(p.children, spoken) || p.title || "no name" },
    // The background a part ends up with while it's open or closed.
    background: (type, open) => {
      let plain = "none", matched
      for (const c of cls(get(type), open)) {
        const parts = c.replace(/^!|!$/g, "").split(/:(?![^[]*\\])/)
        const last = parts.pop().replace(/^!/, "")
        if (!last.startsWith("bg-")) continue
        if (!parts.length) plain = last
        else if (parts.every((v) => /^(?:data-open|data-\\[open\\]|\\[&\\[data-open\\]\\]|not-data-closed)$/.test(v) ? open : /^(?:data-closed|data-\\[closed\\]|\\[&\\[data-closed\\]\\]|not-data-open)$/.test(v) ? !open : false)) matched = last
      }
      return matched ?? plain
    },
  }
  return ui
}
`
