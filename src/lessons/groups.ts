import type { PathSlug } from "./all"

// How the Paths page is divided. A path that isn't in here is listed at the end, under
// "more", so a new one is never missing.
export const GROUPS = [
  "start",
  "build",
  "login",
  "think",
  "ai",
  "more",
] as const
export type GroupId = (typeof GROUPS)[number]

const IN: Record<Exclude<GroupId, "more">, readonly PathSlug[]> = {
  start: ["javascript", "python", "html", "how-the-web-works"],
  build: [
    "typescript",
    "react",
    "ui-sdk",
    "build-an-api",
    "sql",
    "testing",
    "git",
    "docker-and-deploys",
    "system-design",
    "go",
  ],
  login: [
    "passwords",
    "jwt",
    "auth",
    "web-attacks",
    "log-in-with-another-site",
    "passkeys",
  ],
  think: ["hashing", "hash-tables", "algorithms"],
  ai: ["machine-learning", "how-llms-work"],
}

export const groupOf = (slug: string): GroupId =>
  GROUPS.find((g) => g !== "more" && IN[g].some((s) => s === slug)) ?? "more"
