import { Salted, SamePrint, SlowLock, SpareKey } from "../password-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  "same-print": SamePrint,
  salted: Salted,
  "slow-lock": SlowLock,
  "spare-key": SpareKey,
} satisfies FigureGroup<"passwords">
