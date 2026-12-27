import { Balloons, LateAnswer, Notes, OneCook, Play } from "../engine-scenes"
import { BackpackFigure, Links, TicketFigure } from "../program-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  links: Links,
  backpack: BackpackFigure,
  ticket: TicketFigure,
  "one-cook": OneCook,
  notes: Notes,
  play: Play,
  balloons: Balloons,
  "late-answer": LateAnswer,
} satisfies FigureGroup<"program">
