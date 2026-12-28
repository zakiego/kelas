import {
  CardboardFigure,
  CrateFigure,
  HalvesFigure,
  HandsFigure,
  SignedFigure,
} from "../standin-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  signed: SignedFigure,
  cardboard: CardboardFigure,
  hands: HandsFigure,
  halves: HalvesFigure,
  crate: CrateFigure,
} satisfies FigureGroup<"standins">
