import { createHash } from "node:crypto"
import type { TraceBlock } from "@/lessons/types"

// Names a recorded run in src/lessons/traces.json. Other code or other values to watch
// is another run.
export const traceKey = ({ code, watch }: Pick<TraceBlock, "code" | "watch">) =>
  createHash("sha256")
    .update(JSON.stringify([code.lang, code.src, watch]))
    .digest("hex")
    .slice(0, 12)
