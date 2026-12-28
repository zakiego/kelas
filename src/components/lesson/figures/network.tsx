import { Blame, Books, Cake, Carts, Cogs, Fold } from "../network-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  fold: Fold,
  cogs: Cogs,
  blame: Blame,
  cake: Cake,
  carts: Carts,
  books: Books,
} satisfies FigureGroup<"network">
