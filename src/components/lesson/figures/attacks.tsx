import { BlankNote, Curtain, GuestBook } from "../attack-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  "blank-note": BlankNote,
  "guest-book": GuestBook,
  curtain: Curtain,
} satisfies FigureGroup<"attacks">
