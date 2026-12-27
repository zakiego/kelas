import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react"
import { cn } from "@/lib/utils"

type Props = {
  // What the frame is, for a screen reader.
  title: string
  // The document inside, once it's there. It starts empty: put nodes in its body, with
  // `showPage` or `copyNodes` from src/lib/page-dom.ts when they come from somebody else.
  // It's called again if the browser loads the frame again.
  onReady: (doc: Document) => void
  // Added after the browser's own styles. It can change at any time.
  css?: string
  // How wide the page thinks the screen is. A wider one than there's room for is drawn
  // smaller. Without it, the page is as wide as the frame.
  width?: number
  // Safari only calls listeners that were added from outside when the frame may run
  // scripts. With this the frame may, and only its Content-Security-Policy stops them. So
  // it's for nodes the app made itself, never for markup somebody wrote.
  listens?: boolean
  // Needs a height, so nothing moves when the page arrives.
  className?: string
}

// Nothing loads, nothing runs, and no form or link leads out. The base sends every link
// to a new tab, and the sandbox has no permission to open one.
const SHELL = `<!doctype html>
<html><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'none'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'">
<base target="_blank">
<style>:where(html) { background: #fff; color-scheme: light }</style>
<style id="css"></style>
</head><body></body></html>`

// A page of its own inside a lesson. Scripts can't run in it and it can't load or reach
// anything, see README.md under "A page in a frame".
export function PageFrame({
  title,
  onReady,
  css = "",
  width,
  listens = false,
  className,
}: Props) {
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [room, setRoom] = useState<{ w: number; h: number }>()
  // Only in the browser, or it could load before anything listens for it.
  const [here, setHere] = useState(false)
  useEffect(() => setHere(true), [])

  useLayoutEffect(() => {
    const el = box.current!
    const measure = () => setRoom({ w: el.clientWidth, h: el.clientHeight })
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  useEffect(() => {
    const style = frame.current?.contentDocument?.getElementById("css")
    if (style && style.textContent !== css) style.textContent = css
  }, [css])

  const scale = width && room ? Math.min(1, room.w / width) : 1
  const size: CSSProperties =
    width && room
      ? {
          width,
          height: room.h / scale,
          transform: `translateX(${(room.w - width * scale) / 2}px) scale(${scale})`,
        }
      : { width: "100%", height: "100%" }

  return (
    <div
      ref={box}
      className={cn("relative overflow-hidden bg-white", className)}
    >
      {here && (
        <iframe
          ref={frame}
          title={title}
          sandbox={
            listens ? "allow-same-origin allow-scripts" : "allow-same-origin"
          }
          allow=""
          referrerPolicy="no-referrer"
          srcDoc={SHELL}
          onLoad={(e) => {
            const doc = e.currentTarget.contentDocument
            const style = doc?.getElementById("css")
            if (!doc || !style) return
            style.textContent = css
            onReady(doc)
          }}
          className="absolute top-0 left-0 origin-top-left border-0"
          style={size}
        />
      )}
    </div>
  )
}
