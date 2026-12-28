import type { MouseEvent, ReactNode } from "react"
import { Link, useRouter, type LinkProps } from "@tanstack/react-router"
import { ArrowLeftIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUi } from "@/i18n"
import { stepsUp } from "@/lib/way-up"

export type Up = Pick<LinkProps, "to" | "params">

// A link to the page above. Coming from there it goes back in the browser's history, so
// a long list is where they left it. From anywhere else it takes the place of the page
// they leave. Either way the browser's own button doesn't lead back down.
export function UpLink({
  to,
  children,
  ...props
}: { to: Up; children?: ReactNode } & Omit<
  React.ComponentProps<"a">,
  "href" | "children"
>) {
  const router = useRouter()
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const steps = stepsUp(router, new URL(e.currentTarget.href).pathname)
    if (!steps) return
    e.preventDefault()
    router.history.go(-steps)
  }
  return (
    <Link {...props} {...to} replace onClick={onClick}>
      {children}
    </Link>
  )
}

// The way back at the top of a page, the same on every page: an arrow and the name of
// the page above.
export function BackButton({ to, label }: { to: Up; label: string }) {
  const t = useUi().nav
  return (
    <Button
      variant="ghost"
      className="relative -ml-2 min-w-0 shrink justify-start after:absolute after:inset-x-0 after:-inset-y-3 md:-ml-1"
      render={<UpLink to={to} />}
    >
      <ArrowLeftIcon data-icon="inline-start" />
      <span className="truncate">
        <span className="sr-only">{t.backTo} </span>
        {label}
      </span>
    </Button>
  )
}
