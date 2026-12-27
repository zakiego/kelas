import {
  Buckets,
  Change,
  Fingerprint,
  Letters,
  OneWay,
  Same,
} from "../hash-scenes"
import type { FigureGroup } from "./names"

export const figures = {
  fingerprint: Fingerprint,
  same: Same,
  change: Change,
  "one-way": OneWay,
  letters: Letters,
  buckets: Buckets,
} satisfies FigureGroup<"hashing">
