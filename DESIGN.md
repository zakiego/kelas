# Kelas design

## Languages

Kelas is in English and Indonesian. The English text is written in the lesson files and `src/i18n/en.ts`, the Indonesian in `src/i18n/id/`. How to add a path in both is in README.md.

Indonesian voice: a friend explaining to a beginner. Casual words (cuma, kalau, gampang, soal), always "kamu", always "tidak" (not "nggak" or "tak"). Say the idea again in Indonesian, don't translate word for word, and swap an analogy that doesn't land: the coat check became penitipan barang, the snow globe a shuffled deck of cards, the smoothie jus. Headlines and buttons are one phrase with no full stop, and there are no long dashes. Security claims in the auth and JWT paths have to mean exactly the same in both.

Glossary, the same in every path:

| English | Indonesian |
| --- | --- |
| path | materi |
| lesson, step | pelajaran, langkah |
| roadmap | roadmap |
| hint | petunjuk |
| reading step | langkah bacaan |
| value, number, text | nilai, angka, teks |
| letter | huruf |
| variable, box | variabel, kotak |
| list | daftar |
| print | cetak |
| give back, return | kembalikan, return |
| run (code) | jalan, jalankan |
| log in, log out (in a lesson) | login, logout |
| Sign in, Sign out (buttons) | Masuk, Keluar |
| expire, expired | kedaluwarsa |
| attacker, thief | penyerang, pencuri |
| seal (of a token) | segel |
| wristband, ticket stub | gelang konser, tiket penitipan |
| authentication, authorization | autentikasi, otorisasi |
| teammate | rekan setim |

Stay in English, because Indonesian developers say them that way: array, string, function, loop, object, type, field, union, slot, key, hash, hash table, bucket, collision, token, payload, header, signature, secret, session id, cookie, flag, script, server, browser, request, database, password, encode, component names, props, state, focus, screen reader, dialog, switch, trigger, output, error, deploy. Explain one in plain Indonesian where the lesson introduces it.

Code and what it prints stay in English, comments in code are translated. When a prompt names an output, put it in backticks, exactly as in `expected`.

## Decisions

