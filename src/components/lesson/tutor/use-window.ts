import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type RefObject,
} from "react"

export const CORNERS = [
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right",
] as const
export const SIZES = ["s", "m", "l"] as const

export type Corner = (typeof CORNERS)[number]
export type Size = (typeof SIZES)[number]
// Which edges a resize moves: "n", "se" and so on.
export type Edge = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw"

type Box = { x: number; y: number; w: number; h: number }
// Kept as the distance to the nearest edges, so a window left in a corner stays in
// that corner when the browser changes size.
type Spot = { right: boolean; bottom: boolean; x: number; y: number }
// Everything saved is in rem, like the rest of the app. A part the learner never
// changed is left out, so a window that was only made wider still grows with the chat.
type Place = { spot?: Corner | Spot; size?: Size | { w?: number; h?: number } }

const PRESETS: Record<Size, { w: number; h: number }> = {
  s: { w: 18, h: 18 },
  m: { w: 22, h: 24 },
  l: { w: 28, h: 32 },
}
// How tall the default size is before the first message, so it hides less of the
// lesson, and what a quote adds to that.
const EMPTY = 16
const QUOTE = 5
// The default size next to the code, where the task is above the window.
const BESIDE = 20
const MIN = { w: 17, h: 15 }
// The least space between the window and the edges of the screen, in pixels.
const EDGE = 8
// Clears the lesson's header and its Continue bar, in rem.
const GAP = 0.75
const HEADER = 4

// The least a phone's card needs to show some of the chat.
const CARD = 13
// How far the pointer goes before a press on the header counts as a drag.
const SLOP = 3

const KEY = "kelas:tutor-window"
const PHONE = "(max-width: 639px)"

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(n, max))
const rem = () =>
  parseFloat(getComputedStyle(document.documentElement).fontSize)
const bar = () => document.querySelector<HTMLElement>("[data-lesson-bar]")

// The tutor only renders after the browser took over, so there's no server HTML
// this could disagree with.
function load(): Place {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}")
    const place: Place = {}
    const { spot, size } = raw ?? {}
    if (CORNERS.includes(spot)) place.spot = spot
    else if (Number.isFinite(spot?.x) && Number.isFinite(spot?.y))
      place.spot = {
        right: !!spot.right,
        bottom: !!spot.bottom,
        x: spot.x,
        y: spot.y,
      }
    if (SIZES.includes(size)) place.size = size
    else if (size && typeof size === "object")
      place.size = {
        w: Number.isFinite(size.w) ? Math.max(size.w, MIN.w) : undefined,
        h: Number.isFinite(size.h) ? Math.max(size.h, MIN.h) : undefined,
      }
    return place
  } catch {
    return {}
  }
}

// What the learner can see. With the phone keyboard up that's less than the window.
function screen(keyboard: boolean): Box {
  const view = keyboard ? window.visualViewport : null
  return view
    ? { x: view.offsetLeft, y: view.offsetTop, w: view.width, h: view.height }
    : {
        x: 0,
        y: 0,
        w: document.documentElement.clientWidth,
        h: window.innerHeight,
      }
}

function fit(box: Box, area: Box): Box {
  const w = Math.min(box.w, area.w - EDGE * 2)
  const h = Math.min(box.h, area.h - EDGE * 2)
  return {
    w,
    h,
    x: clamp(box.x, area.x + EDGE, area.x + area.w - EDGE - w),
    y: clamp(box.y, area.y + EDGE, area.y + area.h - EDGE - h),
  }
}

// On a phone it's a card over the Continue bar, as wide as the screen allows. It
// takes at most 80% of the room, so part of the lesson shows. On a very short screen
// it covers the bar too, because the chat wouldn't fit otherwise.
function cardBox(area: Box, unit: number, tall: number): Box {
  const all = area.h - EDGE * 2
  const over = all - (bar()?.offsetHeight ?? 0)
  const room = over < CARD * unit ? all : over
  const h = Math.min(tall * unit, Math.max(room * 0.8, CARD * unit), room)
  return {
    x: area.x + EDGE,
    y: area.y + EDGE + room - h,
    w: area.w - EDGE * 2,
    h,
  }
}

