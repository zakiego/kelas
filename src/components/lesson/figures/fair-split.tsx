import {
  Carousel,
  FourBooks,
  Knocking,
  TwoGates,
  WayBack,
} from "../fair-split-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  "four-books": FourBooks,
  carousel: Carousel,
  "two-gates": TwoGates,
  knocking: Knocking,
  "way-back": WayBack,
} satisfies FigureGroup<"fair-split">
