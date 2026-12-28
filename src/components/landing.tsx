import { useMemo, useState, type ComponentProps } from "react"
import { Link, useLoaderData } from "@tanstack/react-router"
import advanced from "@/assets/landing/advanced.webp"
import advancedWide from "@/assets/landing/advanced-wide.webp"
import basic from "@/assets/landing/basic.webp"
import basicWide from "@/assets/landing/basic-wide.webp"
import firstStep from "@/assets/landing/first-step-wide.webp"
import intermediate from "@/assets/landing/intermediate.webp"
import intermediateWide from "@/assets/landing/intermediate-wide.webp"
import advancedNight from "@/assets/landing/advanced-night.webp"
import advancedWideNight from "@/assets/landing/advanced-wide-night.webp"
import basicNight from "@/assets/landing/basic-night.webp"
import basicWideNight from "@/assets/landing/basic-wide-night.webp"
import firstStepNight from "@/assets/landing/first-step-wide-night.webp"
import intermediateNight from "@/assets/landing/intermediate-night.webp"
import intermediateWideNight from "@/assets/landing/intermediate-wide-night.webp"
import { AccountButton, useAccount } from "@/components/account"
import { Brand } from "@/components/brand"
import { LanguageButton } from "@/components/language"
import { ThemeButton } from "@/components/theme"
import { LevelMark } from "@/components/level"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useSnapshot } from "@/hooks/use-progress"
import { useLessons, useUi } from "@/i18n"
import { LEVELS, type LevelId } from "@/lessons/types"
import { homeStats } from "@/lib/learner"
import { sha256 } from "@/lib/sha256"
import { useTheme } from "@/lib/theme"
import { readTrack, saveTrack } from "@/lib/track"
import { cn } from "@/lib/utils"

// The Kelas mark as a place: three steps and a ball that stands on the picked one.
type Picture = { light: string; dark: string }
const PICTURES: Record<LevelId, { wide: Picture; narrow: Picture }> = {
  basic: {
    wide: { light: basicWide, dark: basicWideNight },
    narrow: { light: basic, dark: basicNight },
  },
  intermediate: {
    wide: { light: intermediateWide, dark: intermediateWideNight },
    narrow: { light: intermediate, dark: intermediateNight },
  },
  advanced: {
    wide: { light: advancedWide, dark: advancedWideNight },
    narrow: { light: advanced, dark: advancedNight },
  },
}

const WIDE = "(width >= 48rem)"

// Only the one that shows is downloaded. A `dark:` class would get both.
function Themed({
  narrow,
  wide,
  className,
  ...img
}: { narrow?: Picture; wide: Picture } & Omit<ComponentProps<"img">, "src">) {
  const theme = useTheme()
  const small = narrow ?? wide
  const pick = (p: Picture) => (theme === "dark" ? p.dark : p.light)
  return (
    <picture className="contents">
      {theme === "device" && (
        <>
          {narrow && (
            <source
              media={`${WIDE} and (prefers-color-scheme: dark)`}
              srcSet={wide.dark}
            />
          )}
          {/* With only one size this is for every width. */}
          <source
            media={
              narrow
                ? "(width < 48rem) and (prefers-color-scheme: dark)"
                : "(prefers-color-scheme: dark)"
            }
            srcSet={small.dark}
          />
        </>
      )}
      {narrow && <source media={WIDE} srcSet={pick(wide)} />}
      <img src={pick(small)} alt="" className={className} {...img} />
    </picture>
  )
}

type StartLink = {
  label: string
  path: string
  lesson: string
  returning?: boolean
}

// The lesson Home would offer. For a new visitor that's the first one of the goal they
// picked, or of the first path. Someone with progress goes on where they were, or back
// into their last path when all of them are finished.
function useStartLink(): StartLink {
  const t = useUi().landing
  const { paths, tracks } = useLessons()
  const { snapshot, track } = useLoaderData({ from: "/" })
  const snap = useSnapshot(snapshot)
  const { stats, current } = homeStats(paths, tracks, track, snap)
  const returning = stats.some((s) => s.started)
  const at =
    current ?? stats.find((s) => s.path.slug === snap.last?.path) ?? stats[0]
  return {
    label: returning ? t.continueLearning : t.start,
    returning,
    path: at.path.slug,
    lesson: (at.next ?? at.levels[0].lessons[0]).lesson.slug,
  }
}

