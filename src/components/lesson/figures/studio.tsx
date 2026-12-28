import {
  NameTagsFigure,
  NotebookFigure,
  SnapshotFigure,
} from "../studio-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  notebook: NotebookFigure,
  snapshot: SnapshotFigure,
  "name-tags": NameTagsFigure,
} satisfies FigureGroup<"studio">
