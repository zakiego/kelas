import { defineConfig } from "vite"
import { cloudflare } from "@cloudflare/vite-plugin"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { keepFiles } from "./scripts/keep-files"
import { lessonFiles } from "./scripts/lessons/plugin"
import { pythonAssets } from "./scripts/python/plugin"

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    lessonFiles(),
    pythonAssets(),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    keepFiles(),
  ],
})