function StartButton({ link }: { link: StartLink }) {
  return (
    <Button
      className="h-10 rounded-full px-5 text-[0.9375rem] lg:h-8 lg:px-4 lg:text-[0.8125rem] xl:text-xs"
      render={
        <Link
          to="/paths/$path/$lesson"
          params={{ path: link.path, lesson: link.lesson }}
        />
      }
    >
      {link.label}
    </Button>
  )
}

export function Landing() {
  const start = useStartLink()
  const { user } = useAccount()
  const { tracks } = useLessons()
  const ui = useUi()
  const t = ui.landing

  return (
    <div className="landing relative min-h-svh bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-10 flex h-16 items-center px-(--pad) lg:h-14">
        <Brand />
        {(user || start.returning) && (
          <Button
            variant="ghost"
            size="sm"
            className="ml-3"
            render={<Link to="/home" />}
          >
            {ui.nav.home}
          </Button>
        )}
        <div className="ml-auto flex items-center gap-1 pointer-coarse:gap-2">
          <ThemeButton />
          <LanguageButton />
          <AccountButton />
        </div>
      </header>

      <main>
        <Hero start={start} />

        <section className="px-(--pad) py-[clamp(6rem,14vw,10.5rem)]">
          <h2 className="max-w-[9.6em] text-[clamp(2.4rem,6.4vw,5.2rem)] leading-[1.04] font-medium tracking-[-0.044em]">
            {t.tools} <span className="text-(--quiet)">{t.ideas}</span>
          </h2>
        </section>

        <TryHash />

        <section className="px-(--pad) py-[clamp(6rem,14vw,10.5rem)]">
          <h2 className="font-medium text-muted-foreground lg:text-sm">
            {t.goals}
          </h2>
          <ul className="mt-5 lg:mt-4">
            {tracks.map((track) => (
              <li key={track.slug}>
                <Link
                  to="/roadmap/$goal"
                  params={{ goal: track.slug }}
                  // For someone new, or without a goal, this is the pick. Someone
                  // with one is only looking.
                  onClick={() => {
                    if (!start.returning || !readTrack()) saveTrack(track.slug)
                  }}
                  className="inline-block rounded-sm py-[0.08em] text-[clamp(2.1rem,6vw,4.8rem)] leading-[1.12] font-medium tracking-[-0.044em] outline-none hover:text-brand focus-visible:text-brand focus-visible:underline focus-visible:decoration-2 focus-visible:underline-offset-[0.14em]"
                >
                  {track.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="relative flex min-h-[40rem] flex-col items-start gap-7 overflow-hidden bg-(--scene) px-(--pad) py-20 md:min-h-[min(80svh,35rem)] md:justify-center lg:gap-6 lg:py-16">
          <Themed
            wide={{ light: firstStep, dark: firstStepNight }}
            width={2400}
            height={1350}
            loading="lazy"
            className="absolute inset-x-0 bottom-0 h-96 w-full mask-[linear-gradient(transparent,#000_25%)] object-cover object-[78%_50%] md:h-full md:mask-none md:object-right"
          />
          <h2 className="relative max-w-[5.2em] text-[clamp(2.4rem,5.6vw,4.5rem)] leading-[1.04] font-medium tracking-[-0.044em]">
            {t.end}
          </h2>
          <div className="relative">
            <StartButton link={start} />
          </div>
        </section>
      </main>

      <footer className="flex items-center justify-between px-(--pad) py-6 text-sm text-muted-foreground lg:py-5 lg:text-xs">
        <span className="text-foreground">
          <Brand />
        </span>
        <span className="flex gap-5">
          <a href="/licenses.txt" className="hover:text-foreground">
            {t.licenses}
          </a>
          <a href="https://zakiego.com" className="hover:text-foreground">
            {t.madeBy}
          </a>
        </span>
      </footer>
    </div>
  )
}

function Hero({ start }: { start: StartLink }) {
  const [level, setLevel] = useState<LevelId>("basic")
  const ui = useUi()
  const t = ui.landing

  return (
    <section className="relative flex min-h-[max(100svh,44rem)] flex-col overflow-hidden bg-(--scene) pt-16 md:min-h-[min(100svh,54rem)] lg:pt-14">
      <div
        role="img"
        aria-label={t.art}
        className="absolute inset-x-0 bottom-23 md:inset-0"
      >
        {LEVELS.map((id) => (
          <div
            key={id}
            className={cn(
              "block transition-opacity duration-500 ease-in-out not-first:absolute not-first:inset-0 md:absolute md:inset-0",
              id !== level && "opacity-0"
            )}
          >
            <Themed
              {...PICTURES[id]}
              width={1000}
              height={1000}
              fetchPriority={id === "basic" ? "high" : "low"}
              className="aspect-square w-full mask-[linear-gradient(transparent,#000_22%,#000_82%,transparent)] object-cover object-right md:aspect-auto md:h-full md:mask-none"
            />
          </div>
        ))}
      </div>

      <div className="relative mt-8 mb-auto px-(--pad) md:my-auto">
        <h1 className="-ml-[0.04em] max-w-[6.4em] text-[clamp(2.9rem,7vw,5.8rem)] leading-[0.98] font-medium tracking-[-0.048em]">
          {t.title}
        </h1>
        <p className="mt-3.5 mb-5 max-w-[22em] text-[1.0625rem] leading-[1.45] text-balance text-foreground/85 md:mt-5 md:mb-7 lg:text-[clamp(0.875rem,1.35vw,1.1rem)] xl:mt-4 xl:mb-6">
          {t.subtitle}
        </p>
        <StartButton link={start} />
      </div>

      <Tabs
        value={level}
        onValueChange={(next) => next && setLevel(next as LevelId)}
        className="relative w-full gap-0 px-(--pad) pb-7 md:max-w-[44rem] lg:max-w-[35rem] lg:pb-6"
      >
        <TabsList
          variant="line"
          aria-label={t.levels}
          className="w-full justify-start gap-5 p-0 text-foreground/75 shadow-[inset_0_-1px_color-mix(in_oklch,var(--foreground)_16%,transparent)] group-data-horizontal/tabs:h-11 max-[22.4375rem]:gap-4 lg:group-data-horizontal/tabs:h-9"
        >
          {LEVELS.map((id) => (
            <TabsTrigger
              key={id}
              value={id}
              className="h-full flex-none rounded-none border-0 px-0 text-[0.9375rem] text-foreground/75 group-data-horizontal/tabs:after:bottom-0 focus-visible:text-brand focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-transparent focus-visible:after:h-1 focus-visible:after:bg-brand lg:text-xs"
            >
              <LevelMark level={id} className="size-[1em]!" />
              {ui.levels.names[id]}
            </TabsTrigger>
          ))}
        </TabsList>
        {LEVELS.map((id) => (
          <TabsContent
            key={id}
            value={id}
            className="flex-none pt-3 text-[1.0625rem] lg:text-[0.8438rem]"
          >
            {t.steps[id]}
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}

const HELLO = sha256("hello")

// One idea to try without an account. The hash is a real one.
function TryHash() {
  const [text, setText] = useState("hello")
  const hash = useMemo(() => sha256(text), [text])
  const ui = useUi()
  const t = ui.landing
  const changed = [...hash].filter((c, i) => c !== HELLO[i]).length

  return (
    <section className="grid items-center gap-10 px-(--pad) lg:grid-cols-[1fr_1.25fr] lg:gap-20">
      <div>
        <h2 className="max-w-[8.2em] text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.04] font-medium tracking-[-0.036em]">
          {t.tryTitle}
        </h2>
        <p className="mt-4 text-[1.0625rem] text-balance text-muted-foreground lg:mt-3 lg:text-sm">
          {t.trySubtitle}
        </p>
      </div>
      <div>
        <Input
          aria-label={ui.hashLab.input}
          value={text}
          onValueChange={setText}
          maxLength={18}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className="h-auto rounded-none border-0 border-b border-foreground/60 bg-transparent px-0 pt-1 pb-2.5 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.3] font-medium tracking-[-0.036em] caret-brand focus-visible:border-brand focus-visible:shadow-[0_1px_var(--brand)] focus-visible:ring-0 md:text-[clamp(2rem,4.4vw,3.2rem)]"
        />
        <div
          role="img"
          aria-label={ui.hashLab.label(hash)}
          className="mt-7 grid grid-cols-16 gap-y-2 font-mono text-[clamp(0.95rem,1.7vw,1.3rem)] leading-[1.3] lg:mt-6"
        >
          {[...hash].map((c, i) => (
            <span
              key={i}
              className={cn(c !== HELLO[i] && "font-semibold text-brand")}
            >
              {c}
            </span>
          ))}
        </div>
        <p
          className="mt-7 text-muted-foreground tabular-nums lg:mt-6 lg:text-sm"
          aria-live="polite"
        >
          {changed ? t.changed(changed) : t.unchanged}
        </p>
      </div>
    </section>
  )
}
