import { Collide, LookUp } from "../locker-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  collide: Collide,
  "look-up": LookUp,
} satisfies FigureGroup<"tables">
