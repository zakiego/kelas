import { HttpOnly, Steal } from "../auth-scenes"
import { Csrf } from "../csrf-scene"
import { Refresh } from "../refresh-scene"
import { Storage } from "../storage-scene"
import type { FigureGroup } from "./names"

export const figures = {
  storage: Storage,
  steal: Steal,
  "http-only": HttpOnly,
  csrf: Csrf,
  refresh: Refresh,
} satisfies FigureGroup<"auth">
