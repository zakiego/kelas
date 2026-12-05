// Secrets set with `wrangler secret put`. They don't show up in `wrangler types`.
declare namespace Cloudflare {
  interface Env {
    LUMBUNG_TOKEN: string
    BETTER_AUTH_SECRET: string
    GITHUB_CLIENT_ID?: string
    GITHUB_CLIENT_SECRET?: string
    GOOGLE_CLIENT_ID?: string
    GOOGLE_CLIENT_SECRET?: string
    // The tutor chat's Simpang key (Anthropic API compatible).
    SIMPANG_API_KEY: string
  }
}
