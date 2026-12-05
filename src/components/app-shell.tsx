import type { ReactNode } from "react"
import { Link, useLocation } from "@tanstack/react-router"
import { CompassIcon, HouseIcon } from "lucide-react"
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
import { paths } from "@/lessons"
import { cn } from "@/lib/utils"

const NAV = [
  { to: "/", label: "Home", icon: HouseIcon },
  { to: "/paths", label: "Paths", icon: CompassIcon },
] as const

export function AppShell({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  const { pathname } = useLocation()

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                render={<Link to="/" />}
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
                      isActive={
                        item.to === "/"
                          ? pathname === "/"
                          : pathname === item.to
                      }
                      tooltip={item.label}
                      render={<Link to={item.to} />}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Paths</SidebarGroupLabel>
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
                      <span className="grid size-4 place-items-center rounded font-mono text-[10px] font-semibold ring-1 ring-foreground/20">
                        {p.title.replace(/^(Learn |How )/, "")[0].toUpperCase()}
                      </span>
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
          aria-label="Main"
          className="fixed inset-x-0 bottom-0 z-20 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
        >
          <ul className="grid grid-cols-2">
            {NAV.map((item) => {
              const active =
                item.to === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.to)
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground transition-colors",
                      active && "text-foreground"
                    )}
                  >
                    <item.icon
                      className={cn("size-5", active && "text-ok")}
                      aria-hidden="true"
                    />
                    {item.label}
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
