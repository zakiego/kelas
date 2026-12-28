import { CordFigure, LateFigure, RadioFigure } from "../studio-app-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  cord: CordFigure,
  late: LateFigure,
  radio: RadioFigure,
} satisfies FigureGroup<"studio-app">
