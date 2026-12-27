import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import { Link, useRouter } from "@tanstack/react-router"
import { LogOutIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LanguageItems } from "@/components/language"
import { syncProgress } from "@/hooks/use-progress"
import { useUi } from "@/i18n"
import { authClient } from "@/lib/auth-client"
import {
  isSignedIn,
  lockOtherTabs,
  resetSignIn,
  signInGate,
  watchSignOut,
} from "@/lib/auth-gate"
import { getAuthState } from "@/lib/sync"
import { warmPages } from "@/lib/warm-pages"

type AccountUser = { name: string; email: string; image: string | null }
type Account = {
  ready: boolean
  user: AccountUser | null
  providers: ("github" | "google")[]
  signOut: () => Promise<void>
}

const AccountContext = createContext<Account>({
  ready: false,
  user: null,
  providers: [],
  signOut: async () => {},
})

export function AccountProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Omit<Account, "signOut">>({
    ready: false,
    user: null,
    providers: [],
  })

  const router = useRouter()

  const load = useCallback(async () => {
    const answer = signInGate()
    const res = await getAuthState().catch(() => null)
    // Without an answer, like offline, the gate stays as it was.
    if (res) answer(!!res.user)
    if (res?.user) warmPages(router)
    const next = {
      ready: true,
      user: res?.user ?? null,
      providers: res?.providers ?? [],
    }
    setState(next)
    syncProgress(!!next.user)
  }, [router])

  useEffect(() => {
    if (isSignedIn()) warmPages(router)
    load()
  }, [load, router])

  useEffect(() => watchSignOut(load), [load])

  // Every page needs an account, so signing out goes straight to the sign-in page.
  const signOut = useCallback(async () => {
    await authClient.signOut()
    resetSignIn()
    lockOtherTabs()
    window.location.assign("/login")
  }, [])

  return (
    <AccountContext.Provider value={{ ...state, signOut }}>
      {children}
    </AccountContext.Provider>
  )
}

export const useAccount = () => useContext(AccountContext)

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

export function AccountButton() {
  const { ready, user, signOut } = useAccount()
  const t = useUi().account

  if (!ready) return <span className="size-8" aria-hidden="true" />

  if (!user) {
    return (
      <Button
        size="sm"
        variant="outline"
        render={<Link to="/login" search={{ next: "/home" }} />}
      >
        {t.signIn}
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            aria-label={t.label}
          />
        }
      >
        <Avatar className="size-8">
          {user.image && <AvatarImage src={user.image} alt="" />}
          <AvatarFallback className="text-xs">
            {initials(user.name)}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex flex-col gap-0.5">
            <span className="truncate text-sm font-medium text-foreground">
              {user.name}
            </span>
            <span className="truncate text-xs font-normal">{user.email}</span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <LanguageItems />
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onSelect={() => signOut()}>
            <LogOutIcon />
            {t.signOut}
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
