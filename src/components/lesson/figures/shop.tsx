import { PhotosFigure, PriceStampFigure } from "../shop-scenes"
import { DrawerFigure, HalfwayFigure } from "../shop-desk-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  photos: PhotosFigure,
  "price-stamp": PriceStampFigure,
  drawer: DrawerFigure,
  halfway: HalfwayFigure,
} satisfies FigureGroup<"shop">
