import {
  FramesFigure,
  NewQuayFigure,
  RingFigure,
  RopeFigure,
} from "../harbor-crates-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  frames: FramesFigure,
  "new-quay": NewQuayFigure,
  rope: RopeFigure,
  ring: RingFigure,
} satisfies FigureGroup<"harbor-crates">
