import { Blocks, Desk, NextBlock, Order, Print, SpinWheel } from "../llm-scenes"
import { Fetch, Forged, Inspect, NotesMap, Slips } from "../llm-build-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  blocks: Blocks,
  "next-block": NextBlock,
  wheel: SpinWheel,
  desk: Desk,
  print: Print,
  order: Order,
  "notes-map": NotesMap,
  fetch: Fetch,
  slips: Slips,
  forged: Forged,
  inspect: Inspect,
} satisfies FigureGroup<"llms">
