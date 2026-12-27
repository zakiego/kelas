import { Brackets, Door, Line, Rings, Rooms, Rounds } from "../shape-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  brackets: Brackets,
  line: Line,
  rooms: Rooms,
  door: Door,
  rounds: Rounds,
  rings: Rings,
} satisfies FigureGroup<"shapes">
