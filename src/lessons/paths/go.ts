import { definePath } from "../types"
import { goAdvanced } from "./go-advanced"
import { goBasic } from "./go-basic"
import { goIntermediate } from "./go-intermediate"

export const go = definePath({
  slug: "go",
  title: "Learn Go",
  summary:
    "Learn to write programs in Go, from printing a line to a small web server that handles many requests at once",
  levels: [goBasic, goIntermediate, goAdvanced],
})
