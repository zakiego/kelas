# Kelas

Learn how the web works by trying it, one small step at a time.

Live at [kelas.zakiego.com](https://kelas.zakiego.com).

## What's inside

- **Roadmap**: Web developer, a list of stages from JavaScript to TypeScript, ui-sdk, hashing, hash tables, JWTs and auth, at `/roadmap`.
- **Paths**: a path is a list of short lessons, each on its own page. A lesson opens once the one before it is passed.
- **Steps**: every lesson is a few steps, shown one per screen: read (the analogy lives in the text, plus a demo you click through), try it, quiz, write a line or two of code from an empty editor, or explain it in your own words and have AI check it.
- **Code in the browser**: JavaScript, TypeScript, small Go snippets and ui-sdk components run in a Web Worker with a time limit, so a loop can't freeze the page. TypeScript steps are also checked by the real compiler, which loads only there.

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

A path is one file in `src/lessons/paths/`. Copy `go.ts`, change the lessons, then add it to a stage of `roadmap` in `src/lessons/index.ts`, or to the `paths` list after the roadmap if it stands alone.

Step types live in `src/lessons/types.ts`: `read`, `quiz`, `write`, `fill`, `run`, `hash-lab`, `code` and `essay`. For typed questions use `write`: the learner starts from an empty editor and the code is checked by running it. Add `cases` with other values, so an answer that only fits the ones on screen doesn't pass. `lang: "http"` is for cookie headers, checked by where the cookie goes, and `page: true` gives a js step a stand-in `document` and `localStorage`.

The editor suggests names from the given code and from the lists in `src/lib/suggest-words.ts`. When a lesson needs a method or a component that isn't listed there, add it.

An `essay` step has a question, the key points a good answer must cover and a sample answer. The server grades it in `src/lib/essay.server.ts`. Ask about a situation, not a definition, and only list key points the lesson has already taught. Progress is saved by step number, so swap a step in place or add a new lesson at the end of a path. Don't insert a step into an existing lesson.

## Deploy

```bash
pnpm deploy
```

`src/server.ts` sends any path the app doesn't own to the same path on belajar.zakiego.com, so old links keep working.
