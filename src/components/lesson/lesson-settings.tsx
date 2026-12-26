import { useState } from "react"
import { SettingsIcon } from "lucide-react"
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
import {
  CODE_SIZES,
  currentCodeSize,
  saveCodeSize,
  type CodeSize,
} from "@/lib/code-size"

// Settings a learner needs mid-lesson. Each one is a group in this menu.
export function LessonSettings() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" aria-label="Settings" />}
      >
        <SettingsIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <CodeSizeGroup />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function CodeSizeGroup() {
  const [size, setSize] = useState(currentCodeSize)

  return (
    <DropdownMenuGroup>
      <DropdownMenuLabel>Code size</DropdownMenuLabel>
      <DropdownMenuRadioGroup
        value={size}
        onValueChange={(next) => {
          setSize(next as CodeSize)
          saveCodeSize(next as CodeSize)
        }}
      >
        {CODE_SIZES.map(({ value, label }) => (
          <DropdownMenuRadioItem
            key={value}
            value={value}
            // Stays open, so the sizes can be compared on the code behind it.
            closeOnSelect={false}
            className="pointer-coarse:py-2.5"
          >
            {label}
          </DropdownMenuRadioItem>
        ))}
      </DropdownMenuRadioGroup>
    </DropdownMenuGroup>
  )
}
