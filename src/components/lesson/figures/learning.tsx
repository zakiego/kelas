import {
  Covers,
  Examples,
  Fog,
  OneKnob,
  Squares,
  Strides,
} from "../learning-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  examples: Examples,
  "one-knob": OneKnob,
  squares: Squares,
  fog: Fog,
  strides: Strides,
  covers: Covers,
} satisfies FigureGroup<"learning">
