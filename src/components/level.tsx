import { useUi } from "@/i18n"
import type { CatalogLevel } from "@/lessons"
import { LEVELS, type LevelId } from "@/lessons/types"
import { cn } from "@/lib/utils"

// Three steps of a staircase, filled up to the level. The name always stands next to
// it.
export function LevelMark({
  level,
  className,
}: {
  level: LevelId
  className?: string
}) {
  const at = LEVELS.indexOf(level)
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={cn("size-4 shrink-0 fill-current", className)}
    >
      {LEVELS.map((id, i) => (
        <rect
          key={id}
          x={1 + i * 5}
          y={10 - i * 4}
          width={4}
          height={5 + i * 4}
          rx={1}
          opacity={i <= at ? 1 : 0.25}
        />
      ))}
    </svg>
  )
}

// "Basic", or "Basic to Advanced" for a path with more of them.
export function useLevelRange(levels: Pick<CatalogLevel, "id">[]) {
  const t = useUi().levels
  const [first, last] = [levels[0].id, levels.at(-1)!.id]
  return first === last ? t.names[first] : t.range(first, last)
}
