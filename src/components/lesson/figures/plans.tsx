import { Climb, Coins, Moving, Roads, Route, Window } from "../plan-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  window: Window,
  moving: Moving,
  climb: Climb,
  roads: Roads,
  coins: Coins,
  route: Route,
} satisfies FigureGroup<"plans">
