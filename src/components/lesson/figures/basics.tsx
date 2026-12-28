import { BoxFigure, SealFigure, ShelfFigure } from "../home-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  seal: SealFigure,
  box: BoxFigure,
  shelf: ShelfFigure,
} satisfies FigureGroup<"basics">
