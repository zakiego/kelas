import { cn } from "cn"
import { Loader2Icon } from "lucide-react"
import { useUi } from "@/i18n"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  const t = useUi().common
  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label={t.loading}
      // 16px on its own; inside a button the button sizes it like the icon it replaces.
      size={16}
      className={cn("animate-spin", className)}
      {...props}
    />
  )
}

export { Spinner }
