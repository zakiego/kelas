import { PhotosFigure, PriceStampFigure } from "../shop-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  photos: PhotosFigure,
  "price-stamp": PriceStampFigure,
} satisfies FigureGroup<"shop">
