import { useState } from "react"
import { LanguagesIcon } from "lucide-react"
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
import { useLang, useSetLang, useUi } from "@/i18n"
import { LANG_NAMES, LANGS, type Lang } from "@/i18n/lang"

// The one language control. The lesson settings, the account panel and the button
// on public pages all show it. The names say what it is, so it has no visible label.
export function LanguageSwitch({ onPress }: { onPress?: () => void }) {
  const t = useUi().settings
  const lang = useLang()
  const setLang = useSetLang()

  return (
    <SegmentedControl
      aria-label={t.language}
      value={lang}
      onValueChange={(next, details) => {
        // Offline the words can't load, so the language stays as it is.
        void setLang(next as Lang).catch(() => {})
        if (details.reason === "item-press") onPress?.()
      }}
    >
      {LANGS.map((l) => (
        <SegmentedControlItem key={l} value={l} lang={l}>
          {LANG_NAMES[l]}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

// For the landing and login pages, where there's no account panel yet.
export function LanguageButton() {
  const t = useUi().settings
  const lang = useLang()
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="sm"
            className="relative px-2 text-muted-foreground pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-2"
            aria-label={`${t.language}: ${LANG_NAMES[lang]}`}
          />
        }
      >
        <LanguagesIcon data-icon="inline-start" />
        {/* The landing header has no room for it on the narrowest phones. */}
        <span className="max-[22.4375rem]:hidden">{lang.toUpperCase()}</span>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60 p-1.5">
        <LanguageSwitch onPress={() => setOpen(false)} />
      </PopoverContent>
    </Popover>
  )
}
