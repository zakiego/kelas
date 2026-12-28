import * as language from "sugar-high/lang/dockerfile"
import { dockerToJs } from "./docker-lite"

// Everything the app needs for docker steps. It comes with the file of a path that has
// them (scripts/lessons/build.ts), so other pages don't download it.
export const dockerKit = { language, toJs: dockerToJs }
