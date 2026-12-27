import { LiveApp } from "@/components/lesson/live-app"
import { runComponent } from "./react-code"
import { warmReact } from "./react-runner"

// Everything the app needs for React steps. It comes with the file of a path that has
// them (scripts/lessons/build.ts), so other pages don't download it.
export const reactKit = {
  run: runComponent,
  warm: warmReact,
  LiveApp,
}
