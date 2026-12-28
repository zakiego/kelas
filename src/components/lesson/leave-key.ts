import { useRef, type KeyboardEvent } from "react"

// In a code field Tab writes something, so someone without a mouse could never get out.
// After Escape, the next Tab moves on like anywhere else.
export function useLeaveKey() {
  const free = useRef(false)
  // True when this Tab belongs to the browser.
  return (e: KeyboardEvent) => {
    if (e.key === "Shift") return false
    const leaves = e.key === "Tab" && free.current
    free.current = e.key === "Escape"
    return leaves
  }
}
