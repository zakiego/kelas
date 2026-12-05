import { createFileRoute } from "@tanstack/react-router"
import { Landing } from "@/components/landing"
import { readSnapshot } from "@/hooks/use-progress"

const URL = "https://kelas.zakiego.com/"
const TITLE = "Kelas: learn how code works by trying it"
const DESCRIPTION =
  "Short lessons on hashing, TypeScript and Go that you play in the browser"
const IMAGE = `${URL}og.png`

export const Route = createFileRoute("/")({
  loader: () => ({ snapshot: readSnapshot() }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "theme-color", content: "#f4f7f9" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "Kelas lesson card: hello changed to hellp and its hash changed",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: IMAGE },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: Landing,
})
