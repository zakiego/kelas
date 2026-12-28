import { definePath } from "../types"
import { goAdvanced } from "./go-advanced"
import { goBasic } from "./go-basic"
import { goIntermediate } from "./go-intermediate"

export const go = definePath({
  slug: "go",
  title: "Learn Go",
  summary:
    "From your first program to a small web server that does many things at once",
  levels: [goBasic, goIntermediate, goAdvanced],
})
