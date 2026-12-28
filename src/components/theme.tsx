import { useState } from "react"
import { useMatch } from "@tanstack/react-router"
import { CheckIcon, MoonIcon, SunIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { useUi } from "@/i18n"
import { saveTheme, THEMES, useTheme, type Theme } from "@/lib/theme"

// The colors of the pages in the small pictures. They stay the same in both themes.
const LIGHT = { page: "#fafbfc", line: "#b9bec6", button: "#1b1c1e" }
const DARK = { page: "#1b1d20", line: "#5e636b", button: "#eceef0" }

const Page = ({ page, line, button }: typeof LIGHT) => (
  <>
    <rect width="60" height="38" fill={page} />
    <rect x="9" y="8" width="26" height="4" rx="2" fill={button} />
    <rect x="9" y="16" width="42" height="3" rx="1.5" fill={line} />
    <rect x="9" y="22" width="34" height="3" rx="1.5" fill={line} />
    <rect x="37" y="28" width="14" height="5" rx="2.5" fill={button} />
  </>
)

// A page the way it will look. For the device it's half of each.
function Preview({ theme }: { theme: Theme }) {
  return (
    <svg
      viewBox="0 0 60 38"
      aria-hidden="true"
      className="w-full rounded-[0.3125rem] ring-1 ring-foreground/20"
    >
      <Page {...(theme === "dark" ? DARK : LIGHT)} />
      {theme === "device" && (
        // Nested, so its edge cuts the dark page in half without an id for a clip path.
        <svg x="30" width="30" height="38" viewBox="30 0 30 38">
          <Page {...DARK} />
        </svg>
      )}
    </svg>
  )
}

// The one theme control, for the lesson settings, the account panel and the button on
// public pages. The pictures say what it is, so it has no visible label.
export function ThemeSwitch({ onPress }: { onPress?: () => void }) {
  const t = useUi().settings
  const theme = useTheme()

  return (
    <SegmentedControl
      aria-label={t.theme}
      value={theme}
      onValueChange={(next, details) => {
        saveTheme(next as Theme)
        if (details.reason === "item-press") onPress?.()
      }}
      className="bg-transparent p-0"
    >
      {THEMES.map((name) => (
        <SegmentedControlItem
          key={name}
          value={name}
          className="group/theme h-auto flex-1 flex-col gap-1.5 rounded-lg p-1.5 pb-1 text-xs hover:bg-foreground/4 pointer-coarse:h-auto data-checked:bg-foreground/8 data-checked:shadow-none data-checked:ring-0"
        >
          <span className="relative w-full">
            <Preview theme={name} />
            <span className="absolute -right-1 -bottom-1 hidden size-4 place-items-center rounded-full bg-primary text-primary-foreground group-data-checked/theme:grid">
              <CheckIcon className="size-2.5" strokeWidth={4} />
            </span>
          </span>
          {t.themes[name]}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

// For the landing and login pages, where there's no account panel yet.
export function ThemeButton() {
  const t = useUi().settings
  const theme = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            className="relative text-muted-foreground pointer-coarse:after:absolute pointer-coarse:after:-inset-2"
            aria-label={`${t.theme}: ${t.themes[theme]}`}
          />
        }
      >
        <SunIcon className="dark:hidden" />
        <MoonIcon className="hidden dark:block" />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60 p-1.5">
        <ThemeSwitch onPress={() => setOpen(false)} />
      </PopoverContent>
    </Popover>
  )
}

// What the browser paints around the page, and before the styles are there. The page's
// own background, so keep them the same as in styles.css.
const BARS = {
  app: { light: "#fafafa", dark: "#111315" },
  landing: { light: "#e1eaee", dark: "#121a21" },
}

export function ThemeMeta() {
  const theme = useTheme()
  const landing = useMatch({ from: "/", shouldThrow: false })
  const bar = BARS[landing ? "landing" : "app"]
  if (theme !== "device")
    return (
      <>
        <meta name="color-scheme" content={theme} />
        <meta name="theme-color" content={bar[theme]} />
      </>
    )
  return (
    <>
      <meta name="color-scheme" content="light dark" />
      {(["light", "dark"] as const).map((scheme) => (
        <meta
          key={scheme}
          name="theme-color"
          media={`(prefers-color-scheme: ${scheme})`}
          content={bar[scheme]}
        />
      ))}
    </>
  )
}
