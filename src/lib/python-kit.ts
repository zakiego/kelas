import * as language from "sugar-high/lang/python"
import { explainPython } from "./python-errors"
import {
  drawPython,
  pythonState,
  runPython,
  warmPython,
  watchPython,
} from "./python-runner"
import { backspace, indentAfter, openLine, shiftLines } from "./python-indent"
import { suggestPython } from "./suggest-python"

// Everything the app needs for Python steps. It comes with the file of a path that has
// them (scripts/lessons/build.ts), so other pages don't download it.
export const pythonKit = {
  language,
  explain: explainPython,
  run: runPython,
  draw: drawPython,
  state: pythonState,
  warm: warmPython,
  watch: watchPython,
  suggest: suggestPython,
  backspace,
  indentAfter,
  openLine,
  shiftLines,
}
