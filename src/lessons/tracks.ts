import type { Track } from "./types"

// Goals, each a list of stages. Only put in what exists: the whole plan is in
// docs/CURRICULUM.md. `levels` picks some of a path's levels, without it a stage has
// all of them.
export const tracks = [
  {
    slug: "web",
    title: "Web developer",
    summary: "From your first line of JavaScript to how logins stay safe",
    stages: [
      {
        title: "Write code",
        parts: [{ path: "javascript", levels: ["basic"] }],
      },
      {
        title: "Make a page",
        parts: [
          { path: "html", levels: ["basic"] },
          { path: "how-the-web-works", levels: ["basic"] },
        ],
      },
      {
        title: "Write real programs",
        parts: [
          { path: "javascript", levels: ["intermediate"] },
          { path: "git", levels: ["basic"] },
        ],
      },
      {
        title: "Add types",
        parts: [{ path: "typescript", levels: ["basic"] }],
      },
      // Before React Intermediate, which loads data.
      {
        title: "Talk to a server",
        parts: [{ path: "how-the-web-works", levels: ["intermediate"] }],
      },
      {
        title: "Build UI",
        parts: [
          { path: "react", levels: ["basic"] },
          { path: "ui-sdk" },
          { path: "react", levels: ["intermediate"] },
        ],
      },
      {
        title: "How the web keeps data",
        parts: [
          { path: "hashing", levels: ["basic"] },
          { path: "hash-tables", levels: ["basic"] },
        ],
      },
      {
        title: "Log people in",
        parts: [{ path: "passwords" }, { path: "jwt" }, { path: "auth" }],
      },
      {
        title: "Ship it",
        parts: [
          { path: "git", levels: ["intermediate"] },
          { path: "testing", levels: ["basic"] },
          { path: "docker-and-deploys" },
          { path: "html", levels: ["intermediate"] },
        ],
      },
      {
        title: "Go deeper",
        parts: [
          { path: "typescript", levels: ["intermediate", "advanced"] },
          { path: "javascript", levels: ["advanced"] },
          { path: "react", levels: ["advanced"] },
          { path: "testing", levels: ["intermediate"] },
        ],
      },
    ],
  },
  {
    slug: "cs",
    title: "Computer science",
    summary: "Why some code stays fast when there's more data",
    stages: [
      {
        title: "Write code",
        parts: [{ path: "javascript", levels: ["basic"] }],
      },
      {
        title: "Count the work",
        parts: [{ path: "algorithms", levels: ["basic"] }],
      },
      { title: "Turn anything into a number", parts: [{ path: "hashing" }] },
      { title: "Find things fast", parts: [{ path: "hash-tables" }] },
      {
        title: "Solve bigger problems",
        parts: [{ path: "algorithms", levels: ["intermediate", "advanced"] }],
      },
    ],
  },
  {
    slug: "security",
    title: "Security",
    summary: "How logins get broken, and how to build ones that hold",
    stages: [
      {
        title: "Write code",
        parts: [{ path: "javascript", levels: ["basic"] }],
      },
      {
        title: "The pieces",
        parts: [
          { path: "hashing", levels: ["basic"] },
          { path: "hash-tables", levels: ["basic"] },
          { path: "how-the-web-works", levels: ["basic"] },
        ],
      },
      {
        title: "Prove who you are",
        parts: [
          { path: "passwords" },
          { path: "jwt" },
          { path: "auth", levels: ["basic"] },
        ],
      },
      {
        title: "Break it, then fix it",
        parts: [
          { path: "auth", levels: ["intermediate"] },
          { path: "web-attacks" },
        ],
      },
      {
        title: "Log in with less risk",
        parts: [
          { path: "auth", levels: ["advanced"] },
          { path: "log-in-with-another-site" },
          { path: "passkeys" },
        ],
      },
    ],
  },
  {
    slug: "backend",
    title: "Backend",
    summary: "Build the part users never see",
    stages: [
      {
        title: "Write code",
        parts: [{ path: "javascript", levels: ["basic", "intermediate"] }],
      },
      {
        title: "Answer requests",
        parts: [{ path: "how-the-web-works" }, { path: "build-an-api" }],
      },
      { title: "Keep data", parts: [{ path: "sql" }] },
      {
        title: "Find data fast",
        // Hash tables Intermediate builds on Hashing Intermediate.
        parts: [{ path: "hashing" }, { path: "hash-tables" }],
      },
      {
        title: "Log people in",
        parts: [{ path: "passwords" }, { path: "jwt" }, { path: "auth" }],
      },
      {
        title: "Ship it",
        parts: [
          { path: "git" },
          { path: "testing" },
          { path: "docker-and-deploys" },
        ],
      },
      { title: "Learn a language for servers", parts: [{ path: "go" }] },
      { title: "Grow", parts: [{ path: "system-design" }] },
    ],
  },
  {
    slug: "ai",
    title: "AI and machine learning",
    summary:
      "From your first line of code to a model that learns from examples",
    stages: [
      {
        title: "Write code",
        parts: [{ path: "python", levels: ["basic"] }],
      },
      {
        title: "Use it well",
        parts: [{ path: "how-llms-work", levels: ["basic"] }],
      },
      {
        title: "Learn from examples",
        parts: [{ path: "machine-learning", levels: ["basic"] }],
      },
      {
        title: "Write Python for data",
        parts: [{ path: "python", levels: ["intermediate"] }],
      },
      {
        title: "Trust the numbers",
        parts: [{ path: "machine-learning", levels: ["intermediate"] }],
      },
      // Only the last level is written in JavaScript.
      {
        title: "Add JavaScript",
        parts: [{ path: "javascript", levels: ["basic"] }],
      },
      {
        title: "Write real programs",
        parts: [{ path: "javascript", levels: ["intermediate"] }],
      },
      {
        title: "Build with LLMs",
        parts: [{ path: "how-llms-work", levels: ["intermediate"] }],
      },
      {
        title: "Look inside",
        parts: [
          { path: "machine-learning", levels: ["advanced"] },
          { path: "how-llms-work", levels: ["advanced"] },
        ],
      },
    ],
  },
] as const satisfies Tracks

type Tracks = readonly (Omit<Track, "stages"> & {
  stages: readonly {
    title: string
    parts: readonly {
      path: string
      levels?: readonly NonNullable<
        Track["stages"][number]["parts"][number]["levels"]
      >[number][]
    }[]
  }[]
})[]