function windowBox(
  { spot, size = "m" }: Place,
  area: Box,
  unit: number,
  tall: number,
  first: Corner
): Box {
  const { w, h } =
    typeof size === "object"
      ? { w: size.w ?? PRESETS.m.w, h: size.h ?? tall }
      : size === "m"
        ? { w: PRESETS.m.w, h: tall }
        : PRESETS[size]
  const gap = GAP * unit
  const top = HEADER * unit
  const under = (bar()?.offsetHeight ?? 0) + gap
  // Leaves the header and the Continue bar clear while there's room for that. Only a
  // height the learner pulled themselves, away from a corner, goes over them.
  const room = Math.max(area.h - top - under, MIN.h * unit)
  const free = typeof spot === "object"
  const pulled = typeof size === "object" && size.h !== undefined
  const box = {
    x: 0,
    y: 0,
    w: w * unit,
    h: free && pulled ? h * unit : Math.min(h * unit, room),
  }
  const fitted = fit(box, area)
  if (free) {
    const x = spot.x * unit
    const y = spot.y * unit
    return fit(
      {
        ...fitted,
        x: area.x + (spot.right ? area.w - x - fitted.w : x),
        y: area.y + (spot.bottom ? area.h - y - fitted.h : y),
      },
      area
    )
  }
  const corner = spot ?? first
  return fit(
    {
      ...fitted,
      x: area.x + (corner.endsWith("left") ? gap : area.w - gap - fitted.w),
      y: area.y + (corner.startsWith("top") ? top : area.h - under - fitted.h),
    },
    area
  )
}

// Where the window opens until the learner moves it. When the code sits beside the
// task its result is at the bottom right, so then the window goes on the other side.
const beside = () => {
  const main = document.querySelector("main")
  return !!main && getComputedStyle(main).display === "grid"
}

// Where a box is now, in the form that gets saved.
function spotOf(box: Box, area: Box, unit: number): Spot {
  const right = area.w - box.x - box.w
  const bottom = area.h - box.y - box.h
  return {
    right: right < box.x,
    bottom: bottom < box.y,
    x: Math.min(right, box.x) / unit,
    y: Math.min(bottom, box.y) / unit,
  }
}

