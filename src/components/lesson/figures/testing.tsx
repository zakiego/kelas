import {
  LampFigure,
  LimitFigure,
  PlanksFigure,
  RebuildFigure,
  TruckFigure,
} from "../testing-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  truck: TruckFigure,
  lamp: LampFigure,
  limit: LimitFigure,
  planks: PlanksFigure,
  rebuild: RebuildFigure,
} satisfies FigureGroup<"testing">
