import { BackpackFigure, Links, TicketFigure } from "../program-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  links: Links,
  backpack: BackpackFigure,
  ticket: TicketFigure,
} satisfies FigureGroup<"program">
