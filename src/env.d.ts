// Secrets set with `wrangler secret put`. They don't show up in `wrangler types`.
declare namespace Cloudflare {
  interface Env {
    // The files in /assets/, see src/server.ts.
    ASSETS: Fetcher
    LUMBUNG_TOKEN: string
    BETTER_AUTH_SECRET: string
    GITHUB_CLIENT_ID?: string
    GITHUB_CLIENT_SECRET?: string
    GOOGLE_CLIENT_ID?: string
    GOOGLE_CLIENT_SECRET?: string
    // Comma-separated emails allowed to sign in.
    ALLOWED_EMAILS?: string
    // The Simpang key for the tutor chat and essay checks (Anthropic API compatible).
    SIMPANG_API_KEY: string
    // "off" turns AI off everywhere, see README.
    AI_SWITCH?: string
  }
}

// Written by scripts/lessons while building, from src/lessons/paths and the
// translations.
declare module "virtual:outline/en" {
  import type { Outline } from "@/lessons/types"

  const outline: Outline
  export default outline
}
declare module "virtual:outline/id" {
  import type { Outline } from "@/lessons/types"

  const outline: Outline
  export default outline
}
declare module "virtual:python-files" {
  import type { Lockfile } from "pyodide"

  // Python's own files by name, see scripts/python/plugin.ts.
  export type PythonFile = { url: string; size: number; type: string }
  export type PythonFiles = Record<string, PythonFile>
  export const files: PythonFiles
  export const numpy: PythonFile
  export const info: Lockfile["info"]
}
declare module "virtual:go-files" {
  // Go's compiler and packages, see scripts/go/plugin.ts. `size` is after unpacking.
  export type GoFile = { url: string; size: number; download: number }
  export const files: Record<"tool" | "std" | "test" | "http", GoFile>
}
declare module "virtual:react-file" {
  // Where React for the worker is, see scripts/react.
  export const url: string
  // The half that draws on a server.
  export const server: string
  export const ui: string
}
declare module "virtual:lesson-files" {
  import type { LevelSteps } from "@/lessons/text"

  type Load = () => Promise<LevelSteps>
  export const files: Record<"en" | "id", Partial<Record<string, Load>>>
}
