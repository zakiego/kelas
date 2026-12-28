import type { ReactNode } from "react"
import { Link, useMatch, useRouterState } from "@tanstack/react-router"
import { CompassIcon, HouseIcon, MapIcon } from "lucide-react"
import { AccountButton } from "@/components/account"
import { BrandMark } from "@/components/brand"
import { BackButton, type Up } from "@/components/up-link"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { useUi } from "@/i18n"
import { cn } from "@/lib/utils"

const NAV = [
  { to: "/home", label: "home", icon: HouseIcon },
  { to: "/roadmap", label: "roadmap", icon: MapIcon },
  { to: "/paths", label: "paths", icon: CompassIcon },
] as const

export function AppShell({
  title,
  back,
  children,
}: {
  title: string
  // The page above. A page that has one brings its own h1.
  back?: { to: Up; label: string }
  children: ReactNode
}) {
  // The page on screen, not the one being opened, so the highlighted tab and the
  // page always change together.
  const pathname = useMatch({ strict: false, select: (m) => m.pathname })
  const t = useUi().nav

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        {/* As tall as the page header, so the logo and the title share a line. */}
        <SidebarHeader className="h-14 justify-center">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton render={<Link to="/home" />}>
                {/* Bigger than the icons below, but centered on the same line. */}
                <BrandMark className="-mx-0.5 size-5! text-foreground" />
                <span className="font-semibold">Kelas</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent role="navigation" aria-label={t.main}>
              <SidebarMenu>
                {NAV.map((item) => {
                  const active = pathname.startsWith(item.to)
                  return (
                    <SidebarMenuItem key={item.to}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={t[item.label]}
                        render={<Link to={item.to} />}
                      >
                        <item.icon className={cn(active && "text-ok")} />
                        <span>{t[item.label]}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-2 border-b bg-background/85 px-4 backdrop-blur-md">
          <SidebarTrigger className="-ml-1 hidden md:inline-flex" />
          {back ? (
            <>
              <BackButton {...back} />
              <span
                aria-hidden="true"
                // The smallest phones only have room for the way back.
                className="-ml-2 text-muted-foreground/60 max-[22.5rem]:hidden"
              >
                /
              </span>
              <p className="min-w-0 truncate text-sm font-semibold max-[22.5rem]:hidden">
                {title}
              </p>
            </>
          ) : (
            <>
              <BrandMark className="size-6 text-foreground md:hidden" />
              <h1 className="text-sm font-semibold">{title}</h1>
            </>
          )}
          <div className="ml-auto">
            <AccountButton />
          </div>
        </header>
        <div className="mx-auto w-full max-w-5xl px-4 pt-6 pb-28 sm:px-6 md:pt-8 md:pb-12">
          {children}
        </div>
        <TabBar pathname={pathname} />
      </SidebarInset>
    </SidebarProvider>
  )
}

function TabBar({ pathname }: { pathname: string }) {
  const t = useUi().nav
  // Where a tap is going while that page isn't ready yet.
  const opening = useRouterState({
    select: (s) => (s.status === "pending" ? s.location.pathname : undefined),
  })

  return (
    <nav
      aria-label={t.main}
      data-tab-bar
      className="fixed inset-x-0 bottom-0 z-20 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-3">
        {NAV.map((item) => {
          const active = pathname.startsWith(item.to)
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-14 flex-col items-center justify-center gap-0.5 text-[0.6875rem] font-medium text-muted-foreground transition-colors active:text-foreground",
                  // A tapped tab answers at once. Only the page on screen is green.
                  (active || opening?.startsWith(item.to)) && "text-foreground"
                )}
              >
                <item.icon
                  className={cn("size-5", active && "text-ok")}
                  aria-hidden="true"
                />
                {t[item.label]}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
