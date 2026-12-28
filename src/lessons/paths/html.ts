import { definePath } from "../types"
import { htmlBasic } from "./html-basic"
import { htmlIntermediate } from "./html-intermediate"

export const html = definePath({
  slug: "html",
  title: "HTML and CSS",
  summary:
    "Build and style pages that also work on a phone, with a keyboard and with a screen reader",
  levels: [htmlBasic, htmlIntermediate],
})
