import { Board, Booth, LineFigure, OneBook, TwoBooks } from "../fair-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  booth: Booth,
  queue: LineFigure,
  "one-book": OneBook,
  board: Board,
  "two-books": TwoBooks,
} satisfies FigureGroup<"fair">
