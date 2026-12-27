import { Check, Token } from "../letter-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  token: Token,
  "check-token": Check,
} satisfies FigureGroup<"jwt">
