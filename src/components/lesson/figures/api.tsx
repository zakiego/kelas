import { OpenWall, SideDoor, TubeFigure, WrongInvoice } from "../api-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  tube: TubeFigure,
  "side-door": SideDoor,
  "open-wall": OpenWall,
  "wrong-invoice": WrongInvoice,
} satisfies FigureGroup<"api">
