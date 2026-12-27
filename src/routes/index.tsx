import { createFileRoute } from "@tanstack/react-router"
import interUrl from "@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2?url"
import { Landing } from "@/components/landing"
import { uiIn } from "@/i18n"
import { readSnapshot } from "@/hooks/use-progress"
import { readTrack } from "@/lib/track"

const URL = "https://kelas.zakiego.com/"
const IMAGE = `${URL}og.png?v=2`

export const Route = createFileRoute("/")({
  loader: () => ({ snapshot: readSnapshot(), track: readTrack() }),
  head: ({ match }) => {
    const t = uiIn(match.context.lang).meta
    return {
      meta: [
        { title: t.landingTitle },
        { name: "description", content: t.landingDescription },
        { name: "theme-color", content: "#e1eaee" },
        { property: "og:type", content: "website" },
        { property: "og:url", content: URL },
        { property: "og:title", content: t.landingTitle },
        { property: "og:description", content: t.landingDescription },
        { property: "og:image", content: IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        {
          property: "og:image:alt",
          content: t.imageAlt,
        },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: t.landingTitle },
        { name: "twitter:description", content: t.landingDescription },
        { name: "twitter:image", content: IMAGE },
      ],
      links: [
        { rel: "canonical", href: URL },
        // Like the body font in the root route, so the headline doesn't change shape.
        {
          rel: "preload",
          href: interUrl,
          as: "font",
          type: "font/woff2",
          crossOrigin: "anonymous",
        },
      ],
    }
  },
  component: Landing,
})
