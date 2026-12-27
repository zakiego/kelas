import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
} from "react"
import { Kbd } from "@/components/ui/kbd"
import { useUi } from "@/i18n"
import type { GivenTable } from "@/lessons/types"
import { suggest } from "@/lib/suggest"
import { cn } from "@/lib/utils"

type Options = {
  field: RefObject<HTMLTextAreaElement | null>
  // The colored text behind the field. It's what the learner sees, so places on
  // screen are measured there, whatever size the field itself is laid out at.
  text: RefObject<HTMLElement | null>
  value: string
  before?: string
  after?: string
  lang?: string
  other?: string
  tables?: readonly GivenTable[]
}

const GAP = 6
const EDGE = 8

// Names for the word being typed, next to the line it's on. Nothing is picked until
// the learner taps one, presses Tab, or moves into the list with the arrow keys, so
// Enter on its own always makes a new line.
export function useSuggestions(options: Options) {
  const { field, text, value, before, after, lang, other, tables } = options
  const t = useUi().editor
  const id = useId()
  const box = useRef<HTMLDivElement>(null)
  // Where the learner last typed. The list is only for that exact text.
  const [spot, setSpot] = useState<{
    src: string
    caret: number
    touch: boolean
  } | null>(null)
  const [active, setActive] = useState(-1)
  const muted = useRef(false)

  const found = useMemo(() => {
    if (!spot || spot.src !== value) return null
    try {
      return suggest({
        src: value,
        caret: spot.caret,
        before,
        after,
        lang,
        other,
        tables,
      })
    } catch {
      // Half-written code comes in every shape. Typing goes on without a list.
      return null
    }
  }, [spot, value, before, after, lang, other, tables])
  const open = !!found
  const touch = !!spot?.touch
  const count = found?.names.length

  const close = () => setSpot(null)
  // For changes to the text that aren't typing.
  const quietly = (change: () => void) => {
    muted.current = true
    change()
    muted.current = false
    close()
  }

  const pick = (name: string) => {
    const el = field.current
    if (!el || !found) return
    quietly(() => {
      el.focus({ preventScroll: true })
      // Moving the selection also ends a word the phone keyboard is still composing.
      el.setSelectionRange(found.from, found.to)
      // The way typing does it, so Undo works and the caret lands after the name.
      document.execCommand("insertText", false, name)
    })
  }

  const onType = (inputType: string) => {
    const el = field.current
    setActive(-1)
    const writes = /^insert(?:Composition|Replacement)?Text$/.test(inputType)
    const erases = inputType.startsWith("deleteContent") && !!spot
    if (!el || muted.current || !(writes || erases)) return close()
    // Safari before 17 can't show it above the rest of the page.
    if (!("showPopover" in el)) return
    setSpot({
      src: el.value,
      caret: el.selectionStart,
      touch: matchMedia("(pointer: coarse)").matches,
    })
  }

  // True when the key was for the list.
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (!found || e.nativeEvent.isComposing || e.keyCode === 229) return false
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return false
    const { names } = found
    if (e.key === "ArrowDown") setActive(Math.min(active + 1, names.length - 1))
    // From the first name, Up goes back to the code.
    else if (e.key === "ArrowUp" && active >= 0) setActive(active - 1)
    else if (e.key === "Tab") pick(names[Math.max(active, 0)])
    else if (e.key === "Enter" && active >= 0) pick(names[active])
    else if (e.key === "Escape") close()
    else return false
    e.preventDefault()
    e.stopPropagation()
    return true
  }

  useLayoutEffect(() => {
    const list = box.current
    if (!list || !found) return
    list.showPopover()
    list.scrollTo(0, 0)

    const place = () => {
      const word = charBox(text.current, Math.min(found.from, found.to - 1))
      const last = charBox(text.current, found.to - 1)
      // The part of the code that's in sight. Long code scrolls inside its frame.
      const frame = field.current
        ?.closest("[data-code-scroll]")
        ?.getBoundingClientRect()
      if (!word || !last || !frame) return
      // What the keyboard leaves of the screen.
      const view = window.visualViewport
      const top = view?.offsetTop ?? 0
      const bottom = top + (view?.height ?? window.innerHeight)
      const left = view?.offsetLeft ?? 0
      const right = left + (view?.width ?? window.innerWidth)

      const min = Math.max(frame.left, left) + EDGE
      const max = Math.min(frame.right, right) - EDGE
      list.style.maxWidth = `${Math.max(max - min, 0)}px`
      const { offsetWidth: width, offsetHeight: height } = list
      // A row of names stays at the left edge, so it doesn't jump while typing.
      const x = touch ? min : Math.max(min, Math.min(word.left, max - width))
      const under = last.bottom + GAP
      const over = last.top - GAP - height
      const fits = under + height <= bottom - EDGE || over < top
      const y = fits ? under : over
      list.style.left = `${x + window.scrollX}px`
      list.style.top = `${y + window.scrollY}px`
      const shown =
        last.bottom > Math.max(top, frame.top) &&
        last.top < Math.min(bottom, frame.bottom)
      list.style.visibility = shown ? "" : "hidden"
    }
    place()

    let frame = 0
    const again = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(place)
    }
    const outside = (e: MouseEvent) => {
      const at = e.target as Node
      if (at !== field.current && !list.contains(at)) setSpot(null)
    }
    window.addEventListener("scroll", again, true)
    window.addEventListener("resize", again)
    window.visualViewport?.addEventListener("scroll", again)
    window.visualViewport?.addEventListener("resize", again)
    document.addEventListener("click", outside, true)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", again, true)
      window.removeEventListener("resize", again)
      window.visualViewport?.removeEventListener("scroll", again)
      window.visualViewport?.removeEventListener("resize", again)
      document.removeEventListener("click", outside, true)
    }
  }, [found, touch, field, text])

  useEffect(() => {
    if (active >= 0)
      box.current?.children[active]?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      })
  }, [active])

  return {
    close,
    quietly,
    onType,
    onKeyDown,
    // A text box can't have the combobox role when it holds many lines, so it says
    // the same with these.
    fieldProps: {
      "aria-autocomplete": "list",
      "aria-controls": open ? id : undefined,
      "aria-activedescendant":
        open && active >= 0 ? `${id}-${active}` : undefined,
      onBlur: close,
      onSelect: () => {
        const el = field.current
        if (spot && el?.selectionStart !== spot.caret) close()
      },
    } as const,
    list: (
      <>
        <Announcer
          text={count ? (touch ? t.suggested : t.suggestedKeys)(count) : ""}
        />
        {found && (
          <div
            ref={box}
            id={id}
            popover="manual"
            role="listbox"
            aria-label={t.suggestions}
            aria-orientation={touch ? "horizontal" : "vertical"}
            // Keeps the focus, and the keyboard, on the editor.
            onPointerDown={(e) => e.preventDefault()}
            onMouseDown={(e) => e.preventDefault()}
            className={cn(
              "absolute inset-auto m-0 [scrollbar-width:none] overscroll-contain rounded-lg bg-popover font-mono text-popover-foreground shadow-md ring-1 ring-foreground/10 select-none",
              touch
                ? "flex divide-x divide-foreground/10 overflow-x-auto overflow-y-hidden text-base"
                : "max-h-46 min-w-40 overflow-x-hidden overflow-y-auto p-1 text-[0.8438rem]"
            )}
          >
            {found.names.map((name, i) => (
              <div
                key={name}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === active}
                onClick={() => pick(name)}
                className={cn(
                  "flex cursor-default items-center",
                  touch
                    ? "h-11 min-w-11 shrink-0 justify-center px-3.5 active:bg-muted"
                    : "h-7 justify-between gap-4 rounded-md px-2 hover:bg-accent aria-selected:bg-accent"
                )}
              >
                {name}
                {!touch && i === Math.max(active, 0) && (
                  <Kbd aria-hidden="true">Tab</Kbd>
                )}
              </div>
            ))}
          </div>
        )}
      </>
    ),
  }
}

// Speaks after a pause in typing, not on every key.
function Announcer({ text }: { text: string }) {
  const [said, setSaid] = useState("")
  useEffect(() => {
    if (!text) return setSaid("")
    const timer = setTimeout(() => setSaid(text), 800)
    return () => clearTimeout(timer)
  }, [text])
  return (
    <p role="status" className="sr-only">
      {said}
    </p>
  )
}

// Where one character of the text is on screen.
function charBox(el: HTMLElement | null, i: number) {
  if (!el) return undefined
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  for (let node = walk.nextNode(); node; node = walk.nextNode()) {
    const { length } = node as Text
    if (i >= length) {
      i -= length
      continue
    }
    const range = document.createRange()
    range.setStart(node, i)
    range.setEnd(node, i + 1)
    return [...range.getClientRects()].at(-1)
  }
  return undefined
}
