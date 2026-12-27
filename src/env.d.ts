// Secrets set with `wrangler secret put`. They don't show up in `wrangler types`.
declare namespace Cloudflare {
  interface Env {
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
  }
}

// Written by scripts/code-colors while building. Each sample is a flat list of
// length, color, length, color.
declare module "virtual:code-colors" {
  export const colors: string[]
  export const samples: Partial<Record<string, number[]>>
}
