import { GuestKey, HalfTicket, OwnFinger, RoundTrip } from "../oauth-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  "guest-key": GuestKey,
  "round-trip": RoundTrip,
  "half-ticket": HalfTicket,
  "own-finger": OwnFinger,
} satisfies FigureGroup<"oauth">
