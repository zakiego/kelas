import {
  Behind,
  Notebooks,
  SlipsLine,
  SlipTwice,
  Tokens,
  Wiped,
} from "../fair-grow-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  notebooks: Notebooks,
  "slips-line": SlipsLine,
  "slip-twice": SlipTwice,
  tokens: Tokens,
  behind: Behind,
  wiped: Wiped,
} satisfies FigureGroup<"fair-grow">
