import { useEffect, useState } from "react"
import type { ErrorComponentProps } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { useUi } from "@/i18n"
import { isLoadError, recover, recoverOnce } from "@/lib/release"

// Shown in place of a page that couldn't load. When only its code is missing and the
// server is there, the page reloads by itself, once.
export function LoadFailed({ error }: ErrorComponentProps) {
  const t = useUi()
  const [trying, setTrying] = useState(() => isLoadError(error))

  useEffect(() => {
    if (!isLoadError(error)) return
    void recoverOnce().then((ok) => ok || setTrying(false))
  }, [error])

  const again = async () => {
    setTrying(true)
    if (!(await recover())) setTrying(false)
  }

  return (
    <main className="mx-auto flex min-h-svh max-w-md flex-col items-start justify-center gap-3 p-6">
      <h1 className="text-lg font-semibold">{t.loadFailed.title}</h1>
      <p className="text-muted-foreground">{t.loadFailed.body}</p>
      <Button variant="outline" onClick={again} disabled={trying}>
        {trying && <Spinner data-icon="inline-start" />}
        {t.common.tryAgain}
      </Button>
    </main>
  )
}
