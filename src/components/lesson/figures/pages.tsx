import { Market, Mobile, Twins, Wall } from "../kite-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  mobile: Mobile,
  market: Market,
  twins: Twins,
  wall: Wall,
} satisfies FigureGroup<"pages">
