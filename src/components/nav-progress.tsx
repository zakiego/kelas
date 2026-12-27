import { useRouterState } from "@tanstack/react-router"

// A thin line at the top while a page is still loading. It only shows after
// 100 ms, so page changes that are ready right away never flash it.
export function NavProgress() {
  const waiting = useRouterState({ select: (s) => s.status === "pending" })
  if (!waiting) return null
  return (
    <div
      aria-hidden="true"
      data-nav-pending
      className="pointer-events-none fixed inset-x-0 top-[env(safe-area-inset-top)] z-50 h-0.5 origin-left animate-waiting bg-ok"
    />
  )
}
