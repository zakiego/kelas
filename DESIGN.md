# Kelas design

## Languages

Kelas is in English and Indonesian. The English text is written in the lesson files and `src/i18n/en.ts`, the Indonesian in `src/i18n/id/`. How to add a path in both is in README.md.

Indonesian voice: a good teacher explaining to a beginner, relaxed and clear. Casual words (cuma, kalau, gampang, soal), always "kamu", always "tidak" (not "nggak" or "tak"). Say the idea again in Indonesian, don't translate word for word, and swap an analogy that doesn't land: the coat check became penitipan barang, the smoothie jus. When a figure acts out an analogy, both languages use that one. Headlines and buttons are one phrase with no full stop, and there are no long dashes. Security claims in the auth and JWT paths have to mean exactly the same in both.

Glossary, the same in every path:

| English | Indonesian |
| --- | --- |
| path | materi |
| lesson, step | pelajaran, langkah |
| roadmap | roadmap |
| track | jalur belajar |
| level (Basic, Intermediate, Advanced) | level (Dasar, Menengah, Lanjutan) |
| checkpoint | checkpoint |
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
| heading, note, stamp (of a letter) | kop, isi surat, cap |
| locker, shelf (in a coat check) | loker, rak |
| wristband, ticket stub | gelang konser, tiket penitipan |
| authentication, authorization | autentikasi, otorisasi |
| code (the authorization code of a login) | kode (`code` only as the name in an address or in code) |
| teammate | rekan setim |
| knob (of a model) | kenop |
| feature, label | fitur, label |
| guess, miss, times itself | tebakan, selisih (meleset for being off), dikuadratkan |
| object, field | object, field (KTP dan baris-barisnya) |
| draw (a render), draw again | render, menggambar ulang (never "gambar" alone, that's a picture) |
| credit (on a shop card) | saldo (never "kredit", that's a loan) |
| snapshot | potret |
| notebook (state) | buku catatan |
| name tag (a `key`) | tanda pengenal |
| the parent (of a component) | induk |
| to plug in, to pull out (an effect) | memasang, mencabut |
| cleanup | pembersihan |
| doorman (`memo`) | penjaga pintu |
| kitchen, table (server, browser) | dapur, meja |
| pocket (a ref) | saku |
| slip (an action) | slip |
| both, either, not | dan, atau, bukan |
| canceled | dibatalkan |
| copy, original | salinan, yang asli |
| ticket (a promise) | struk |
| counter (of a shop, for `export`) | etalase |
| backpack (a closure) | ransel |
| cook, line (of tasks) | juru masak, antrean |
| notes on his board (microtasks) | catatan di papannya |
| string (of a balloon, a reference) | tali |
| leak | kebocoran memori |
| test (noun), to test | test, menguji |
| caught, slipped through (a mistake) | tertangkap, tidak ketahuan (never "lolos", that's a test that passes) |
| broken copy, rewrite | salinan yang rusak, ditulis ulang |
| edge, limit | batas |
| plank, barrier (of the bridge) | papan, palang |
| stand-in, mock | pengganti, mock |
| cardboard | karton |
| lock (a mutex, in Go) | lock |
| to swap (the clock) | menukar |
| load (from a server) | muat, memuat |
| address (of a page) | alamat |
| answer (of a server) | jawaban |
| part (of a page) | bagian |
| lock (https) | gembok |
| envelope, postcard, box | amplop, kartu pos, kotak |
| copy (in a cache) | salinan |
| the stand (of a CDN) | kios |
| the trip (network time) | perjalanan |
| knock (preflight) | mengetuk |
| slope (of the loss) | kemiringan |
| bend (of a neuron) | tekukan |
| start (of a neuron, its bias) | nilai awal |
| to nudge (a knob) | menyenggol, senggolan |
| the walk back (backpropagation) | jalan mundur |
| asleep, awake (a neuron with ReLU) | tertidur, bangun |
| to turn a table (`.T`) | merebahkan |
| cut (of a cake, a paper) | potongan |
| to pay back (a loan) | melunasi |
| to look back, a look (attention) | menoleh, tolehan |
| share (of attention) | bagian |
| to peek | mengintip |
| place (of a word in a text) | tempat |
| station (of a block) | pos |
| examples, feedback (stages of training) | contoh, masukan |
| scaling, baseline | scaling, baseline |
| valley, hill | lembah, bukit |
| piece (of a word) | potongan |
| chance, slice (of a wheel) | peluang, irisan |
| likely | peluangnya besar, paling mungkin (never "mungkin" alone, that's maybe) |
| the desk | meja |
| hallucination | halusinasi |
| tool, slip (what a model fills in) | alat, formulir |
| booking (of a room) | reservasi (pesanan is for a shop or food) |
| guide, handbook | buku panduan, buku pegangan |
| job ad (a function type) | lowongan kerja |
| blank, label (of a generic) | bagian kosong, label |
| drawer (of a `Record`) | laci |
| switch, dial (states) | sakelar, kenop |
| sealed parcel, inspector (`unknown`, `satisfies`) | paket tersegel, petugas pemeriksa |
| gate, mold (a conditional type, `infer`) | gerbang, cetakan |
| tag on a key (a brand) | gantungan kunci |
| heading, level 2 (of a page) | judul, tingkat 2 |
| field (of a form) | kolom |
| sign, stall (headings) | papan nama, lapak |
| rule (CSS), property, value | aturan, properti, nilai |
| row, next to each other | jajaran, berjajar |
| bigger text (the browser's setting) | teks yang lebih besar (never "huruf besar", that's capitals) |
| vet for cats (variance) | dokter kucing |
| step (of work) | langkah |
| round (of a loop) | putaran |
| counting loop (`for` with a start, a condition and a step) | loop penghitung (bagian awal, syarat, langkah) |
| look (at one item) | kali lihat |
| sorted | terurut, diurutkan |
| nested loop, binary search | nested loop, binary search |
| to skip (half of a list) | mengabaikan, never melewati: that's also to go past each one |
| print (a hash as a fingerprint) | sidik jari |
| lock (what protects an account) | pengaman, because kunci is also the key |
| reset link, spare key | link reset, kunci cadangan |
| Continue with (the button) | Lanjutkan dengan |
| half of a ticket (`state`) | potongan karcis |
| table, row, column (of a database) | tabel, baris, kolom |
| condition (in WHERE) | syarat |
| pile, group (of GROUP BY) | tumpukan, kelompok |
| order, customer, stock (of the bookshop) | pesanan, pelanggan, stok |
| rows a query gives | hasil |
| stamp, its mark, a picture of it (a passkey) | cap, bekas cap, gambarnya |
| way back in (recovery) | jalan masuk cadangan |
| pile (a stack), line (a queue) | tumpukan, antrean |
| recursion, a function that calls itself | rekursi, function yang memanggil dirinya |
| ring (of a search) | lingkaran |
| window (over a list) | jendela |
| stop (on a route) | tujuan |
| clerk, capsule, tube (of the post room) | petugas, kapsul, tabung |
| hole (in security) | celah |
| blank (in a query) | isian, `?` |
| boss (of the shelter) | pengelola, never kepalanya: that's also his head |
| get around (a check) | mengakali, never melewati: that's also to pass through |
| stranger (someone unknown) | orang tak dikenal, never orang asing: that's a foreigner |
| commit, branch, merge, stash | commit, branch, merge, stash |
| conflict | konflik |
| tray (the staging area) | nampan |
| jar, tag (a commit, a branch) | toples, label |
| history (in Git) | riwayat |
| the night fair | pasar malam |
| the booth, clerk, big book | loket, petugas, buku besar |
| line (of people waiting) | antrean |
| part (of a design) | bagian |
| busy, full (a server) | sibuk, penuh |
| to hold (a design) | tahan |
| out of date (a cache) | basi |
| file storage | penyimpanan file |
| worker (of a queue) | worker |
| copy (of a database) | salinan |

Stay in English, because Indonesian developers say them that way: array, string, function, loop, object, type, field, union, slot, key, hash, hash table, bucket, collision, token, payload, header, signature, secret, session id, cookie, flag, script, server, browser, request, database, password, encode, component names, component, JSX, props, state, hook, effect, ref, focus, screen reader, dialog, switch, trigger, output, error, deploy, machine learning, model, loss, learning rate, gradient descent, training set, test set, weight, neuron, layer, backpropagation, softmax, cross-entropy, batch, epoch, drift, ReLU, attention, query, key, value, mask, head, transformer, LLM, chatbot, prompt, temperature, context window, training, promise, closure, export, import, method, destructuring, response, status code, HTML, CSS, tag, element names, attribute names, placeholder, label (of a field), class, selector, padding, margin, border, flex, layout, DNS, GET, POST, https, link, tab, wifi, salt, reset, backup, library, password manager, cache, CDN, CORS, API, balancer, bottleneck, microservices, worker, preflight, idempotent, JSON, fetch, stack, queue, tree, graph, call stack, query, join, primary key, foreign key, transaction, passkey, security key. Explain one in plain Indonesian where the lesson introduces it.

Decimals in Indonesian have a comma in sentences, tables, captions and drawings (0,75), like the charts of the app already do. Code, what code prints, and what the learner types keep the dot (`0.75`), in backticks. Where a task mentions a decimal that has to be typed, it says so in a few words: "skor 0,3 (di kode `0.3`) atau lebih". Hints that say what to type have the dot too. Versions and times keep their dot (1.4, jam 10.04), and so do thousands (1.500). When someone types 0,3 anyway, the app says that a number has a point in code. That's the agents' pick from 2026-12-29, not Zaki's.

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
- 2026-12-05, name: the app is Kelas at kelas.zakiego.com (code name was Ulik). Its old lesson links 301 to the same path on belajar.zakiego.com. Until 2026-12-28 every unknown path did.
- 2026-12-05, accounts: sign in with GitHub (Google turns on when its keys are set). Progress stays in the browser first and syncs to the Lumbung database `kelas` when signed in; sign-in merges both, so no device erases another. Signing out clears this browser, see shared computers.
- 2026-12-05, app size on desktop: the whole app scales up from 1024px wide (root font 112.5%, then 125% from 1280px) so screens fill the window. Every size is in rem so it all grows together, and phones stay at 16px. Zaki: "Feels like too many empty size, i mean i want to more zoom in", then "not only hashing, but the whole app".
- 2026-12-05, landing page: round 1 offered Desk (split hero with a real lesson card you play), Stage (the page is a 3-step lesson) and Paper (warm paper, serif, a big hash grid). All three are light, so the page doesn't look like the dark landing pages of the other zakiego OSS repos ("use separated design, dont like other oss"). Zaki kept Desk, but not its mint green and teal: "i dont like the color". Round 2 tried Desk in Tomato, Butter and Blush. Zaki: "Give calm color". Round 3 offered low-chroma palettes: Stone (warm greige, clay accent), Mist (cool white, dusty blue) and Sage (soft paper, muted sage). Zaki kept Mist. It is scoped to the `.landing` class, so the app keeps its own colors until he says otherwise. The landing lives at `/` and the app home moved to `/home`. The landing is the one page open without signing in; every app page still requires sign-in. Its look was replaced on 2026-12-28, see the last landing page entry.
- 2026-12-05, AI tutor: select text in a lesson, an "Ask AI" pill opens a docked right panel with the quote attached (⌘K too). It guides with hints and questions and only gives a step's answer once that step is solved, then shows "Show answer". Zaki: "AI should guide, except user finish the question, then can get also the answer". The docked panel was replaced on 2026-12-26, see Ask AI window. Calls go through Simpang (key `kelas-tutor`, $20/month cap).
- 2026-12-05, roadmap: one roadmap, Web developer, at /roadmap. Its stages are JavaScript, TypeScript, ui-sdk, then hashing, hash tables and JWTs. Zaki: "Lets start with javascript, typescript, ui-sdk, and hashing". Hash tables and JWTs sit after hashing because both build on it. Paths aren't locked by the roadmap, only lessons inside a path lock. The fake "Soon" cards are gone, every path listed is real. Go stays as a path outside the roadmap.
- 2026-12-25, auth path: Zaki asked for lessons about auth, above all where to store a JWT ("Tambah materi soal auth. Silakan design kelasnya, salah satu yang aku mau tau, di mana menyimpan jwt, dll"). The rest of this entry is the agent's pick, not Zaki's. It's its own 10-lesson path right after JWTs, in the same roadmap stage. The storage answer (an HttpOnly cookie) comes early, in lesson 3, and the lessons after it show what that protects from and what it costs. Security claims follow the OWASP cheat sheets, MDN, RFC 9700 and the IETF draft on browser-based apps, so check those before changing one. Passwords and OAuth are left for a later path. The questions were made harder before the first release. Zaki: "Quiz input masih terllau gampang, buat lebih sulit agar user dipaksa memahami dan mmenginput sendiri dari 0". So quizzes use situations the reading step didn't show, run steps leave an empty spot where the learner writes a whole line or check, and hints point at where to look without giving the code.
- 2026-12-25, auth figures: replaced on 2026-12-27. All five were a stack of named boxes with a key chip that slid between them. They're scenes now, see Auth scenes.
- 2026-12-25, code block gutter: code blocks no longer run edge to edge on phones. The frame lines up with the step's text (the 16px page gutter) and keeps its rounded corners. To keep the code from getting cramped again, the padding inside the frame is 12px on phones and 16px from 640px up. The `bleed` utility is gone. Zaki: "Kasih space kiri kaan, jangan sampai ujung banget".
- 2026-12-25, typed questions: the learner writes the code from an empty editor, a line or a short piece at a time. Zaki: "Quiz input masih terllau gampang, buat lebih sulit agar user dipaksa memahami dan mmenginput sendiri dari 0". The 50 `fill` and `run` steps in the seven paths became `write` steps in the same place, so saved progress still fits. The 2026-12-05 rule stays: never a whole program at once. What makes them harder is understanding, not size.
  - The prompt says what the result should do, never which token to type. It uses a situation the reading step didn't show, so copying the example isn't enough. The first lesson of a path stays gentle and later ones ask for more.
  - Hints come one per different wrong try: the idea, where to look, nearly there. "Show answer" comes after the fourth, and the learner still types it in.
  - Code is checked by running it, also with values that aren't on screen, never by comparing text. TypeScript steps go through the real compiler (about 1 MB, loaded only on those steps), Go through the real one too, and ui-sdk steps through a stand-in that presses and types on the component (`ui-lite.ts`).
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
  - It lives in a Settings menu (the gear) in the lesson header, on every step. The editor bar was the other option, but reading and quiz steps show code without a bar, and at 320px the bar has to fit Run and Format. Settings a learner needs mid-lesson go here. The menu became a panel on 2026-12-27, see lesson settings panel.
  - Saved in the `kelas_code_size` cookie and rendered on `<html>` by the server, so nothing moves after load. The server sends the cookie back on every page load, because Safari drops cookies set by scripts after 7 days.
  - iPhones zoom into a focused field under 16px, and Zaki wants no zoom. So on iOS the small sizes lay the text field out at 16px or more and scale it down with a transform, which iOS ignores when it decides to zoom. Don't use `zoom` for this (it counts toward the font size) and don't turn off pinch zoom.
- 2026-12-26, autocomplete: the code editor suggests names while the learner types. Zaki: "Add autocmolete", with a phone screenshot of `map.` typed under `const sessions = new Map()` and no help. The rest of this entry is the agent's pick, not Zaki's.
  - One name at a time, never a line, brackets or a snippet, because Zaki wants learners "dipaksa memahami dan mmenginput sendiri dari 0". It reads only the code on screen. Never pass it a step's `solution`, `hints`, `needs` or `cases`.
  - After a dot it offers what the value really has: `sessions.` gives get, set, has, delete, size and the rest, because it's a Map. When the code doesn't show what a value is, it offers nothing, so `map.` stays quiet when there is no `map`. A name being made up, like after `const`, gets nothing either, and neither do text, comments and empty lines.
  - Names from the code come first, then common words, six at most. After a dot the whole list is there to scroll. The order is how common a name is, the same in every step, so the first one is never a clue. Lists where one name is the usual right answer, like an element's `innerHTML` and `textContent`, go by the alphabet.
  - On touch screens it's one row of 44px names under the line being typed, or above it when the keyboard is in the way. A tall list would cover the given code. With a mouse it's a small list at the word.
  - Enter always makes a new line until the learner moves into the list with the arrow keys. Tab takes the first name, and still indents when no list is open. Escape closes it.
  - It works in js, ts, tsx and go. `http` has none. It's a small reader of our own (`suggest.ts`), not the TypeScript compiler, so js steps don't download the compiler and all four act the same.
  - The field stays a plain textarea. The list is a `listbox` tied to it with `aria-activedescendant`. A field with many lines can't have the `combobox` role. The number of suggestions is spoken only after a pause in typing.
- 2026-12-26, two languages: the whole app and every lesson are in English and Indonesian, with a setting to switch. Zaki: "Tambah bahasa indoensia, bisa disetting". The rest of this entry is the agent's pick, not Zaki's.
  - The setting is behind the lesson's gear next to Code size, behind the account picture, and as its own button on the landing and login pages, which have no account button before signing in. Picking a language applies right away and keeps the step and anything typed, so never put the language in a React `key`.
  - Saved in the `kelas_lang` cookie, so the server renders the right language with nothing moving after load. A first visit follows the browser's language, Indonesian or else English. It isn't in the URL, because `/id/...` belongs to the old links of belajar.zakiego.com, and it isn't in the database, so each device has its own choice.
  - A translation only holds words. Code, solutions, expected output, checks, the right quiz option, slugs and step order exist once, so grading and saved progress can't differ. The types are read from the English lessons, and a missing step, option or hint fails the typecheck.
  - Feedback travels as a key with its values (`fault.ts`), not as a sentence, so a note already on screen changes language too. TypeScript and the browser only speak English: the errors beginners hit are translated in `src/i18n/id/errors.ts`, the rest stay in English.
  - The Indonesian text is its own download, so English readers don't pay for it.
  - The tutor and the essay check are told which language the app is set to. That's the default, and they still answer in the language the learner writes in. Essays are graded against the same English key points in both.
- 2026-12-26, code steps in two columns: on desktop a `write` step has the task on the left and the code on the right. Zaki: "Kalau kode gini, di dekstop enaknya left and right", with a screenshot of the task above the code in one narrow column and the result cut off behind the Continue bar. This changes the 2026-12-05 "no fixed instruction panel" call for desktop only. It's still Focus: one step per screen on the plain page, with no panel behind the task, no divider to drag and no console. The rest of this entry is the agent's pick, not Zaki's.
  - The switch is the `split` variant in `styles.css`: the lesson needs 55rem of width, and the window 512px of height. That's 880px wide, because the root font is 16px there, and always true from 1024px up. It measures the lesson, not the window. Below that nothing changed.
  - Left: label, title, task, bucket drawing, then feedback, hints and Show answer. Right: the editor with the output attached. The HTML order is still task, code, Run, feedback, so reading and Tab order are the same in both layouts, and resizing keeps the typed code.
  - The code frame is never taller than the space between the header and the Continue bar. Long code scrolls inside it, the output stays in view, and a run brings the learner's own lines back into sight. Long output scrolls too, but what it should print stays visible. A fade at the bottom says there's more code, except while typing.
  - The page only scrolls when the left side is longer, like a bucket drawing with hints. The code stays put, and new help scrolls into view. The drawing sizes its parts by its own width, because it's narrower here than on a tablet.
  - The header and the Continue bar are as wide as a code step (72rem) on every step, so they don't move between steps. Reading, quiz and essay steps keep their 42rem column in the middle.
- 2026-12-26, home, roadmap and paths: redesigned. Zaki: "UI ux dashboar sekarang jelek, semua punya bentuk ui yang sama, reduentant. Rombak dashboard ui ux, buat selayaknya dsshboard kelas". The rest of this entry is the agent's pick, not Zaki's.
  - Three layouts were sketched with real lessons. Stage: one lesson with a big picture, its path as a line of lessons below. Trail: the path runs down the page and the current lesson is open on it. Wall: every path as a picture tile with a dot per lesson. Stage won because the button is in view on every screen and its parts don't look alike. Trail looked like the roadmap and pushed the button down on long paths. Wall was the Paths page again, so its tiles went there.
  - Each page has one job. Home says what to do now, Roadmap shows how far the whole goal is, Paths is for browsing. So of these three, only Roadmap has a progress bar, only Home has a Continue button (Roadmap has one too since 2026-12-28, see Roadmap goals), and Paths shows how long a path takes and only marks finished ones.
  - Home has three parts, each with its own shape: the lesson to do now, the line of lessons in its path (ending in the path that follows), and the other paths left open, named by the lesson they stopped at. No fact shows twice, so the current stop on the line says "Now" and not the title again. A part with nothing to say isn't there.
  - Every path has its own picture and hue, from its own subject (values in slots for JavaScript, a hash of "hello" for hashing, a key in a cookie for auth). They're in `path-picture.tsx`, as plain shapes and code, so both languages share them. Only the hue differs, never how strong the color is, so they stay calm together. A new path needs one, and the typecheck asks for it. The pictures don't move, because Home is opened many times a day.
  - Right after a path is finished, Home says so and offers a path that's already started, else the next one on the roadmap. Changed on 2026-12-28 for people who picked a goal, see the end of this list. When everything is finished it shows all the pictures and a way to review.
  - The sidebar no longer lists every path, because Paths does that, and it's narrower. All app pages share one wider column, so desktop screens are better filled. The path overview only got the wider column and its small picture.
  - Sidebar rows (2026-12-27): there's always a gap between them. The page you're on has a green icon, like in the phone bar, and a darker fill than hover, so the two never look alike. The logo and the icons stay on one line when it's collapsed.
- 2026-12-26, Ask AI window: Ask AI is a window that floats over the lesson, not a sheet docked to the side. Zaki: "ask ai jangan as sheet, tapi window, dan ask about this step tidak center". The rest of this entry is the agent's pick, not Zaki's.
  - The lesson never moves for it and stays usable while it's open, on phones too.
  - It opens at the bottom right, above the Continue bar. When a code step shows its task and code side by side it opens at the bottom left, under the task, because the result is at the bottom right. That choice is made again on each step until the learner moves the window, then it stays where they put it.
  - It starts short and grows with the first message, so an empty chat hides less of the lesson.
  - Drag the header to move it, drag any edge or corner to resize it. The arrows button in the header does the same without dragging: four corners and three sizes. Keep it, because a keyboard can't drag and WCAG 2.2 asks for a way without dragging.
  - Its place and size are saved in `localStorage` as rem from the nearest edges, so a window in a corner stays in that corner when the browser changes size. It's always at least 8px inside the screen. There's no flash, because the server never renders the tutor.
  - Phones get a card 8px from the sides, right above the Continue bar, at most 80% of the room, so the step stays visible behind it. With the keyboard up it sits just above it. It can't be dragged, because a phone has nowhere to put it. Typing in the lesson closes it, since the keyboard leaves no room for both, and the chat is still there when it opens again.
  - Popups (suggestions, menus, tooltips) are in the browser's top layer, so they always show over the window. The Ask AI pill does too.
  - Escape closes it from anywhere but the lesson's own text fields, where Escape belongs to the field.
  - The input has no minimum height. One line is exactly its text plus the same padding above and below, so the text lines up with the send button. The old `min-h-10` was taller than the line, and the extra space went under the text. The send button stays next to the last line.
- 2026-12-27, page changes: a page never waits for a server call it can do without. Zaki: "Perpindahan pagenya terasa lemot, statemya memang terubah tapi pagenya belum". The rest of this entry is the agent's pick, not Zaki's.
  - The highlighted tab follows the page on screen, not the URL, so both change together. When a wait can't be avoided, the tapped tab lights up at once and a thin line shows at the top after 100 ms. No full-screen spinner.
  - The colors of code samples are worked out while building (`scripts/lessons`) and come with the lesson's code, so a lesson opens without the server.
  - A lesson that was just opened is there right away. Only moving between steps slides.
- 2026-12-27, reviewing a finished lesson: every step starts empty. Zaki: "kalau review ulang, ya hapus jawaban yang bebar", with phone screenshots of a write step and a quiz that already showed the right answer. The rest of this entry is the agent's pick, not Zaki's.
  - A review is opening a lesson that's already finished. Each step looks like the first time: empty editor, nothing picked, no hints, no sample answer, bucket drawings at their start. The one exception is text that isn't right yet, see unfinished answers.
  - Saved progress never changes in a review, so nothing locks again and Home, Roadmap and the path page stay the same.
  - Answers given in a review stay while the lesson is open, in the learner's own words, and going Back shows them. They're only held in memory. Leaving the lesson or reloading the page starts a new review on step 1, without them.
  - Continue is always open in a review, so someone can look one thing up. "Nice work" only shows after a right answer in this review.
  - Ask AI treats a step as unsolved until it's answered again: hints only, no "Show answer".
  - Finishing a lesson for the first time isn't a review, so the answers stay until the learner leaves. An unfinished lesson works as before.
  - When the account's progress lands after load and the lesson turns out to be finished, it becomes a review where the learner is. The step on screen and what they're typing stay.
- 2026-12-27, lesson settings panel: the gear opens a small panel where each setting has its own kind of control. Zaki: "Setting begini terasa kurang bagus, karen terasa sama stylingnya", with a phone screenshot of one long menu where the five code sizes and the two languages were the same rows with check marks. The rest of this entry is the agent's pick, not Zaki's.
  - Code size is a scale, so it's a slider with five stops between a small and a large "A". "Default" sits under the middle stop, and pressing it goes back. A short line of code next to the label shows the size, because some steps have no code on screen. The values and the cookie didn't change.
  - Language is one of two, so it's a two-part switch. The names say what it is, so "Language" is only there for screen readers.
  - The panel is half as tall as the menu was, and it stays open after a pick, so the lesson behind it shows the change. A new setting gets the control that fits it, not a list of rows.
  - It's a popover (a dialog that doesn't block the page), not a menu, because a slider can't live in a menu. The slider says the size by name. A slider is an `input` too, so code that looks for a focused text field has to leave out `type=range`.
  - The same switch is behind the account picture and the language button on the landing and login pages. On those two pages it closes after a press, because there's nothing else in it. The switch isn't in the landing header itself, because that has no room on phones.
  - `segmented-control.tsx` is ours, on the ui-sdk one, because shadcn has none for this base. Its fill is on the picked part, not on a sliding piece that only shows up once the page's script runs.
- 2026-12-27, unfinished answers: what a learner typed on a step stays until it's right. Zaki: "When i write and open other page or refresh, and still not not true, dont make it gone", with a phone screenshot of a write step with a half-typed `Set-Cookie:`. The rest of this entry is the agent's pick, not Zaki's.
  - It covers every field a learner types in: code steps, essays, the hash field and a question to Ask AI that isn't sent yet. Quiz picks and figures aren't kept. A new step with a text field should use `useDraft` too.
  - The text comes back exactly as typed, with the hints already earned and the essay tries. Only real wrong answers count as tries. The last result isn't kept, so the output is empty until the next Run. A cleared editor stays empty.
  - The draft is deleted the moment the answer is right, and nothing typed after that is kept.
  - A review still never shows an old right answer. Text typed in a review that isn't right yet is a draft like any other, so it comes back in the next review of that step.
  - It's saved on every key, not on a timer, so there's nothing left to save when the tab closes, iOS puts the browser away or the app reloads itself. That costs about 0.03 ms a key on a slowed-down phone CPU.
  - Drafts live in `localStorage` in this browser, under the path, lesson and step. They never go in a cookie or to the account, so they don't follow the learner to another device. Signing out clears them, see shared computers. With storage blocked or full they last until the page closes.
  - The key also holds a short hash of the question (the solution, or an essay's key points), so when a release swaps a step's question, the old draft doesn't show up under the new one. Fixing a typo in the prompt keeps it.
  - The server can't see a draft, so a tiny script right after the field puts the text in while the page loads, before the first paint. Nothing moves when React takes over, only the code colors come in. Text typed before React is ready is kept too, and wins over the draft.
  - With two tabs on the same step, each keeps what's on its screen, and the last one typed in is what comes back.
  - Text fields in steps have `autocomplete="off"`, because browsers put old text back after a reload, sometimes from another step.
- 2026-12-27, auth scenes: the theft and HttpOnly figures are drawn scenes with characters, not rows in boxes. Zaki on theft: "Animasinini susah dipahami, coba buat design lebih berani kreatif", then on HttpOnly: "Sulit dipahami juga". The rest of this entry is the agent's pick, not Zaki's.
  - Three concepts were sketched with real motion. House: the page is a cutaway house and the burglar walks through it. Long arm: Ana's browser by day, the attacker's computer by night, and the burglar reaches out of the comment to the token. Comic: four panels, one per tap. Long arm won because one line runs from the comment to the burglar to the token, and because both halves have the same layout, so the attacker's screen turning into Ana's page needs no words. In House the comment got lost, and Comic hid the cause between its panels.
  - One world for all auth scenes, in `auth-world.tsx`: Ana, the burglar (the bad script, with "script" on his shirt), the attacker, the token as one gold key, the locked box, the request as an envelope, the browser windows and the dotted arrows. The token is always the gold key. In theft and HttpOnly it's in the same spot of Ana's browser, so the second one only shows what's different.
  - CSRF: Zaki on the old boxes: "Redesign dong, buat ILUSTRASI BENERAN ILUSTRASI". So it's a place you look into, not a diagram with characters. The other site is a stage set: Ana sits in front of a big page with cats, and the attacker stands behind it, where she can't see. It's dark back there until the first tap turns the light on. Her browser is a helper at a desk with a browser window for a head, and he puts her cookie on any form he's handed. Two other places were sketched with motion. Street: the browser is a courier between a cat shop and the bank, but he looked like the attacker's partner. Desk: a close-up of the helper, but nothing showed that the form comes from the site Ana is looking at. The scene is the agent's pick, not Zaki's.
  - CSRF facts the drawing must keep: nothing is stolen. The attacker only hands over a form and never touches the cookie, and the browser is the one who adds it. With `SameSite=Lax` the form still arrives, only the cookie stays behind. Never say or draw that Lax blocks everything from other sites, because it still sends the cookie when someone follows a normal link.
  - Storage and refresh: Zaki on what was left of the boxes: "Semua sih harus diredesign". The scenes are the agent's pick, not Zaki's.
  - Storage: the page is a hallway under a browser bar, and the browser's desk is the room next to it. The key hangs on a hook by the door, in Ana's hand and in the locked box. The script tries all three, then the page reloads. The signs on the floor keep the score, so the last picture sums it up. A variable is harder to reach but never safe, so it gets a "~" and not a check.
  - Refresh: a front desk with a rack for used cards. No numbers on the pass or the card: the pass has a clock that runs down, and the new card has another color and pattern than the old one, so the thief's copy visibly matches the card in the rack. The wall clock and the pass always agree. The desk cancels both cards, because it can't tell who's who. Ana's pass isn't crossed out, since an access token works until it runs out.
  - The scenes are stronger in color than the other figures, but use one set of colors. Nothing rests on color alone: every character and place has a name, and faces, a lock, a cross and a check say the rest.
  - Security facts the drawings must keep: the token is copied, Ana's key never leaves its hook. HttpOnly stops the copy, not the use, so the request really does harm (Ana's photo is deleted) and the server's "Done, Ana" stays in the last picture. The box stays in the browser when the page closes, and the one on the envelope is added by the browser, never by the burglar. Never say the attacker gets nothing, only that they have no copy of the token.
  - A scene draws one step from its number, and only positions change between steps, so parts slide with plain CSS transitions and no library. A tap in the middle of a step finishes that step first. Replay starts with a fresh drawing, because sliding back would look like the key is returned.
  - Every step is also a clear still picture: arrows show the way things went. That's what reduced motion shows, and what the clarity test used. Before a new scene ships, show someone only its pictures, without the captions, and ask what happens.
  - Under 36rem the halves are stacked, above that they're side by side. The card keeps its height between steps. Screen readers hear the caption and then what the picture shows.
- 2026-12-27, when the app can't load a part of itself: a right answer was marked wrong with "Importing a module script failed." as its output, right after a release, and the hints and the answer were given away. The rest of this entry is the agent's pick, not Zaki's.
  - A failure of the app never counts. Nothing shows under "Yours prints", no try is used and no hint opens. The learner gets one line that says so, and Run is the way to try again.
  - When a reload is what it takes, Run does it, then puts the learner back on the same step with their text and runs it once more. Without a connection the page stays as it is, because a reload would lose it.
  - A page that can't open says "This page didn't load" with a Try again button. If only its code is missing, it reloads by itself, once.
  - A tab from before a release moves to the new one at a page change, never in the middle of a step. It asks at most every 5 minutes, and only that one page change loads from the server.
- 2026-12-27, hashing scenes: the six hashing figures are drawn scenes that act out the analogy in the text. Zaki about the auth CSRF figure: "Redesign dong, buat ILUSTRASI BENERAN ILUSTRASI", then about the auth refresh figure: "Semua sih harus diredesign". The orchestrator thread read "semua" as every figure in the app. The rest of this entry is the agent's pick, not Zaki's.
  - Three concepts were sketched with real motion. Ink desk: texts are paper creatures, and each presses a finger on the same small card. Blender: any text fills the same glass. Word eater: a monster eats text and lays an egg. Ink desk won because the tiny note, the page and the huge book stay in view next to their cards, so the sizes can be compared. In the other two the text was gone once it was used.
  - One world, in `hash-world.tsx`: a teal room with a cream counter, flat shapes without outlines, in the path's own hue. Every lesson has its own place in it: the desk for a fingerprint, a kitchen for the recipe, two look-alike notes for one changed letter, a blender for one way, a cinema for char codes and a row of numbered boxes for the tiny hash.
  - A hash is drawn as a fingerprint. Its 64 characters are the 64 ridges, longer and darker for a higher value, and its lean, tilt and second color come from the hash too. Equal hashes look equal and others don't, and that's what the learner compares. Never draw one that isn't from a real hash. The print stands next to the first 8 characters, on a card, a cake or a glass.
  - Facts the drawings must keep: the hashes are real SHA-256 values, the book's too (500,000 characters, see `BOOK`). Spaces count, so say characters there, not letters. hello and hellp differ in 63 of 64 characters, counted by the code. Going back shows one question mark, not five, because a hash doesn't tell how long the text was.
  - The remainder is shown as hops. cat is 312, so it takes 312 hops along the boxes, starts again at 0 after box 4, and the 2 left after 62 rounds end at box 2. The code step's hint already talks about wrapping around, and `312 % 5 = 2` is on the sign.
  - The snow globe (a deck of cards in Indonesian) became twins, because even twins have different fingerprints. It works in both languages and in the JWT lesson that uses the same figure.
  - `scene-kit.tsx` has what any world needs: `Move`, `hop` and the card with the caption and the button. `Move` can go along points (`via`), for a jump. The auth scenes still have their own copy in `auth-world.tsx`. The rules under Auth scenes about taps, Replay, stills, reduced motion and the clarity test hold here too.
- 2026-12-27, room for many lessons: a page only downloads the lessons of the path it's on. Zaki: "Tambah dong learning path machine learning. Dan tambah learning path lainnya". The orchestrator thread asked for room for about 25 paths and 300 lessons. The rest of this entry is the agent's pick, not Zaki's.
  - Every page has an outline (titles, minutes, step counts). The steps, the code colors and the figures of a path come as one file, in one language. It starts loading when someone points at a lesson, and Home gets the current path's file as soon as the browser is idle, so opening a lesson is still instant.
  - The words in a figure live next to the figure, not with the buttons, so they load with it too.
  - The progress cookie names a lesson with four characters worked out from its key. The key never changes, so moving lessons around doesn't mix them up. It's only a copy for the server: the browser's own storage and the account are what counts, and the old cookie is still read.
- 2026-12-27, levels and tracks: every path has levels, and there are several tracks. Zaki: "Tambah dong learning path machine learning. Dan tambah learning path lainnya. Bikin pakai level semuanya, supaya kita bisa bahas dari basic sampai advance. You are trainer yang experience. Lo boleh rombak semua current path kita supaya bisa jadi lebih baik. Lakukan hal yang baik mesikpun tidak aku pinta". The orchestrator thread asked for levels, a checkpoint per level, a way past what you know, and tracks. How they work is the agent's pick, not Zaki's. It replaces the single roadmap of 2026-12-05.
  - Levels are Basic, Intermediate and Advanced, and only the ones with lessons show. No "Soon". Each has one goal that finishes "After this you can", and it's on Home and on the path page.
  - Any level can be started right away. Only lessons inside a level lock, and the first one and the checkpoint never do.
  - Skipping is one thing, not two: the checkpoint is the test. A check made of the level's own quizzes was the other option, but a quiz can be passed by pressing every option. Someone who opens a checkpoint before the lessons gets no hints, no "Show answer" and no Ask AI. When the AI check is down they can compare with the sample and go on, like everyone else, because that's never their fault.
  - Passing a checkpoint passes the level and never marks its lessons done. They stay open, the count stays honest ("1 of 58 lessons · 7 skipped"), and Home moves on to the next level.
  - In every checkpoint, seeing the sample essay doesn't finish the step. The learner still writes their own.
  - Home goes by the level someone is in. So a checkpoint they never did, in a level below, doesn't pull them back.
  - Levels have one sign: a staircase of three steps, filled up to the level, next to its name. It comes from the Kelas mark. Home shows it at the line of lessons, which is one level long now. Paths shows how far a path goes. The roadmap shows each level's state in words, because that page is about how far you are.
  - The roadmap's tracks were line tabs. They became pages on 2026-12-28, see Roadmap goals. The one picked is still in the `kelas_track` cookie, and Home and the finish screens use it to say what comes next.
  - On the path page the level someone is in was open and the others closed. Since 2026-12-28 every level has a page of its own, see Browsing a path.
  - Sorted: hashing is ideas first (Basic) and building one second (Intermediate). In hash tables, using `Map` moved before building a table, and storing a value with a key became its own lesson. Auth goes from who's asking (Basic) to attacks (Intermediate) to expiry and logging out (Advanced). Everything else is Basic. "Pick the storage" stays a lesson, because its cases cover the whole path but not logging out.
  - Fixed on the way, after a review by a fresh reader as a teacher: the password lesson says real sites use a slow hash with something random mixed in, JWTs say base64url, the right answer is no longer the first option in every hashing quiz, and signs like `%`, `!` and `&&` are explained before a step needs them.
- 2026-12-27, machine learning, the plot: a chart next to a `write` step that shows what the learner's code does. The orchestrator thread asked for it, for Zaki's "Tambah dong learning path machine learning". How it looks and works is the agent's pick, not Zaki's.
  - The points are there from the start. Everything else comes from running the code: the line at 41 places, and where the walk went. Nothing in it is faked, so a wrong answer draws a wrong line.
  - It changes on Run, not while typing. The line slides from the last one to the new one, and the last one stays as a dashed line, so better or worse is something you see. One sentence above the chart says it too: how far off it is, and if that's better than before.
  - Not by color alone: points are round, the line is solid, the last run is dashed, a miss is dotted. The picture is hidden from screen readers. They get the sentence and a list with the real value and the line's value for each point.
  - Labels are HTML and the lines are SVG that stretches, so text is the same size at 320px and on a desktop. The card has its full height before the first run.
  - It draws one of two things: houses with a line, or the loss for every knob with the learner's steps on it. Something off the chart is said in words, because a walk can end at 1e30.
  - `Plot` in `types.ts` is only data and two pieces of code, `line` and `walk`. Two kinds of points and a border fit next to those, and aren't built yet.
- 2026-12-27, code you've seen: a step can fold the start of its given code away (`fold`), as one line that says how many lines there are. The agent's pick, not Zaki's. The machine learning steps lean on functions from earlier steps, and on a phone that was a page of old code above the editor. It still runs, the checks still see it, and opening it is one tap. Never fold something the learner hasn't seen.
- 2026-12-27, code that waits and more than one file: the orchestrator thread asked for both, for JavaScript Intermediate. How they work is the agent's pick, not Zaki's.
  - Waiting takes no time. A learner presses Run many times, and a lesson about a slow server shouldn't be slow. The code still sees the time pass.
  - Every way to get stuck has its own sentence: an endless loop, a timer nobody stops, a promise that never got its answer, a failure nobody caught, `await` in the wrong function, a wrong file name, a missing `export`.
  - The given files are cards with their name on top, under the task and next to the editor, so it looks like two open files. On a phone they come before the editor, so keep them under 10 short lines, or show only the name with `folded`.
  - No tabs. The learner reads one file while writing the other, and a tab hides one of the two.
- 2026-12-27, JavaScript scenes: three drawn scenes in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is Ana's street on a sunny day, in the path's own yellow (hue 88), in `program-world.tsx`. Ana and Budi look the same in every scene. A name from the code stands on what it names, in the code font.
  - Links: a variable is a note with a house number, and a dotted path runs from it to the door. Copying the note gives a second path to the same house. `{ ...a }` builds house 6. The door that was painted first stays blue at the end, because that's the point.
  - Backpack: makeCounter is a workshop that closes when it's done, and the function is a courier who leaves with `count` in a backpack. Someone else calls and the courier answers, or it looks like he calls himself.
  - Ticket: the ticket isn't the food, and Ana doesn't stand there waiting. The order that fails is another number on a rainy day, or it looks like the food was taken away again.
  - A fresh reader saw only the pictures, without captions, and got the idea of all three. The last two points come from that reader's first look, and the scenes were drawn again after it.
- 2026-12-27, machine learning scenes: six drawn scenes in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is a small town on violet hills in the evening (hue 300, the furthest from the other paths), in `learning-world.tsx`. The model is always the same mint robot with its knob on its belly. A room is a lit window, a real price is a square white tag, a guess is a round mint tag with a dashed edge.
  - One idea each: three prices become a line in the robot's head, a rope over the roofs that follows a knob, misses that become squares of tiles, a robot in fog, three walks with different steps, and two houses under a sheet while the robot learns.
  - Facts the drawings must keep: roofs in the rope scene are as high as their prices. The tiles are counted (1, 4 and 16 make 21, so 7 each). The walks are the real math of a round valley, times 0.9, -1.15 and 0.4 each step. The robot in the covers scene learns 200 a room from the three open houses alone. In the fog it never sees the valley before it's there.
  - A fresh reader saw only the pictures, without captions, and got the idea of all six. After that the misses first lie down as a row of tiles, the tiny steps lost their arcs, the start got a flag with a word, and a house on the hill went away because it looked like the goal.
- 2026-12-27, run from the keyboard: ⌘Enter on a Mac and Ctrl+Enter elsewhere press Run, and once the answer is right they press Continue. Zaki: "command enter or enter or else (pick) to run code". The keys, Continue, and the rest are the agents' picks, not Zaki's: Enter alone stays a new line, a held key counts once, a press within half a second of a right answer does nothing so the result gets seen, changed code runs again first, and the keys show in a tooltip on the button they press, never on touch screens.
- 2026-12-27, sorting step: a new kind of step for questions that are really a choice about several things. Zaki: "Ini aneh deh soalnya, mestinya pilihan aja", with a screenshot of a step where five jobs stood in one sentence and the learner had to type an array of "rule" and "examples" in the same order. The rest of this entry is the agent's pick, not Zaki's.
  - The things are cards in a stack, and the groups are the heads of two or three columns. One card is raised. Pressing a group sends it to that column and raises the next, so sorting is one press a card and the finger stays in one place. Buttons on every card would look like five quizzes, and a select per row like a form.
  - Cards keep their row and only slide sideways, so nothing jumps while sorting. On a phone the columns overlap and cards lean to their side, from 640px up they stand next to each other. The groups and the result stay on top while a phone scrolls.
  - A card that waits has a dashed edge, a sorted one a solid edge and its column's color, so color is never the only sign. The colors are blue, sand and pink, because green and red mean right and wrong.
  - With two groups, marking a card as wrong gives its answer away. So a wrong try only says "3 of 5 are right", like the old typed step did. The second adds the question to ask about every card. The third different one marks each card with its reason: right ones stay, wrong ones go back to the middle. Pressing Check again without moving anything does nothing.
  - Once all are right, every card shows its reason. A reason never names a group, because with three groups a wrong card still has to be thought about.
  - Someone who opens a checkpoint before its lessons only ever gets the count, and the reasons once it's passed.
  - Unfinished sorts follow the rules under unfinished answers: the cards and the tries come back after a refresh, before the first paint, and the last result doesn't. A review starts with an empty table.
  - 2026-12-28, cards can be dragged. Zaki, about "What does a longer list do": "this should be dragable". How it works is the agent's pick, not Zaki's. Every card has a grip, and any card can go to any group, not only the raised one. A group is its whole column while something is dragged. A strip above the bar takes a card out of its group again, and anywhere else brings it back. Pressing a group and the keyboard work as before.
  - On a touch screen up and down is scrolling, so a card is picked up by its grip, sideways, or after holding it for a moment. Rows still never move, and the page doesn't scroll by itself after a drop. `src/hooks/use-drag.ts` does the dragging, for any step that needs it.
  - All 158 typed steps were read once for the same problem. Three more were a choice in disguise and became sorting steps: what a bad script can copy (`auth/http-only`), the audit at the end of `auth/pick`, and the house that had to be copied into an array (`machine-learning/features-and-labels`). Each has cards where the obvious word points to the wrong group.
  - The rest stays typed, because there the code is the lesson. That goes for steps that end in a word too, like 401 or 403, "refresh" or "log in", and "turn up": the learner writes the check a real server or model runs, and later steps use it. Finding the knob and the learning rate stays typed because the chart answers every try.
  - Ask AI may talk about the idea, but never says where a card goes and doesn't answer "is this one right?" either.
- 2026-12-27, Python: learners write and run Python. Zaki: "Kita perlu menambahkan python deh, karena ML ini kan bahasa commonnya pakai python". That overrules the curriculum plan, which had cut it because of its size. How it works is the agent's pick, not Zaki's.
  - It's real CPython (Pyodide), for every lesson. MicroPython was the other option, at 0.2 MB instead of 5. But its dictionaries lose their order, `f"{2.25:.1f}"` gives 2.3 where Python gives 2.2, `title()` and `match` are missing, and a missing colon is only "invalid syntax". A lesson on dictionaries would have taught something wrong.
  - On a phone profile at 9 Mbps, Python is ready about 5 seconds after the page. On slow 4G (1.6 Mbps) it's about 27. It starts loading on the first step, which is always one to read. A Run that comes too early says how far the download is, how big, and that it's only the first time.
  - An error keeps Python's own name for it, with the line number, a plain sentence and the line of code itself. The editor has no line numbers, and counting to line 12 on a phone is no fun.
  - Someone who types `&&`, `const` or `else if` is told how Python writes it. Python itself only says "invalid syntax".
  - The editor does what every Python editor does with spaces. Enter keeps them and adds 4 after a colon, Backspace takes 4 at once, Tab and Shift+Tab move lines, and an empty editor under a line with a colon starts 4 spaces in. On phones the row of symbols starts with two buttons to move a line right and left, because there's no Tab key.
  - No Format button. Prettier can't read Python, and the tools that can are bigger than Python itself. The spaces have to be right to run at all.
- 2026-12-28, LLM scenes and the token step: under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is a small print shop in green (hue 125), in `llm-world.tsx`. The model is always the same printer, a mole in a lime cap who works with ready-made blocks and reads the number on the back. A token is a wooden block, and everything that goes in or comes out is paper. The big press, the drawers and the drying line stay dark, so they never compete with the scene.
  - One idea each: a word cut into blocks, a line that gets one block at a time, a wheel with a temperature dial, notes that fall off a full desk, three posters in the same neat letters, and the same order with a bare and a full note.
  - Facts the drawings must keep: 301, 1831 and 8396 are GPT-2's real numbers for st, raw and berry. The slices are the same chances (60, 30, 10) to the power of 1 / temperature, at 1, 0.5 and 2, and the ten spins are the rounded average. The needle stands on the name of the last spin. The oldest note goes first, and saying it again is a new note.
  - Two fresh readers saw only the pictures. After the first one the characters got arms that touch things, the dial and the wheel are connected, the names on the wheel have nothing to do with heat, the blocks only turn lime once they're placed, and the right answers stand under the posters. The second one missed a person in the desk scene, so the customer hands over the notes on a wide screen. On a phone there's no room for that.
  - `token-lab` is a step where the learner types and sees real tokens, each with its number. It isn't a chart or a demo in a figure, because trying your own name is the point. When the list can't load, it says so with a button and nothing counts as wrong.
  - Intermediate has five more scenes in `llm-build-scenes.tsx`, with a second character: a mouse with a red scarf who is your code. The mole only ever reads and writes, and the mouse fetches, looks, checks and opens the box. Never let the mole touch the keys, the drawers or the money, because that's the point of the level. In Indonesian the mole is tikus tanah, so the mouse is always "tikus bersyal merah".
  - In the injection scene the mole falls for the order. What stops the harm is the mouse asking a person, never the mole getting wiser.
- 2026-12-28, TypeScript scenes: three drawn scenes in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is a parcel depot at night, in the path's own blue (hue 245), in `typing-world.tsx`. Ana and Budi come from `program-world.tsx`, so they look the same as on Ana's street.
  - Blank: a machine passes pots on. `any` drops the label, so Ana finds out by tasting. `<T>` shows the label it read and puts the same one back. The pot isn't see-through, because the label is all you know.
  - Dial: three switches can all be on, and the page shows a spinner, an error and a list on top of each other. A dial can't. The screen is the same size in every step, so only what's on it changes.
  - Sealed: `as User` is a label on a closed parcel, and it's still empty. The next parcel gets opened and checked before it gets the same label. The first one stays in view under the table, or it looks like the same parcel filled itself.
  - A fresh reader saw only the pictures, without captions, and got the idea of all three. After that a faded pot shows where each one came from, the needle got bigger, the spinner stands out in the mess, and the second parcel has another tape.
- 2026-12-28, errors from TypeScript: feedback on a step shows the whole message, not only its first line, because the reason is often in the last one. A lesson teaches to read them from the end. A long one keeps its first two and last two lines. The agent's pick, not Zaki's.
- 2026-12-28, hash table and JWT scenes: four drawn scenes, the last old figures in these two paths, under Zaki's "ILUSTRASI BENERAN ILUSTRASI" and "Semua sih harus diredesign". The orchestrator thread asked for `collide` and `token`. The rest of this entry is the agent's pick, not Zaki's.
  - Six concepts were sketched with real motion. Hash tables: an octopus at a coat check, a hotel where the number is the floor, a clerk with guests. The octopus won, because one arm to one locker shows "straight there" even in a still. JWT: an open letter, a train with a glass wagon, a castle gate. The letter took the parts and the castle took the check, because the train made three loose things out of one sealed thing.
  - Two reading steps without a picture got one: "Straight to the bucket" (look a key up) and "How the server checks". The other steps of these paths are fine without.
  - Hash tables, in `locker-world.tsx`: a green coat check (hue 150) with a cream counter like the hashing scenes. A key is a bag with its name on it. The lockers are open when the scene is about what's in the table, and shut when it's about looking up, so opening only one says something. The octopus never chooses: the number comes from the sum on the counter, `97+99+116 = 312` and `312 % 5 = 2`, the lesson's own hash.
  - A key that isn't there is part of the scene: zoe goes to locker 4, only dog is in it, and the other doors stay shut.
  - JWT, in `letter-world.tsx`: a town in amber evening light (hue 55). A token is an open letter held up in the street: the header is the heading, the payload is the note, the signature is a wax seal. Never draw it in an envelope, because anyone can read a payload. The text said envelope too, so that changed in both languages.
  - The print in the wax is the signature's own 32 bytes, drawn like the hashes in the hashing scenes. The tokens and signatures are real (HMAC-SHA256, the secret is `kelas`), and the first one is the token in the lesson.
  - The server is a castle, and the secret is the only stamp. It never looks a seal up: it makes a new one from the heading and the note, and hangs it next to the old one.
  - Facts the drawings must keep: the seal proves that whoever has the secret made it and that nothing changed since. It hides nothing and doesn't prove who is holding the letter. Changing the note never changes or breaks the old seal, it only stops matching, so the sign between them is "not equal". A good seal isn't enough: `exp` counts too, after the seal.
  - Fresh readers without any project context saw only the pictures, in three rounds, and got the idea of all four from the first. After that the sum went on the counter, the bags got light handles, and a bracket shows that the new seal is made from the heading and the note, not only the last line.
  - "Why a table" got its own scene later the same day, because its text is about a pile of bags and the hopping letters belong to the hashing path. The orchestrator thread asked for it. The same bags are in a pile and in the lockers, with the same counter in both rooms, first 5 and then 30. The names are the ones in the lesson's next step.
  - The pile must keep saying that Ana's bag is at the bottom, because a search doesn't always take every look. With 30 bags there are 30 lockers, not 5, because a table only stays quick when it grows. `ana` is really number 4 in both, and really alone in there.
  - Every number in the sum on the counter has its letter above it.
- 2026-12-28, when the database is away: the login page said "Sign-in opens soon" without a button, because a failed session check looked the same as sign-in not being set up. Zaki: "Bikin bisa login". The rest of this entry is the agent's pick, not Zaki's.
  - "Sign-in opens soon" only shows when no provider is set up. The sign-in buttons are always there otherwise.
  - When an account can't be checked, one line under the buttons says so, with Try again next to it. No error page and no banner, because most people who see it just need a minute.
  - Pressing a sign-in button during an outage gives one line within seconds. The button goes back to normal, so it's also the way to try again.
  - Someone who is signed in notices nothing. The account picture stays, lessons work, and progress catches up by itself.
- 2026-12-28, Learn Python: a path from the very first line, and the first stage of the AI track. For Zaki's "Kita perlu menambahkan python deh, karena ML ini kan bahasa commonnya pakai python". What's in it is the agent's pick, not Zaki's.
  - The AI track is now Python, machine learning, JavaScript Basic, How LLMs work, JavaScript Intermediate. LLMs would be better second, but its steps are in JavaScript. The other tracks don't have Python, because none of their paths use it.
  - A variable is a name tag here, not a box. In Python two names can hang on one list, and with a box that has to be unlearned.
  - The hallway scene shows what spaces mean: the code is a hallway, an `if` is a door, and the lines further in are in the room behind it. The snake walks the lines in the order Python runs them. Its facts: a shut door never opens for one of the two lines, and the hallway always goes on.
  - A beginner and a Python engineer reviewed it, and real Python printed the same for all 196 snippets.
- 2026-12-28, counted steps: a `write` step can run the answer again with a lot of data and count its steps. The orchestrator thread asked for it, for the algorithms path. How it works is the agent's pick, not Zaki's.
  - It counts work, never time, so a slow phone and a fast laptop get the same number. A step is something a learner can count by hand: one round of a loop, one call of a function to itself, or one item a built-in goes through. Making the big list is free.
  - A slow answer still counts as a try and earns hints, but the message starts with "Your answer is right" and isn't red, because nothing in it is wrong. It gives both numbers, and says so when most steps hide inside something like `includes`, because that looks like one step.
  - A quick answer shows its number too, under Correct.
  - Code that never ends is stopped at a million steps instead of after two seconds, so that's the same everywhere too.
- 2026-12-28, machine learning in Python: every step of Machine learning Basic can be done in Python or JavaScript. Zaki: "Kita perlu menambahkan python deh, karena ML ini kan bahasa commonnya pakai python". The orchestrator thread asked for Python as the default and JavaScript as a choice, because Zaki had started this path in JavaScript. How it works is the agent's pick, not Zaki's.
  - The switch sits at the top of the step, not behind the gear, because it changes what the step asks for. It's on every step, also on reading ones, so it's always in the same place.
  - Switching keeps everything: the step you're on, what's typed in either language, and what's done. A step that's done in one language is done, but it can be done again in the other, and it doesn't show the answer there.
  - The explanations are the same text. Only names and a few words differ, like list and array.
  - Someone who picks JavaScript never downloads Python.
  - Python prints `325.0` where JavaScript prints `325`. The lessons show what Python really prints, but 750 and 750.0 both count, because that isn't what a step is about.
  - scikit-learn is only shown to read. It would be another 21.6 MB to download, for two lines.
- 2026-12-28, How LLMs work Basic in Python: the same switch as in Machine learning Basic, for all 12 code steps. The orchestrator thread asked for Python versions, so this path could move up in the AI track. The rest is the agent's pick, not Zaki's.
  - In Python the list of words that came after is `next_words`, because `next` is one of Python's own functions. The key in the pairs is still "next".
  - Intermediate has no switch. Half of it waits for a model, and a switch that disappears halfway a level helps nobody.
  - The AI track is now Python, How LLMs work, machine learning, more Python, more machine learning, and only then JavaScript for the level that needs it. Nobody loses progress, because a track is only an order.
- 2026-12-28, web scenes: six drawn scenes in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is a snowy valley at dawn (hue 325), in `web-world.tsx`. A browser is a window on legs with its eyes in the bar on top, and what it shows is the page. The server is a bear behind a bakery's counter. What travels between them hangs in a cable car, so distance and "on the way" are something you see.
  - One role each, the same in every scene: the owl with the book is DNS and only has the number, the fox is whoever reads along. A request is an envelope or a slip, an answer is the page itself. Ana's browser is blue and Budi's is green, with their names next to them.
  - Facts the drawings must keep: the first page is only lines, and its gap stays when one part fails. The old bakery is shut and Budi's note still leads there. In the 404 the bear is right there, in the last picture nobody is, and the browser writes that message itself. The fox still sees where the locked box goes. His own shop has the same lock, and only the name on the sign is different.
  - Intermediate has four more in the same valley: a page with a date on it, a stand of a CDN with a young bear, a receipt that falls out of the car, and an envelope the browser may not open. A dashed arrow shows a trip in a still picture, and the car sleeps when nothing was sent. Without those, a reader couldn't tell the two apart.
  - The payment story is told twice, without a key and with one, and the money in the jar is what to compare. The fox reads the same answer without a browser, because CORS is a rule only browsers follow.
  - The CORS scene was redrawn on the same day, because a reader who saw only the pictures didn't get it. The browser is now as big as a shop window and the page is somebody who lives in it, so the two can want different things. The answer is a cake that rides all the way back, and the browser holds it outside the glass. What changes is the name on its board, and the bear is the one with the pencil. A new reader then said it without captions: the answer came back, the browser keeps it from its own page, and the board decides.
  - The numbers are from the ranges for examples (RFC 5737) and every site ends in `.example`, so nobody can open one by accident.
  - On a phone the bakery stands up on the mountain and the browser below it, so both stay as big as on a desktop.
  - A fresh reader saw only the pictures, without captions, and got the idea of all six. After that the page leaves the car when it arrives, Ana steps aside before Budi asks again, because his line seemed to lead to her, and the parts became a palette, a button and a photo.
- 2026-12-28, landing page: a new one, for people who have never heard of Kelas. Zaki: "Redesign landing page, buat 3 desain".
  - Round 1 offered three pages built on one drawn idea: a burglar who comes for Ana's key, a station board with a train that stops at every path, and a robot whose line you drag onto the roofs. Zaki rejected all three: "Jelek. Bikin general aja design estetik modern. Intinya, when. everbody create, we go back to fundamental". So the landing page doesn't use the lessons' characters or play like a game.
  - Round 2 had that one message three ways: Foundation (a calm picture), Real lesson (a step that runs on the page, in Mist) and Underneath (a typed word, down through its numbers, bits and hash). Zaki: "Aku suka landing A, pakai warna B. Jangan terllau banyak nampilin materi kita, in general aja", then "Execute". The rest of this entry is the agent's pick, not Zaki's.
  - The picture is the Kelas mark as a place: three steps and a ball, on a floor in Mist. Picking a level moves the ball. The floor is `--scene`, so the pictures have no edge.
  - It stays general: no path names, no lesson counts and no list. The levels say what you do there, not what a path teaches, and the five tracks are only names. So it doesn't change when a path is added.
  - One thing to try without an account: change a letter and see the real hash change. It isn't a lesson, so nothing is saved.
  - Inter, only here. The app stays in Geist. It's the font Zaki saw when they picked, and it keeps the big headlines tight.
  - Start learning opens the first lesson of the first path. Someone with progress gets Continue learning, to the same lesson Home offers.
- 2026-12-28, TypeScript scenes for Advanced: three more in the same depot. The agent's pick, not Zaki's.
  - Gate: a union goes through one at a time. Text gets a yes and drops into never, the other two go on and are tied together again. It stays visible in the hole, faded, because "gone" is the point.
  - Vet: the sign says who's needed, the desk says what they know. The second sign has another color, or nobody sees that the question changed. The dog is much bigger than the cat, so it's clear why a cat vet gives up.
  - Tags: two gold keys that look the same. The wrong one opens the locker and does harm, and with tags the same mistake stops at the door. Round and blue against square and orange, so it doesn't rest on color.
  - A fresh reader saw only the pictures, without captions, and named the idea of all three.
- 2026-12-28, a small web for `http` and `fetch` steps: the learner writes a header or a request, and a browser, a CDN or another site's page then acts on it. The orchestrator thread asked for it. How it works is the agent's pick, not Zaki's.
  - The output is a story, not a grade: "Budi sees: Hi Ana". A wrong header isn't refused, it does what it would do on the real web. A misspelled rule is skipped without a word, because that's what a browser does.
  - Only what never works says so right away: no first line, a space before the colon, a small-letter method, an ETag without quotes, a header under an empty line.
  - Where browsers differ, it says so: a page with only a Last-Modified prints that the browser has to guess.
  - Cookie steps still run on the old, smaller reader, so nothing that was right before can turn wrong.
- 2026-12-28, box and shelf: the last two figures with labeled boxes are drawn scenes now, under Zaki's "ILUSTRASI BENERAN ILUSTRASI" and "Semua sih harus diredesign". The rest of this entry is the agent's pick, not Zaki's.
  - They play in Ana's room, in `home-world.tsx`, in the same colors as her street. JavaScript, TypeScript and Go share the box, so it's nobody's own world.
  - Box: what the learner does didn't change. They drag a value into a box, or pick it and then the box, with a finger, a mouse or the keyboard. New is that the shape already says what fits: text is a strip of paper and its box has a slot, a number is a wooden block and its box has a square hole. A value in a box sticks out of the hole, so it can be read and taken out again.
  - Everything the learner can grab is a real button in rem, and only the room behind it is a stretched drawing. So nothing has to line up with the background, whatever the width.
  - Ana stands behind the table, and only her face reacts. The check and the cross sit on the outside of the boxes, or they cover it.
  - Shelf: the fourth slot isn't there until `push`, because an array has no empty slot waiting. A board says `items.length` from the start, so the learner sees 3 become 4. The slot she asks for lights up and its number turns red and bigger.
  - A fresh reader saw only the pictures, without captions, and got both ideas. After that the shelf got its name, `items`, on a plate.
- 2026-12-28, algorithm scenes: five drawn scenes in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is an ant hill at night, cut open, in the path's own indigo (hue 272), in `ant-world.tsx`. Ants walk, look and dig, so a step is something you see someone do. The one the story is about wears a yellow helmet. A sign keeps the count.
  - One idea each: opening pots until there's honey, a floor for every photo so the lamps make a square, a guard with a hook for every letter, soil that comes down on the half that's out, and four shafts that get deeper when the list doubles.
  - Facts the drawings must keep: every number is counted. The pots she looks at are what a real binary search looks at, worked out in the code. A rung is one step, and O(n²) leaves the picture instead of being drawn smaller.
  - The guard's board has letters, or it looks like she reads all the names there too. It's a small hash table, and How hash tables work opens it up.
  - A fresh reader saw only the pictures. Pots, floors, halves and shafts were clear. The board wasn't, so it got its letters and a line for where she looks. The ants on the floors really walk now, lids stay with their pots, and nobody wears a helmet in the shafts, because that looked like a favorite.
- 2026-12-28, password scenes: four drawn scenes in the auth world, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - Ana, the clerk and the attacker are the ones from the auth scenes, and a hash is the fingerprint from the hashing scenes. He's called the thief here, because the text is about a stolen database. They're in `password-scenes.tsx`, in the path's own hue only for the picture (285).
  - One idea each: a cork board where red thread ties equal prints together, the same board with a salt shaker per person, a light door next to a vault with cogwheels, and a spare key in a mailbox.
  - The first two have the same rooms, so the only thing that's different is the salt.
  - Facts the drawings must keep: every print is the real SHA-256 of what the picture says went in, `sunflower` alone and `k3v9sunflower` with salt. The thief's copy has the salts too. The site's own cards never leave the wall. The slow lock lets Ana in as well, and it only makes every try cost more. The thief can ask for a reset, but it only works because he can open Ana's mail.
  - A fresh reader saw only the pictures and got the idea of all four. After that Siti hangs next to Ana, the piles show a guess with the salt on it, the thief moves from one door to the other instead of standing at both, and he says "I'm Ana" when he asks for a new key.
- 2026-12-28, JavaScript Advanced scenes: five drawn scenes on Ana's street, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - They're in `engine-scenes.tsx` with words of their own, and use the people, the stall and the houses of `program-world.tsx`. The cook is the one from the ticket scene.
  - One cook: he fills plate after plate while a timer and a click wait in line. Notes: the same stall with a cork board. What's printed is on a chalkboard called console, so the order can be read from the last picture.
  - Play: one page on a stand says "I'm ___". Whoever stands behind it is the I. Nobody there is a loudspeaker, and `bind` glues Ana's picture on the page. The page never moves, because there's only one function.
  - Balloons: an object is a balloon, and whatever can reach it holds a string. The listener's string is on a post called resize. All balloons are the same blue, because they're the same rows. They float away by themselves once the strings are cut, nobody pops them.
  - Late answer: two couriers, and the slow one comes back last with a tent for te. The last step is another evening with an `abort()` sign, or it looks like the next moment.
  - A fresh reader saw only the pictures, without captions, and got the idea of all five. After that the loudspeaker stopped looking like a camera, the chalkboard got its name, the last courier step became an evening, and people in line look at the stall.
- 2026-12-28, one file per level: a lesson page downloads the steps and the drawings of its own level, not of the whole path. The agent's pick, not Zaki's. With three levels, JavaScript had grown to 43 KB compressed for someone on their first lesson, and now that's 12. The next level loads as soon as someone is on the last lesson before it.
- 2026-12-28, SQL steps: learners write SQL and run it on a real database. The orchestrator thread asked for it, for Zaki's "Bikin pakai level semuanya, supaya kita bisa bahas dari basic sampai advance". How it works is the agent's pick, not Zaki's.
  - The tables a question is about are on screen as real tables, under the task and next to the editor. A table from an earlier step can come closed, with only its columns, so a phone doesn't start with a page of old rows.
  - "Yours gives" and "Should give" are tables too, right under each other. When only a test with other rows fails, both tables of that test show under the message, because "not when a book is sold out" alone doesn't say what went wrong.
  - Cells stay on one line, numbers go to the right, and a wide table scrolls inside its own frame with a fade at the edge. `NULL` is a small gray sign and never plain text, so nobody takes it for a word.
  - Kelas is stricter than SQLite. What Postgres refuses is refused here too, with a reason, because SQLite's answer would be wrong without saying so.
  - An error is one sentence that helps: a table's real columns, the word that was probably meant, or that text goes in single quotes. No line numbers and no error codes.
  - The editor has Format here, and it writes a query a clause a line, like the lessons do. The suggestions are the tables and columns on screen and SQL's own words, in capitals or small letters, whichever the learner types.
- 2026-12-28, scenes for shapes of data: six more scenes in the ant hill, for Algorithms Intermediate. The agent's pick, not Zaki's.
  - One idea each: brackets as plates on a pile, a line where everyone moves up or a flag that moves, rooms that ask the rooms behind them, two lines at one door, pots that merge floor by floor, and a hill that fills up ring by ring.
  - Facts the drawings must keep: the order at the door, the rows of pots and the numbers in the rooms are worked out by the real algorithm in the code. Rooms with nothing behind them answer first, wherever they are, not the deepest level first.
  - A fresh reader saw only the pictures and got all six. They tripped over two scenes that start over with another example, so those say it on a sign now.
- 2026-12-28, code that never ends, in words: a function that keeps calling itself and an array that gets too long have a sentence of their own in both languages, because every browser words those errors in another way. The agent's pick, not Zaki's.
- 2026-12-28, a live page for `html` steps: the learner's page shows next to the editor while they type, and below the code is what a screen reader says about it. The orchestrator thread asked for a live page at a phone width and a wide one, and for learners to hear or read the screen reader. How it looks is the agent's pick, not Zaki's.
  - The page is the output. There's no "Should print", because looks can differ and still be right. Check asks the page questions and tells the first thing that isn't true, like "Listen: it should say link".
  - A step about layout has one screen and a slider, not two small ones. Next to an editor two screens are too small to read, and dragging shows the width where it breaks. When a check fails on one screen, or for somebody with big text, the page jumps there.
  - The page has no styles of ours. Times on white is what a page without CSS looks like, and the first `font-size` should be felt.
  - A phone shows the page on top while the keyboard is open. It sticks there and stays small, so the code below it still fits.
  - Listen only uses a voice that's on the device, because some browsers send the words for the other ones to a server. Without one the button isn't there, and the words still are. The thing being read gets an outline in the page.
  - A slip that browsers forgive without a word, like a tag that isn't closed, is only told when the answer is wrong. A right page is right.
- 2026-12-28, scenes for logging in with another site: four drawn scenes in the auth world, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - They're in `oauth-scenes.tsx`. The print shop has an orange awning, the photo site a teal one, and a pipe under the street is what their servers tell each other. Ana's browser is the helper from CSRF, on his feet now: whatever goes through an address, he carries.
  - One idea each: a house where one key opens every room or only one, a trip there and back, two halves of a torn ticket, and a secret that stays home while its fingerprint travels.
  - Facts the drawings must keep: the token is the gold key and never touches the browser. The password is the big dark key and stays with Ana. In the ticket scene nobody breaks into Ana's account, she ends up in the attacker's drawer. The two prints are real SHA-256 hashes of two different texts. Don't put a real-looking secret in the code for them, the secret scan stops the pull request.
  - Three marks: red dots are what an attacker does, teal is the shop, gold is the photo site handing something out.
  - A fresh reader saw only the pictures and got the idea of all four. After that the browser holds the print up himself, the code visibly comes from the photo site, and the key in the last scene has a step of its own, because it looked like it came before the check.
- 2026-12-28, NumPy: the lessons that calculate with a lot of numbers use the real NumPy, next to the real Python. The orchestrator thread asked for it. How it works is the agent's pick, not Zaki's.
  - It's 2.2 MB instead of the 2.9 it has for everyone, because its tests, its tools for C and Fortran and a few parts no lesson uses are left out. Only a lesson that imports it downloads it, so nobody waits for it in Python Basic.
  - It starts together with Python on the first step, which is one to read. The line under Run says what's still coming and how big it is: Python, NumPy or both. The percentage never goes back.
  - When only NumPy doesn't come, the learner gets the same line as for any part of the app that didn't load, and Run tries again.
  - Every run starts with a fresh NumPy: print settings and a name someone overwrote are gone.
  - Its errors are said in one sentence like Python's own. "Operands could not be broadcast together" became "these two arrays don't fit together: one is (3,) and the other (2,)".
- 2026-12-28, SQL scenes: drawn scenes in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is a brick bookshop in terracotta (hue 38), in `shop-world.tsx`. The database is a tortoise in an apron: she does exactly what the note says and never asks if you're sure. Ana and Budi come from `program-world.tsx`. Every customer has their number on their chest.
  - Photos: a join is a photo of every parcel with its owner. A parcel is an order and only has the customer's number. Ana has two parcels, so she's in two photos, and Dewi has none, so there's no photo of her. The parcels start on one pile, because next to the customers each one looks like it belongs to whoever stands there.
  - Price stamp: `WHERE` is the last line of the note, and it gets torn off. All six prices change and the old ones can't be read anymore. It's a stamp and not a label gun, because that looked like a pistol.
  - Facts the drawings must keep: the orders are the first four of the lesson's own table, so order 2 is for customer 3. The books and prices are the shop's.
  - A fresh reader saw only the pictures, without captions, and got the idea of both. After that the photos say "order 2" and not "#2", the first caption says that a parcel is an order, and the note starts with `UPDATE books`.
- 2026-12-28, Python scenes for Intermediate: three more in the snake's house, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - They're in `snake-scenes.tsx`, all seen from above like the hallway. A list is a nest with eggs, a variable is a luggage tag on a string, a class is a cake mold, and `axis` is the way a plank pushes a crate of limes and oranges into glasses.
  - A strip of paper at the bottom holds the line of code the picture is about, so nobody has to guess which line did it.
  - Facts the drawings must keep: `b = a` never makes a nest. The mold is still there and still empty at the end, and only the cake that was called gets a cherry. Limes stay with limes for `axis=0`, and with `axis=1` every glass is a mix. 12 and 60, and 13, 25 and 34, are the real sums.
  - A fresh reader saw only the pictures, without captions, and named the idea of all three. After that the cakes got their lemon, and the snake stopped standing on the count.
- 2026-12-28, the chart for yes or no: the chart next to a `write` step can show two kinds of points, the border the learner's code draws between them, and two curves. The orchestrator thread asked for the border. How it looks is the agent's pick, not Zaki's.
  - One kind is an open circle and the other a filled one, so it doesn't rest on color. The side where the code says yes is tinted, and the border is where its chance crosses a half.
  - The border comes from asking the learner's code at 925 places. So a wrong answer draws a wrong border, and a deep tree draws islands around single people.
  - The sentence above it counts the points on the wrong side, and says if that's better than the last run. The last border stays as a dashed line.
  - With two curves, the first is thin and dashed and the second thick, and the sentence says where the second one is lowest.
- 2026-12-28, three kinds of points and small pictures: the chart can show three kinds with the borders between them, and a step can show pictures of 8 by 8 squares next to the code. The orchestrator thread asked for both, for Machine learning Advanced. How they look is the agent's pick, not Zaki's.
  - The third kind is a cross, next to the open and the filled circle, so all three can be told apart without color. Each kind but the first has its own tint, and the names under the chart carry the same tint.
  - At every place the kind with the highest number wins. The border is where the first two are equal, so it's smooth, and wrong code draws wrong borders.
  - A picture is drawn from the same numbers the code gets. With only one, every square has its number in it, because the point is that a picture is a table.
  - Under a picture stand the digit the code sees and how sure it is. A wrong one is crossed out, with what it really is below it, so it isn't only red. That room is there before the first run, so nothing moves.
- 2026-12-28, scenes for judging a model: six more in the robot's town, for Machine learning Intermediate, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - They're in `forecast-scenes.tsx`. One idea each: a block of flats where the robot says healthy to everyone, a forest with a basket, a sealed envelope, a ring that grows around somebody new, a fence around every single sheep, and a tick that comes from tomorrow.
  - Facts the drawings must keep: 99 of 100 is counted, with one red window. Precision is on the card with the basket and recall on the one with the tree, 3/4 and 3/6, then 6/10 and 6/6. The envelope stays sealed until nothing is left to choose. The three neighbors are worked out from where people stand. The new sheep that go wrong are the ones where an odd one stood.
  - A fresh reader saw only the pictures, without captions, and named the idea of all six. The leak was the hardest, so the tick now carries tomorrow's sun with it, and an arrow shows the form going back.
- 2026-12-28, scenes inside a network: six more in the robot's town, for Machine learning Advanced, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - They're in `network-scenes.tsx`. One idea each: a cloth that gets folded so one rope is enough, three cogs that multiply a turn, a note that walks back past two robots, a cake that always gets shared out completely, a second ice cream cart, and a bank's old book.
  - Facts the drawings must keep: the cogs have 36, 12 and 6 teeth, so 3 and 2 times are real. The note goes from -4 to -2, and the knobs get -24 and -4, the numbers of the lesson, and with a step of 0.01 the ball ends at 4.5. The slices are worked out from the scores 2, 1 and 0, and add up to 100. The cloth folds the two dark lamps onto each other, and the code of that lesson folds another way, so the lesson says so.
  - In the book scene both people look the same and have as many coins. Only where they live differs. The robot never smiles there, and the bus numbers are in the book from the start, so it can be seen how a covered column still gets through.
  - A fresh reader saw only the pictures and named the idea of all six. After that the robots got their rule under their feet (× 3 and × 0.5), and the bus numbers went into the book.
- 2026-12-28, the shares table: a step in Python can show a table of shares next to the code, for How LLMs work Advanced. The agent's pick, not Zaki's.
  - A row is a word that looks, and a column is a word it looks at. Darker is more. With up to 5 columns the percentage is in the square, with more there's no room, and the words above stand on their side.
  - The rows and columns are there before the first run, so nothing moves. Screen readers get one line for each row: where it looks most, and how much.
- 2026-12-28, scenes inside a transformer: five more in the print shop, for How LLMs work Advanced, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - They're in `looking-scenes.tsx`. One idea each: a cabinet of drawers with labels, a cloth over the words that come later, two bags with the same three blocks, a sheet that collects notes at every station, and a press that reads six blocks at once and then writes one by one.
  - Facts the drawings must keep: the hat's note never says red, only color. The cloth moves up one word at a time, and looking back is always allowed. The bags hold the same blocks in the same places until they get numbers. No station erases a note. A new word goes back in once and is then on the shelf with the rest.
  - A fresh reader saw only the pictures and named the idea of all five. After that color became a palette, because a drop looked like water, the other sheets got their words, and the shelf fills up.
- 2026-12-28, steps with tests: the orchestrator thread asked for a check where the learner's test passes on good code and fails on broken code, and shows which bug slipped through. How it looks is the agent's pick, not Zaki's.
  - The place where other steps show their output has two lists: every test with what it wanted and what it got, and what the tests have to do. Before the first run the second one only says how many broken copies there are. After it, each copy has a line of its own: Caught, or Slipped through, with what was wrong in it.
  - Naming what slipped through isn't giving the answer away. It's the moment where someone sees what their test didn't look at, and that's the lesson. It costs a try like any wrong answer.
  - A copy that still works and fails anyway says "Fails, but this copy works", because the test is what's wrong then.
  - A check, a cross and an open circle, never color alone, and screen readers hear Passed, Failed or Not checked yet.
- 2026-12-28, Testing scenes: five drawn scenes in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is a bridge over a river between orange cliffs (hue 38), in `bridge-world.tsx`. The bridge is the code, and a truck that says test drives over it before anyone else may. Ana and Budi look the same as on Ana's street, and the inspector is always in purple.
  - One idea each: the same truck finds a plank somebody replaced, a lamp that's green because it was never connected, a barrier that's right about 3 and 30 tons and wrong about exactly 10, an inspector who steps on every plank with a blindfold, and a list of planks that's worth nothing once the bridge is steel.
  - A check mark is always a result. So the inspector leaves footprints, not check marks, on the planks he only stepped on.
  - A fresh reader saw only the pictures, without captions, and got the idea of all five. After that the hammer got a builder, the plug and the crack got bigger, the boards got a post or a hand, and the list of planks ends up in the river.
- 2026-12-28, passkey scenes: three drawn scenes on the street of the auth world, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The street, its stalls and the browser on his feet are in `auth-street.tsx` now, shared with the scenes about logging in with another site.
  - One idea each: a stamp in a phone and a picture of its mark at the shop, a number on the bank's board that's only good today, and a cabinet with a drawer for every site's name. Ana's mark is a cat, so anyone sees when a mark isn't hers.
  - Facts the drawings must keep: the site never gets the stamp, only the picture. The thief's copy of a signed slip has Ana's real mark, only the number is old. The copy of the bank passes on a real number, and what stops it is the name, never Ana. No drawer opens for a name that isn't on it.
  - The copy of the bank has a cardboard clerk with the thief behind him, or it looks like Ana is blind.
  - A fresh reader saw only the pictures and got the idea of all three. After that the marks got bigger, and the slips visibly come from the phone and go through the copy.
- 2026-12-28, a component you can use: React steps show the learner's component next to the code, and it reacts to their own finger. The orchestrator thread asked for that ("Learners should also see and use their component"). How it looks and works is the agent's pick, not Zaki's.
  - It's a card called "Your page", under the task on a desktop and under the output on a phone, so it's in sight after Run. Its height is fixed from the start and says Press Run, so nothing moves. Restart gives the component a new life.
  - Learners write no CSS here, so plain tags look like a finished app: blue buttons, soft rows, a thick orange ring for the focus. That's in `live-css.ts`, for every React step.
  - What's graded is a text of what happens: "Press Add: 3 seats". Never the code, and never how it's laid out.
  - What React says in its console shows under the output, in its own words, also when the answer is right. People have to learn to read those.
- 2026-12-28, React scenes: three drawn scenes for Basic in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The attic of a painter (hue 170), in `studio-world.tsx`. The duck is React: it never decides anything, it only paints what the notebook says, and the painting on the wall is all that visitors see. State is the notebook. A paw presses the bell and never touches the painting.
  - Snapshot: a slow snail carries a copy of an old painting. The copy never changes, however long the walk takes, and that's the whole idea.
  - Keys: a balloon belongs to a place, or to a name tag. Ana looks sad when Zul has her balloon.
  - A fresh reader saw only the pictures and got the idea of all three. After that the arm comes from outside the picture, the brush doesn't cross the beak, everybody holds their balloon with a paw, and it's clear that the snail is the one talking.
- 2026-12-28, HTML and CSS scenes: four drawn scenes in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is a kite maker's yard under a sea green sky, in `kite-world.tsx`. The path's own hue is 205, because two others have 170 already. Pak Tarno wears a straw hat. Bamboo is what something is, paper is how it looks. Names from the code hang on paper tags.
  - Budi is blind in this path: dark glasses, a white cane and one earphone. He's never lost because of that, only because of the page. With signs he's as quick as anyone.
  - Mobile: parts hang from the part they're in. The list moves and its kites come along, which no diagram of boxes shows as well.
  - Market: with `h2` signs two jumps are enough. Without them the same words are still there, painted big on the cloth, and he has to pass everything.
  - Twins: from the front `button` and `div` are the same kite. The back and the wind tell the difference.
  - Wall: padding has the color of the frame's inside, margin is only wall.
  - A picture is only for an idea the live page can't show by itself. The other lessons have none, because the page next to the editor already does it.
- 2026-12-28, HTML and CSS Intermediate scenes: three drawn scenes in Pak Tarno's yard, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - Notes: the rules hang on a board, one below the other, like in a file. Above the kites, each note looked like it was about the kite below it.
  - String: the numbers are places on the string. The kites move and the string doesn't, so it has to cross the sky. Budi says 1, Ana says 2, and both are right.
  - Sign: words that don't fit hang in the air below the board, in red. The board that grows is as wide as the other one, only higher.
  - A fresh reader saw only the pictures and got the idea of all three. After that one piece of the string goes over the kites, because two pieces on top of each other couldn't be followed.
- 2026-12-28, React scenes for Intermediate: three more in the same attic, in `studio-app-scenes.tsx`. The agent's pick, not Zaki's.
  - Effect: a phone on a cord. Without a cleanup two plugs are in, and two rooms talk at once. With one, the old plug comes out before the new one goes in, and that's a step of its own.
  - Late answer: two snails with a sign, te and tea. What the page shows is written in it, in green when it fits the field and in red when it doesn't. The duck with the flag is the cleanup.
  - Context: a letter that goes through every paw, or a radio that only the bear listens to.
- 2026-12-28, SQL scenes for Intermediate: two more in the bookshop, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - Drawer: books stand on the shelf in the order they came in, like rows in a table, and only have the number of their place. The index is a cabinet with a card for each book, by the alphabet, and a card says where to walk. An eye above a book is one look. Without the drawer all twelve get one, also after the first hit, because there could be another book by the same writer.
  - Adding a book is part of the scene: it goes in the next free place, but its card has to go in between two others. That's what an index costs.
  - Halfway: credit is coins of 10 in glass jars, so what's missing can be seen. The power fails while two coins are in the air. With a transaction the changes are chalk on a board first, and the jars only change at `COMMIT`. The amounts can be read in the dark, because that's the moment that counts.
  - Facts the drawings must keep: the places on the cards are the places on the shelf, and together the jars always hold 60, except when it goes wrong. The transaction scenes start over from 50 and 10, and the captions say so.
  - A fresh reader saw only the pictures, without captions, and got the idea of both. They asked why the search goes on after the match and why the 50 came back, so the captions answer that now.
- 2026-12-28, scenes for planning: six more scenes in the ant hill, for Algorithms Advanced. The agent's pick, not Zaki's.
  - One idea each: a frame that slides over piles, pots that move to a room twice as big, a number that climbs and one that sinks, roads where a crossed out number shows a shorter way, coins next to a table, and three routes for the same seven stops.
  - Facts the drawings must keep: all of them are worked out by the real algorithm, also the best of the 5,040 routes. The stops are picked so that turning pieces around does not end at the best route. With most maps it does, and then the picture teaches that small changes always get there.
  - A fresh reader saw only the pictures and got all six. After that the coins leave the table before the second way starts, and "2 leaves" became "2 is taken out", because in a tree it read as two leaves.
- 2026-12-28, React scenes for Advanced: three more in the same attic, in `studio-speed-scenes.tsx`. The agent's pick, not Zaki's.
  - A draw: the whole table is sketched again on paper, and only the second apple goes on the wall.
  - Typing first: a small sign with the letters, and a big wall of tiles that spells the same word. The duck drops the half te when an a comes, and starts again for tea.
  - Drawn twice: the server's painting comes with a stamp, and the duck lays its own on top. When one shows the morning and the other the night, the duck paints it again.
- 2026-12-28, ui-sdk on the learner's page: ui-sdk has no look, so the page gives its switch, dialog and icon buttons a plain one (`live-css.ts`). The dialog opens under its button, so the button's own color stays in sight. The agent's pick, not Zaki's.
- 2026-12-28, scenes for Testing Intermediate: five more at the same bridge, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - They're in `standin-scenes.tsx`, with the bridge, the truck and the people of `bridge-world.tsx`.
  - One idea each: an inspector who signs while the truck is halfway, a postman made of cardboard whose letters stay in his bag, a clock Ana turns by hand, two halves that are each fine against cardboard and don't meet, and a crate that the first truck leaves for the second.
  - Cardboard is always brown with a dashed cut line, for the postman and for half a bridge. So a stand-in looks like one without a word.
  - A step that's another run, not the next moment, says run 2 on a yellow sign. A fresh reader thought the inspector had come back.
  - A fresh reader saw only the pictures, without captions, and got the idea of all five.
- 2026-12-28, SQL scenes for Advanced: three more in the bookshop, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - Scattered: the drawer again, now with a city and a name on every card. A city is one piece of it, a name alone is spread over all of it, and at the end the same cards sort themselves by name. So the learner sees that it isn't about which columns are in an index, but which one comes first.
  - Lost update: the board is what the database says, the books on the shelf are what's really there, and a yellow note is what someone read. Two notes with a 5 on them are the whole problem. With "one less" on the notes the tortoise does the sums herself.
  - Skew: nobody writes over anything, and still the shop is empty. The rule hangs on the wall, because that's the thing the database doesn't know about.
  - The last two have two people at once, which one SQLite can't do. The text next to them says it's a drawing. Never let one of these look like a real run.
  - A fresh reader saw only the pictures, without captions, and got the idea of all three. After that every search has its eyes, so the looks can be compared, the notes say `5-1=4` and "1 less" because -1 looked like a stock, and Budi's old answer gets a cross before he looks again.
- 2026-12-28, API scenes: four drawn scenes in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is a post room inside a coral reef, in `reef-world.tsx`. The path itself is amber (hue 70), because SQL already has coral. The server is an octopus with a clerk's cap, at the end of a glass tube. Requests and answers travel in a brass capsule, so the clerk only knows what's in it and never sees who sent it. That's the idea people miss most.
  - Customers are fish: Ana is blue and Budi is green, like their browsers in the web scenes. The grey pike is whoever doesn't use the form. He isn't a hacker with tools, he just puts a capsule in the open end of the tube.
  - Facts the drawings must keep: the form works, it only isn't the one way in. In the open wall, what leaks is the error text itself, and the number on the visitor's note is the same as in the log. With the invoice, the first question has a check mark every time, and only the second one is missing.
  - A fresh reader saw only the pictures, without captions, and got the idea of all four. After that the answer is seen going up the tube, the slip hangs next to the rule it breaks, and Ana is in the picture when her invoice goes to somebody else.
- 2026-12-28, Git steps: a terminal where the learner types real commands. The orchestrator thread asked for it, for Zaki's "Jangan cuman basic dong, desain beneran lengkap semua muanya. Di semua path". How it works is the agent's pick, not Zaki's.
  - It answers like real Git, word for word, also the long and unfriendly answers. Learning to read those is half of not being afraid of Git. The app's own words come after them, start with "Kelas says", and look different.
  - Enter runs a line, and the step is done as soon as the project is right. Check is for who thinks it's done and sees nothing happen: it says what isn't true yet, and that earns a hint. Looking around with `git status` never counts as a try.
  - The drawing is next to the terminal on a wide screen and above it on a phone. Commits are a list, newest on top like in `git log`, with the names on the right. A name slides to its new commit, because "a branch is a name on a commit" is the idea people miss. Commits nobody leads to anymore stay in sight, dashed.
  - A file is three sheets: in the commit, staged, in the folder. The same letter is the same text, so nothing rests on color.
  - Room for the end result is there from the start, so nothing moves under the learner's hands.
  - Up and down walk through what was typed, and Tab finishes a command, a branch or a file on screen. It never knows the solution. Touch screens get a button to run a line and a row of signs.
- 2026-12-28, Git scenes: five drawn scenes for Basic in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is a pink workshop, in `jar-world.tsx`. The path's own hue is 337. A squirrel builds a little town on a table and keeps copies of it in jars. The town is the project, the table is the folder, a jar is a commit, a tray is the staging area, and a tag on a string is a branch. The tag you're on is dark, like in the drawing next to the terminal.
  - A jar always holds the whole town, also the house nobody touched. That's the idea of the whole path, so never draw one with only what's new in it.
  - Making a jar leaves the town on the table, and taking one back leaves the jar full. Nothing in the picture may look like it was moved away.
  - The key stays in jar 2 until the end. What helps is another lock, never a cleaner jar.
  - A fresh reader saw only the pictures and got the idea of all five. After that half a bridge became half a wall of bricks, because nobody could tell what it was, jar 2 got a shelf of its own, and the raccoon holds his magnifier.
- 2026-12-28, Git scenes for working together: four more in the same workshop, under the same words of Zaki. The rest is the agent's pick, not Zaki's.
  - The server is a shelf in a tower, and Budi is a hedgehog with a shelf. Everybody's copy is whole, so every shelf has the same jars once they're brought there.
  - A copy travels and the jar it came from stays. Only a tag ever moves.
  - A mistake is a town that's knocked over. After a revert the new jar looks like the first one, and the knocked over one is still between them.
  - What nobody leads to anymore gets dusty, but stays where it was. It's never thrown away in the picture, because that's the idea people miss.
- 2026-12-28, Docker scenes: three drawn scenes at a market by the sea, in `market-scenes.tsx`, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". All of it is the agent's pick, not Zaki's.
  - The cook is a penguin who sells cake. The cake is the app, a kitchen in a yellow box is a container, customers are visitors, and a stall with a number is a version. The path's own hue is 258.
  - The cake always stands on what baked it. A burnt one keeps its cherry and icing, so it's still a cake.
  - Layers: the bottom is the first line of the file. A pencil shows what somebody changed, and only what's above it comes off.
  - Stalls: customers are never sent to a shutter that's down, and the old stall is folded, not thrown away. That's the way back.
  - A fresh reader saw only the pictures and got the idea of all three. After that the burnt cake got its icing, the pencil and the arrows of the swap came, and the folded stall became a roll on planks, because it looked like a mat.
- 2026-12-28, docker steps: the editor is the one of the other steps, with the file's name on top. What comes out is said in sentences and never dressed up as Docker's own output, because nothing really ran. The agent's pick.
- 2026-12-28, Go is real Go: steps in Go run on Go's own compiler. The orchestrator thread asked for a decision with numbers. All of it is the agent's pick, not Zaki's.
  - Until now a small translator of ours turned Go into JavaScript. The release audit found that it added text to numbers, printed 2026.5 for `4053 / 2` and refused `fmt.Sprintf`. For a path that says "Learn Go" that's teaching something wrong.
  - Go's compiler and linker compiled to WebAssembly are 9.6 MB with the packages for most lessons. That's twice Python, and worth it: of Go's own 726 tests of the language that only need packages Kelas has, all pass. A program is built and started in 0.1 seconds on a laptop and in half a second on slow cores.
  - yaegi, a Go interpreter, was the other way. Version 0 gets generics and some conversions wrong. Version 2 was a month old, calls itself experimental and has no data for WebAssembly. TinyGo needs LLVM, and its download is 165 MB.
  - The other chips are cut out of the compiler, which took it from 44 to 38 MB before compressing. Nothing about how it reads Go or what it says is changed.
  - What Go says comes first, in Go's own words and in English, because reading that is something Go people do all day. The line comes under it, and then a sentence in the learner's language about what to look at. When Go finds more, only the number is told, so nobody starts with the wrong one. A name or an import that isn't used never comes first when there's another mistake, because it's often only there because of that one.
  - Imports are added by themselves, like in every editor for Go. A lesson says so.
  - Time is ours, so waiting an hour takes no time and the order of things is the same on every device.
- 2026-12-28, Go Basic: eight new lessons around the three that were live, under Zaki's "Jangan cuman basic dong, desain beneran lengkap semua muanya". The rest of this entry is the agent's pick, not Zaki's.
  - Learners come from JavaScript Basic. A lesson starts from what's different in Go, and explains what that level never taught, like `i++` and `else if`.
  - The three live lessons keep their steps, so nobody's progress changes. Only their texts and samples are better.
  - `error` comes in the last lesson as a second result that says why. Lists are used with `range`, `[0]` and `len`. How they work under the hood waits for Intermediate.
  - The drawings of the whole path are in a harbor, in `harbor-world.tsx`: a small harbor by day in the path's own blue, crates with names, and pelicans that do the work. There's no Go gopher, because that's somebody else's character. A pelican is a function or a goroutine, a crate is a value, and a flag says if it worked: green for true, red for false.
  - Two hands: the pelican always comes back with two things. In the last step someone ignores the red flag, reads place 0 and gets Ana, because that's the bug the lesson is about.
  - The learner's own reviewers got stuck on Go's words for mistakes like `name text` and `if n = 1; n > 0`. Those have a sentence of their own now, and `pnpm check:go` holds them.
- 2026-12-28, Go Intermediate: eleven lessons and a checkpoint, under the same words of Zaki's as Go Basic. The rest of this entry is the agent's pick, not Zaki's.
  - One harbor for the whole level. A slice is a frame in front of a row of crates, an array is the quay they stand on, a struct is a crate with labeled places, a pointer is a rope tied to the real boat, and an interface is a ring that any boat with a hook can tie up to.
  - Frames: painting a crate through one frame shows in the other, because there's one row. Only `slices.Clone` puts a second row on the quay.
  - New quay: the old quay stays where it is, with the old frame in front of it. That's why changing the new one doesn't show in the old one. The empty places at the end are dashed, and the next `append` uses them.
  - Rope: without `&` the pelican fills a boat that fades away, and the real tank stays empty. Never show the copy sailing on, because nobody has it anymore.
  - Ring: cake floats loose until it has a hook. The hook is the method, and nothing else about the boat matters.
  - The steps go after the wrong ideas people bring: a slice is an array that grows, `append` always changes the original, a map keeps its order, an error is an exception, and a type has to say which interface it fits.
  - In the Backend track Go moved from the first stage to one of its own after shipping. A learner who picks Backend starts with one language, and meets Go when they know what a server has to do.
- 2026-12-28, Go Advanced: eleven lessons and a checkpoint, under the same words of Zaki's as Go Basic. The rest of this entry is the agent's pick, not Zaki's.
  - Goroutines are pelicans that work at the same time. A lock is the only piece of chalk, a channel is the gap between ship and quay, a closed channel is an empty ship, and a context is the horn over the harbor.
  - Chalk: both pelicans read 7 and both write 8. Then it starts again from 7 with one piece of chalk, so the two endings can be compared.
  - Gap: for a moment both beaks hold the crate. A channel without room is a meeting, not a letterbox.
  - Horn: the pelican with the headphones goes on after the horn. Nobody is stopped by force, so never draw the horn stopping someone who doesn't listen.
  - Goroutines take turns in the browser, so a race gives the right number there. A step about a race never says right to code without a lock: the till looks if its lock is held, and other steps look for a lock or a channel in the code. The message says why it would go wrong on a server.
  - Every step that could leave a goroutine hanging counts them afterwards, or runs with a context that's done already.
- 2026-12-28, home follows the goal: a release audit found that someone who picked AI got JavaScript on Home. The rules are the agent's pick.
  - With a goal picked, the next thing is the first level in the goal's order that isn't passed. Home, "You're here" and the finish screens ask the same function in `learner.ts`, so they can't disagree. `pnpm check:home` walks every goal.
  - Someone halfway a level stays in it, also when it isn't part of the goal, because they opened it themselves. Only opening a lesson isn't enough, one step has to be done. After a level outside the goal, its own path goes on first.
  - A level below one they've already started waits till the end, so a checkpoint nobody did never pulls them back.
  - "Also started" only lists levels that are halfway. Passing JavaScript Basic doesn't leave JavaScript open.
  - Without a goal everything goes by path, as before.
- 2026-12-28, a design under load: a step where the learner changes a design, opens the doors and sees what happens to a crowd. The orchestrator thread asked for something to do and not only to read, for Zaki's "desain beneran lengkap semua muanya". How it looks and works is the agent's pick, not Zaki's.
  - The design is one list, in the order a request goes through it: a row for each part with its icon, a minus and a plus, and how busy it was. No canvas with boxes to drag, because that's fiddly on a phone and the order of the parts is never the question.
  - What can't be changed is in the list too, like the one database, or nobody sees that it's the full one. A bar turns red at 100%, and the number is next to it.
  - Every part counts as one more to keep running, balancer included, and that sum is under the list. It's why adding everything is never the answer.
  - The chart has the people who come as a dashed line before the first run. After it, what's under the line is who got an answer, and stripes are who left without one, so it isn't only red. Below it is the line of people waiting. The scales belong to the crowd and not to the run, so two runs can be compared.
  - It opens from left to right in 1.1 seconds, because it's time that goes by. With reduced motion it's there at once. Pointing at a second gives its numbers, and screen readers get five moments in words.
  - The goals are above the chart, with the number next to each one, because on a phone the two fit on one screen after a run. Changing the design fades the old result, so nobody reads it as the new one.
  - After it's right the design can still be changed and run again.
- 2026-12-28, System design scenes: five drawn scenes for Basic in a world of their own, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The world is a fair at night under strings of lamps, in `fair-world.tsx`, with the path's own hue 5. One role each, the same in every scene: rabbits are visitors with their phones, a penguin with a red cap at a window is a server, and the turtle with the big book is the database. Ana has a blue scarf and Budi a green one, with their names.
  - One idea each: a photo that goes from a phone into the book, a line that grows by ten a minute, four clerks who wait for one turtle, a board that still says 8:00, and a torn page that's gone in the copy too.
  - Facts the drawings must keep: Ana keeps her photo, a copy travels. One rabbit in the line is 50 people, and the numbers on the sign are the ones from the text. The backup has Ana and Budi but not Siti, because she ordered today.
  - A dotted arrow shows which way something went in a still picture. It has a dark edge, so it can be seen on the sky and on the wall of a booth.
  - A fresh reader saw only the pictures, without captions, and got the idea of all five. After that the dotted arrows came, the sign says "each minute", the slips got bigger, the penguin stands at the board when it changes, and a dashed line shows where Siti was.
- 2026-12-28, shared computers: one person's progress never ends up in another's account. Zaki: "Sampai pada level ini bisa direlease ke public". The rest of this entry is the agent's pick, not Zaki's.
  - The browser remembers whose steps it has. Signing out clears progress, half-typed answers and the last lesson, and so does another account signing in, before the page shows anything.
  - Steps made without an account belong to whoever signs in first, as before.
  - Signing out saves first. When that doesn't work, or someone else signs in after a session ran out, the steps are set aside in this browser under the account's id. Nobody else sees them, and they come back when that person signs in again.
  - Other open tabs start again right away, because what they show isn't theirs anymore.
  - The chosen goal goes with the progress. The account doesn't have it, so it's set aside like unsaved steps and comes back with its owner.
  - The language and the code size stay. They're settings of the device.
- 2026-12-28, Roadmap goals: `/roadmap` shows the goals themselves, and a click opens one on its own page, `/roadmap/<goal>`. Zaki: "UI roadmap ini aneh, jangan pakai top sidebar gini, ya klik aja", with a desktop screenshot of the row of five tabs. The rest of this entry is the agents' pick, not Zaki's.
  - No tabs, no filter and no menu to switch goals. The way from one goal to another is back to all of them.
  - A goal is a place you walk to, drawn from what you can do there: a web page being built like a house, a tree that splits in two at every fork, a castle whose gate is a lock, a shop with its machine room under the ground, a robot that puts pictures in the right place. They're in `goal-picture.tsx`, and the typecheck asks for one when a goal is added.
  - The places stand on the page without a card around them, so each has its own outline. Home has a card with a picture in it and Paths has colored tiles, so the three pages don't look alike.
  - The learner's own goal comes first and is the only one with a road. Its stops are the stages, with the learner standing at the one they're in. So the drawing says how far they are, and the number of lessons is under it. The line turns green behind a stage that's passed, the same as on the goal's page.
  - Someone new has no goal yet, so nothing is first and nothing is marked. They get all five and "Pick a goal".
  - Opening a goal saves nothing. "Make this my goal" does, and then the same spot has the button to the next lesson. Someone who has progress but never picked gets the goal their lessons belong to, which is the one Home goes by too.
  - On the landing page a goal is a pick for someone new or without one, because that's what a stranger means by pressing "AI and machine learning". For everyone else it only opens.
  - Facts the drawings must keep: the tree is a real search tree. Smaller numbers are on the left at every fork, and 60 is found in three looks. The ladder at the castle is too short.
  - Old links with `?track=` go to the goal's page.
  - A reader who had never seen the app knew what to press on every page and what all five drawings mean. They took the lesson's name next to Continue for stray text, so "Next lesson" stands above it now.
- 2026-12-28, Web attacks scenes: three drawn scenes in the auth world, in `attack-scenes.tsx`, under Zaki's "ILUSTRASI BENERAN ILUSTRASI". The rest of this entry is the agent's pick, not Zaki's.
  - The place is a cat shelter. The attacker is the same as in the auth scenes and is called Zed here, so the lessons can talk about him. The bad script is still the burglar. The path's own hue is 97, the yellow green of a warning sign.
  - Note: what a visitor writes is red and slanted, so we see where it starts. The helper doesn't, and that's the point. In the end everything Zed wrote sits in one box, and the helper only wonders who's called that.
  - Guest book: the burglar stays in the book, also in the last picture. Escaping happens on the way into the page, never in what's saved.
  - Curtain: it only hangs there for Zed. In the end it's gone, because the clerk at the door is what stops him.
  - A fresh reader saw only the pictures, without captions, and got the idea of all three. After that the red writing came, the burglar holds a mask of Ana's face, and the sign at the empty cage is struck through.
- 2026-12-28, AI turned off: one setting hides Ask AI, and an essay is written first and then compared with the sample. The orchestrator thread asked for it. How it looks is the agent's pick, not Zaki's.
  - The button of the step says "Compare it yourself" from the start, and needs an answer like Check does. No line about AI being off, because nothing is wrong and there's nothing to wait for.
  - Asking the tutor too much at once gives a quiet line with Try again, not an error.
- 2026-12-28, System design scenes for Intermediate: six more at the same fair, in `fair-grow-scenes.tsx`. The agent's pick, not Zaki's.
  - One idea each: a clerk's own notebook and a shared book, slips on a line with cooks, a slip that's done twice after the power fails, bumper cars with a bowl of tokens, a copy that still says Ana, and a board that's wiped.
  - A worker is a penguin with a cook's hat. The second one has a purple band around it, or people think it's the same one again.
  - A yellow sign means the same moment told another way. Before that, readers thought the story went back in time.
  - Facts the drawings must keep: the jar holds what Budi paid, 20 or 40. The slip is crossed out only when somebody could see that it was done. However many rabbits come, no more get in than tokens dropped.
  - A fresh reader saw only the pictures and got five of six at once. After that the check mark for "done" fits its note, every cook has a pan, the riders carry their token, and one penguin writes the board again.
- 2026-12-28, keyboard and contrast: the orchestrator thread asked for both, before Kelas opens to everybody. How is the agent's pick, not Zaki's.
  - Tab writes in the code editor and in the terminal, so Escape and then Tab leaves them. Screen readers say so with the field, and someone who tabs into the editor and on again sees the same line under the code. A new field that takes Tab uses `useLeaveKey()`.
  - After Continue and Back the focus is on the title of the step, without a ring, because it isn't something to press. In the Ask AI window it stays where it is.
  - Text stands out at least 4.5 to 1. `text-ok`, `text-bad` and `bg-ok-strong` (under white text, like Run) are darker than `bg-ok`, and code has its own colors, for samples and the editor alike. Comments were at 2.1, and they often hold the answer.
  - The focus ring of a button is half the text color, about 3.8 to 1. The gray one couldn't be seen on a button without a border.
  - The header and the tab bar lie over the page, so `scroll-padding` keeps what Tab reaches out from under them. A new bar like that needs the same.
- 2026-12-28, scenes for Web attacks Intermediate: three more in the shelter, in `damage-scenes.tsx`. The agent's pick, not Zaki's.
  - Guest list: the browser is the helper with a window for a head, as in the auth scenes. The hole in the page stays open in every picture, also in the last one, because a policy doesn't close it. The list has a tag that says server, or it looks like the browser made it up.
  - Messenger: the wall stops Zed and the slot doesn't, because the server lives inside. What it finds goes back out to Zed, as a gold key.
  - New cook: the good way comes first, the new box waits shut. Then comes what happens when nobody looks. The other way around it seemed as if stolen keys come back.
  - A fresh reader saw only the pictures, without captions, and got the idea of all three. After that the guard got a cap, the burglar in the page a warning sign instead of a cross, and the order of the cook changed.
- 2026-12-28, System design scenes for Advanced: five more at the fair, in `fair-split-scenes.tsx`. The agent's pick, not Zaki's.
  - One idea each: twelve slips sorted into four books by two rules, a carousel from above whose riders walk on to the next database, two gates with a dead phone line, a clerk who's back and still buried in old knocks, and three stops that are turned around from the back.
  - Facts the drawings must keep: which slip or key goes where is worked out by the code, with the rule from the lesson. Nine of twelve slips are for one show. Two of twelve keys move when the green one comes, and it gets all four of blue's when blue leaves. The clerk has 18 knocks from three visitors.
  - A fresh reader saw only the pictures, without captions, and got the idea of all five. After that every slip stays visible with only the red ones bright, a dashed place shows where blue was, the penguins at the gates hold their phones, one visitor goes past the barrier, and the jar has a lid.
- 2026-12-28, which scripts may run: the orchestrator thread asked for a real policy, because the Web attacks path teaches people to have one. How is the agent's pick, not Zaki's.
  - It only reports for now. A policy that blocks a lesson is worse than none, and nobody sees why a step doesn't work.
  - Reports are logged without anything about the person: the rule, what it would have blocked, and the page without what's after its `?`.
- 2026-12-28, fair minutes: lessons took about one and a half times what they said, and checkpoints twice. Someone who plans a lunch break for "15 min" and is halfway after 30 thinks they're slow. The rules are the agent's pick, after the release audit.
  - Minutes come from the steps while building, with one set of rules in `minutes.ts`. They're estimates and not measurements, so above ten they're rounded to five.
  - A checkpoint may say 30 or 40. That's honest, and it can be done in parts.
  - From an hour and a half on it's in hours, by the half hour. "4.5 h" is easier to plan than "280 min".
- 2026-12-28, groups on Paths: 25 paths in one grid was a wall, and a newcomer couldn't tell where to begin. All of this is the agent's pick, after the release audit.
  - Five groups, in `groups.ts`: start here, build things, logins and security, how computers find things, AI and data. The typecheck asks for real paths, and a path nobody put in a group is listed at the end under More.
  - The line that says what a path is about is on phones too. "Passkeys" alone means nothing to someone new.
  - A path in Python says before the first lesson that it downloads 5 MB, and stops saying it once someone has started.
  - A name one letter off from something the browser has gets "Did you mean console?". Only names nobody would pick for a variable, so `cost` never becomes `const`.
- 2026-12-28, the first hour: two readers who had never programmed did the first lessons of JavaScript and Python. The fixes are the agent's pick.
  - A checkpoint opened before its lessons still gives no hints, but it links to the first lesson that isn't done. Someone stuck needs a way out that isn't the back button.
  - On a phone the bottom bar hides while typing, and comes back once the step is right. Before, a solved step looked like it had no way on.
  - The line in a Python error is the line on screen, so given code that ends in an empty line isn't counted.
  - Under what the browser says about broken JavaScript there's a sentence about the likely mistake, with the learner's own line. "Unexpected token ')'" alone made a reader distrust a bracket that was fine. What the browser says stays, because they'll meet it outside Kelas.
  - The sentence only says what's certain from the code. No guess is better than a wrong one. The rules are in `js-slips.ts`, and `check:runner` runs them over every solution to see that they say nothing there.
- 2026-12-28, lesson text explains: every text a learner reads says the idea directly, with its real name, and then shows it with real values. Zaki: "Setelah gue baca banyak teks, kayaknya teks penjelasan masih ai slop, perlu better writing as materi. Karena banyak teks itu teks untuk hero landing page yang puitis. Sementara untuk materi kamu perlu menjelaskan, bukan puitis", with a screenshot of "A floor for every photo" in Algorithms Basic. The rest of this entry is the agent's pick, not Zaki's.
  - The old rules asked for it: open with an analogy from daily life, in 65 words at most. So the picture came instead of the explanation, and short clever sentences were the only way to fit. This changes the 2026-12-05 entries about analogies. The drawn scenes stay, and they still move one step per tap, but the explanation comes first and says what each part of the drawing stands for.
  - A reading step has up to 130 words, in paragraphs of up to 65. The rewritten level needed 99 to 125 in English and 84 to 109 in Indonesian, in two or three paragraphs. On a phone that's about one screen of text.
  - Titles say what you'll find out or do, and never need the lesson to be understood. Captions, prompts, hints and the reason after an answer follow the same rule.
  - The rules and a before and after are in docs/AUTHORING.md under Explain it. Fresh readers check it: they get only the text and have to explain the idea back.
- 2026-12-28, tables in lessons: a comparison in a lesson is a real table. Zaki: "create table project", with a screenshot of numbers lined up with spaces in a code box, which the orchestrator thread read as "create a proper table". The rest of this entry is the agent's pick, not Zaki's.
  - It reads like the text around it: the same type, words that wrap, a quiet line between rows and a caption above it. `RowsTable` stays for rows from a database, because there code type and one line per row are right.
  - Columns of numbers go to the right. The first column names the rows, for screen readers too. Up to four columns fit at 320px, and a wider one scrolls inside its own frame.
  - Terminals, headers, logs and files stay in a code box, because that's what they look like at work.
- 2026-12-29, be the computer: a step where code runs line by line and the learner says what a value is now. Zaki asked for more ways to take part ("Kita perlu bikin kelas lebih interaktif deh") and picked this one and putting things in order out of five ideas ("Pilih 2 teratas"). The rest of this entry is the agent's pick, not Zaki's.
  - The program runs by itself and only stops at the lines somebody can get wrong. Pressing a button for every line would be busy work, and asking at every line too.
  - The question opens right under the line, not in a form below the code. So a wrong idea shows at the line it's about, and on a phone the line, the field and the keyboard fit on one screen.
  - Every value has a box with its own color, and the question has the same color. Old values stay in the box, crossed out, like on paper. A value that doesn't exist yet, or not anymore, is a box with a dashed edge.
  - A small computer walks from line to line. It's the learner's own part, so it's happy when the value is right.
  - A wrong value says what the line did, never the value. After two, they can ask for it, and then the program waits until they've read why. At the end every missed line is listed with its value and its reason. The line stays marked in red until the end, also for a value they asked for, because those are the lines to look at again.
  - Quotes and spaces don't count, because the idea is the value and not how to write it. After a right one the box shows how the language writes it.
  - The values come from a real run that's saved with the lessons, so a trace works before Python or Go is downloaded.
- 2026-12-29, put it in order: a step where the learner puts events or lines of code in order and then runs them. Zaki picked it together with being the computer ("Pilih 2 teratas"). The rest of this entry is the agent's pick, not Zaki's.
  - It's one list that's already full, not an empty list next to a pile of cards. On a phone everything fits in one column, and moving a card is one short drag.
  - A run follows the line from the top and puts a check at every card that works. It stops at the first one that comes too early, and that card opens and says what happens then. Marking all wrong cards at once would show the answer.
  - Orders that are equally right all pass. For code it's what the program prints that counts, and for Git the commands really run.
  - When more than one party is involved, each has a color and a side, so a login reads like a conversation between two sites.
  - Pieces that don't belong go under a line, "Not needed". Using one shows why it's a mistake.
  - Cards are dragged like in a sorting step. Pressing one raises it, and two arrows show up in a fixed place above the bar. On the card itself they'd move away from under the finger. The up and down keys do the same.
- 2026-12-28, Browsing a path: a card per level on the path's page, and a page per level with its lessons as cards. Zaki, with a screenshot of the Algorithms path: "tidak ada tombol back. Kita perlu deh cards, lalu bisa klik detail, lalu back dll. Current flow very bad". The orchestrator thread read the flow from it: paths, a path, a level, a lesson, with a way back on every page. The rest of this entry is the agent's pick, not Zaki's.
  - The way back is in the header, in the same place on every page: an arrow with the name of the page above, then the name of this one. It stays in view on a long page, and it's where Zaki looked for it. The goal pages of the roadmap have the same one instead of "All goals". On the smallest phones only the way back fits.
  - Back means the page above, also after a direct link. When that page is where they came from, it goes back in the browser's history (`way-up.ts`), so a long list is where they left it. Else it replaces the page they leave. Either way the browser's own button doesn't lead down again.
  - The X of a lesson and "Back to Basic" on the finish screen go to the level. The next lesson stays the big button, because going on is what most people want.
  - A path with only one level shows its lessons on its own page. Seven of the 25 paths have one, and a page with a single card is a click for nothing. An address for that level goes there too.
  - A level lives at `/paths/<path>/level/<level>`. The extra part keeps it apart from a lesson that's called the same. `?level=` still works and goes there.
  - Every page of a path has one field in the path's color with one button in it, the next lesson. So going a page deeper never costs a click: Home, the path and the level all start the lesson.
  - The next lesson is on its own card above the others, and what's done goes to the end. In order, someone on lesson nine had to scroll past eight done ones on a phone. The numbers still say the order.
  - The cards don't look alike, because each says something else. A level stands on a step in the path's color, and on a wide screen the steps go up like the sign of the levels. The next lesson is white on the color. Lessons to come are only an outline with a number, done ones are small and green, and the checkpoint is as wide as the level it ends.
  - Why a lesson is locked is said once above the cards and not on every one.
  - The path's page has its big picture. A level has the path's small mark standing on its step of the staircase.
- 2026-12-29, dark mode: Kelas has a light and a dark look. Zaki: "Add dark mode". That's the whole request, so the rest of this entry is the agents' pick, not Zaki's.
  - Three choices: Device (the default), Light and Dark. Everybody with a dark phone or laptop gets dark without doing anything.
  - The control is three small pages, drawn the way they'll look, with a check on the picked one. Code size is a slider and language is two words, so each of the three settings still has its own kind of control. It has no label, because the pictures say what it is.
  - It's behind the gear in a lesson, behind the account picture, and behind a sun or a moon on the landing and login pages.
  - Saved in the `kelas_theme` cookie, like the code size. It's a setting of the device, so it stays after signing out.
  - There's no flash and no script. The server writes a picked theme on `<html>`, and "Device" is a media query in the CSS, so the first paint is right and the security policy has nothing to allow.
  - Everything changes at once when someone switches. A fade would run at a different speed in every button.
  - Dark is the same cool gray at night, not the light page inverted. What's closer to you is lighter: the page, then code and cards, then what opens on top. No pure black and no glows.
  - Green and red have a lighter tone for text in dark. Filled buttons and marks keep their color, because white has to be read on them.
  - Code is one step lighter than the page, with the output in the same frame, like in light. That isn't the dark terminal block in a light page Zaki turned down on 2026-12-05.
  - The drawn scenes keep their own colors. All 188 were looked at in dark: they're places you look into, many of them already at night, and changing a color would break what they say. Only the card around them is dark. So a scene never uses a color of the page, like `foreground`, because that one turns over.
  - The path pictures do have a dark version, since they're signs on a tile and not places. Same hue, dark tile, light ink. The goals on the roadmap stand on the page by themselves, so only their darkest tone is a bit lighter.
  - On the landing page it's night: the same stairs, and the ball is the lamp. The picture was made with `scripts/landing/night.c`, with the camera of the light one.
  - A learner's own page stays white, because that's what a browser shows. So does a sheet of paper in the drawing of a Git project.
  - Words never lean on the theme. "Darker is more" and "the dark name" were wrong on a dark page, so they say "stronger" and "filled" now.
  - `pnpm check:colors` measures the contrast of both themes. A new color goes in both, and a new pair of colors goes in that list.
