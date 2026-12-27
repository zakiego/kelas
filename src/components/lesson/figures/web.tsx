import {
  CableFigure,
  Moved,
  Parts,
  Postcard,
  Signs,
  Twice,
} from "../web-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  cable: CableFigure,
  parts: Parts,
  moved: Moved,
  twice: Twice,
  signs: Signs,
  postcard: Postcard,
} satisfies FigureGroup<"web">
