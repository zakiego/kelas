import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"
import { useUi } from "@/i18n"
import { CODES, CODE_NAMES, type CodeLang } from "@/lessons/in-code"

// Python or JavaScript, on every step of a lesson that has both. It sits with the step
// and not behind the gear, because it changes what the step asks for.
export function CodeSwitch({
  code,
  onChange,
}: {
  code: CodeLang
  onChange: (code: CodeLang) => void
}) {
  const t = useUi().player
  return (
    <SegmentedControl
      aria-label={t.codeLang}
      value={code}
      onValueChange={(next) => onChange(next as CodeLang)}
      className="w-auto"
    >
      {CODES.map((c) => (
        <SegmentedControlItem key={c} value={c} className="h-6 text-xs">
          {CODE_NAMES[c]}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}
