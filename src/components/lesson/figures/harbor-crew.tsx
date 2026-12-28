import { ChalkFigure, GapFigure, HornFigure } from "../harbor-crew-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  chalk: ChalkFigure,
  gap: GapFigure,
  horn: HornFigure,
} satisfies FigureGroup<"harbor-crew">
