import { KitchenFigure, LayersFigure, StallsFigure } from "../market-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  "kitchen-box": KitchenFigure,
  "cake-layers": LayersFigure,
  "two-stalls": StallsFigure,
} satisfies FigureGroup<"market">
