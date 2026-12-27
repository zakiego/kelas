import * as css from "sugar-high/lang/css"
import * as html from "sugar-high/lang/html"
import { LivePage } from "@/components/lesson/live-page"
import { PageHeard } from "@/components/lesson/page-heard"
import { words } from "@/components/lesson/page-words"
import { checkPage } from "./page-check"
import { suggestCss, suggestHtml } from "./suggest-page"

// Everything the app needs for html steps. It comes with the file of a path that has
// them (scripts/lessons/build.ts), so other pages don't download it.
export const pageKit = {
  languages: { html, css },
  check: checkPage,
  suggest: { html: suggestHtml, css: suggestCss },
  words,
  LivePage,
  PageHeard,
}
