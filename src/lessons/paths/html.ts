import { definePath } from "../types"
import { htmlBasic } from "./html-basic"
import { htmlIntermediate } from "./html-intermediate"

export const html = definePath({
  slug: "html",
  title: "HTML and CSS",
  summary: "Build pages that work for everyone, on every screen",
  levels: [htmlBasic, htmlIntermediate],
})
