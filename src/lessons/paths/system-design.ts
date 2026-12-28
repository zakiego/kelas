import { definePath } from "../types"
import { advanced } from "./system-design-advanced"
import { basic } from "./system-design-basic"
import { intermediate } from "./system-design-intermediate"

export const systemDesign = definePath({
  slug: "system-design",
  title: "System design",
  summary: "Draw an app, put a crowd on it and see what gives way",
  levels: [basic, intermediate, advanced],
})
