import {
  DiaryFigure,
  RebuildFigure,
  ShelvesFigure,
  UndoFigure,
} from "../shelf-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  "two-shelves": ShelvesFigure,
  undo: UndoFigure,
  "redo-on-top": RebuildFigure,
  diary: DiaryFigure,
} satisfies FigureGroup<"shelves">
