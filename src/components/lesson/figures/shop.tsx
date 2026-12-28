import { PhotosFigure, PriceStampFigure } from "../shop-scenes"
import { DrawerFigure, HalfwayFigure } from "../shop-desk-scenes"
import {
  LostUpdateFigure,
  ScatteredFigure,
  SkewFigure,
} from "../shop-rush-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  photos: PhotosFigure,
  "price-stamp": PriceStampFigure,
  drawer: DrawerFigure,
  halfway: HalfwayFigure,
  scattered: ScatteredFigure,
  "lost-update": LostUpdateFigure,
  skew: SkewFigure,
} satisfies FigureGroup<"shop">
