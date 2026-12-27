import { useState } from "react"
import { Link, useLoaderData } from "@tanstack/react-router"
import { ArrowRightIcon, CheckIcon } from "lucide-react"
import { AccountButton, useAccount } from "@/components/account"
import { Brand } from "@/components/brand"
import { HashLab } from "@/components/lesson/hash-lab"
import { LanguageButton } from "@/components/language"
import { LevelMark, useLevelRange } from "@/components/level"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useLessons, useUi } from "@/i18n"
import { useSnapshot } from "@/hooks/use-progress"
import { currentStats } from "@/lib/learner"
import type { CatalogPath } from "@/lessons"
import { cn } from "@/lib/utils"

type StartLink = {
  label: string
  path: string
  lesson: string
  returning?: boolean
}

// A new visitor starts the hashing path. Someone with progress goes back to
// the lesson they left, the same rule the app home uses.
function useStartLink(): StartLink {
  const t = useUi().landing
  const { paths } = useLessons()
  const snap = useSnapshot(useLoaderData({ from: "/" }).snapshot)
  const { stats, current } = currentStats(paths, snap)
  if (!current || !stats.some((s) => s.started))
    return { label: t.startHashing, path: "hashing", lesson: "what" }
  return {
    label: t.continueLearning,
    returning: true,
    path: current.path.slug,
    lesson: (current.next ?? current.levels[0].lessons[0]).lesson.slug,
  }
}

function StartButton({ link }: { link: StartLink }) {
  return (
    <Button
      size="lg"
      className="h-11 px-5 text-[0.9375rem]"
      render={
        <Link
          to="/paths/$path/$lesson"
          params={{ path: link.path, lesson: link.lesson }}
        />
      }
    >
      {link.label}
      <ArrowRightIcon data-icon="inline-end" />
    </Button>
  )
}

export function Landing() {
  const start = useStartLink()
  const { user } = useAccount()
  const { paths } = useLessons()
  const ui = useUi()
  const t = ui.landing

  return (
    <div className="landing min-h-svh bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4 sm:px-6">
          <Brand />
          <Button
            variant="ghost"
            size="sm"
            className="ml-3 text-muted-foreground"
            render={<Link to="/paths" />}
          >
            {ui.nav.paths}
          </Button>
          {(user || start.returning) && (
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
              render={<Link to="/home" />}
            >
              {ui.nav.home}
            </Button>
          )}
          <div className="ml-auto flex items-center gap-1">
            <LanguageButton />
            <AccountButton />
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] mask-[radial-gradient(ellipse_70%_60%_at_70%_40%,#000_10%,transparent_75%)] bg-size-[32px_32px] opacity-70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_72%_42%,color-mix(in_oklch,var(--ok)_10%,transparent),transparent)]"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-14 pb-20 sm:px-6 md:pt-20 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-16 lg:pt-24 lg:pb-28">
            <div className="flex flex-col items-start gap-5">
              <h1 className="max-w-[14ch] text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                {t.title}
              </h1>
              <p className="max-w-md text-base text-muted-foreground sm:text-lg">
                {t.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <StartButton link={start} />
                <Button
                  size="lg"
                  variant="ghost"
                  className="h-11 px-4 text-[0.9375rem]"
                  render={<Link to="/paths" />}
                >
                  {t.seeAll}
                </Button>
              </div>
            </div>

            <TryCard />
          </div>
        </section>

        <Separator />

        <section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:px-6 md:py-20">
          <h2 className="text-2xl font-semibold tracking-tight">{t.pick}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {paths.map((p) => (
              <PathCard key={p.slug} path={p} />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 text-[0.8125rem] text-muted-foreground sm:px-6">
          <Brand />
          <a href="https://zakiego.com" className="hover:text-foreground">
            {t.madeBy}
          </a>
        </div>
      </footer>
    </div>
  )
}

function PathCard({ path }: { path: CatalogPath }) {
  const range = useLevelRange(path.levels)
  const t = useUi().common
  return (
    <Card className="group relative rounded-2xl transition-shadow hover:ring-foreground/25">
      <CardHeader>
        <CardTitle>
          <Link
            to="/paths/$path"
            params={{ path: path.slug }}
            className="after:absolute after:inset-0"
          >
            {path.title}
          </Link>
        </CardTitle>
        <CardDescription>{path.summary}</CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <LevelMark level={path.levels.at(-1)!.id} className="size-3.5" />
          {range}
        </span>
        <span>{t.minutes(path.minutes)}</span>
        <ArrowRightIcon
          className="ml-auto size-3.5 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:text-foreground"
          aria-hidden="true"
        />
      </CardFooter>
    </Card>
  )
}

function TryCard() {
  const [done, setDone] = useState(false)
  const hashing = useLessons().getPath("hashing")!
  const first = hashing.levels[0].lessons[0]
  const ui = useUi()
  const t = ui.landing

  return (
    <div className="relative lg:pt-6">
      <div
        aria-hidden="true"
        className="absolute inset-x-6 -top-3 hidden h-24 rotate-[-2deg] rounded-2xl bg-card/70 ring-1 ring-foreground/10 lg:block"
      >
        <p className="px-5 pt-4 text-[0.8125rem] font-medium text-muted-foreground">
          {t.firstLesson(first.title)}
        </p>
      </div>
      <Card className="relative gap-0 rounded-2xl py-0 shadow-[0_24px_48px_-24px_color-mix(in_oklch,var(--foreground)_25%,transparent)]">
        <CardHeader className="pt-5">
          <CardTitle className="text-[0.8125rem] font-medium text-ok">
            {hashing.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3 pb-5">
          <HashLab goal="change" word="hello" onDone={() => setDone(true)} />
        </CardContent>
        <CardFooter
          className={cn(
            "gap-3 transition-colors duration-200",
            done && "border-ok/30 bg-ok-soft"
          )}
        >
          <p
            className={cn(
              "flex min-w-0 flex-1 items-center gap-2 text-sm font-medium text-muted-foreground",
              done && "text-ok"
            )}
          >
            {done ? (
              <span className="flex animate-rise items-center gap-2 [animation-duration:220ms]">
                <CheckIcon className="size-4 shrink-0" aria-hidden="true" />
                {ui.common.niceWork}
              </span>
            ) : (
              t.finishStep
            )}
          </p>
          {done ? (
            <Button
              className="h-10 px-4"
              render={
                <Link
                  to="/paths/$path/$lesson"
                  params={{ path: "hashing", lesson: first.slug }}
                />
              }
            >
              {t.startLesson}
            </Button>
          ) : (
            <Button className="h-10 px-4" variant="outline" disabled>
              {t.startLesson}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
