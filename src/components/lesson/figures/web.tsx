import { CableFigure, Moved, Parts, Sealed, Signs, Twice } from "../web-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  cable: CableFigure,
  parts: Parts,
  moved: Moved,
  twice: Twice,
  signs: Signs,
  sealed: Sealed,
} satisfies FigureGroup<"web">
