import {
  ByHeart,
  Mushrooms,
  Neighbors,
  SealedPile,
  Tomorrow,
  Windows,
} from "../forecast-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  windows: Windows,
  mushrooms: Mushrooms,
  envelope: SealedPile,
  neighbors: Neighbors,
  "by-heart": ByHeart,
  tomorrow: Tomorrow,
} satisfies FigureGroup<"forecast">