- 2026-12-05, lesson screen: round 1 offered Workspace (light split IDE), Stage (dark one-step-per-screen) and Article (warm scrolling explainer). Zaki leaned to Workspace, then asked for it to be less like DataCamp.
- 2026-12-05, exercise screen: round 2 offered Notebook (one column of cells, output under each), Canvas (your code moves a visual) and Inline (the task and the tests live inside the file). Agent's pick, not Zaki's: Notebook for the lesson layout, Canvas for the code step. Why: watching keys land in buckets teaches more than console text, and it drops DataCamp's fixed instruction panel, editor-over-console and Submit button.
- 2026-12-05, code step: a Canvas/Inline switcher was added, then removed. Zaki: "I dont understand. Just make like before". Keep one way to do the code step, Canvas.
- 2026-12-05, content: two kinds. Short lessons are one page (hashing). Paths are many lessons, each its own page, with an overview at /paths/<slug> (Go, ui-sdk). Every lesson page uses the same step player.
- 2026-12-05, exercises: a code step never asks for a whole function at once. Split it into small fill-in steps, each one changing the visual. Zaki: "you should create step by step, path, instead of give question thats fucking hard". Path lessons lock until the one before is passed.
- 2026-12-05, hashing: turned from one short lesson into a 6-lesson beginner path (what, same, change, one-way, letters, build). Zaki: "You still not make hash beginnner friendly, you should make it as path, teach step by step". One idea per lesson: read two sentences, try it, check. /learn/hashing redirects to /paths/hashing.
- 2026-12-05, home: Ulik is a learning app, not a landing page with a catalog. Zaki: "we dont use landing page as catallg, we build learning app olatform". Home is a sidebar app: Continue learning, Your paths, Try next. Lessons stay full screen without the sidebar.
- 2026-12-05, reading steps: concepts get an analogy line and a small picture. Zaki: "On some materia, you need to give analogy, image or ekse".
- 2026-12-05, analogies and figures: no separate tip box. The analogy is written into the body text, and every figure is a demo that only moves when the learner clicks its button, one step per click (Replay at the end). Zaki: "what i want is not tip like that, its really you put it on the text as materia", "animation that active move and really move, user need click so animation move".
- 2026-12-05, phone width: code blocks and editors run edge to edge inside lesson cards on phones (the `bleed` utility). Zaki: "its make the width very small". Replaced on 2026-12-25, see code block gutter.
- 2026-12-05, lesson flow (round 3): Focus (one step per screen, Continue bar that turns green), Workbench (steps left, hands-on bench right), Guide (tutor chat). Zaki kept Focus. Before that: "Still bad styling and layout and flow. Please dont too atach with belajar.zakiego style, please use your style ass learning coding platform". Home and path pages follow the Focus look.
- 2026-12-05, code surfaces: light editor (Vitesse Light colors, file name bar, green Run in the bar, output attached inside the same frame), no dark terminal blocks. Zaki: "i dont like the current terminak style, make it better". Editable code is 16px on phones and wraps, so iOS never zooms on focus ("avoid zoom in phonne").
- 2026-12-05, phone keyboard: the Continue bar hides while a text field has focus on touch screens, so it never rides up over the step. Zaki: "sometimes input doesnt need to be up", "I mesn the continue button".
- 2026-12-05, name: the app is Kelas at kelas.zakiego.com (code name was Ulik). Unknown paths there 301 to the same path on belajar.zakiego.com, so old kelas links keep working.
- 2026-12-05, accounts: sign in with GitHub (Google turns on when its keys are set). Progress stays in the browser first and syncs to the Lumbung database `kelas` when signed in; sign-in merges both, so no device erases another.
- 2026-12-05, app size on desktop: the whole app scales up from 1024px wide (root font 112.5%, then 125% from 1280px) so screens fill the window. Every size is in rem so it all grows together, and phones stay at 16px. Zaki: "Feels like too many empty size, i mean i want to more zoom in", then "not only hashing, but the whole app".
- 2026-12-05, landing page: round 1 offered Desk (split hero with a real lesson card you play), Stage (the page is a 3-step lesson) and Paper (warm paper, serif, a big hash grid). All three are light, so the page doesn't look like the dark landing pages of the other zakiego OSS repos ("use separated design, dont like other oss"). Zaki kept Desk, but not its mint green and teal: "i dont like the color". Round 2 tried Desk in Tomato, Butter and Blush. Zaki: "Give calm color". Round 3 offered low-chroma palettes: Stone (warm greige, clay accent), Mist (cool white, dusty blue) and Sage (soft paper, muted sage). Zaki kept Mist. It is scoped to the `.landing` class, so the app keeps its own colors until he says otherwise. The landing lives at `/` and the app home moved to `/home`. The landing is the one page open without signing in; every app page still requires sign-in.
- 2026-12-05, AI tutor: select text in a lesson, an "Ask AI" pill opens a docked right panel with the quote attached (⌘K too). It guides with hints and questions and only gives a step's answer once that step is solved, then shows "Show answer". Zaki: "AI should guide, except user finish the question, then can get also the answer". Calls go through Simpang (key `kelas-tutor`, $20/month cap).
- 2026-12-05, roadmap: one roadmap, Web developer, at /roadmap. Its stages are JavaScript, TypeScript, ui-sdk, then hashing, hash tables and JWTs. Zaki: "Lets start with javascript, typescript, ui-sdk, and hashing". Hash tables and JWTs sit after hashing because both build on it. Paths aren't locked by the roadmap, only lessons inside a path lock. The fake "Soon" cards are gone, every path listed is real. Go stays as a path outside the roadmap.
- 2026-12-25, auth path: Zaki asked for lessons about auth, above all where to store a JWT ("Tambah materi soal auth. Silakan design kelasnya, salah satu yang aku mau tau, di mana menyimpan jwt, dll"). The rest of this entry is the agent's pick, not Zaki's. It's its own 10-lesson path right after JWTs, in the same roadmap stage. The storage answer (an HttpOnly cookie) comes early, in lesson 3, and the lessons after it show what that protects from and what it costs. Security claims follow the OWASP cheat sheets, MDN, RFC 9700 and the IETF draft on browser-based apps, so check those before changing one. Passwords and OAuth are left for a later path. The questions were made harder before the first release. Zaki: "Quiz input masih terllau gampang, buat lebih sulit agar user dipaksa memahami dan mmenginput sendiri dari 0". So quizzes use situations the reading step didn't show, run steps leave an empty spot where the learner writes a whole line or check, and hints point at where to look without giving the code.
- 2026-12-25, auth figures: agent's pick, not Zaki's. Storage, theft, HttpOnly, CSRF and refresh share one layout, a stack of named places, and the token is a key chip that slides between them, so the learner always sees who holds it.
- 2026-12-25, code block gutter: code blocks no longer run edge to edge on phones. The frame lines up with the step's text (the 16px page gutter) and keeps its rounded corners. To keep the code from getting cramped again, the padding inside the frame is 12px on phones and 16px from 640px up. The `bleed` utility is gone. Zaki: "Kasih space kiri kaan, jangan sampai ujung banget".
- 2026-12-25, typed questions: the learner writes the code from an empty editor, a line or a short piece at a time. Zaki: "Quiz input masih terllau gampang, buat lebih sulit agar user dipaksa memahami dan mmenginput sendiri dari 0". The 50 `fill` and `run` steps in the seven paths became `write` steps in the same place, so saved progress still fits. The 2026-12-05 rule stays: never a whole program at once. What makes them harder is understanding, not size.
  - The prompt says what the result should do, never which token to type. It uses a situation the reading step didn't show, so copying the example isn't enough. The first lesson of a path stays gentle and later ones ask for more.
  - Hints come one per different wrong try: the idea, where to look, nearly there. "Show answer" comes after the fourth, and the learner still types it in.
  - Code is checked by running it, also with values that aren't on screen, never by comparing text. TypeScript steps go through the real compiler (about 1 MB, loaded only on those steps), Go through a small runner in `go-lite.ts`, and ui-sdk steps through a stand-in that presses and types on the component (`ui-lite.ts`).
  - Touch screens get a row of code symbols under the editor, and curly quotes and long dashes from the phone keyboard turn back into plain ones.
