import { Floors, Guard, Halves, Pots, Shafts } from "../step-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  pots: Pots,
  floors: Floors,
  guard: Guard,
  halves: Halves,
  shafts: Shafts,
} satisfies FigureGroup<"steps">
