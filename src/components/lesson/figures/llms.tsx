import { Blocks, Desk, NextBlock, Order, Print, SpinWheel } from "../llm-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  blocks: Blocks,
  "next-block": NextBlock,
  wheel: SpinWheel,
  desk: Desk,
  print: Print,
  order: Order,
} satisfies FigureGroup<"llms">
