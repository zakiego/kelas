import { GuestList, Messenger, NewCook } from "../damage-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  "guest-list": GuestList,
  messenger: Messenger,
  "new-cook": NewCook,
} satisfies FigureGroup<"damage">