- 2026-12-25, auth typed questions: the 13 `fill` and `run` steps in the auth path are `write` steps now too, in the same place, under the rules of the typed questions entry above. The orchestrator thread asked for it because of the same feedback from Zaki. How it's checked is the agent's pick, not Zaki's.
  - Cookie headers are written in full as `http` steps. `cookie-lite.ts` reads them the way RFC 6265bis says a browser does, then the step prints where the cookie goes: a page on the site, plain HTTP, a form on another site, a script. So flags pass in any order and letter case, `Strict` is as good as `Lax`, and `Expires` in the past logs out as well as `Max-Age=0`.
  - A cookie without `SameSite` prints "in some browsers", because only some browsers treat it as `Lax`. Don't make it pass.
  - Steps marked `page` run next to a stand-in for `document` and `localStorage` (`page-lite.ts`). The XSS step checks that the comment shows as typed and that its hidden code didn't run, so `textContent`, `append` and escaping all pass.
- 2026-12-25, essay step: a new format where the learner explains something in a few sentences and AI checks it. Zaki: "Tambah format pertanyaan esai, periksa dengan AI", after "Quiz input masih terllau gampang, buat lebih sulit agar user dipaksa memahami dan mmenginput sendiri dari 0". The rest of this entry is the agent's pick, not Zaki's. The question is a situation, never a definition. The server grades against key points stored in the lesson, for understanding only, in English or Indonesian. "Not yet" gives one nudge and keeps the text in place. The sample answer shows after passing, or on request after 3 real tries, and both count as done. If the check fails twice in a row, "Compare it yourself" shows the sample and finishes the step, so an AI outage never locks a path. First essays: hashing (One way only), hash tables (Look a key up), JWTs (The seal) and auth (Pick the storage). Each took the place of a quiz, so saved progress still fits.
- 2026-12-26, format button: the js, ts and tsx editors get a Format button next to Run. Zaki: "Add prettify code", with a phone screenshot of a right answer typed as one run-on block. The rest of this entry is the agent's pick, not Zaki's.
  - It only works when tapped, or with Shift+Alt+F. Go and `http` steps don't have it, because Prettier can't read them.
  - Prettier runs in the browser and loads on the first tap, about 115 KB for js and 140 KB for ts and tsx. The style is the one the lessons use, with lines of 40 characters, because a phone fits about 34 and wrapped lines lose their indentation.
  - The learner's part is formatted together with the given code, then cut out again, so it's indented like the solutions. If the whole program isn't the same as before, the text stays as typed.
  - Broken code stays as typed, with one line saying it can't be formatted yet. It never says where the mistake is.
  - It doesn't run the code, and formatting a wrong answer then running it again isn't a new wrong try.
