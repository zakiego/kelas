import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"

export const EASE = "cubic-bezier(.23, 1, .32, 1)"

export const reduceMotion = () =>
  typeof matchMedia !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches

// FLIP for every [data-flip] element under `ref`. Call `snapshot()` right before
// the state change: on the next render each element that moved slides from where
// it was to where it is now.
export function useFlip<T extends HTMLElement>(ms = 560) {
  const ref = useRef<T>(null)
  const rects = useRef<Map<string, DOMRect> | null>(null)
  const [tick, setTick] = useState(0)

  const snapshot = useCallback(() => {
    const root = ref.current
    if (!root) return
    const map = new Map<string, DOMRect>()
    root.querySelectorAll<HTMLElement>("[data-flip]").forEach((el) => {
      map.set(el.dataset.flip!, el.getBoundingClientRect())
    })
    rects.current = map
    setTick((t) => t + 1)
  }, [])

  useLayoutEffect(() => {
    const was = rects.current
    const root = ref.current
    rects.current = null
    if (!was || !root || reduceMotion()) return
    root.querySelectorAll<HTMLElement>("[data-flip]").forEach((el) => {
      const from = was.get(el.dataset.flip!)
      if (!from) return
      // Drop a slide still in flight, so `now` is the real layout position.
      el.getAnimations().forEach((an) => an.cancel())
      const now = el.getBoundingClientRect()
      const dx = from.left - now.left
      const dy = from.top - now.top
      if (Math.abs(dx) + Math.abs(dy) < 1) return
      el.animate(
        [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }],
        { duration: ms, easing: EASE }
      )
    })
  }, [tick, ms])

  return { ref, snapshot }
}

const HEX = "0123456789abcdef"

// Random characters that settle into `text` from left to right.
export function useScramble(text: string, run = true) {
  const [shown, setShown] = useState(text)

  useLayoutEffect(() => {
    if (!run || reduceMotion()) {
      setShown(text)
      return
    }
    const frames = 14
    let f = 0
    const draw = () => {
      const settled = Math.floor((f / frames) * text.length)
      let rest = ""
      for (let i = settled; i < text.length; i++)
        rest += HEX[Math.floor(Math.random() * 16)]
      setShown(text.slice(0, settled) + rest)
    }
    draw()
    const id = setInterval(() => {
      f++
      draw()
      if (f >= frames) clearInterval(id)
    }, 40)
    return () => clearInterval(id)
  }, [text, run])

  return shown
}

// Counts up from 0 to `to` with an ease-out.
export function useCountUp(to: number, ms = 700) {
  const [n, setN] = useState(0)

  useEffect(() => {
    if (reduceMotion()) {
      setN(to)
      return
    }
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms)
      setN(Math.round(to * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, ms])

  return n
}
