import { definePath } from "../types"
import { basic } from "./algorithms-basic"
import { intermediate } from "./algorithms-intermediate"

export const algorithms = definePath({
  slug: "algorithms",
  title: "Algorithms and Big O",
  summary: "See why code slows down, and keep it quick when the data grows",
  levels: [basic, intermediate],
})
