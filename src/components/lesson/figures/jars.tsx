import {
  JarsFigure,
  LabelsFigure,
  OldKeyFigure,
  RoofsFigure,
  TrayFigure,
} from "../jar-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  jars: JarsFigure,
  tray: TrayFigure,
  "old-key": OldKeyFigure,
  labels: LabelsFigure,
  "two-roofs": RoofsFigure,
} satisfies FigureGroup<"jars">
