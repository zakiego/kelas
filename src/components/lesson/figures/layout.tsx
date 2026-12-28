import { Notes, OneString, Sign } from "../kite-layout-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  notes: Notes,
  string: OneString,
  sign: Sign,
} satisfies FigureGroup<"layout">
