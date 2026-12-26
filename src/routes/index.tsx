import { createFileRoute } from "@tanstack/react-router"
import { Landing } from "@/components/landing"
import { uiIn } from "@/i18n"
import { readSnapshot } from "@/hooks/use-progress"

const URL = "https://kelas.zakiego.com/"
const IMAGE = `${URL}og.png`

export const Route = createFileRoute("/")({
  loader: () => ({ snapshot: readSnapshot() }),
  head: ({ match }) => {
    const t = uiIn(match.context.lang).meta
    return {
      meta: [
        { title: t.landingTitle },
        { name: "description", content: t.landingDescription },
        { name: "theme-color", content: "#f4f7f9" },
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
      links: [{ rel: "canonical", href: URL }],
    }
  },
  component: Landing,
})
