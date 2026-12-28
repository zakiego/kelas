import { useState } from "react"
import { SettingsIcon } from "lucide-react"
import {
  Slider,
  SliderControl,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider"
import { LanguageSwitch } from "@/components/language"
import { ThemeSwitch } from "@/components/theme"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { useUi } from "@/i18n"
import { CODE_SIZES, currentCodeSize, saveCodeSize } from "@/lib/code-size"
import { cn } from "@/lib/utils"
import { CODE_COLORS } from "@/lib/code-colors"

// Settings a learner needs mid-lesson. Each one gets the control that fits it, and
// the panel stays open and short, so the lesson behind it shows the change.
export function LessonSettings() {
  const t = useUi().settings

  return (
    <Popover>
      <PopoverTrigger
        render={<Button variant="ghost" size="icon" aria-label={t.title} />}
      >
        <SettingsIcon />
      </PopoverTrigger>
      <PopoverContent align="end" className="w-60 gap-3 p-3">
        <PopoverTitle className="sr-only">{t.title}</PopoverTitle>
        <CodeSize />
        <Separator />
        <ThemeSwitch />
        <Separator />
        <LanguageSwitch />
      </PopoverContent>
    </Popover>
  )
}

const LAST = CODE_SIZES.length - 1
const DEFAULT = CODE_SIZES.indexOf("m")

function CodeSize() {
  const t = useUi().settings
  const [at, setAt] = useState(() => CODE_SIZES.indexOf(currentCodeSize()))

  return (
    <div className="flex flex-col gap-1">
      {/* As tall as the largest size, so nothing below moves. */}
      <div className="flex h-8 items-center justify-between">
        <span className="text-[0.8125rem] font-medium">{t.codeSize}</span>
        {/* The editor's own size, because that's the code a learner looks at most. */}
        <code
          aria-hidden="true"
          className="font-mono code-text max-sm:[--code-base:1rem]"
        >
          <span style={{ color: CODE_COLORS.keyword }}>let</span> x{" "}
          <span style={{ color: CODE_COLORS.sign }}>=</span> 10
        </code>
      </div>
      <Slider
        value={at}
        max={LAST}
        largeStep={2}
        format={(i) => t.codeSizes[CODE_SIZES[i]]}
        onValueChange={(next) => {
          setAt(next)
          saveCodeSize(CODE_SIZES[next])
        }}
      >
        {/* A press anywhere in here goes to the nearest stop, so each "A" picks its
            end and "Default" picks the middle. */}
        <SliderControl className="flex h-11 cursor-pointer touch-none items-start gap-4 font-mono select-none">
          <span aria-hidden="true" className="flex h-7 items-center text-xs">
            A
          </span>
          <SliderTrack className="relative mt-3 h-1 flex-1 rounded-full bg-foreground/12">
            {CODE_SIZES.map((size, i) => (
              <span
                key={size}
                style={{ left: `${(i / LAST) * 100}%` }}
                className="absolute top-1/2 size-1.5 -translate-1/2 rounded-full bg-muted-foreground"
              />
            ))}
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-4 left-1/2 -translate-x-1/2 font-sans text-xs text-muted-foreground",
                at === DEFAULT && "text-foreground"
              )}
            >
              {t.codeSizes.m}
            </span>
            <SliderThumb
              aria-label={t.codeSize}
              className="top-1/2 size-5 -translate-1/2 rounded-full bg-primary shadow-sm outline-offset-2 outline-muted-foreground has-focus-visible:outline-2"
            />
          </SliderTrack>
          <span aria-hidden="true" className="flex h-7 items-center text-xl">
            A
          </span>
        </SliderControl>
      </Slider>
    </div>
  )
}
