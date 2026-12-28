import { definePath } from "../types"
import { goBasic } from "./go-basic"
import { goIntermediate } from "./go-intermediate"

export const go = definePath({
  slug: "go",
  title: "Learn Go",
  summary: "From your first program to types and packages of your own",
  levels: [goBasic, goIntermediate],
})
