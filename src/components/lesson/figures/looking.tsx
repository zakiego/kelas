import { Bag, Cabinet, Cover, PressLine, Stations } from "../looking-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  cabinet: Cabinet,
  cover: Cover,
  bag: Bag,
  stations: Stations,
  "press-line": PressLine,
} satisfies FigureGroup<"looking">
