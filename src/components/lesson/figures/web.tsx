import {
  CableFigure,
  Moved,
  Parts,
  Permission,
  Postcard,
  ReceiptFigure,
  ShelfFigure,
  Signs,
  StandFigure,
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
  "kept-page": ShelfFigure,
  stand: StandFigure,
  receipt: ReceiptFigure,
  permission: Permission,
} satisfies FigureGroup<"web">
