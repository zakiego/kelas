import { Blank, Dial, Gate, Sealed, Tags, Vet } from "../typing-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  blank: Blank,
  dial: Dial,
  sealed: Sealed,
  gate: Gate,
  vet: Vet,
  tags: Tags,
} satisfies FigureGroup<"typing">
