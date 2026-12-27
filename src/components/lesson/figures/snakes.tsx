import { MoldFigure, SqueezeFigure, TwoTagsFigure } from "../snake-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  "two-tags": TwoTagsFigure,
  mold: MoldFigure,
  squeeze: SqueezeFigure,
} satisfies FigureGroup<"snakes">
