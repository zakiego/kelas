# Kelas

Learn how the web works by trying it, one small step at a time.

Live at [kelas.zakiego.com](https://kelas.zakiego.com). What changed, day by day, is in the [changelog](CHANGELOG.md).

## What's inside

- **Two languages**: English and Indonesian, picked in the settings and kept in a cookie.
- **Tracks**: a goal, like Web developer or Security, made of stages. A path can be in many of them. They're at `/roadmap`, each on its own page at `/roadmap/<track>`, with a drawing in `src/components/goal-picture.tsx`.
- **Paths and levels**: a path is one subject with up to three levels: Basic, Intermediate and Advanced. Any level can be started right away. Inside one, a lesson opens once the one before it is passed.
- **Checkpoints**: every level ends with one small, real task. It's open from the start, so someone who knows the subject can pass it and move on.
- **Steps**: every lesson is a few steps, shown one per screen: read (the idea explained with real values, plus a drawing you click through), try it, quiz, be the computer and say what a value is after a line, sort cards into groups, put steps in order and watch them run, change a design and send a crowd through it, write a line or two of code from an empty editor, or explain it in your own words and have AI check it.
- **Pages in the browser**: an HTML and CSS step shows the learner's page next to the editor while they type, and what a screen reader says about it. The page is in a frame where nothing can run or load.
- **A terminal in the browser**: in Git steps the learner types real commands. A small Git of our own answers like the real one, and a drawing of the commits and files moves along.
- **Code in the browser**: JavaScript, TypeScript, Python, SQL, Go, React and ui-sdk components run in a Web Worker with a time limit, so a loop can't freeze the page. TypeScript steps are also checked by the real compiler, which loads only there.

## Stack

- [TanStack Start](https://tanstack.com/start) on Cloudflare Workers
- [shadcn/ui](https://ui.shadcn.com) on the [ui-sdk](https://ui-sdk.dev) base, Tailwind CSS 4
- [Shiki](https://shiki.style) for the colors of code samples (while building, see `scripts/lessons`), [sugar-high](https://sugar-high.vercel.app) for the editor, [Sucrase](https://sucrase.io) to strip TypeScript types
- [Pyodide](https://pyodide.org) for Python: real CPython, compiled to WebAssembly
- [SQLite](https://sqlite.org/wasm/doc/trunk/index.md) for SQL, in the WebAssembly build its own makers publish
- [Go](https://go.dev) for Go: its own compiler and linker, which `scripts/go/build.mjs` turns into WebAssembly

## Run it

```bash
pnpm install
pnpm dev
```

`pnpm check:lessons` checks the lessons (`--only=python,git` runs the code of some paths, `--words` runs none and takes ten seconds), `pnpm check:runner` the worker that runs a learner's code, `pnpm check:react` how React steps run, `pnpm check:web` the small web behind `http` and `fetch` steps, `pnpm check:html` the html steps in Chrome and in Safari's engine (it needs Chrome, and Swift on a Mac), `pnpm check:python` the same for Python (it needs [uv](https://docs.astral.sh/uv/), to compare with a real Python), `pnpm check:sql` the SQL runner, `pnpm check:go` how Go runs, `pnpm check:git` the small Git, next to the real one on your computer, and `pnpm check:home` what Home, the roadmap and the finish screens offer next for every goal.

`pnpm check:colors` checks that text stands out enough on a light and a dark page.

`pnpm check:changelog` checks that every merged pull request is in the changelog once. It needs [gh](https://cli.github.com). The rules are in [docs/CHANGELOG-RULES.md](docs/CHANGELOG-RULES.md).

`/licenses.txt` names everything Kelas serves that others made. Programs and data are written by hand in `public/licenses.txt`. The build adds the token list, the fonts and every package that ends up in a file for the browser (`scripts/licenses/plugin.ts`), and fails when one has no license. A new build that makes files for the browser needs `notePackages()` too.

## Add a path

1. Write it in English in `src/lessons/paths/`. Copy `go.ts` and change the lessons.
2. Add it to the list in `src/lessons/all.ts` and to a stage of at least one track in `src/lessons/tracks.ts`.
   Put it in a group in `src/lessons/groups.ts` too, for the Paths page.
3. Write the Indonesian in `src/i18n/id/lessons/`, one file per path, and add it to `src/i18n/id/lessons/index.ts`. It holds only the words, in the same step order. `pnpm typecheck` lists whatever is missing. Comments in the given code of an exercise are in one list for the whole app, `src/i18n/id/comments.ts`, by their English. The lesson check names the ones that are missing. The glossary and the voice are in [DESIGN.md](DESIGN.md) under Languages.
4. Draw its picture in `src/components/path-picture.tsx`: a scene, a small mark and a hue, from the path's own subject. `pnpm typecheck` fails until it's there.
5. Run `pnpm check:lessons --save` and commit `src/lessons/released.json`. Python, SQL, Git and Go steps also need other right and wrong answers in `scripts/tries/`. The check looks for English left in the Indonesian text, checks that every `write` step accepts its own solution in both languages, and checks the teaching rules.

What to write is in [docs/CURRICULUM.md](docs/CURRICULUM.md), and how to write it in [docs/AUTHORING.md](docs/AUTHORING.md).

### Progress never gets lost

Progress is saved as `path/lesson` with step numbers, in the browser, a cookie and the account. So a live lesson never gains a step, and `released.json` holds what's live so the check can tell. When a lesson moves or gets another slug, give it `was: ["old-path/old-lesson"]`: the old link redirects, and its progress stays under the first address. `src/lib/learner.ts` works out what's open, passed and next.

The browser's copy has an owner (`src/lib/owner.ts`): the account's id, or nobody's. Anything personal you keep in the browser has to go in `handOver()` too, which clears it on sign-out and when another account signs in. The server only takes and gives steps when the browser says whose they are and that's the one signed in. It only takes steps of real lessons (`src/lib/real-steps.ts`), under any address a lesson has or had, and at most 60 saves a minute from one person. What it refuses stays in the browser and is tried again.

Changing the words of an existing step means changing both files. Text outside the lessons (buttons, error messages) is in `src/i18n/en.ts` and `src/i18n/id/ui.ts`. Get it with `useUi()`.

### What a page downloads

Never import `src/lessons/all.ts` in the app, because it holds every lesson. `scripts/lessons` turns it into files while building:

- An outline per language: titles, summaries, minutes and step counts. Every page has it, through `useLessons()`.
- One file per level and language with the steps, the colors of the code and the figures that level uses. A lesson page loads it in `beforeLoad` with `loadSteps()`, and reads it with `stepsOf()`.

A figure lives in a file in `src/components/lesson/figures/`, with its name in `names.ts` and its words in `words/`, in both languages. A name exists only once over all files, and the lesson check and the build refuse a second one. Give a new level a file of its own, so others don't download it.

Progress is mirrored in the `kelas_progress` cookie, so the server can render it. A cookie can't be over 4 KB, so a lesson is four characters in it, worked out from its key. 300 lessons take about 2 KB. `pnpm check:lessons` fails when two lessons get the same four.

### Step types

Step types live in `src/lessons/types.ts`: `read`, `quiz`, `sort`, `trace`, `order`, `write`, `load`, `hash-lab`, `token-lab`, `code` and `essay`. Which one to use is in [docs/AUTHORING.md](docs/AUTHORING.md#pick-the-step-type). For typed questions use `write`: the learner starts from an empty editor and the code is checked by running it. Add `cases` with other values, so an answer that only fits the ones on screen doesn't pass. `lang: "http"` is for cookie headers, checked by where the cookie goes, or for whole messages with `web`, see below. `page: true` gives a js step a stand-in `document` and `localStorage`. `visual: { kind: "plot" }` draws points and what the learner's code returns next to it: a `line`, a `walk`, or for Python also a border between two `kinds` of points (`side`) or three (`sides`), and two `curves`, and `fold` hides the start of the given code when they've seen it before.

`table` is a small table that's part of the text, on a reading, quiz, sorting or essay step: a `caption`, the headings in `head` and the `rows`. Backticks work in it, and a column of numbers goes to the right by itself. The translation has the whole table, and the check compares the numbers. Rows from a database are `show`, see below.

`visual: { kind: "pictures" }` shows small pictures of 8 by 8 squares next to a Python step, made from their numbers. `says` is what the code makes of each one: an answer and a chance. With one picture, `numbers` writes the number in every square. `visual: { kind: "grid" }` shows a table of numbers from 0 to 1 as squares that are darker for more, like which word looks at which.

A step that trains something runs several times for one press of Run: for the output, for each of its `cases`, and once more for the drawing. Each of those gets 2 seconds. Keep one run under about 60 ms in Node on a Mac, because a slow phone takes 10 to 20 times as long. Small batches get there sooner than all rows at once: a network of 64, 16 and 10 on 300 digits takes 20 ms in batches of 20, and 100 ms with every row in every step, for the same result.

`work` runs a js step once more with a lot of data and counts its steps, so a right answer that does too much work isn't passed. A step is one round of a loop, one call of a function to itself, or one item a built-in goes through: `includes` that looks at 40 items is 40 steps, a sort is n times the halvings of n, and `push`, `get` and `has` are part of the round they're in. So the number is the same on every device. `data` makes the big list and is free. Every other loop counts, given code too. `enough` is what the solution takes, and the check counts it. `most` leaves room for other good ways. Past a million steps the code is stopped. The learner sees both numbers, and which built-in most steps were in. `count-steps.ts` puts the marks in with acorn, which is 35 KB and only loads on these steps, and `tally.ts` counts.

`scripts/tries` holds other answers to a step: `right`, `wrong` and `slow` ones. The check runs them all, and a step with `work` needs all three.

A js or py step can have more than one file. `files` holds the given ones, and the learner writes `main.js`, or the one named in `file`. The code starts with `main.js`. Those js steps load Sucrase, like TypeScript steps do.

#### Steps with tests

A js step with `tests` is about tests, not about output. `import { expect, test } from "vitest"` gives them `src/lib/test-lite.ts`, a small stand-in with the names and answers of the real one. Leave `expected` empty.

- `tests: "mine"`: the learner writes the tests, in `file`, for the code in `files`. `copies` are other versions of those files, with `say` for what's different. On a `bad` copy one of their tests has to fail, on the others all have to pass. After a run they see which ones were caught and which slipped through. Every step needs a bad copy, and a copy that still works whenever someone could test how it's built.
- `red: true` with it: the code on screen has the bug, so a test has to fail on it and pass on a copy that's fixed.
- `tests: "given"`: the learner writes the code, and the tests are the file that ends with `.test.js`. Each of the `cases` has other tests, so code that only fits the ones on screen doesn't pass.
- `vi` has `fn`, `spyOn` and a clock to turn. The clock goes back to normal after every run, whatever the learner's code did. `vi.mock` isn't there. Passing a stand-in is what the lessons teach.
- An error that comes after a test is over doesn't count as catching a broken copy, because every test was green.
- `scripts/tries` needs other good tests and useless ones for each of these steps, and `pnpm check:runner` compares the stand-in with what Vitest says.

### How code runs

`src/lib/script-runner.ts` is the worker. Promises and `await` are the browser's own, so everything runs in the real order. Only the clock is ours: a timer runs as soon as everything before it is done, and `Date.now()` says the time has passed. So a step can wait an hour and still answer at once.

- `await` works at the top of a js step, like in a module.
- Code that never ends stops after 2 seconds, and a timer that repeats forever after 10,000 turns. A promise that failed and wasn't caught is an error. One that never settles is only mentioned when the output is wrong too.
- `console.log` shows objects as JSON, plus what JSON leaves out: `undefined`, `NaN`, an error, a promise.
- After changing the worker, run `pnpm check:runner`. It runs the same programs in Node on the real clock and compares the order. Try it in a browser too, because Node lets some things pass that a browser refuses.

### How Python runs

`lang: "py"` runs real CPython, so what a lesson prints is what Python prints. A path with Python in it gets `src/lib/python-kit.ts` with its steps: the runner, the error messages, the names to suggest and the editor's keys. Other paths download none of it.

- `import numpy` works in a step whose given code or solution has it, see `usesNumpy()` in `python.ts`. It's a download of its own, 2.2 MB, that starts when such a lesson opens. `scripts/python/build-lib.ts` gets it from Pyodide's address while building, checks its hash against the one in the `pyodide` package, and keeps only what a lesson can use. A Run waits for it before the clock starts, and when it can't come, Python itself still works and the try doesn't count.
- `files` gives a py step files it can open, or import when they end in `.py`. They're written again before every run, and what the code writes is gone after it.
- Python itself is about 5 MB compressed: 3.4 MB for the engine, 1.4 MB for its library and 0.3 MB of JavaScript. `python-runner.ts` starts the download when a lesson with Python opens, so it's usually there before the first Run. It stays in the browser's cache, and the names only change with a new version.
- `scripts/python/build-lib.ts` makes the library while building: only the modules a lesson may import, compiled already. A lesson that needs another one adds it to `MODULES`.
- `python-engine.ts` is what runs a program. It's used by the worker in the browser and by the checks in Node. Code that never ends is stopped after 2 seconds from inside Python. When that isn't possible, the worker is killed and started again from the files it already has.
- `time.sleep` takes no time, like a timer in a JavaScript step, and `input()` says it can't be used.
- `python-errors.ts` says the mistakes beginners make in one sentence, in both languages. It matches on the texts of this Python version, so run `pnpm check:python` after an update of Pyodide. `--print` shows every sentence.
- End `before` with an empty line when the learner's code starts at the left edge, because the editor puts the caret where the line above asks for it.
- Pyodide is under the MPL-2.0 and Python under the PSF license, see `public/licenses.txt`.

### How SQL runs

`lang: "sql"` runs real SQLite in a worker. A path with SQL in it gets `src/lib/sql-kit.ts` with its steps: the runner, the grader, the error messages, Format and the suggestions. Other paths download none of it.

- SQLite is about 0.5 MB compressed and starts downloading when a lesson with SQL opens. Every Run gets a new database in memory, so nothing a learner breaks stays broken.
- `db` is hidden SQL that makes the tables, and `add` is more of it, for what's different in one step. `show` names the tables to show and `folded` the ones to show closed. They work on every step type. The rows on screen come from running that SQL while building, so they can't be wrong, and only `write` steps send it to the browser.
- A code sample in a reading step with `run: true` shows its query and the rows it gives.
- The answer is the rows of the last query. With `sim`, it's the rows of that query, run afterwards, for a step that changes the database. A statement in `sim` under a comment is tried, and gives a row that says "done", "nothing changed" or "refused".
- `expected` is a table in text. Columns with the same name go together and other names are free, so `SELECT price, title` is as good as `SELECT title, price`. The order of the rows only counts with `ordered: true`. 20 and 20.0 are equal, `NULL` and 0 aren't.
- In a translation, `outcomes` has those comments in the other language, in the same order. Learners read them in a table next to what happened, and the check asks for them.
- `together: true` asks for one transaction. The runner counts in how many separate goes rows changed, so two transactions after each other don't pass, and one `UPDATE` that does it all does.
- `cases` use `add` for other rows. A case that gives the same rows as the step fails the check, because it wouldn't catch an answer typed in by hand.
- `values` is what the `?` in a query stand for, in order. They're bound, never glued in.
- `work` counts the steps SQLite itself takes (its virtual machine's), so an index is something you can measure, and the number is the same on every device. SQL Advanced does it on `BIG`, a shop with 10,000 orders that's made in the browser in a few hundredths of a second. Making tables and indexes is free.
- SQLite runs things that Postgres refuses, and often gives a wrong answer without a word. `sql-lint.ts` refuses them too: a column that isn't in `GROUP BY`, a `JOIN` without `ON`, `==`, a name from `SELECT` in `WHERE` or `HAVING`, and a foreign key of another type than what it points at. Text in double quotes is turned off in SQLite itself. When it can't follow a query it says nothing, because a right answer that's refused is worse.
- Foreign keys are on. A transaction that's still open at the end is rolled back, like when a connection closes, and the learner is told.
- A query stops after 2 seconds, from inside SQLite.
- `sql-errors.ts` says each mistake in one sentence, in both languages. It matches on SQLite's own texts, so run `pnpm check:sql` after an update. `--print` shows every sentence.
- Format is ours too (`sql-format.ts`), because it only has to move spaces. It never changes anything else, and leaves text it can't follow as it is.

### How Git runs

`lang: "git"` is a terminal in the page. The Git in it is ours, in `src/lib/git/`: commits, names, the staging area and the files are plain data in the tab. No program runs and nothing goes over the network, also not for `clone` and `push`. A level with Git in it gets `src/lib/git-kit.ts` with its steps (about 25 KB compressed), and other levels download none of it.

- It says what real Git says, to the letter (only the lines that count up during a transfer are left out), and refuses what real Git refuses. Even the commit ids are the real ones, because it hashes the same things. `pnpm check:git` runs over 200 sessions here and in the Git on your computer, among them everything the lessons type, and compares every answer, exit code, commit, name, staged file and reflog line. `--fuzz=200` adds made-up sessions. Run it after changing anything in `src/lib/git` or a Git step.
- What it doesn't know (`git bisect`, `rebase -i`, a pipe) it says in the app's own words. Then nothing changes, and it never counts as a wrong try. Throw it with `cant()` before anything would be different from real Git.
- `setup` is a script that makes the project, in the same commands. The learner starts in the folder where it ends. The clock takes a minute a command, so ids are always the same. A teammate is another folder with a `user.name` of its own, and a server is an address that starts with `https://git.example/`, made with `git init --bare`.
- `goal` holds the checks, like in an html step: `say` is what's wrong now, and `ok` asks the project, never the commands. `repo.log("main")`, `repo.at()`, `repo.folder`, `repo.start`, `repo.start.server` and the rest are in `src/lib/git/look.ts`. The first one that fails gets told. Every command that makes them all true finishes the step.
- `next` is a script that runs on a copy afterwards, like a teammate who pulls. Ask how it went with `repo.next`.
- `see` draws a project in any step type: `graph`, `files` and `server`. A sample with `lang: "git"` and `run: true` shows what every command says. Both are worked out while building, so they can't be wrong.

`lang: "docker"` takes a file, not code: `file` is `Dockerfile` or `.dockerignore`. `src/lib/docker-lite.ts` reads it. No container runs, so the step's `sim` says in sentences what would happen, and the text never calls that Docker's output.

- `$mine.dockerfile` or `$mine.ignore` is what the learner wrote. `$image({ dockerfile, ignore, files })` works out where every file lands, and `$start(image)` says if the app starts, or why not. `image.had(name)` looks in every layer, also after a `RUN rm`, and `image.after(...names)` is how long a build takes after those files changed. The seconds are made up.
- The `Dockerfile` a step gives has to be in `GIVEN` in that file, because it's read while the lesson loads.
- One `FROM`, npm only, and no heredocs. Anything else gets a message that says so. A level with a docker step gets `src/lib/docker-kit.ts`, and others download none of it.
- The terminal has no editor. Where Git would open one with a message ready, that message is used as it is, and a line says so. Files are changed under Files next to it, which becomes a `cat > file <<'END'` in the session, so a draft is a list of commands.
- In the drawing, the same letter is the same text, and a dashed dot is a commit no name leads to anymore.

### How Go runs

`lang: "go"` builds and runs real Go in a worker, so what a lesson prints, what the compiler refuses and what a crash says are what a learner sees on their own computer. A path with Go in it gets `src/lib/go-kit.ts` with its steps. Other paths download none of it.

- The files are in `scripts/go/files/`, compressed: 5.9 MB for the compiler, the linker and gofmt in one program, 3.7 MB for the packages of Go's library, and two more that only load for lessons that need them, 0.5 MB for `testing` and 6.5 MB for `net/http`. `info.json` next to them has the version of Go, the packages, the sizes and the checksums. A build of Kelas needs no Go.
- `src/server.ts` sends them from our own address and tells the browser they're compressed. Cloudflare squeezes less by itself, and takes no file over 25 MB.
- A Run builds the program, links it and starts it, in about 0.1 seconds on a laptop and half a second on slow cores. The first one takes about a second longer. Only the time the learner's own code takes counts for the limit of 2 seconds.
- `src/lib/go-wasi.ts` is the small system a program runs on. Time only passes when the program waits or looks at the clock, so an hour of `time.Sleep` takes no time. `go-engine.ts` calls the compiler, and adds a `main` around tests like `go test` does. The checks in Node use the same code.
- There's one thread, like everywhere in WebAssembly. Goroutines take turns, and one that never waits keeps the others out. `-race` isn't there. A program gets 256 MB of memory, and a function can call itself about 2,000 times deep in Safari.
- Given code is the whole program, with `package main` and the imports. Put those in `fold`. `go-imports.ts` adds an import the learner's answer needs and drops a given one it doesn't, like editors for Go do.
- `files` are other files. `shop/shop.go` is a package of its own, imported as `example.com/shop`. `tests` works like in a js step, with files that end in `_test.go`.
- A mistake shows Go's own words first, then the line, then a sentence from `go-errors.ts` in the learner's language.
- After a change, run `pnpm check:go`. `--print` shows every sentence.

For a new version of Go, get the archive for your computer from [go.dev/dl](https://go.dev/dl/), compare its SHA-256 with the one on that page, and unpack it somewhere outside the repo. Then:

```bash
node scripts/go/build.mjs /tmp/go /tmp/go-work
pnpm check:go --go=/tmp/go --work=/tmp/go-work
```

The first one makes the files again, and stops when Go changed in a place `trim.mjs` touches. It takes about three minutes and 300 MB, all in the work folder. The second one runs the programs in `scripts/go/programs` in a normal Go too, and then the tests of the language that come with Go. Commit `scripts/go/files` and `programs/outputs.json`, change the version in `public/licenses.txt`, and delete the two folders.

### Lessons in two languages

A path can be done in Python and in JavaScript, like machine learning. The learner switches on the step. It's kept in the `kelas_code` cookie, Python when there's none, and progress counts for both. Drafts don't mix, because their key holds the solution.

- The step is written in JavaScript. Its Python is a `python` field with everything that's code. For machine learning that's a file of its own, `machine-learning-python.ts`, by lesson and step number.
- The words are written once. `{{len(train)|train.length}}` is what differs, Python first, and a name like `perRoom` becomes `per_room` by itself.
- `src/lessons/in-code.ts` picks one of the two. `stepsOf()` calls it, so a component never sees both.
- `pnpm check:lessons` checks both, also that each has other right and wrong answers.

### How React runs

`lang: "jsx"` runs real React in a worker, so a render, a key, an effect, a transition and React's own warnings are what people see in their own projects. A level with React in it gets `src/lib/react-kit.ts` with its steps. Other levels download none of it.

- `src/lib/react/engine.ts` is the worker's half: React's development build on a small page of our own (`document.ts`), because a worker has none. `scripts/react/build.ts` bundles it into one file of 115 KB compressed, which downloads when a lesson with React opens. It starts from zero for every run, in about 5 ms.
- The page acts like a browser where React can tell: events go down and up, a box ticks before its click, Enter sends a form, a form nobody stops loads a new page, Tab moves the focus. It has no layout, so nothing has a size.
- `app` is what's on the page, as JSX: `"<Counter start={3} />"`. `sim` gets it as `app` and uses it like a person: `press`, `type`, `key`, `wait`, and `screen()` or `line()` for what's there. They're all in `engine.ts`. It finds a button or a field by the name a screen reader says, so a `div` with an `onClick` and a field without a label don't pass, and the learner is told why.
- Print what happens: `console.log("Press Add: " + app.line())`. Then any markup that shows the same passes. `app.changes()` says what React changed on the page, and `app.warnings()` what it said in the console. The learner sees those warnings too.
- Time is the runner's clock, so a slow component has to use it up: `while (performance.now() < end) {}`. Then a slow draw takes as long on every device, and a transition gives way at the same moment.
- A component that keeps drawing is stopped after 300 draws for one press.
- `ssr` lets a server draw it first: `renderToString`, with no `window` or anything else of a browser around, and then React joins that page. Its own text is code that runs in between, for what only a browser knows. `app.first` is what the server said, and `app.matched()` whether both said the same. That half of React is another 54 KB, only for lessons that use it.
- `lang: "tsx"` is the same with types and with the real ui-sdk, for the ui-sdk path. The parts it can import are listed in `src/lib/react/ui.ts`, another 49 KB that only those lessons download. `app.part("DialogTrigger")` finds a part, `app.state()` is the component's first piece of state, and `app.background()` reads its Tailwind background. When `app` needs an import the learner shouldn't see, put it in `uses`. A new version of ui-sdk in `package.json` is a new version in the lessons too, so run `pnpm check:lessons` and `pnpm check:react` after an upgrade.
- Every step runs in Strict Mode. `loose` turns that off, where drawing or starting twice would only confuse the output.
- What's in state is frozen after every draw, so changing it in place is an error. React itself says nothing then. The page a learner uses for real doesn't freeze anything.
- `files` are other modules, and `web` gives the step a `fetch`, see below.
- After changing any of it, run `pnpm check:react`.

After a Run the learner can use the component for real (`live-app.tsx`). It runs in a worker of its own on the real clock, and `live-copy.ts` makes the same elements in a `PageFrame` and sends clicks and keys back. The learner's code never leaves the worker. That worker is made from a `data:` address, so its origin is nobody's: it can't read what the app keeps, and a request to the app comes without cookies. Keep it that way, a `blob:` worker has the app's own origin.

The editor suggests names from the given code and from the lists in `src/lib/suggest-words.ts`. When a lesson needs a method or a component that isn't listed there, add it.

### Pages

`lang: "html"` is a page that's live while the learner types. They write `index.html`, or `style.css` when `file` says so, and the other one can be in `files`. `look` says what to check:

- `checks` are questions to the page, with what's wrong when the answer is no. The first no is told. A question gets `page`, from `src/lib/page-check.ts`: `role("link", /menu/i)` is what a screen reader finds, `box`, `row`, `gap` and `fits` are about where things are, `css` and `contrast` about how they look, and `during("focus-visible", el, ...)` and `scrolled(500, ...)` ask it in another state. Never look at the text of the code.
- A question can have a setting of its own: `at` is a screen width, `text: 2` is somebody with text twice as big, and `swap` puts other words in the same page, like a much longer name. The page then shows it the way it went wrong.
- `widths` is for steps about layout. The learner can drag between the narrowest and the widest, and every question without its own `at` has to hold at each of them.
- `whole` is for a step about the file itself. Without a viewport line a phone shows it as a tiny desktop page, like a real phone does. `quiet` leaves out the screen reader text.

A question is written down as text while building, so it can only use `page` and what's inside it. Photos come from `src/lib/page-pics.ts` by file name.

```ts
lang: "html",
solution: "<h1>Kites by Pak Tarno</h1>",
look: {
  checks: [
    {
      say: "A screen reader finds no heading on this page",
      ok: (page) => page.role("heading").length > 0,
    },
  ],
},
```

`scripts/tries/html.mjs` holds other right and wrong answers, at least two of each. A wrong one can be `{ src, say }`, with the number of the check that should fail. `pnpm check:html` lays them all out in Chrome and in Safari's engine at the same time, because only a browser knows where things are and the two differ. `--only=html/headings` does one lesson.

A path with html steps gets `src/lib/page-kit.ts` with its steps, like Python does. Other paths download none of it.

### A page in a frame

`src/components/lesson/page-frame.tsx` shows a page that isn't ours. Treat what's in it as written by an attacker. These stop it, and each one is enough for most of it:

- The frame has `sandbox="allow-same-origin"` and nothing else, so no script runs, no form is sent and no tab opens. The app can read the page, and the page can't do anything back.
- Its own `Content-Security-Policy` allows styles from the page and pictures that are part of it. Nothing else loads, from anywhere.
- `src/lib/page-dom.ts` makes every element and attribute again, and only the ones on its lists. A link gets an address that goes nowhere, except one to another part of the same page.
- `src/server.ts` sends `frame-src 'none'` with every page, so no frame in the app can go to an address.

`pnpm check:html` tries about 65 ways to load, run or leave, also without the lists, and counts what arrives. Add yours there when you change any of this.

With `listens`, Safari also calls listeners the app adds from outside. That needs `allow-scripts`, so the policy is all that's left against scripts. Only use it for nodes the app made itself.

An `essay` step has a question, the key points a good answer must cover and a sample answer. The server grades it in `src/lib/essay.server.ts`. Ask about a situation, not a definition, and only list key points the lesson has already taught. Swap a step in place or add a new lesson before the checkpoint. Don't insert a step into an existing lesson.

A `trace` step runs a program line by line and asks what a value is after some of the lines. It has `code` (js, python or go), up to four values to `watch`, and `asks`: the `line`, the `round` when that line runs more than once, the `value` ("prints" is what the line prints) and `why`, what the line did. The translation holds the same `asks` as a list of reasons. The answers are never written by hand: `pnpm record:traces` puts marks in the code (`scripts/traces/record.mjs`), runs it with the app's own runners and saves every line that ran in `src/lessons/traces.json`. The build puts that run in the step, so the learner downloads no runner. With `--show` it prints all runs. `src/lib/trace.ts` compares what they type, and only cares about quotes when the step has `strict`.

An `order` step has `pieces` in one right order, `extra` ones that don't belong, and `start`, the order on screen at first. A piece says what has to come before it (`needs`, by place, and without it that's the piece before) and what goes wrong when it doesn't (`early`). `src/lib/order.ts` plays the steps from the top and stops at the first one that isn't ready, so every order that `needs` allows is right. `actors` and `who` say who does a step, which gives the card a color and a side. With `run`, the pieces are code: `js` runs in the worker and what it prints decides, and `git` runs in the small Git after `setup`. The translation has the words of the pieces, or only `early` and the reasons when they're code.

A `sort` step has a question, two or three `groups`, 4 to 7 `items` and a `hint`. `code` shows a snippet above the cards. An item is a situation (`text`, with `code` in backticks), the number of its group from 0 (`group`) and a reason (`why`). The translation holds the same groups, `text`, `why` and hint, in the same order. The first two wrong tries only say how many are right, and the second adds the hint. From the third on, each card is marked and shows its reason. So write a reason that explains the card without naming the group. The learner's cards are a draft like typed code, saved as one character a card. Dragging is `src/hooks/use-drag.ts`: the step says which spot is under the pointer and what a drop does, and keeps its own buttons for the keyboard.

### Designs under load

A `load` step has a design the learner changes, and a button that sends a crowd through it. It's graded by what happens to those people, so every design that holds is right.

- `src/lib/load-sim.ts` is the simulation, without anything from the page. It follows every request through the parts, 20 times a second, and is done in a few milliseconds. All dice have a fixed seed, and the crowd has its own, so the same people come whatever the design is.
- `world` is what can't be changed: how many come and when, what a server and a database can do, when people give up, what dies. `start` is the design to begin with, and `knobs` says what can be changed and to which values, from low to high. The comments above `KNOBS` and `World` explain each one.
- `goals` are the numbers that have to hold, each at most `most`: `failed`, `wait`, `old`, `parts` and the others in `METRICS`. A new one needs its words in `src/components/lesson/load-words.ts`.
- The words of a step are only its title, prompt and hints. Everything else on screen comes from `load-words.ts`.
- `pnpm check:lessons` tries every design a step allows. The rules are in [docs/AUTHORING.md](docs/AUTHORING.md#questions).
- It leaves things out on purpose: no network time, every request is as much work, and lines are strictly in order. A server does the work of people who already left, because a real one doesn't know that either.
- A level with one gets `src/lib/load-kit.ts` with its steps. Other levels download none of it.

```ts
kind: "load",
world: { seconds: 60, crowd: [[0, 20], [15, 150]], server: 100, db: 400, patience: 8 },
start: { servers: 1 },
knobs: { servers: [1, 2, 3, 4] },
goals: [{ metric: "failed", most: 0 }, { metric: "parts", most: 4 }],
solution: { servers: 2 },
```

### A small web

`web` gives an `http` or `js` step a web of its own, in `src/lib/web-lite.ts`: a browser with a cache, a CDN, servers, and pages on other sites. It's hidden code that sets things up with `$web`, and the comment above `WEB_RUNTIME` lists what `$web` has.

- In an `http` step, everything on screen is read as real messages: a request line or a status line, headers, an empty line, content. `$web.answer()` and `$web.request()` are what the learner wrote, and `sim` prints what happens with it: who asked the server again, who got a page from the CDN, which page may read the answer. So `max-age=60`, `MAX-AGE=60, public` and a header order of their own all pass.
- In a `js` step, `fetch` asks those servers. It answers on the runner's clock, a 404 isn't an error and a lost connection is, like in a browser.
- `$web.render(html)` says what a browser makes of a piece of HTML: the text people see, its links, and which code ran. `$web.browser().visit(path)` opens a page and does the same, and follows its `Content-Security-Policy` (`script-src` with sites, `'self'`, a nonce, `'unsafe-inline'` and `'strict-dynamic'`, `form-action`, and images). It was compared with Chrome, and the cases are in `check:web`.
- In a `js` step where the learner writes the server, `await $web.call(handle, "POST /orders", { json, as })` sends their function a real `Request` and gives back what's in the `Response`. `as` is who's logged in, as a bearer token. What the code throws is the learner's error, like anywhere else. With `real: true` it's a 500, for a step about what a visitor gets then.
- `carry` works next to it, for a step with a cookie and other headers. An `http` step without `web` is only about cookies and runs as before.
- A case can have a `web` of its own, for a server that answers differently.
- After changing it, run `pnpm check:web`. It compares caching, 304, CORS and `fetch` with the standards, and the cookie steps with how they graded before.

```ts
before: "HTTP/1.1 200 OK\nContent-Type: image/png",
web: "",
sim: `$web.server().on("GET /logo.png", $web.answer())
const ana = $web.browser()
ana.open("/logo.png")
$web.wait("1 day")
console.log("The next day: " + ana.open("/logo.png").from)`,
solution: "Cache-Control: max-age=31536000",
expected: "The next day: copy",
```

### Light and dark

The theme is `data-theme` on `<html>`, from the `kelas_theme` cookie, and without one the device decides (`src/lib/theme.ts`). Both are the `dark` variant in `src/styles.css`, so `dark:` works for either, and no script is needed.

- Use the color tokens and a page is right in both. A new token gets a value under `:root` and one under `@variant dark`.
- An outline button and a field get their fill from a token too (`bg-outline`, `bg-field`). With `dark:` in the component, a class from outside could never change it.
- Code colors are `--syntax-*`. `src/lib/code-colors.ts` gives Vitesse's colors their names, and the build stops at a color without one.
- A drawing has colors of its own, never ones of the page.
- `/dev/components?only=figures` shows every drawing in development.

The night pictures of the landing page come from `scripts/landing/night.c`. How to run it is on top of that file.

### What a page may load

`src/lib/policy.ts` is the Content-Security-Policy of the app: its own files, inline scripts with the nonce of that answer, workers, and pictures of accounts. Only `frame-src 'none'` is switched on. The rest is `Content-Security-Policy-Report-Only`, so nothing is blocked, and what would be is in the Worker's logs as "policy report".

- An inline script goes through `<ScriptOnce>`, which puts the nonce on it. One without it would be blocked.
- A new address in a page, like another place for pictures, has to be in the list.
- `'unsafe-eval'` is there because the workers for JavaScript and React steps are made from a blob and a data address. Those get the page's rules, and they run what learners write. Before the policy is switched on, give them a file with rules of its own, and take it out.

## Lazy imports

A release renames the files in `/assets/`, and Safari never tries a failed `import()` again until the page reloads. So every lazy import in the browser can fail, and that failure is the app's, never the learner's:

- Import it statically if it's small. The cookie, web and page runners are 10 KB together, so they ship with the lesson.
- If it's big, start the download when the step opens, like `warmRunner` and `warmTypes`, not when the learner presses the button.
- Never catch a failed import in the same place as an error in the learner's code. In the grader, let it throw: `gradeWrite` turns it into "offline", which shows no output, costs no try and gives no hint. `pnpm check:lessons` makes every lazy import in `src/lib` fail and checks this.
- Call `recover()` from `src/lib/release.ts` when something the learner pressed couldn't load. It reloads the page only when the server answers and what they typed is saved. Code that runs by itself uses `recoverOnce()`, so it can't loop. Never reload from `vite:preloadError`: it also fires for downloads nobody waits for.

## When the database is away

Accounts and progress are in a database on a computer at home, so it will be away now and then. No answer is not the same as an empty answer:

- `checkSession()` in `src/lib/session.server.ts` is the only way to ask who someone is. It answers within 3 seconds and gives `checked: false` when the database didn't. Never show that as signed out, and never turn a failed server call into `null` or `[]` that the page then reads as "nothing there".
- What the Worker's settings already say, like which sign-in buttons exist, never waits for the database.
- Someone who was signed in stays in for a day, with a signed `kelas_pass` cookie. It's only read when a check failed, only works with the session cookie it was made for, and the allow list still counts. So with the database up, a deleted session is out within 5 minutes, as before.
- Progress is in the browser first. When a sync fails, `src/lib/retrier.ts` tries again until it's in the account.
- Log failures with `reasonOf()` from `src/lib/reason.ts`. A whole database error holds the values of its query, like session tokens and emails.

## AI

Ask AI and the essay check go through Simpang (`src/lib/ai.server.ts`). Each person can check 6 essays and ask 10 questions a minute, set in `wrangler.jsonc`. A question takes at most 12,000 letters of the chat along (`src/lib/tutor.ts`).

To turn AI off for everybody, without a deploy:

```bash
echo off | wrangler secret put AI_SWITCH
```

Ask AI is gone then, and essays go to "Compare it yourself". `wrangler secret delete AI_SWITCH` turns it on again. It's a secret and not in `wrangler.jsonc`, because every merge deploys that file and would turn AI back on.

## Deploy

```bash
pnpm deploy
```

`src/server.ts` sends the addresses belajar.zakiego.com had here to that site, so old links keep working (`src/lib/old-site.ts` has the list). Every other address the app doesn't have gets Kelas' own 404, so a new page needs nothing there. A missing file under `/assets/` is a 404, never the login page.

A deploy also carries the files of earlier releases for two days after they were replaced (`scripts/keep-files.ts`), so a page that was open before it keeps working. The list is in `/release.json`.
