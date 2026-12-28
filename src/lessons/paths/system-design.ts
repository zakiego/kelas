import { definePath } from "../types"
import { advanced } from "./system-design-advanced"
import { basic } from "./system-design-basic"
import { intermediate } from "./system-design-intermediate"

export const systemDesign = definePath({
  slug: "system-design",
  title: "System design",
  summary:
    "Decide which parts an app needs, how many people they can serve, and what happens when one breaks",
  levels: [basic, intermediate, advanced],
})
