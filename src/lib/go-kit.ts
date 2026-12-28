import { explainGo, sentence, wordsOf } from "./go-errors"
import { formatGo, goState, runGo, warmGo, watchGo } from "./go-runner"
import { suggestGo } from "./suggest-go"

// Everything the app needs for Go steps. It comes with the file of a path that has them
// (scripts/lessons/build.ts), so other pages don't download it.
export const goKit = {
  explain: explainGo,
  sentence,
  wordsOf,
  format: formatGo,
  run: runGo,
  state: goState,
  suggest: suggestGo,
  warm: warmGo,
  watch: watchGo,
}
