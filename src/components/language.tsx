import { LanguagesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useLang, useSetLang, useUi } from "@/i18n"
import { LANG_NAMES, LANGS, type Lang } from "@/i18n/lang"

// The language part of a menu. The account menu, the lesson settings and the
// button on public pages all show this one.
export function LanguageItems() {
  const t = useUi()
  const lang = useLang()
  const setLang = useSetLang()

  return (
    <DropdownMenuGroup>
      <DropdownMenuLabel>{t.settings.language}</DropdownMenuLabel>
      <DropdownMenuRadioGroup
        value={lang}
        // Offline the words can't load, so the language stays as it is.
        onValueChange={(next) => void setLang(next as Lang).catch(() => {})}
      >
        {LANGS.map((l) => (
          <DropdownMenuRadioItem
            key={l}
            value={l}
            lang={l}
            closeOnSelect
            className="pointer-coarse:py-2.5"
          >
            {LANG_NAMES[l]}
          </DropdownMenuRadioItem>
        ))}
      </DropdownMenuRadioGroup>
    </DropdownMenuGroup>
  )
}

// For the landing and login pages, where there's no account menu yet.
export function LanguageMenu() {
  const t = useUi()
  const lang = useLang()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="sm"
            className="px-2 text-muted-foreground"
            aria-label={`${t.settings.language}: ${LANG_NAMES[lang]}`}
          />
        }
      >
        <LanguagesIcon data-icon="inline-start" />
        {/* The landing header has no room for it on the narrowest phones. */}
        <span className="max-[22.4375rem]:hidden">{lang.toUpperCase()}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <LanguageItems />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
