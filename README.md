# Kelas

Learn how the web works by trying it, one small step at a time.

Live at [kelas.zakiego.com](https://kelas.zakiego.com).

## What's inside

- **Two languages**: English and Indonesian, picked in the settings and kept in a cookie.
- **Roadmap**: Web developer, a list of stages from JavaScript to TypeScript, ui-sdk, hashing, hash tables, JWTs and auth, at `/roadmap`.
- **Paths**: a path is a list of short lessons, each on its own page. A lesson opens once the one before it is passed.
- **Steps**: every lesson is a few steps, shown one per screen: read (the analogy lives in the text, plus a demo you click through), try it, quiz, write a line or two of code from an empty editor, or explain it in your own words and have AI check it.
- **Code in the browser**: JavaScript, TypeScript, small Go snippets and ui-sdk components run in a Web Worker with a time limit, so a loop can't freeze the page. TypeScript steps are also checked by the real compiler, which loads only there.

## Stack

- [TanStack Start](https://tanstack.com/start) on Cloudflare Workers
- [shadcn/ui](https://ui.shadcn.com) on the [ui-sdk](https://ui-sdk.dev) base, Tailwind CSS 4
- [Shiki](https://shiki.style) for the colors of code samples (while building, see `scripts/code-colors`), [sugar-high](https://sugar-high.vercel.app) for the editor, [Sucrase](https://sucrase.io) to strip TypeScript types

## Run it

```bash
pnpm install
pnpm dev
```

## Add a path

1. Write it in English in `src/lessons/paths/`. Copy `go.ts` and change the lessons.
2. Add it to a stage of `roadmap` in `src/lessons/index.ts`, or to `others` if it stands alone.
3. Write the Indonesian in `src/i18n/id/lessons/`, one file per path, and add it to `src/i18n/id/index.ts`. It holds only the words, in the same step order. `pnpm typecheck` lists whatever is missing. The glossary and the voice are in [DESIGN.md](DESIGN.md) under Languages.
4. Draw its picture in `src/components/path-picture.tsx`: a scene, a small mark and a hue, from the path's own subject. `pnpm typecheck` fails until it's there.
5. Run `pnpm check:lessons`. It looks for English left in the Indonesian text and checks that every `write` step accepts its own solution in both languages.

Changing the words of an existing step means changing both files. Text outside the lessons (buttons, figures, error messages) is in `src/i18n/en.ts` and `src/i18n/id/ui.ts`. Get it with `useUi()`, and get lessons with `useLessons()`.

### Step types

Step types live in `src/lessons/types.ts`: `read`, `quiz`, `write`, `hash-lab`, `code` and `essay`. For typed questions use `write`: the learner starts from an empty editor and the code is checked by running it. Add `cases` with other values, so an answer that only fits the ones on screen doesn't pass. `lang: "http"` is for cookie headers, checked by where the cookie goes, and `page: true` gives a js step a stand-in `document` and `localStorage`.

The editor suggests names from the given code and from the lists in `src/lib/suggest-words.ts`. When a lesson needs a method or a component that isn't listed there, add it.

An `essay` step has a question, the key points a good answer must cover and a sample answer. The server grades it in `src/lib/essay.server.ts`. Ask about a situation, not a definition, and only list key points the lesson has already taught. Progress is saved by step number, so swap a step in place or add a new lesson at the end of a path. Don't insert a step into an existing lesson.

## Deploy

```bash
pnpm deploy
```

`src/server.ts` sends any path the app doesn't own to the same path on belajar.zakiego.com, so old links keep working.
