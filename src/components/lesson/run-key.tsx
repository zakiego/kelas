import { useEffect, useRef, useState, type ReactElement } from "react"
import { Kbd } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { isMac } from "./tutor/lesson-tutor"

// ⌘Enter on a Mac and Ctrl+Enter elsewhere, from anywhere on the step. A window or a
// menu on top of the lesson keeps its own keys.
export function useRunKey(onPress: (e: KeyboardEvent) => void) {
  const press = useRef(onPress)
  useEffect(() => {
    press.current = onPress
  })
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" || !(e.metaKey || e.ctrlKey)) return
      if (e.shiftKey || e.altKey || e.isComposing || e.keyCode === 229) return
      if ((e.target as Element).closest("[role=dialog], [role=menu]")) return
      // Also when nothing runs, because Ctrl+Enter would add a line.
      e.preventDefault()
      if (!e.repeat) press.current(e)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])
}

// Shows the keys on the button they press, while `on`.
export function RunKeyTip({
  on = true,
  children,
}: {
  on?: boolean
  children: ReactElement
}) {
  // The server can't know, so the label is right once the page is ready.
  const [mac, setMac] = useState(true)
  useEffect(() => setMac(isMac()), [])
  return (
    <Tooltip>
      <TooltipTrigger
        render={children}
        aria-keyshortcuts={
          on ? (mac ? "Meta+Enter" : "Control+Enter") : undefined
        }
      />
      {on && (
        <TooltipContent className="px-1.5 pointer-coarse:hidden">
          <Kbd>{mac ? "⌘ Enter" : "Ctrl Enter"}</Kbd>
        </TooltipContent>
      )}
    </Tooltip>
  )
}
