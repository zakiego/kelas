import { definePath } from "../types"
import { goBasic } from "./go-basic"

export const go = definePath({
  slug: "go",
  title: "Learn Go",
  summary: "From your first program to functions that say when they fail",
  levels: [goBasic],
})
