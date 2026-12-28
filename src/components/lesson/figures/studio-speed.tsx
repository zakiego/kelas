import { CompareFigure, FirstFigure, TwiceFigure } from "../studio-speed-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  compare: CompareFigure,
  first: FirstFigure,
  "drawn-twice": TwiceFigure,
} satisfies FigureGroup<"studio-speed">
