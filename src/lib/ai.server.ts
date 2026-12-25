import { env } from "cloudflare:workers"
import Anthropic from "@anthropic-ai/sdk"

// Model calls go through Simpang, which speaks the Anthropic API and tracks spend.
export const aiClient = () =>
  new Anthropic({ baseURL: env.AI_BASE_URL, apiKey: env.SIMPANG_API_KEY })
