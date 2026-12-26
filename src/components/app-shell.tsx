import type { ReactNode } from "react"
import { Link, useLocation } from "@tanstack/react-router"
import { CompassIcon, HouseIcon, MapIcon } from "lucide-react"
import { AccountButton } from "@/components/account"
import { BrandMark } from "@/components/brand"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { useLessons, useUi } from "@/i18n"
import { cn } from "@/lib/utils"

const NAV = [
  { to: "/home", label: "home", icon: HouseIcon },
  { to: "/roadmap", label: "roadmap", icon: MapIcon },
  { to: "/paths", label: "paths", icon: CompassIcon },
] as const

export function AppShell({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  const { pathname } = useLocation()
  const { paths } = useLessons()
  const t = useUi().nav

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                render={<Link to="/home" />}
                tooltip="Kelas"
              >
                <BrandMark className="size-6 text-foreground" />
                <span className="font-semibold">Kelas</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {NAV.map((item) => (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton
                      isActive={pathname === item.to}
                      tooltip={t[item.label]}
                      render={<Link to={item.to} />}
                    >
                      <item.icon />
                      <span>{t[item.label]}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          {/* Paths have no icon, so the collapsed rail keeps only the Paths link */}
          <SidebarGroup className="group-data-[collapsible=icon]:hidden">
            <SidebarGroupLabel>{t.paths}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {paths.map((p) => (
                  <SidebarMenuItem key={p.slug}>
                    <SidebarMenuButton
                      isActive={pathname.startsWith(`/paths/${p.slug}`)}
                      tooltip={p.title}
                      render={
                        <Link to="/paths/$path" params={{ path: p.slug }} />
                      }
                    >
                      <span>{p.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-2 border-b bg-background/85 px-4 backdrop-blur-md">
          <SidebarTrigger className="-ml-1 hidden md:inline-flex" />
          <BrandMark className="size-6 text-foreground md:hidden" />
          <h1 className="text-sm font-semibold">{title}</h1>
          <div className="ml-auto">
            <AccountButton />
          </div>
        </header>
        <div className="mx-auto w-full max-w-3xl px-4 pt-6 pb-28 sm:px-6 md:pt-8 md:pb-12">
          {children}
        </div>
        <nav
          aria-label={t.main}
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
                      "flex h-14 flex-col items-center justify-center gap-0.5 text-[0.6875rem] font-medium text-muted-foreground transition-colors",
                      active && "text-foreground"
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
      </SidebarInset>
    </SidebarProvider>
  )
}