// Moves, sizes and remembers the tutor's window. While the pointer is down it writes
// straight to the element, so a long chat isn't rendered again on every move.
export function useWindow(
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  { step, empty, quoted }: { step: number; empty: boolean; quoted: boolean }
) {
  const [place, setPlace] = useState(load)
  const phone = usePhone()
  const live = useRef<Box | null>(null)
  const held = useRef(false)
  const split = useRef(false)

  const write = useCallback(
    (box: Box) => {
      const el = ref.current
      if (!el) return
      live.current = box
      // Whole pixels keep the text sharp.
      el.style.translate = `${Math.round(box.x)}px ${Math.round(box.y)}px`
      el.style.width = `${Math.round(box.w)}px`
      el.style.height = `${Math.round(box.h)}px`
      // Opens and closes from the edge it's nearest to.
      const middle = box.y + box.h / 2
      el.style.transformOrigin = middle < innerHeight / 2 ? "top" : "bottom"
    },
    [ref]
  )

  const save = (next: Place) => {
    setPlace(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {}
  }

  // Picked once per step, so it doesn't change sides while the learner reads.
  useLayoutEffect(() => {
    if (open) split.current = beside()
  }, [open, step])

  useLayoutEffect(() => {
    if (!open) return
    const put = () => {
      if (held.current) return
      // Pinch zoom also shrinks the visible part, but that's for looking closer.
      const zoomed = (window.visualViewport?.scale ?? 1) > 1.01
      if (zoomed && live.current) return
      // The keyboard only pushes the window up when it's typing in the window.
      const typing = !!ref.current?.contains(document.activeElement)
      const area = screen(typing && !zoomed)
      const unit = rem()
      const full = empty ? EMPTY + (quoted ? QUOTE : 0) : PRESETS.m.h
      const tall = split.current ? Math.min(full, BESIDE) : full
      write(
        phone
          ? cardBox(area, unit, full)
          : windowBox(
              place,
              area,
              unit,
              tall,
              split.current ? "bottom-left" : "bottom-right"
            )
      )
    }
    put()
    let frame = 0
    const later = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(put)
    }
    const view = window.visualViewport
    window.addEventListener("resize", later)
    view?.addEventListener("resize", later)
    view?.addEventListener("scroll", later)
    document.addEventListener("focusin", later)
    document.addEventListener("focusout", later)
    // The Continue bar steps aside while a phone keyboard is up.
    const sizes = new ResizeObserver(later)
    const footer = bar()
    if (footer) sizes.observe(footer)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", later)
      view?.removeEventListener("resize", later)
      view?.removeEventListener("scroll", later)
      document.removeEventListener("focusin", later)
      document.removeEventListener("focusout", later)
      sizes.disconnect()
    }
  }, [open, step, empty, quoted, phone, place, ref, write])

  // Follows one pointer from here until it lifts. Without an edge the window moves.
  const grab = (e: PointerEvent<HTMLElement>, edge?: Edge) => {
    const from = live.current
    // Ctrl and a click is a right click on a Mac.
    if (phone || held.current || !from || e.button !== 0 || e.ctrlKey) return
    // Keeps the drag from selecting text or taking the focus off the lesson.
    e.preventDefault()
    const target = e.currentTarget
    const { pointerId, clientX, clientY } = e
    const area = screen(false)
    const unit = rem()
    held.current = true
    target.setPointerCapture(pointerId)

    let moved = false
    const move = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== pointerId) return
      // The button came up where the browser didn't say so, like over a system menu.
      if (ev.buttons === 0) return target.releasePointerCapture(pointerId)
      const dx = ev.clientX - clientX
      const dy = ev.clientY - clientY
      if (!moved && Math.hypot(dx, dy) < SLOP) return
      moved = true
      write(
        edge
          ? stretch(from, edge, dx, dy, area, unit)
          : fit({ ...from, x: from.x + dx, y: from.y + dy }, area)
      )
    }
    const end = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== pointerId) return
      target.removeEventListener("pointermove", move)
      target.removeEventListener("lostpointercapture", end)
      held.current = false
      const box = live.current
      if (!box || !moved) return
      const spot = spotOf(box, area, unit)
      if (!edge) return save({ ...place, spot })
      const { size = "m" } = place
      const was =
        typeof size === "object" ? size : size === "m" ? {} : PRESETS[size]
      save({
        spot,
        size: {
          w: /[ew]/.test(edge) ? box.w / unit : was.w,
          // What was on screen, when that was less than the saved height.
          h: /[ns]/.test(edge)
            ? box.h / unit
            : was.h && Math.min(was.h, from.h / unit),
        },
      })
    }
    target.addEventListener("pointermove", move)
    // Also fires after pointerup and pointercancel.
    target.addEventListener("lostpointercapture", end)
  }

  return {
    phone,
    grab,
    corner: typeof place.spot === "string" ? place.spot : undefined,
    size: typeof place.size === "object" ? undefined : (place.size ?? "m"),
    setCorner: (spot: Corner) => save({ ...place, spot }),
    setSize: (size: Size) => save({ ...place, size }),
  }
}

// Moves the pulled edges and leaves the others where they are.
function stretch(
  from: Box,
  edge: Edge,
  dx: number,
  dy: number,
  area: Box,
  unit: number
): Box {
  const box = { ...from }
  const minW = Math.min(MIN.w * unit, from.w)
  const minH = Math.min(MIN.h * unit, from.h)
  if (edge.includes("e"))
    box.w = clamp(from.w + dx, minW, area.x + area.w - EDGE - from.x)
  if (edge.includes("s"))
    box.h = clamp(from.h + dy, minH, area.y + area.h - EDGE - from.y)
  if (edge.includes("w")) {
    box.w = clamp(from.w - dx, minW, from.x + from.w - area.x - EDGE)
    box.x = from.x + from.w - box.w
  }
  if (edge.includes("n")) {
    box.h = clamp(from.h - dy, minH, from.y + from.h - area.y - EDGE)
    box.y = from.y + from.h - box.h
  }
  return box
}

// Below the sm breakpoint the tutor is a card that can't be moved.
export function usePhone() {
  const [phone, setPhone] = useState(
    () => typeof window !== "undefined" && matchMedia(PHONE).matches
  )

  useEffect(() => {
    const query = matchMedia(PHONE)
    const update = () => setPhone(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  return phone
}
