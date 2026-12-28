import { FreshNumber, OtherName, StampAndPicture } from "../passkey-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  stamp: StampAndPicture,
  "fresh-number": FreshNumber,
  "other-name": OtherName,
} satisfies FigureGroup<"passkeys">
