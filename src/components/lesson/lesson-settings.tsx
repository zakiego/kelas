import { useState } from "react"
import { SettingsIcon } from "lucide-react"
import { LanguageItems } from "@/components/language"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useUi } from "@/i18n"
import {
  CODE_SIZES,
  currentCodeSize,
  saveCodeSize,
  type CodeSize,
} from "@/lib/code-size"

// Settings a learner needs mid-lesson. Each one is a group in this menu.
export function LessonSettings() {
  const t = useUi().settings

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" aria-label={t.title} />}
      >
        <SettingsIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <CodeSizeGroup />
        <DropdownMenuSeparator />
        <LanguageItems />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function CodeSizeGroup() {
  const t = useUi().settings
  const [size, setSize] = useState(currentCodeSize)

  return (
    <DropdownMenuGroup>
      <DropdownMenuLabel>{t.codeSize}</DropdownMenuLabel>
      <DropdownMenuRadioGroup
        value={size}
        onValueChange={(next) => {
          setSize(next as CodeSize)
          saveCodeSize(next as CodeSize)
        }}
      >
        {CODE_SIZES.map((value) => (
          <DropdownMenuRadioItem
            key={value}
            value={value}
            // Stays open, so the sizes can be compared on the code behind it.
            closeOnSelect={false}
            className="pointer-coarse:py-2.5"
          >
            {t.codeSizes[value]}
          </DropdownMenuRadioItem>
        ))}
      </DropdownMenuRadioGroup>
    </DropdownMenuGroup>
  )
}
