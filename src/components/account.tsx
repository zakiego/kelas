import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { Link, useRouter } from "@tanstack/react-router"
import { LogOutIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Spinner } from "@/components/ui/spinner"
import { LanguageSwitch } from "@/components/language"
import { ThemeSwitch } from "@/components/theme"
import { forgetProgress, syncProgress } from "@/hooks/use-progress"
import { useUi } from "@/i18n"
import { authClient } from "@/lib/auth-client"
import {
  lockOtherTabs,
  resetSignIn,
  signInGate,
  signedInAs,
  watchSignOut,
} from "@/lib/auth-gate"
import { watchOwner } from "@/lib/owner"
import { retrier } from "@/lib/retrier"
import { getAuthState } from "@/lib/sync"
import { warmPages } from "@/lib/warm-pages"

type AccountUser = {
  id: string
  name: string
  email: string
  image: string | null
}
type State = {
  // The first question to the server is over, with or without an answer.
  ready: boolean
  user: AccountUser | null
  // Not there until the server has answered once. Empty means sign-in isn't set up.
  providers?: ("github" | "google")[]
  // False while nobody knows whether they're signed in, because the server or its
  // database didn't answer.
  checked: boolean
}
type Account = State & {
  reload: () => Promise<void>
  // False when it didn't work.
  signOut: () => Promise<boolean>
}

const nobody: State = { ready: false, user: null, checked: false }

const AccountContext = createContext<Account>({
  ...nobody,
  reload: async () => {},
  signOut: async () => false,
})

export function AccountProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(nobody)

  const router = useRouter()

  const load = useCallback(async () => {
    const answer = signInGate()
    const res = await getAuthState({
      signal: AbortSignal.timeout(10_000),
    }).catch(() => null)
    // Without an answer, like offline, the gate stays as it was.
    if (res && (res.user || res.checked)) answer(res.user?.id ?? null)
    if (res?.user) warmPages(router)
    // No answer isn't "signed out", so what was known stays.
    setState((old) =>
      res
        ? { ready: true, ...res }
        : {
            ...old,
            ready: true,
            user: signedInAs() ? old.user : null,
            checked: false,
          }
    )
    if (res?.checked) again.current.done()
    else again.current.later()
    void syncProgress(res ? (res.user?.id ?? null) : signedInAs())
  }, [router])
  const again = useRef(retrier(() => void load()))

  useEffect(() => {
    if (signedInAs()) warmPages(router)
    load()
  }, [load, router])

  useEffect(() => watchSignOut(load), [load])
  useEffect(watchOwner, [])
  useEffect(() => {
    if (!window.kelasGoalBack) return
    window.kelasGoalBack = false
    void router.invalidate()
  }, [router])

  // Every page needs an account, so signing out goes straight to the sign-in page.
  const signOut = useCallback(async () => {
    // While there's still an account to save to.
    const saved = await syncProgress(signedInAs())
    const { error } = await authClient.signOut().catch(() => ({ error: true }))
    if (error) return false
    forgetProgress(saved)
    resetSignIn()
    lockOtherTabs()
    window.location.assign("/login")
    return true
  }, [])

  return (
    <AccountContext.Provider value={{ ...state, reload: load, signOut }}>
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
  const { ready, user, checked, signOut } = useAccount()
  const t = useUi().account
  const [leaving, setLeaving] = useState<"busy" | "failed">()

  // Someone who got past the gate is never asked to sign in because of an outage.
  if (!ready || (!user && !checked && signedInAs()))
    return <span className="size-8" aria-hidden="true" />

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
    <Popover>
      <PopoverTrigger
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
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60 p-1.5">
        <PopoverHeader className="px-2 pt-1">
          <PopoverTitle className="truncate">{user.name}</PopoverTitle>
          <PopoverDescription className="truncate text-xs">
            {user.email}
          </PopoverDescription>
        </PopoverHeader>
        <ThemeSwitch />
        <LanguageSwitch />
        <Button
          variant="ghost"
          className="justify-start px-2 font-normal pointer-coarse:h-11"
          disabled={leaving === "busy"}
          onClick={async () => {
            setLeaving("busy")
            if (!(await signOut())) setLeaving("failed")
          }}
        >
          {leaving === "busy" ? (
            <Spinner data-icon="inline-start" />
          ) : (
            <LogOutIcon data-icon="inline-start" />
          )}
          {t.signOut}
        </Button>
        {leaving === "failed" && (
          <p role="alert" className="px-2 pb-1 text-xs text-muted-foreground">
            {t.signOutFailed}
          </p>
        )}
      </PopoverContent>
    </Popover>
  )
}
