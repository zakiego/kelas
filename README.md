# Kelas

Learn how the web works by trying it, one small step at a time.

Live at [kelas.zakiego.com](https://kelas.zakiego.com).

## What's inside

- **Paths**: a path is a list of short lessons, each on its own page. A lesson opens once the one before it is passed.
- **Steps**: every lesson is a few steps, shown one per screen: read (the analogy lives in the text, plus a demo you click through), try it, quiz, fill the blank, or run code.
- **Code in the browser**: JavaScript and TypeScript run in a Web Worker with a time limit, so a loop can't freeze the page.

## Stack

- [TanStack Start](https://tanstack.com/start) on Cloudflare Workers
- [shadcn/ui](https://ui.shadcn.com) on the [ui-sdk](https://ui-sdk.dev) base, Tailwind CSS 4
- [Shiki](https://shiki.style) for code colors (server side), [sugar-high](https://sugar-high.vercel.app) for the editor, [Sucrase](https://sucrase.io) to strip TypeScript types

## Run it

```bash
pnpm install
pnpm dev
```

## Add a path

A path is one file in `src/lessons/paths/`. Copy `go.ts`, change the lessons, then add it to `paths` in `src/lessons/index.ts`.

Step types live in `src/lessons/types.ts`: `read`, `quiz`, `fill`, `run`, `hash-lab` and `code`.

## Deploy

```bash
pnpm deploy
```

`src/server.ts` sends any path the app doesn't own to the same path on belajar.zakiego.com, so old links keep working.