- 2026-12-26, code size: a setting for the font size of code. Zaki: "We need setting to change font size of code", with a phone screenshot where short lines wrapped. The rest of this entry is the agent's pick, not Zaki's.
  - Five sizes: Smallest, Small, Default, Large, Largest. On phones that's 12, 13, 16, 18 and 20px, and from 640px up 11, 12, 13.5, 16 and 18px, times the desktop scaling. Default is what each surface had before, so nothing changes until the learner picks. On phones that means 16px in the editor and 13.5px in snippets and output.
  - One choice covers the editor, the given code, snippets, output, expected output and code blocks in tutor replies. They all use the `code-text` utility, which reads `--code-size` and its line height `--code-line`. New code surfaces should use it too. Inline code, essay text and the file name bar don't change.
  - It lives in a Settings menu (the gear) in the lesson header, on every step. The editor bar was the other option, but reading and quiz steps show code without a bar, and at 320px the bar has to fit Run and Format. Settings a learner needs mid-lesson go in this menu, one group each. It stays open after a pick, so sizes can be compared.
  - Saved in the `kelas_code_size` cookie and rendered on `<html>` by the server, so nothing moves after load. The server sends the cookie back on every page load, because Safari drops cookies set by scripts after 7 days.
  - iPhones zoom into a focused field under 16px, and Zaki wants no zoom. So on iOS the small sizes lay the text field out at 16px or more and scale it down with a transform, which iOS ignores when it decides to zoom. Don't use `zoom` for this (it counts toward the font size) and don't turn off pinch zoom.
- 2026-12-26, two languages: the whole app and every lesson are in English and Indonesian, with a setting to switch. Zaki: "Tambah bahasa indoensia, bisa disetting". The rest of this entry is the agent's pick, not Zaki's.
  - The setting is in the lesson's gear menu next to Code size, in the account menu, and as its own button on the landing and login pages, which have no account menu before signing in. Picking a language applies right away and keeps the step and anything typed, so never put the language in a React `key`.
  - Saved in the `kelas_lang` cookie, so the server renders the right language with nothing moving after load. A first visit follows the browser's language, Indonesian or else English. It isn't in the URL, because `src/server.ts` sends unknown paths to belajar.zakiego.com, and it isn't in the database, so each device has its own choice.
  - A translation only holds words. Code, solutions, expected output, checks, the right quiz option, slugs and step order exist once, so grading and saved progress can't differ. The types are read from the English lessons, and a missing step, option or hint fails the typecheck.
  - Feedback travels as a key with its values (`fault.ts`), not as a sentence, so a note already on screen changes language too. TypeScript and the browser only speak English: the errors beginners hit are translated in `src/i18n/id/errors.ts`, the rest stay in English.
  - The Indonesian text is its own download, so English readers don't pay for it.
  - The tutor and the essay check are told which language the app is set to. That's the default, and they still answer in the language the learner writes in. Essays are graded against the same English key points in both.
