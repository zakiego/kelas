import { cn } from "cn"
import { Loader2Icon } from "lucide-react"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      // 16px on its own; inside a button the button sizes it like the icon it replaces.
      size={16}
      className={cn("animate-spin", className)}
      {...props}
    />
  )
}

export { Spinner }
