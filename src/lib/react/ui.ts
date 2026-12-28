// The parts of ui-sdk that lessons use, for the worker. A file of its own that takes React
// from engine.ts, so only the ui-sdk lessons download it. A lesson with another part
// needs it here too.
import * as dialog from "@ui-sdk/react/dialog"
import * as input from "@ui-sdk/react/input"
import * as switches from "@ui-sdk/react/switch"
import { XIcon } from "lucide-react"

export const parts: Record<string, object> = {
  "@ui-sdk/react/dialog": dialog,
  "@ui-sdk/react/input": input,
  "@ui-sdk/react/switch": switches,
  "lucide-react": { XIcon },
}
