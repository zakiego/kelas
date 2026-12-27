import { Collide, LookUp } from "../locker-scenes"
import { Pile } from "../pile-scene"
import type { FigureGroup } from "./names"

export const figures = {
  pile: Pile,
  collide: Collide,
  "look-up": LookUp,
} satisfies FigureGroup<"tables">
