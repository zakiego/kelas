import {
  useEffect,
  useRef,
  type ChangeEvent,
  type KeyboardEvent,
  type RefObject,
} from "react"
import { python } from "@/lib/python"

type Options = {
  on: boolean
  field: RefObject<HTMLTextAreaElement | null>
  before?: string
}

// Enter, Tab and Backspace in Python, where the spaces at the start of a line mean
// something. It listens to what goes into the field instead of to keys, because a
// phone keyboard doesn't say which key it was.
export function usePythonKeys({ on, field, before }: Options) {
  // The way typing does it, so Undo works.
  const put = (from: number, to: number, text: string) => {
    const el = field.current!
    el.setSelectionRange(from, to)
    if (text) document.execCommand("insertText", false, text)
    else document.execCommand("delete")
  }

  const shift = (by: 1 | -1) => {
    const el = field.current
    if (!el) return false
    const { value, selectionStart: from, selectionEnd: to } = el
    const edit = python()!.shiftLines(value, from, to, by)
    if (!edit) return false
    put(edit.from, edit.to, edit.text)
    el.setSelectionRange(...edit.caret)
    return true
  }

  // An empty editor below a line that ends with a colon starts where any editor would
  // have put the caret.
  const pad = () => {
    const el = field.current
    const n = before ? python()!.indentAfter(before) : 0
    if (el && !el.value && n) put(0, 0, " ".repeat(n))
  }

  useEffect(() => {
    const el = field.current
    if (!on || !el) return
    const onBefore = (e: InputEvent) => {
      if (!e.cancelable || e.isComposing) return
      const { value, selectionStart: from, selectionEnd: to } = el
      if (e.inputType === "insertLineBreak") {
        const edit = python()!.openLine(value, from, to)
        e.preventDefault()
        put(edit.from, edit.to, edit.text)
      } else if (e.inputType === "deleteContentBackward" && from === to) {
        const n = python()!.backspace(value, from)
        if (n < 2) return
        e.preventDefault()
        put(from - n, from, "")
      }
    }
    // Tapped before the page was ready.
    if (document.activeElement === el) pad()
    el.addEventListener("beforeinput", onBefore)
    return () => el.removeEventListener("beforeinput", onBefore)
  }, [on])

  const held = useRef("")

  return {
    shift,
    onTab: (e: KeyboardEvent) => {
      if (e.key !== "Tab" || e.metaKey || e.ctrlKey || e.altKey) return
      // With nothing to move back, Shift+Tab leaves the field like anywhere else.
      if (shift(e.shiftKey ? -1 : 1) || !e.shiftKey) e.preventDefault()
    },
    // Pasted code can have tabs, or the wide spaces of a web page.
    tidy: (e: ChangeEvent<HTMLTextAreaElement>) => {
      if (!on) return
      const el = e.target
      const clean = (s: string) =>
        s.replace(/\t/g, "    ").replace(/\u00a0/g, " ")
      const { value } = el
      if (clean(value) !== value) {
        const caret = clean(value.slice(0, el.selectionStart)).length
        el.value = clean(value)
        el.setSelectionRange(caret, caret)
      }
      // Everything was deleted, so the next line starts at the right place again.
      const emptied = !el.value && !!held.current.trim()
      held.current = el.value
      if (emptied) queueMicrotask(pad)
    },
    fieldProps: on
      ? {
          onFocus: () => {
            held.current = field.current?.value ?? ""
            pad()
          },
        }
      : {},
  }
}
