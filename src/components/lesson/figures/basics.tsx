import { BoxFigure, ShelfFigure } from "../home-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  box: BoxFigure,
  shelf: ShelfFigure,
} satisfies FigureGroup<"basics">
