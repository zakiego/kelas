import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react"
import { EASE, reduceMotion } from "@/lib/motion"

type Options<TSpot> = {
  // Which spot is under this point of the screen, or null for nowhere.
  spotAt: (x: number, y: number, id: number) => TSpot | null
  // A list that can be longer than the screen. The page scrolls along when something is
  // held near an edge of the screen and there's more of the list that way.
  scrollIn?: () => HTMLElement | null
  // Never called for nowhere: the thing goes back to where it was.
  onDrop: (id: number, spot: TSpot) => void
}

type Press = {
  id: number
  el: HTMLElement
  pointer: number
  mouse: boolean
  // On a touch screen, anything outside the grip has to leave room for scrolling.
  grip: boolean
  // Where it was pressed, on the page and not on the screen, so a page that scrolls
  // halfway through keeps the thing under the pointer.
  x: number
  y: number
  // The pointer now, on the screen.
  at: { x: number; y: number }
  moving: boolean
  // Picked up by holding still, and let go again without going anywhere.
  still: boolean
  hold?: ReturnType<typeof setTimeout>
}

const MOUSE_SLOP = 4
const TOUCH_SLOP = 8
const HOLD_MS = 220
const LAND_MS = 250
// How close to the top, and to the bar at the bottom, the page starts to scroll.
const EDGE = { top: 80, bottom: 130, most: 11 }

