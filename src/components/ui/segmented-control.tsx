import type * as React from "react"
import {
  SegmentedControlItem as SegmentedControlItemPrimitive,
  SegmentedControl as SegmentedControlPrimitive,
} from "@ui-sdk/react/segmented-control"
import { cn } from "cn"

function SegmentedControl({
  className,
  ...props
}: React.ComponentProps<typeof SegmentedControlPrimitive>) {
  return (
    <SegmentedControlPrimitive
      className={cn(
        "flex w-full gap-1 rounded-lg bg-foreground/6 p-1",
        className
      )}
      {...props}
    />
  )
}

// The raised fill is on the item, not on a sliding indicator, because that one is
// measured in the browser and would be missing from the server's first paint.
function SegmentedControlItem({
  className,
  ...props
}: React.ComponentProps<typeof SegmentedControlItemPrimitive>) {
  return (
    <SegmentedControlItemPrimitive
      className={cn(
        "relative flex h-7 flex-auto items-center justify-center rounded-md px-2.5 text-[0.8125rem] font-medium whitespace-nowrap text-foreground/70 transition-[color,background-color,box-shadow] duration-150 select-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-muted-foreground pointer-coarse:h-9 pointer-coarse:after:absolute pointer-coarse:after:-inset-x-0.5 pointer-coarse:after:-inset-y-1 data-checked:bg-popover data-checked:text-foreground data-checked:shadow-sm data-checked:ring-1 data-checked:ring-foreground/10 data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { SegmentedControl, SegmentedControlItem }
