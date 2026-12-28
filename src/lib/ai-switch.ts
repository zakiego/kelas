import { createIsomorphicFn } from "@tanstack/react-start"
import { useLoaderData } from "@tanstack/react-router"
import { env } from "cloudflare:workers"

// One setting on the Worker turns AI off everywhere, see README. The server puts it on
// <html>, so the browser never has to ask.
export const isAiOn = createIsomorphicFn()
  .server(() => env.AI_SWITCH !== "off")
  .client(() => document.documentElement.dataset.ai !== "off")

export const useAi = () => useLoaderData({ from: "__root__" }).ai

// What the AI routes answer while it's off, for a page that was open before.
const HEADER = "x-kelas-ai"
export const offResponse = () =>
  new Response("AI is off", { status: 503, headers: { [HEADER]: "off" } })
export const saysOff = (res: Response) => res.headers.get(HEADER) === "off"