// Picks things up with a mouse, a finger or a pen and drops them on a spot. It only
// adds a way: pressing and the keyboard are the caller's own buttons.
//
// A finger that goes up or down on a card is scrolling. So on a touch screen a drag
// starts from the grip (`data-grip`), sideways, or after holding still for a moment.
// The thing needs `touch-action: pan-y`, and its grip `none`.
export function useDrag<TSpot>(options: Options<TSpot>) {
  const latest = useRef(options)
  useLayoutEffect(() => {
    latest.current = options
  })
  const [drag, setDrag] = useState<{ id: number; over: TSpot | null }>()
  const press = useRef<Press>(null)
  // The click that comes after a drag isn't a press.
  const dragged = useRef(false)
  // What was just dropped, and where on the screen it was let go.
  const landing = useRef<{ el: HTMLElement; from: DOMRect }>(null)

  // Slides it from under the pointer to its place, also when that's where it was.
  useLayoutEffect(() => {
    const land = landing.current
    if (!land || drag) return
    landing.current = null
    const { el, from } = land
    el.style.transform = ""
    // A slide of its own would start from the old place.
    el.getAnimations().forEach((a) => a.cancel())
    if (reduceMotion()) return
    const to = el.getBoundingClientRect()
    el.animate(
      [
        {
          transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)`,
          zIndex: 20,
        },
        { transform: "none", zIndex: 20 },
      ],
      { duration: LAND_MS, easing: EASE }
    )
  }, [drag])

  const follow = useCallback(() => {
    const p = press.current
    if (!p?.moving) return
    const dx = p.at.x + window.scrollX - p.x
    const dy = p.at.y + window.scrollY - p.y
    p.el.style.transform = `translate(${dx}px, ${dy}px)`
    const over = latest.current.spotAt(p.at.x, p.at.y, p.id)
    setDrag((was) =>
      was?.id === p.id && was.over === over ? was : { id: p.id, over }
    )
  }, [])

  const scroll = useCallback(() => {
    const p = press.current
    const list = latest.current.scrollIn?.()?.getBoundingClientRect()
    if (!p?.moving || !list) return
    const up = EDGE.top - p.at.y
    const down = p.at.y - (window.innerHeight - EDGE.bottom)
    if (up > 0 && list.top < EDGE.top)
      window.scrollBy(0, -Math.min(up / 5, EDGE.most))
    if (down > 0 && list.bottom > window.innerHeight - EDGE.bottom)
      window.scrollBy(0, Math.min(down / 5, EDGE.most))
    requestAnimationFrame(scroll)
  }, [])

  const start = useCallback(() => {
    const p = press.current
    if (!p || p.moving) return
    clearTimeout(p.hold)
    p.moving = true
    // Caught while it was still sliding: go on from its real place.
    p.el.getAnimations().forEach((a) => a.cancel())
    try {
      p.el.setPointerCapture(p.pointer)
    } catch {}
    follow()
    if (latest.current.scrollIn) scroll()
  }, [follow, scroll])

  const end = useCallback((drop: boolean) => {
    const p = press.current
    if (!p) return
    clearTimeout(p.hold)
    press.current = null
    if (!p.moving) return
    dragged.current = !p.still
    const spot =
      drop && !p.still ? latest.current.spotAt(p.at.x, p.at.y, p.id) : null
    landing.current = { el: p.el, from: p.el.getBoundingClientRect() }
    setDrag(undefined)
    if (spot !== null) latest.current.onDrop(p.id, spot)
  }, [])

  useEffect(() => {
    const mine = (e: PointerEvent) =>
      press.current?.pointer === e.pointerId ? press.current : null
    const onMove = (e: PointerEvent) => {
      const p = mine(e)
      if (!p) return
      p.at = { x: e.clientX, y: e.clientY }
      const dx = Math.abs(e.clientX + window.scrollX - p.x)
      const dy = Math.abs(e.clientY + window.scrollY - p.y)
      if (Math.hypot(dx, dy) >= MOUSE_SLOP) p.still = false
      if (p.moving) return follow()
      if (p.mouse || p.grip) {
        if (Math.hypot(dx, dy) >= MOUSE_SLOP) start()
      } else if (dx >= TOUCH_SLOP && dx > dy) start()
      else if (dy >= TOUCH_SLOP) end(false)
    }
    const onUp = (e: PointerEvent) => mine(e) && end(true)
    const onCancel = (e: PointerEvent) => mine(e) && end(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !press.current?.moving) return
      // Used up here, so it doesn't also close the tutor.
      e.preventDefault()
      e.stopPropagation()
      end(false)
    }
    // While something is dragged the page stays where it is. This has to be there
    // before the finger is, or Safari doesn't listen to it.
    const onTouch = (e: TouchEvent) => {
      if (press.current?.moving && e.cancelable) e.preventDefault()
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onCancel)
    window.addEventListener("scroll", follow, { passive: true })
    window.addEventListener("keydown", onKey, true)
    window.addEventListener("touchmove", onTouch, { passive: false })
    return () => {
      clearTimeout(press.current?.hold)
      press.current = null
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onCancel)
      window.removeEventListener("scroll", follow)
      window.removeEventListener("keydown", onKey, true)
      window.removeEventListener("touchmove", onTouch)
    }
  }, [follow, start, end])

  // Goes on the thing itself.
  const grab = (id: number) => ({
    onPointerDown: (e: ReactPointerEvent<HTMLElement>) => {
      // One at a time: a second finger would make it jump.
      if (e.button !== 0 || press.current) return
      dragged.current = false
      const mouse = e.pointerType === "mouse"
      const grip = !!(e.target as Element).closest("[data-grip]")
      press.current = {
        id,
        el: e.currentTarget,
        pointer: e.pointerId,
        mouse,
        grip,
        x: e.clientX + window.scrollX,
        y: e.clientY + window.scrollY,
        at: { x: e.clientX, y: e.clientY },
        moving: false,
        still: true,
        hold: mouse || grip ? undefined : setTimeout(start, HOLD_MS),
      }
    },
    onClickCapture: (e: MouseEvent) => {
      // A click from the keyboard has no count.
      if (!dragged.current || e.detail === 0) return
      dragged.current = false
      e.stopPropagation()
      e.preventDefault()
    },
    // Holding a card on Android would open a menu.
    onContextMenu: (e: MouseEvent) => {
      if (press.current && !press.current.mouse) e.preventDefault()
    },
  })

  return { drag, grab }
}
