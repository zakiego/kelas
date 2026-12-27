import { Blank, Dial, Sealed } from "../typing-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  blank: Blank,
  dial: Dial,
  sealed: Sealed,
} satisfies FigureGroup<"typing">
