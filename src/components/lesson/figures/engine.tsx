import { Balloons, LateAnswer, Notes, OneCook, Play } from "../engine-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  "one-cook": OneCook,
  notes: Notes,
  play: Play,
  balloons: Balloons,
  "late-answer": LateAnswer,
} satisfies FigureGroup<"engine">
