import { defineConfig } from "vite"
import { cloudflare } from "@cloudflare/vite-plugin"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { codeColors } from "./scripts/code-colors/plugin"
import { keepFiles } from "./scripts/keep-files"

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    codeColors(),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    keepFiles(),
  ],
})
