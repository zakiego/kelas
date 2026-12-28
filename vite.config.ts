import { defineConfig } from "vite"
import { cloudflare } from "@cloudflare/vite-plugin"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { goAssets } from "./scripts/go/plugin"
import { keepFiles } from "./scripts/keep-files"
import { lessonFiles } from "./scripts/lessons/plugin"
import { licenses, notePackages } from "./scripts/licenses/plugin"
import { pythonAssets } from "./scripts/python/plugin"
import { reactAsset } from "./scripts/react/plugin"

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    lessonFiles(),
    pythonAssets(),
    goAssets(),
    reactAsset(),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    keepFiles(),
    notePackages(),
    licenses(),
  ],
  worker: { plugins: () => [notePackages()] },
})
