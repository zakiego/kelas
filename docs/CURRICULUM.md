# Curriculum

The plan for every track, path, level and lesson. Read this before writing a path, then [AUTHORING.md](AUTHORING.md) for how to write it. When a path ships, change its status here.

Zaki, 2026-12-27: "Tambah dong learning path machine learning. Dan tambah learning path lainnya. Bikin pakai level semuanya, supaya kita bisa bahas dari basic sampai advance. You are trainer yang experience. Lo boleh rombak semua current path kita supaya bisa jadi lebih baik. Lakukan hal yang baik mesikpun tidak aku pinta". What follows is the agent's pick, not Zaki's.

## How it fits together

- A track is a goal, like Web developer. It's an ordered list of stages, and a stage points at paths, or at some levels of a path. JavaScript Basic starts every track but one, and nobody does it twice. The AI track starts with Python.
- A path is one subject, like Learn JavaScript. It has up to three levels, and only the ones that exist are shown.
- A level is 2 to 11 lessons and a checkpoint. It has one goal that finishes "After this you can".
- A checkpoint is one small, real task that needs the level's lessons together. It's open from the start, so it's also the way to skip a level.

What the levels mean, the same in every path:

| | Basic | Intermediate | Advanced |
| --- | --- | --- | --- |
| Who it's for | Never seen this subject | Uses it, but copies patterns | Uses it daily and wants to know why |
| New ideas in a lesson | One | One, on top of one from before | One, and what it costs |
| Code per step | 1 to 3 lines | 2 to 6 lines, with an edge case | 3 to 8 lines, or fixing code that's wrong |
| Questions | What happens here? | What happens when this changes? | Which one would you pick, and why? |
| Essays | One in a level | One or two | Two or more |

Zaki has five years of React and TypeScript, so for them most Basic levels are a checkpoint, not a course. That's the test for a checkpoint: someone who knows the subject passes it in under 10 minutes, and someone who doesn't can't guess through it.

## Tracks

Written as path and level. A path without a level means all of it. Parts that don't exist yet are left out of the app, not shown as "Soon".

**Web developer.** From a first line of code to an app people can log in to.

1. Write code: JavaScript Basic
2. Make a page: HTML and CSS Basic, How the web works Basic
3. Write real programs: JavaScript Intermediate, Git Basic
4. Add types: TypeScript Basic
5. Talk to a server: How the web works Intermediate, before React loads its first data
6. Build UI: React Basic, ui-sdk, React Intermediate
7. Log people in: Hashing Basic, Hash tables Basic, Passwords, JWTs, Auth Basic and Intermediate
8. Ship it: Git Intermediate, Testing Basic, Docker and deploys, HTML and CSS Intermediate
9. Go deeper: TypeScript Intermediate, JavaScript Advanced, TypeScript Advanced, Testing Intermediate

**Computer science basics.** Why some code stays fast when there's more data.

1. Write code: JavaScript Basic
2. Count the work: Algorithms Basic
3. Find things fast: Hashing, Hash tables
4. Solve bigger problems: Algorithms Intermediate, Algorithms Advanced

**Security.** Think like an attacker, build like a defender.

1. Write code: JavaScript Basic
2. The pieces: Hashing Basic, Hash tables Basic, How the web works Basic
3. Prove who you are: Passwords, JWTs, Auth Basic
4. Break it, then fix it: Auth Intermediate, Web attacks
5. Log in with less risk: Auth Advanced, Log in with another site, Passkeys

**Backend.** Build the part users never see.

1. Write code: JavaScript Basic, JavaScript Intermediate
2. Answer requests: How the web works, Build an API
3. Keep data: SQL Basic, SQL Intermediate
4. Log people in: Hashing, Hash tables, Passwords, JWTs, Auth
5. Ship it: Git, Testing, Docker and deploys
6. Learn a language for servers: Go
7. Grow: SQL Advanced, System design

Go comes late on purpose. By then a learner knows what a request, a test and a database are, and Go Advanced builds on all three.

**AI and machine learning.** From fitting a line to knowing what a chatbot really does.

1. Write code: Python Basic
2. Use it well: How LLMs work Basic
3. Learn from examples: Machine learning Basic
4. Write Python for data: Python Intermediate
5. Trust the numbers: Machine learning Intermediate
6. Add JavaScript: JavaScript Basic
7. Write real programs: JavaScript Intermediate
8. Build with LLMs: How LLMs work Intermediate
9. Look inside: Machine learning Advanced, How LLMs work Advanced

This is the one track that starts with Python, because that's the language of machine learning. LLMs Basic comes right after it: everyone has used a chatbot, it needs no math, and its steps can be done in Python. JavaScript waits until the one level that needs it, because half of LLMs Intermediate waits for a model with `await`.

## What comes before what

A level's `needs` line in the app says this to the learner. It never locks anything.

| Level | Needs |
| --- | --- |
| Python Basic | Nothing |
| Python Intermediate | Python Basic |
| JavaScript Intermediate, Go Basic | JavaScript Basic |
| LLMs Basic | Python Basic or JavaScript Basic |
| TypeScript Basic | JavaScript Basic |
| TypeScript Advanced | TypeScript Intermediate |
| TypeScript Intermediate | TypeScript Basic, JavaScript Intermediate |
| HTML and CSS Basic, How the web works Basic, Hashing Basic, SQL Basic, Git Basic | Nothing |
| React Basic | JavaScript Intermediate up to Take it apart, HTML and CSS Basic up to Every field has a label |
| ui-sdk | React Basic |
| Hashing Intermediate, Hash tables Basic, Algorithms Basic | JavaScript Basic |
| Algorithms Intermediate | Algorithms Basic |
| Algorithms Advanced | Algorithms Intermediate |
| Hash tables Intermediate | Hashing Intermediate |
| Go Intermediate | Go Basic |
| Go Advanced | Go Intermediate |
| JWTs | JavaScript Basic, Hashing Basic |
| Auth Basic | JavaScript Basic, JWTs, Hash tables Basic |
| How the web works Intermediate | JavaScript Intermediate, How the web works Basic |
| Build an API | JavaScript Intermediate, How the web works Basic |
| Passwords | JavaScript Basic, Hashing Basic |
| Web attacks Basic | A little HTML, How the web works Basic, Auth Basic |
| Web attacks Intermediate | Web attacks Basic |
| Log in with another site | Auth Intermediate |
| Passkeys | Passwords, Auth Intermediate |
| Testing Basic | JavaScript Intermediate |
| Testing Intermediate | Testing Basic |
| Git Intermediate | Git Basic |
| Docker and deploys | How the web works Basic, Git Basic |
| System design Basic | How the web works Basic, SQL Basic, Hash tables Basic |
| System design Intermediate | System design Basic, JavaScript Intermediate |
| System design Advanced | System design Intermediate |
| Machine learning Basic | Python Basic or JavaScript Basic |
| Machine learning Intermediate | Machine learning Basic, Python Intermediate |
| LLMs Intermediate | JavaScript Intermediate, LLMs Basic |
| Machine learning Advanced | Machine learning Intermediate |
| LLMs Advanced | LLMs Basic, Machine learning Advanced |

## What the steps can teach today

The step types are `read`, `quiz`, `sort`, `write`, `load`, `essay`, `hash-lab` and `code`. A `write` step runs `js`, `ts`, `tsx`, `py`, `sql`, `go` or `http` in a worker with a time limit, shows an `html` page in a frame, or is a terminal with `git`. A `docker` step takes a Dockerfile or a .dockerignore. A `js` step can wait for promises, on a clock where waiting takes no time, and can have more than one file. What each path needs on top:

| Path | Ready today? | Build first |
| --- | --- | --- |
| JavaScript Intermediate | Yes | Nothing |
| JavaScript Advanced | Yes. Tasks and microtasks run in the real order, and a busy loop makes a timer late. `AbortController` is the browser's own. A page with listeners is a given file, `page.js` | Nothing |
| TypeScript | Yes. Probes check types, and `again` checks them once more after the given code changed | Nothing |
| HTML and CSS | Yes. An `html` step shows the page live, at any width, and what a screen reader says about it. It's checked by asking the page what's in it and where it is | Nothing |
| How the web works | Yes. `http` steps read whole messages, and a small browser, CDN and server act on them. `js` steps have a `fetch` | Nothing |
| React | Yes. `jsx` steps run real React on a small page in the worker, and the learner can use the component. No layout there, so nothing has a size | A server half for React Advanced, about pages that are drawn twice |
| Build an API | Yes. Real requests go to the learner's function, and the answer is what's checked | Nothing |
| ui-sdk | Yes, the real library since 2026-12-28 | Nothing |
| SQL | Yes. `sql` steps run on real SQLite, 0.5 MB. It's the build of SQLite's own makers and not sql.js, because sql.js can't refuse text in double quotes, stop a query from the inside or count its steps, and that's worth 0.1 MB. PGlite is real Postgres but over 5 MB, too much for a phone. Two people at once, locks and isolation levels are drawings and questions, because one SQLite in one tab can't show them honestly | Nothing |
| Git | Yes. `git` steps are a terminal with a small Git of our own, that answers like the real one and draws the commits, the names and the three places a file is in. isomorphic-git was no use: it has no commands and needs a file system, and what Git prints is most of the work. `git bisect`, `rebase -i`, `add -p` and worktrees aren't in it | Nothing |
| Docker and deploys | The files, yes. `src/lib/docker-lite.ts` reads a Dockerfile or a .dockerignore, keeps track of which file ends up where, and says in a sentence if the image can be made, if the app starts and what's made again after a change. No container runs, and the lessons say so. A container needs a Linux system, and one in the browser would be a download of many MB for files of six lines | Nothing |
| Algorithms | Yes. `work` on a `write` step counts steps, so "it gives the right answer but takes too many steps" can be told | Nothing |
| Testing | Yes. `tests` on a `write` step runs a learner's tests on the code and on other copies of it, with `vi` for stand-ins and a clock to turn, see the README | Nothing |
| System design | Yes. `load` steps put a crowd on a design the learner changes, next to `js` steps and essays | Nothing |
| Passwords, Log in with another site, Passkeys | Live, with `js` steps and essays | Nothing |
| Web attacks | Yes, with `js`, `http`, `sql` and essays. Cookies, CORS, redirects and a `Content-Security-Policy` work in `http`, and `$web.render` says what a page shows and runs | Nothing |
| Go | Yes, with the real Go compiler, 9.6 MB. Goroutines, channels, deadlocks, tests and an HTTP server work. One thread, so no `-race` | Nothing |
| Python | Yes, in real CPython, with given files, and NumPy (2.2 MB more) on the steps that import it | Nothing |
| Machine learning | Yes. The `plot` drawing shows points of two or three kinds, a line or borders, and two curves, and `pictures` shows small pictures made of numbers | Nothing |
| How LLMs work | Yes, with a tiny model in `js`, the real tokens of the `token-lab` step, and for Advanced a small trained transformer in Python with a `grid` that shows who looks where | Nothing |

## Paths

Status is `live`, `next` (nothing in the way) or `blocked` (needs something from the table above).

### Learn JavaScript

**Basic, live.** After this you can write a small program that decides, repeats and reuses code.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Values | Code works with numbers and text | Print a result the code worked out |
| Variables | A name holds a value, and `let` may change | Update a score |
| Strings | A template has blanks for values | Build a sentence from data |
| Decisions with if | Code can take one of two roads | Print something only when it's true |
| Arrays | A list has numbered slots from 0 | Add to a list and take its last item |
| Loops | Do the same thing for every item | Add up or count a list |
| Functions | Name some steps and hand back a result | Write a function that decides |
| Objects | Facts that belong together get names | Read and change a field, and loop over a list of objects |
| Combine conditions | `&&`, `\|\|` and `!` join checks | Write one rule with two conditions |
| Counting loops | `for` with a start, a condition and a step gives you a number every round | Go through a list backwards |
| Checkpoint: the shop receipt | | Total a cart with a discount rule |

What writing Objects and Combine conditions showed, the agent's picks:

- They sit last, right before the checkpoint, so nothing that was open locks. Combine conditions comes after Objects because its rules read better with fields: `!order.paid && !order.canceled`.
- Counting loops came later, on 2026-12-29, and sits right before the checkpoint for the same reason. No JavaScript level taught `for (let i = 0; i < n; i++)`, while How LLMs work, Machine learning and Go use it. Those still explain it in a few words, for people who come from Python or did this level before. The checkpoint doesn't need it.
- `true` and `false` get their names in Combine conditions. Before it, a check only "is true".
- The checkpoint's cart is a list of objects now, and the discount needs two things to be true. Same number of steps, so whoever passed it still has.
- TypeScript, JWT and Auth steps don't explain `!`, `!==`, `&&` and `||` in their prompts anymore, and their `needs` line says JavaScript Basic. Their hints still say what the sign does.
- Machine learning keeps its rows as arrays. That fits what a row of numbers is, and its lessons loop over the columns.

**Intermediate, live.** After this you can turn messy data from a slow server into what a page needs, also when some of it fails.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Functions as values | You can hand a function to another one, and `=>` writes a short one | Pass a check to a function |
| Change every item with map | `map` makes a new list of the same length | Turn users into names |
| Keep some items with filter | `filter` keeps what passes | List what's in stock |
| Copy objects and arrays | Two names can point at the same object, and `...` makes a second one | Change a copy without changing the original |
| Take fields out of an object | Destructuring picks fields out, and the last value of a field wins | Update one field, or one item in a list, the safe way |
| Closures | A function keeps the variables around it (closure) | Make a counter with its own count |
| Throw and catch errors | `throw` stops, `try` catches | Handle bad input without crashing |
| Split code into files | `export` shares a name, `import` picks it up | Split a program over two files |
| Promises | A promise is a value that isn't here yet | Say what prints first |
| Wait with await | `await` pauses this function, not the page | Load one thing, then what depends on it |
| Wait for several promises at once | Start everything first, then wait once (`Promise.all`) | Load a list as fast as its slowest item |
| Checkpoint: the order report | | Load orders, survive a failed one, and report the totals |

`reduce` is left out, because a loop from Basic does the same and reads easier.

What writing it showed, all the agent's picks:

- Wait with await was two ideas, so it's two lessons now. What people get wrong is `await` in a loop, and that needs a clock that says 3000 ms before `Promise.all` means anything.
- Split code into files became a lesson, because a step can have more than one file now. It comes before promises, so the slow server can live in `shop.js` with only its name on screen. Nobody has to read `new Promise` to use one. Writing one is for Advanced.
- That makes 11 lessons and a checkpoint, two more than any other level. Splitting it would leave a level without a job at the end: the report needs arrays, copies, errors and waiting together.
- The wrong ideas it aims at, each with its own step: a backup that's only a second name, a copy that shares its inner list, `map` for printing, a forgotten `return` (also inside `map`), `save()` instead of `save`, an empty `catch`, `await` left out, `await` in a loop, and `return` without `await` in a `try`.
- `console.log` shows `[undefined,undefined]` and `Promise` in this app, not `null` and `{}`. The lessons lean on that.
- Learners may use anything that works: a loop where the text shows `map`, `.then` where it shows `await`.

**Advanced, live.** After this you can explain why code is slow, leaks memory or runs in a strange order, and fix it.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| The event loop | Everything waits until the running code is done | Say what freezes a page, and cut work in pieces |
| Microtasks | What waited for a promise has a faster line | Predict the order of any mix of `await` and `setTimeout` |
| Make your own promise | `resolve` or `reject`, once | Turn a callback into something you can await, and give up in time |
| What this refers to | It depends on how a function is called | Fix a method that lost its object |
| Prototypes and classes | An object asks one step up, at its prototype | Say why every array has `map`, and write a class |
| Generators | A generator makes a value when someone asks | Load pages of results only as far as needed |
| Debounce and throttle | A debounce runs once, after the last call | Write one, and say when it's wrong |
| Cache an answer | A cache is only right while nothing changed | Share one question, forget a failure and an old price |
| Memory leaks | Something is kept as long as it can be reached | Find the listener or cache that leaks |
| Stop work you don't need anymore | An old answer can land last | Ignore it, or stop it with an `AbortController` |
| Checkpoint: the search box | | Fix a search that hangs, leaks and shows old results |

What writing it showed, all the agent's picks:

- Who runs next was two ideas, so it's two lessons: one cook with a line, and the notes on his own board. People first have to believe that nothing interrupts running code.
- `new Promise` got a lesson, because Intermediate left it for later and debounce, timeouts and pausing all need it.
- Memory comes after the cache, because it needs `Map`.
- That makes 10 lessons and a checkpoint, two more than the plan had.
- The wrong ideas it aims at, each with its own step: `setTimeout(0)` runs right away, a timer starts counting when the loop is done, `async` moves work away, an `await` always lets a click in, `this` is where the function was written, arrows fix every `this`, a generator runs when you call it, a debounce made again for every key, a failure isn't cached, `null` deletes an object, garbage collection makes leaks impossible, `abort()` takes an order back.
- Two right answers in the first version still had the bug they were about: a search that was only stopped after the pause could show an old result in between, and a cache kept a failed promise forever. A reviewer found both. The checkpoint has a run for each now.
- The search in the checkpoint goes through two names per turn, so it fits on a screen. The prompt says a real page takes thousands, because browsers make timers that start timers wait about 4 ms.

**Intermediate, live.** After this you can clean up a messy file and work out what's in it, without a loop for every number.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| List comprehensions | A comprehension is a loop that makes a list | Turn 3 lines into 1, and say when not to |
| Tuples and pairs of values | A tuple holds a few values, and names can unpack it | Loop over names and prices with `zip` and `.items()` |
| Keyword arguments and defaults | Arguments can have a name and a default | Call a function so a reader knows what `True` means |
| Two variables for one list | `b = a` doesn't copy, and a default list is shared | Fix a list that grows by itself |
| Read a CSV file | `with open` gives you lines, `csv` splits them, and all of it is text | Add up a column |
| Handle errors | `try` and `except` catch one kind of error, `raise` makes one | Skip one bad row, and let real mistakes through |
| Import modules | `import` brings in a module, also your own file | Pick the right thing out of `collections`, `statistics` and `datetime` |
| Classes | A class keeps data with the functions that use it | Write a small one, and say when a dictionary is enough |
| NumPy arrays | A NumPy array does one thing to every number at once | Replace a loop with one line |
| Tables with rows and columns | A shape, and which way a sum goes (`axis`) | Get a column, and the average of each |
| Shapes of arrays | Cut out `X` and `y`, and sizes that stretch without an error | Find out why a loss is wrong when the guesses are right |
| Checkpoint: a sales report from a messy file | | Read it, survive the bad rows, and report per month |

NumPy comes last on purpose: nothing before it needs the download, so only three lessons and the checkpoint wait for it.

What writing it showed, all the agent's picks:

- Reading a file comes before errors. `except` only makes sense once a row has a price that says "n/a".
- An engineer who reviewed it missed three things that every machine learning script has: cutting a table into `X` and `y`, shapes that stretch, and `nan`. The first two are a lesson of their own now, Shapes of arrays, and `nan` is a question in Numbers in bulk. Guesses of shape `(3, 1)` against prices of `(3,)` give a loss of 1.33 for perfect guesses, without an error.
- "Machine learning tools look like this" is a class with `fit` and `predict` that gets a table, because scikit-learn refuses a plain list of sizes.
- A net without a name is refused in the step about `except`, although it prints the right numbers. That's the point of the lesson.
- The learner writes one whole class before the checkpoint asks for one.
- Leave out numbers that change with a version, like how many settings a scikit-learn model has.

Machine learning Intermediate can use: `X` and `y`, masks, `axis`, `argmax`, `np.mean` of a check, `fit` and `predict` on a class, reading a line of scikit-learn, and a named argument.

An Advanced level isn't planned. Generators, decorators and types are worth it once people ask for more than machine learning needs.

### Learn TypeScript

**Basic, live.** After this you can put types on data and functions, and read the errors.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Types for variables | A type says what fits | Type a variable |
| Types for functions | Type what goes in and what comes out | Write a function's first line |
| Types for arrays | Every item has the same type | Type a list that starts empty |
| Types for objects | A `type` names a shape once | Write the shape of a book |
| Optional fields | `?` means it can be missing | Fall back when it is |
| Union types | A union lists what's allowed | Type a traffic light |
| Narrowing | A check tells TypeScript which type it is | Handle text and numbers in one function |
| Checkpoint: the delivery label | | Type a parcel and handle every kind |

**Intermediate, live.** After this you can write types that stop a wrong state before the code runs.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Function types | A function type says what goes in and what comes back | Type a function you hand to another one |
| Read long type errors | The last line says what's wrong, the ones above it say where | Let the errors lead you through a nested object |
| Generics | A generic links the input's type to the output's | Type `first(list)` for any list, also an empty one |
| Limit a generic with extends | `extends` limits a generic | Find the cheapest of anything with a price |
| Make types from other types | `Pick`, `Omit` and `Partial` reuse a shape | Type an update form without copying fields |
| Tables with Record | `Record` types a table of values | Get an error when a status has no text |
| Field names with keyof | `keyof`, and a second blank that remembers which one | Type `column(rows, "total")` |
| Discriminated unions | One shared field tells the shapes apart (discriminated union) | Type loading, failed and done |
| Check every case with never | `never` catches a case you forgot | Get an error when a new state is added |
| Check data from outside | `unknown` has to be checked before use | Read JSON from a server safely |
| Check a value with satisfies | `satisfies` checks a value and keeps its own type | Type a config and still get its keys |
| Checkpoint: the payment status | | Model a payment so a wrong state is an error |

What writing it showed, all the agent's picks:

- Three lessons more than planned. Function types come first, because JavaScript Intermediate hands functions around and Basic never typed one. Reading errors comes second, because everything after it makes long ones. `Record` and `keyof` were one lesson, and a learner copied the second half without getting it.
- Each lesson starts from a bug that slips through: `save()` instead of `save`, a list that was empty, a phone number nobody saves, a price of `NaN`, a spinner on top of an error, a refund shown as Paid, a field the server spells differently.
- The wrong ideas it aims at, each with its own step: `any` handles every type, `T` can be two things at once, `extends` says everything about T, a type removes fields or keeps extra ones out, an optional field and `undefined` are the same, `as` checks something, `never` helps while the code runs, and an error is always where the mistake is.
- A type is checked the way it's used: probes for what should and shouldn't fit, and `again`, which compiles the answer once more after someone added a field or a status. That's the only honest check for "it has to keep up".
- `boolean` gets its name here. `switch` isn't used, because no JavaScript lesson has it yet, but the checks accept it. The same goes for `interface`.
- An `id` that comes along inside a variable passes any type, so the update steps check it by running too.
- A bank answer nobody can read stays "waiting" and isn't "failed", or people pay twice.

**Advanced, live.** After this you can type a library so the people who use it never have to write a type.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Mapped types | Mapped types make one shape follow another | Type the errors of any form |
| Conditional types | Conditional types pick one of two, one union member at a time | Give a listener the right event, and say when two functions are better |
| Take a type apart with infer | `infer` names a part of a type | Get a type a library forgot to export |
| Template literal types | Template literal types build strings | Turn `name` into `onNameChange` |
| Recursive types | A type can use its own name, as long as every round gets smaller | Split a key at its dots, and stop in time |
| Let TypeScript fill in the types | A blank has to link two things | Write a `parse` that doesn't lie |
| Variance | A function's input goes the other way (variance) | Say why a handler is refused |
| Branded types | Branding keeps a user id from being an order id | Stop two ids from being swapped |
| Test your types | A line that must be an error | Notice when a type turns into `any` |
| Change types without breaking projects | Asking for more or promising less breaks other people's builds | Add an option without breaking old calls |
| Checkpoint: the typed API client | | Type `get("/orders/:id")` so the id and the answer are known |

What writing it showed, all the agent's picks:

- Four lessons more than planned. A type that calls itself is what the checkpoint needs. Inference, type tests and types as part of the API are what people who write libraries miss most, says a reviewer who writes them.
- Mapped types come first, because they only need `keyof` and `T[K]` from Intermediate.
- Every lesson says what the trick costs and when plain types are better: a conditional return type leaves the body unchecked, a generated name can't be found by searching, five digits are too many for a template, a recursive type stops at about 50 or 1,000 rounds, a brand needs someone to hand it out. Three of them end by sorting cases into "worth it" and "keep it plain".
- The wrong ideas it aims at, each with its own step: `readonly` goes all the way down, a union always goes through whole, `infer` where a blank would do, `parse<Order>(text)` checks something, a `Cat[]` is safe where an `Animal[]` is asked, a second name makes a new type, a passing test proves a type works, and more fields in a type are always harmless.
- Type tests are checked by breaking the thing they test: `again` compiles the learner's tests next to a function that gives back `any`, and they have to fail.
- Left out: declaration merging, `this` types, decorators, and publishing itself. The first three are rare, and the last one is a path of its own.

### HTML and CSS

**Basic, live.** After this you can build a page that reads well on a phone and with a screen reader.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Build a page from elements | Tags say what a piece is, and elements hang from each other | Write a heading, text and a list |
| Headings and their levels | The number says where a part belongs, not how big it is | Give a long page signs to jump to |
| Links and buttons | One goes somewhere, the other does something here | Say who a clickable `div` leaves out |
| Describe a picture in words | `alt` says the same as the picture, or nothing at all | Describe a photo in one sentence |
| Forms with a label on every field | `for` and `id` tie words to a field | Build a sign-up form anyone can fill in |
| The four main areas of a page | `main`, `nav`, `header` and `footer` let people skip | Put what people came for where they can jump to it |
| A complete HTML file | A title, a language and the viewport line | Write the top of a real file |
| Style elements with CSS | A selector finds elements, a rule gives them their looks | Style one kind of thing, in colors people can read |
| Text that people can make bigger | `rem` starts from the size somebody chose | Let text grow, and keep lines short enough |
| Padding, border and margin | Padding is inside the frame, margin is wall | Say which of two gaps is wrong |
| Put elements in a row with flex | The box around things decides how they stand | Put a name left and a menu right, on a phone too |
| Checkpoint: a page for a bicycle repair shop | | Build a page a blind customer and someone in the sun can both use |

What writing it showed, all the agent's picks:

- Five lessons more than planned. Say what it is was four ideas: headings, links and buttons, pictures, and the big areas. Text that people can make bigger and A complete HTML file weren't in the plan, and without them a page is tiny on a phone or deaf to somebody's text size.
- One page grows through the level, for Pak Tarno, who makes kites by hand. What the learner wrote is given in the next step.
- Meaning comes before looks: the first six lessons have no CSS. The page looks like 1995 until then, on purpose.
- Accessibility is in every lesson because the screen reader's words are on screen while they type. The checks say who a page leaves out, not which rule it breaks.
- The wrong ideas it aims at, each with its own step: big text is a heading, heading levels are font sizes, a `div` with a click is a button, `alt` is optional or always needed, a placeholder is a label, red says enough, `px` is precise, margin is space for the words, and flex goes on the things that have to move.
- Left out: tables, inline styles, ids as selectors, and history like floats and `<b>`.

**Intermediate, live.** After this you can lay out a real page at any width, for anyone who opens it.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Which CSS rule wins | The more exact selector wins, and the order only decides a tie | Fix a style that does nothing, without `!important` |
| Colors and fonts in one place | Some properties are handed down, and so are your own | Change the look of a site in one place |
| Photos that fit every screen | Never wider than its box, in a shape you choose | Let any photo behave, before it has arrived too |
| Rows and columns with grid | Grid lines things up both ways | Divide a page in shares |
| As many columns as fit | Say how small a column may get, and the browser counts | Build a gallery that fits any width with one rule |
| Another layout on a wide screen | Start narrow, and add in `@media` | Change a layout at the width where the content asks for it |
| Change a card by the width of its box | `@container` asks what's around a card | Use one card in a wide place and a narrow one |
| The order on the screen and in the HTML | CSS moves the picture, not the Tab key or the voice | Say what `order` does to somebody with a keyboard |
| Leave room for longer text | Words decide how high a box is, and start and end turn along | Survive long names, translations and bigger text |
| Keep a header on the screen | `sticky` keeps its place, `fixed` gives it away | Keep a header in view without covering a heading |
| Focus, hover and links that are easy to press | A ring for the keyboard, and room for a thumb | Make focus visible, and links big enough |
| Checkpoint: fix the page of a plant shop | | Fix a page that only works on its maker's laptop |

What writing it showed, all the agent's picks:

- Six lessons more than planned. Photos, long words and the order you hear are what breaks real pages, and none of them was in the plan. Rows and columns with grid was two ideas: dividing a page, and letting the browser count.
- Every layout step is checked at a phone's width, a laptop's and right around the breakpoint, and most of them with text twice as big. Several also with other words, or from right to left. That's how a page meets people.
- The wrong ideas it aims at, each with its own step: the last rule always wins, `!important` fixes it, a breakpoint is the width of a phone, `@media` knows how wide a card is, `order` changes the order for everybody, a box is as high as today's words, `sticky` works without an edge, the focus ring is ugly and can go, and hover is enough.
- `@media` in `rem` moves along with bigger text here, like in a real browser.
- Safari and Chrome differ on what a plain button accepts, so a ring made with only `box-shadow` is refused in Safari. That's what people there would see.
- Left for a later level: `@layer`, nesting, `:has()`, subgrid, `clamp()`, dark mode, motion and `prefers-reduced-motion`.

### How the web works (new)

**Basic, live.** After this you can follow a page from the address bar to the screen, and say which step went wrong.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Requests and responses | A browser sends a request, a server answers | Say what still works without a connection, and why |
| One page, many requests | The first answer is a list of parts, and each part is a request | Say if a slow page waits for its first answer or for a part |
| The parts of an address | A URL has parts, and the owner is at the end of the name | Tell your bank's link from a stranger's |
| DNS finds the server | DNS turns a name into a number, and the number is kept for a while | Plan a move to another server |
| GET and POST | GET looks, POST changes something | Pick the method, and say what goes wrong with the other one |
| Status codes | A status code says who has to act | Tell a 404 from a 500, and both from no answer |
| Headers | Headers are facts about the message, written by the sender | Read a content type, and say what a cookie is for |
| What https protects | https seals the way and proves the name, not the owner | Say what the wifi's owner can see, and what a lock doesn't promise |
| Checkpoint: find out why a cake shop doesn't work | | Sort seven complaints by the step that failed, and answer three of them |

What writing it showed, all the agent's picks:

- One page, many requests is new. Without it a learner can't explain a slow page, a page without colors or one missing photo, and those are what people see most. It comes second, because everything after it is about one of those requests.
- No step asks for code or a typed header, because nothing here is learned by typing it. So the level leans on sorting steps and essays: one in DNS finds the server, one in What https protects and two in the checkpoint, more than a level usually has.
- The owner of a name gets its own reading step. It's the one thing here that keeps people from being robbed. A name stops at `/`, `?` or `#`, not only at a `/`.
- Say "https" for the seal and "some browsers show a lock" for the sign. Chrome dropped the lock in 2023.
- Wrong ideas it aims at: the page was on my phone, a server changes my screen by itself, one missing photo means the site is down, DNS holds the site, GET is safe because nothing shows, a 404 means the server is down, a header proves who sent it, a lock means the owner is honest.

Intermediate can use: a page is many requests, GET and POST, status codes, headers with `Content-Type`, `Host` and the cookie, and that a browser sometimes shows a copy it kept. It still has to say how long a copy may be kept, and that parts can come from other sites.

**Intermediate, live.** After this you can make a site quick for people far away, and call its API so nothing gets lost or done twice.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| What makes a page slow | You wait for the trip, the server or the download, and each has another cure | Say why a faster server won't help Jakarta |
| Let the browser keep a copy | `Cache-Control` says how long an answer is good, and nobody can take that back | Cache a logo for a year, and give it a new address when it changes |
| Check if a copy is still right | An `ETag` checks a copy without downloading it again | Tell `no-cache` from `no-store`, and read a 304 |
| Keep copies close to your visitors | A CDN shares one copy with a whole city | Say what may live there, and keep one person's page out |
| Load data with fetch | `fetch` is happy with any answer, so look at `ok` | Load a list, and show the right message for each way to fail |
| Send data with fetch | An object has to become text, with a note that says which kind | Post JSON, and read what a 400 says |
| Requests you can safely repeat | A retry needs the same key, or it's a second payment | Retry a payment that can't charge twice |
| CORS: read data from another site | The answer says which site may read it (CORS), for the visitor's sake | Fix a CORS error in the right place |
| The preflight request | Before a `DELETE` or JSON to another site, the browser asks (preflight) | Answer an `OPTIONS` request |
| Checkpoint: make a shop fast in another country | | Write the answers that make a shop quick in another country, and an order that survives a lost connection |

What writing it showed, all the agent's picks:

- Three lessons more than planned. What makes a page slow comes first, because caching, a CDN and a smaller photo each fix another wait. Send data with fetch came out of Load data with fetch, and the preflight out of CORS. Those are two ideas each.
- It's really two halves, a fast site and an API. They stay one level, because the checkpoint needs both. If a tenth is ever needed, split it after Keep copies close to your visitors.
- A header is only typed where something acts on it, see `web` in the README. Every typed step prints a story, like "Budi sees: Hi Ana".
- `s-maxage` always comes with a `max-age` for browsers. Alone it lets them guess, and people think it means they don't keep the page.
- CORS is told as a permission. The browser forbids reading, and the answer allows it. The other way round is the usual mistake, also in many articles.
- A key for a payment is `crypto.randomUUID()`, never a counter. Someone will copy it.
- Wrong ideas it aims at: a faster server makes everything faster, no-cache means nothing is kept, a CDN is safe for every page, a 404 makes `fetch` fail, turning off the Pay button is enough, CORS protects the server, `no-cors` fixes the error.

Build an API and the security paths can use: methods and status codes in both directions, JSON in a `POST`, `Idempotency-Key`, the login in a cookie or in `Authorization`, `private`, CORS with and without a login, and `Vary`. Left out on purpose: HTTP/2 and 3, service workers, and how to configure one real CDN.

### Learn React

**Basic, live.** After this you can build a small list app that adds, ticks and filters, and works with a keyboard.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Components return what's on the screen | Same data in, same screen out | Write a component, and hold two tags together |
| Give a component values with props | Props are a component's inputs | Reuse one card for ten people |
| Show an element only when it's needed | `&&`, `?` and an early `return` decide what's there | Show Sold out only when it is |
| Run code when a button is pressed | Hand over a function, don't call it | Give every row its own button |
| Remember values with state | State is what React keeps and draws again for | Build a counter that stops at four |
| State stays the same during a render | A draw's own numbers never change | Add 3 in one press |
| Change arrays and objects in state | Changing the old list or object goes unnoticed | Tick one thing, and undo it |
| Keep the text of a field in state | State holds what's typed | Build a form that checks itself |
| Give every row in a list a key | A key says which item is which | Keep every note with its guest |
| Share state between components | Two components share state through their parent | Keep a search and a list in step |
| Checkpoint: a packing list for a trip | | Add, tick and hide things |

What writing it showed, all the agent's picks:

- Three lessons more than planned. Showing or not, handing over instead of calling, and new instead of changed are where beginners lose hours, and none of the planned lessons had room for them.
- Each lesson starts from a bug people really meet: two tags and one `return`, a lonely 0, a button that fires by itself, a number that never moves, a count that's one behind, a list that changed and didn't show it, a field that won't be typed in, notes that jump to another row, two counts that don't agree.
- The word for a render is "draw", because that's what a beginner sees. Intermediate and Advanced keep it.
- What's in state is frozen while an answer is checked, so `push` is an error that says why. Real React says nothing, and then the bug shows up three lessons later. The page a learner uses doesn't freeze anything, so there they see what really happens.
- Answers run in Strict Mode, like on people's own computer.
- Wrong ideas it aims at: setting state changes the variable, a new variable is a new list, `key={index}` is always fine or always wrong, a `div` with a click is a button, props are copies, the same component shares its state.
- Accessibility is part of the steps: a field without a label and a button that a keyboard can't press don't pass, rows say what they remove, and a status stays on the page so it gets read out.
- Two reviewers took it. A learner in Indonesian passed everything, and asked for better messages. A senior engineer found that changing state in place still passed, that random keys passed, and that the first version of the status was wrong. All of that is fixed.
- Left for later: moving the focus when the row you were on disappears. It needs a ref, and that's Intermediate.

**Intermediate, live.** After this you can load data and structure an app that never shows an old or impossible screen.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Calculate a value instead of storing it | What follows from other state isn't state | Remove state that can go wrong |
| Reach an element with a ref | A ref is a pocket React doesn't look in | Put the cursor back where people expect it |
| Connect to something outside React | An effect plugs something in, and its cleanup pulls it out | Join and leave a chat |
| The dependency array of an effect | The list says what it reads, not when it runs | Fix a clock that stopped |
| When you don't need an effect | Most effects are a press or a calculation | Delete two effects from a page |
| Show whether data is loading or failed | Loading, failed, empty and done are one state | Show all four, and try again |
| Ignore an answer that comes too late | The cleanup tells an old answer that nobody waits | Search without showing old results |
| Write your own hook | A hook shares code, not state | Write `useSaved` and `useLater` |
| Share a value with context | Context is a radio, and props come first | Share who's signed in |
| Change state with a reducer | A reducer keeps every change in one place | Make a wrong state impossible |
| Checkpoint: a search page for a library | | Build a search that never lies |

What writing it showed, all the agent's picks:

- Three lessons more than planned. Refs come before effects, because focus is the first thing people need them for. The dependency array of an effect is where everybody gets stuck, so it isn't half a lesson anymore. And a late answer is an idea of its own, next to loading.
- Wrong ideas it aims at: an effect is a lifecycle method, the list is a schedule, Strict Mode is broken, a hook shares its state, context is for everything, a reducer is the grown-up `useState`.
- `useEffectEvent` is in, with its rules, because otherwise people silence the linter. Suspense and `use` wait for Advanced.
- Effects that load data are taught to show what goes wrong, and the lesson says that in a real app a framework or a library does it.
- Most steps run in Strict Mode. Where starting twice would only confuse the output, it's off (`loose`).
- A learner and a senior engineer took it. The engineer found a quiz with a false answer (an early `return` above every hook doesn't crash), and four steps that let a broken effect pass. The learner found that an essay's story didn't happen like that in real React. All fixed: checks now make the old answer really come last, and count how often the server is asked.
- The checkpoint's own solution works out idle and loading from the text, and sets no state right away in an effect, like the lessons say.

**Advanced, live.** After this you can find out why a screen is slow, and pick the fix that costs the least.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| What happens in a render | React calls you, compares, then changes only what differs | Say what a state change costs |
| Move state to where it's used | State draws what's under it, nothing else | Fix a slow field without `memo` |
| When memo helps | `memo` compares props, and new ones let everybody through | Spot a `memo` that does nothing |
| What the React Compiler does | It reuses what's the same, and can't take away new work | Say what still is yours |
| Render fewer rows | The first time nothing can be reused | Show a window of a long list |
| Let slow updates wait | A deferred value lets the letter win | Keep a field quick next to a slow list |
| Show a fallback while a part loads | A boundary says what waits together | Load two things at once, and catch a failure |
| Hydrate a page from the server | The server's page and the first draw must match | Fix a hydration mismatch |
| Server components and client components | Some components never reach the browser | Decide where one runs, and check who's calling |
| Checkpoint: a slow dashboard for a shop | | Find three causes and pick three fixes |

What writing it showed, all the agent's picks:

- Three lessons more than planned: the compiler, because it changes what people should write today, drawing less, because no memo helps the first time, and Suspense.
- What's honest here: real React, its scheduler and its server half run in the worker, on a clock where a slow component takes as long on every device. What isn't there: layout, painting and the browser's own work. The first lesson says so.
- The compiler and server components are taught with quizzes, sorting and an essay. The compiler is a build step and server components need a server, so running a stand-in would be a lie.
- `useSyncExternalStore` fixes the mismatch, not an effect that sets state, because that's what React's own linter says today.
- A senior engineer ran the real compiler on the lessons and found that it skips a component with a wrong `useMemo` list instead of repairing it, and that three steps accepted a slow or wrong answer. A learner found that the checkpoint gave each cause away, so it starts with reading a profile now. All fixed.
- Left out: virtualizing by hand, `ViewTransition`, `Activity`, and measuring with the real profiler, which needs a real page.

### React components with ui-sdk

**Basic, live.** After this you can build a control that works with a keyboard and a screen reader.

What ui-sdk gives you, Build a component from parts, Who keeps the state of a switch, Open and close a dialog, Style a component by its state, Give every control a name, then Checkpoint: build a settings dialog. One level is enough: the rest is in the library's own docs, and a lesson would only go stale. It needs React, so it comes after React Basic in the track.

- 2026-12-28, the agent's pick on Zaki's go: the steps run the real ui-sdk on real React, and the learner can use the dialog and the switch. Before, a small copy of ours guessed what they would do. The questions and answers are the same, so progress stays.
- One given line changed: the dialog in the last typed step of the checkpoint has `defaultOpen`, because nothing opens it and the real one stays closed.
- The real library says more than the copy did. An input in a `label` has a name now, and ui-sdk's own warnings show, like a trigger without a name.

### How hashing works

**Basic, live.** After this you can say what a hash proves and what it can't. Needs no code.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| What a hash is | Anything in, the same size out | Hash a word |
| The same text always gives the same hash | It never changes its mind | Check that two files match |
| One letter changes the whole hash | It never says how close you are | Say why |
| A hash can't be turned back into text | You can guess, not go back | Explain why a site keeps hashes |
| Checkpoint: the bank's app | | Decide if a file was changed, and explain it |

**Intermediate, live.** After this you can build a small hash and say why it's weak.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Every letter has a number | Every letter has a char code | Add up two letters |
| Build a small hash function | Add up, then wrap to fit | Turn a word into a bucket |
| Order matters (next) | Multiply by the place, so "act" and "cat" differ | Say why a plain sum clashes |
| Checkpoint: the parcel lockers | | Fix a hash where "act" and "cat" always clash |

### How hash tables work

The lesson on `Map` moved up. Use one first, then open it and see how it works.

**Basic, live.** After this you can find anything by its name in one step.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Why a hash table is fast | A list is checked item by item | Count what a search costs |
| Use a Map in JavaScript | A key goes straight to its value | Update and look up a value |
| Checkpoint: the lost and found | | Replace a slow loop with a map |

**Intermediate, live.** After this you can build one yourself.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Store a key in its bucket | The hash picks the bucket | Store a key |
| Two keys in one bucket | A bucket holds a small list | Keep both keys |
| Look up a key | Open one bucket, not the table | Find a key, and explain why it's quick |
| Store a value with every key | A pair keeps the value next to its key | Store a price and get it back |
| Room to grow (next) | A full table gets slow, so it doubles and moves everything | Say when one insert is slow |
| Checkpoint: build your own Map | | Swap a value, count the keys, and explain a terrible hash |

### Algorithms and Big O

**Basic, live.** After this you can say how code slows down when the data grows, and fix the slow part.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Count the steps | Steps matter, seconds don't | Count what a loop does, also when nothing is found |
| Nested loops | Inside multiplies, one after the other adds | Say how many rounds a report takes |
| Twice the data | Ask what happens when it doubles | Tell steady, growing and exploding apart |
| Hidden loops | `includes` is a walk too | Spot a loop in a loop with one `for` in it |
| Find things fast with a Set | Trade memory for steps, with a `Set` | Find a duplicate in one pass |
| Repeat with while | `while` goes on until something is true | Halve a number until it's 1 |
| Search with binary search | Binary search needs a sorted list | Find the release that broke an app in 10 tries |
| Big O | Names for growth. Keep the part that grows, drop the rest | Name the cost of a loop in a loop |
| When simple code is fast enough | The simple way is often the right one | Say what not to speed up |
| Checkpoint: the guest list | | Make a slow gate quick, and defend it |

What writing it showed, all the agent's picks:

- The names come eighth, not third. By then the learner has felt, counted and fixed all four kinds of growth, so O(n²) is only a short name for something they know.
- Nested loops and hidden loops became their own lessons. Someone who only knows JavaScript Basic hasn't seen `includes`, and it's how most slow code really looks.
- When simple code is fast enough is new, because "the clever one is always right" is the wrong idea people leave an algorithms course with.
- Binary search is for finding a place in something sorted. For one yes or no, a `Set` is quicker, and the lesson says so.
- The slow examples have to be really slow. One walk past 100,000 names takes less than a millisecond, so nobody waits for that. Nested loops, on every key or every scan, is what people feel.
- It stays with four names. O(n log n) comes with sorting, in Intermediate.

**Intermediate, live.** After this you can solve a problem by picking the right shape for the data.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Stacks | A stack remembers where you were | Build undo, and check that brackets match |
| Queues | A queue is fair, and nobody has to move | Serve orders in turn |
| Look things up with a Map | A `Map` leads from a name to anything | Count, group, and put two lists together |
| Recursion | Recursion needs an end | Count comments in comments |
| Merge two sorted lists | Only the two in front can be next | Show two feeds as one |
| The cost of sorting | Rounds of merging: O(n log n) | Sort with a compare function, and know when not to sort |
| Trees | Everything has one parent | Find the way to a folder |
| Graphs | Things connect any way they like, so remember where you've been | Find everyone you can reach |
| Breadth-first search | A queue finds the way with the fewest steps | Find the shortest path by steps |
| Checkpoint: the museum map | | Go from a list of doors to the way to the cafe |

What writing it showed, all the agent's picks:

- `Map` has a lesson of its own. Counting, grouping and matching up is what people need most when they choose a shape, and Basic only has `Set`. It repeats a bit of How hash tables work Basic on purpose, because this level only needs Algorithms Basic.
- Sorting became two lessons: merging, and what it costs. The second one ends in the built-in `sort`, because that's what people use, and in the mistake of leaving out the compare function.
- A stack and a queue give the same answer on small graphs. The lesson and the check use one with a long way around, or "a pile is fine too" looks true.
- `shift` really is quick up to tens of thousands of items in Chrome, and then it isn't. The lesson says so, and counts steps to show what a long line costs.
- The checkpoint is a museum and not a maze. A maze is a puzzle, and a map app is something people build.

**Advanced, live.** After this you can see when a new problem is one you already know, and say what each way costs.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Sliding window | Keep a total up to date: one in, one out | Limit an API to 3 requests a minute |
| Amortized cost | Spread one big cost over many small ones (amortized) | Say why `push` is cheap, and find a copy in a loop |
| Heaps | A heap keeps the smallest on top | Show the best scores live |
| Dijkstra's algorithm | Always go on from the nearest (Dijkstra) | Find the shortest way, and say when a heap helps |
| Topological sort | Start with what waits for nothing (topological sort) | Order tasks, and notice a circle |
| Memoization | Write down small answers (memoization) | Price a bike whose parts share a screw |
| Dynamic programming with a table | A table from small to big, when greedy goes wrong | Pay with the fewest coins |
| When the best answer takes too long | Some problems have no way that stays quick | Improve a route, and say how much is left to win |
| Checkpoint: the delivery route | | Build a courier's planner and defend it |

What writing it showed, all the agent's picks:

- Two lessons are new. A moving window is in every rate limiter and dashboard, and putting tasks in order is in every build tool.
- Dynamic programming is two lessons, one for each way to do it. The first starts from a function the learner can write already, the second from a pick that looks right and isn't.
- Dijkstra comes after the heap and first works without one. Then a bigger map shows why you'd want it. That's the best trade-off in the level.
- Never say a good route can't be proven to be the best. For 40 stops a solver often can. What can't be done is trying every order, and that's what the lesson says now.
- The checkpoint asks which idea fits six new questions, because seeing that is the goal of the level.

### Build an API (new)

In JavaScript, with nothing but a function that takes a `Request` and gives back a `Response`. That runs on servers today, and it runs here. It fills the hole that real Go servers leave.

**Basic, live.** After this you can write an API that answers right, also when the question is wrong.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Answer a request with a response | A server is a function that only knows what's in the request | Answer with text, and with JSON that says it's JSON |
| Choose an answer with routes | Method and path pick the code (a route), and a GET never saves | Handle a list, one item and a wrong address |
| Check the body of a request | The form isn't the only way in | Send back a 400 that helps, and take only the fields a visitor may decide |
| Answer with a clear error | Errors have a number and one form, and what broke goes in the log | Give the visitor a number, and your team the story |
| Check who owns something | Logged in isn't enough, check the owner | Refuse someone else's order, also on a DELETE |
| Send a long list in pages | A list needs a limit and a way to go on | Cap the limit, and hand out the next page without showing anything twice |
| Checkpoint: the server for a chores app | | Write the server for an app that waits, and survive five strange requests |

What writing it showed, all the agent's picks:

- A step sends real requests to the learner's `handle` and prints what came back, like `POST /chores: 400`. So any way to write it passes. `$web.call` in `web-lite.ts` does that, see the README.
- The order saved twice is in Choose an answer with routes, as a link that saves. What a retry needs is in How the web works Intermediate and isn't repeated.
- Who's logged in comes from a given `whoIs(request)`. How a login works is in the auth paths, and this one is about what to ask after it. Web attacks picks it up from the other side: finding the check that's missing.
- 403 and 404 both pass for someone else's thing, because the standard allows both. For a wrong method on a path that exists, 404 and 405 both pass in the checkpoint.
- `null` is valid JSON, and a check that only catches broken JSON lets it through. It's in the lesson and in the checkpoint.
- `return await` inside a `try` gets a comment where it first shows up. Without it the catch misses everything that breaks later, and that looks like it works.
- The lists live in variables, and the text says that a real server forgets those.
- Wrong ideas it aims at: a GET can't save, the form already checked it, a 200 with an error inside is fine, the whole error helps the visitor, logged in means allowed, the name in the address says who's asking, skipping ten rows gives the next ten.

Sources, checked on 2026-12-28: RFC 9110 (sections 9.1, 9.2.1, 15.5 and 15.6), the Fetch standard for `Request`, `Response` and `Response.json`, OWASP Top 10 2025 (A10), OWASP API Security Top 10 2023 (API1, API3 and API4), and the OWASP cheat sheets on input validation, error handling, logging and authorization.

### SQL and databases (new)

One bookshop for the whole path, with books, customers and orders, so tables only have to be explained once. The database is SQLite. What it lets pass and Postgres refuses is refused here too, see "How SQL runs" in the README.

**Basic, live.** After this you can ask a database a question and get the right rows.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Rows and columns | A table is a list of things of one kind | Read a table and pick its columns |
| Choose rows with WHERE | `WHERE` keeps the rows a condition is true for | Find what fits a voucher of exactly 12 |
| Combine conditions with AND and OR | `AND` goes before `OR`, and "and" in a question is often an `OR` | Put brackets where they belong |
| NULL means a value is missing | `NULL` means unknown | Find the rows that `=` and `<>` miss |
| Sort rows and keep the first few | A table has no order until you ask for one | Get the newest three, ties included |
| Count and add up rows | A pile of rows becomes one row | Count and add up per customer |
| Choose groups with HAVING | `WHERE` looks at rows, `HAVING` at groups | Say where a condition goes |
| Combine two tables with JOIN | A join puts matching rows side by side | Total sales per city |
| Count correctly after a join | One match, one row | Count people and not matches |
| Change and delete rows | `UPDATE` without `WHERE` changes everything | Change and remove exactly what you mean |
| Checkpoint: Monday at the bookshop | | Answer four questions the owner asks, and say why 7 customers is wrong |

That's three more than planned (the agent's pick). `AND` with `OR`, `HAVING`, and rows that show up twice after a join are each a mistake people keep making for years. `INSERT` moved to Intermediate, next to `CREATE TABLE`, because this level is about asking.

**Intermediate, live.** After this you can design tables that stay right and fast.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Store every fact once | One fact lives in one place | Split a table that repeats itself |
| Create a table with rules | `CREATE TABLE` says what may be in it | Choose types and rules, and add a row |
| Point at rows that exist | A foreign key refuses an order for nobody | Decide what a delete takes along |
| Allow a value only once | `UNIQUE` lets the database refuse a second one | Stop two people taking one name |
| Connect two tables with a third one | When both sides can have many, the pair gets a table | Connect books and genres |
| Store the price that was paid | The price now and the price then are two facts | Say when a copy is right, and what it costs |
| Keep rows without a match | `LEFT JOIN` keeps rows with no match | Find customers who never ordered |
| Find rows faster with an index | An index is a sorted copy | Pick the column, and say what it costs |
| Make all changes or none | A transaction can't stop halfway | Move credit without losing any |
| Keep typed text out of your SQL | A placeholder keeps input out of the query | Fix an SQL injection |
| Checkpoint: tickets for a small theater | | Design tables that can't sell a seat twice |

Two more than planned (the agent's pick). Many to many is where most first designs go wrong, and "Store the price that was paid" is there because splitting everything is as wrong as splitting nothing.

**Advanced, live.** After this you can find out why a query is slow, and what two users do to each other.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| See how the database runs a query | `EXPLAIN` says scan or search | Rewrite a query so it can use its index |
| Make one index on two columns | The first column decides what an index is good for | Order one for a real query, and drop one that's too many |
| Get the next page quickly | `OFFSET` reads everything it skips | Page by where you were, also when values repeat |
| Use one query in place of a hundred | A hundred quick queries are slow, and one join can count twice | Replace a loop, and get both sums right with `WITH` |
| Add a number next to every row | Window functions total without grouping | Rank inside a group, and keep a running total |
| Two changes at the same moment | Read, think, write back, and a change is gone | Put the check in the `UPDATE`, or use a version |
| What you see of other people's changes | Isolation decides how alone you are | Say when Read Committed isn't enough, and what more costs |
| Wait for a locked row | A changed row is locked until `COMMIT` | Keep a transaction short and avoid a deadlock |
| Change a table while the app runs | A migration has to work with the old code too | Rename a column in safe steps |
| Checkpoint: the slow morning report | | Take a report from a scan to a search, and stop two people taking one parcel |

Four more than planned (the agent's pick). Paging and asking once are the two things that make most real pages slow, and no plan shows them. "Two changes at the same moment" was one lesson and is three now: a lost update, isolation and locks are three ideas. The first five and the checkpoint run on 10,000 orders and real plans. What needs two people at once is a drawing or a timeline, and says so, because one SQLite in one tab has nobody next to it.

### Git (new)

**Basic, live.** After this you can save your work and undo a mistake without fear.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Save your work with commits | A commit is a copy of the whole project, not a list of changes | Make one, also on your own computer |
| Choose what goes in a commit | The staging area is a tray, and a commit saves the tray | Commit one of two changes |
| See what changed | `status`, `diff` and `log` only look | Find out where you are, and read a minus |
| Undo changes you haven't committed | `restore` brings back the last save, and what was never saved is gone | Undo a change, also when it's staged |
| Get an old version of a file back | Every commit still has every file | Take one file out of last week |
| Keep secrets out of your commits | Deleting a file doesn't take it out of the history | Say why a leaked key has to be replaced, and keep the next one out |
| Work on a branch | A branch is a name on a commit | Try something without breaking main |
| Merge a branch | A merge changes the branch you're on | Merge a branch and remove its name |
| Solve a merge conflict | A conflict asks you to decide | Solve one, or get out of it |
| Checkpoint: put the summer drinks on the site | | Ship one branch while the other waits |

What writing it showed, all the agent's picks:

- Two lessons more than the plan had. "I broke it three commits ago" and "I committed a password" are what people are really afraid of, and both follow from the first idea: every commit has every file.
- Undoing comes before branches. Someone who can take a mistake back dares to try the rest.
- The project is the site of a small café in plain text files, so nobody needs any code before it.
- Real Git asks who you are before the first commit. That's the first wall on somebody's own computer, so the first lesson ends with it.
- The wrong ideas it aims at, each with its own step: a commit holds what changed, Git saves while you type, the tray follows the folder, `git diff` shows everything, a deleted file is gone from the history, ten minutes on a public site don't count, a branch is a folder, `merge` changes the other branch, what's on top in a conflict is always `main`, `git add` checks if a conflict is solved.
- Every step says when the way back is Start over, because a secret in a commit can't be repaired with one more commit.

**Intermediate, live.** After this you can work with a team in Git, undo a release and rescue lost work.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Work with the copy on the server | The server only knows what you push, and you only what you fetch | Look at what's new before you take it in |
| Get and merge with git pull | A pull is a fetch and a merge | Get your commit on the server when somebody was first |
| Let others read your work before the merge | A pull request shows a branch, the way it is on the server now | Push a branch, change it after a review, and clean up |
| Undo a commit with revert or reset | `revert` adds the opposite, `reset` takes a step back | Pick the one that others can pull |
| Replace your last commit | An amended commit is a new commit in the same place | Add a forgotten file, and move a commit to its own branch |
| Move your commits with a rebase | A rebase copies commits onto a new start | Say why you never rebase what others have |
| Push without removing the work of others | A force push throws away what's on the server | Use `--force-with-lease` on your own branch only, and put back what somebody pushed over |
| Find lost commits with the reflog | The reflog remembers where you were, but only what was committed | Bring back a deleted branch |
| Checkpoint: undo the wrong prices | | Undo a release without breaking a teammate |

What writing it showed, all the agent's picks:

- Four lessons more than the plan had. The pull request, the refused push, amend and the force push are what a first week in a team is made of, and each has its own way to hurt somebody else.
- Budi is really there: a second copy of the project that commits and pushes between the steps. After an answer, Budi pulls in the background, and the step only passes if that works. That's the difference between an undo and an undo for everybody, and no text can show it as well.
- One question comes back in every lesson: could somebody else have this commit? It decides between revert and reset, and if you may amend, rebase or force.
- The wrong ideas it aims at, each with its own step: `git status` asks the server, `fetch` changes your files, a refused push needs `--force`, a revert is a reset with another name, `--amend` changes a commit, a rebase moves commits, a removed branch is gone, the reflog brings back what was never committed.

### Testing (new)

**Basic, live.** After this you can write tests that catch real mistakes, and tell which ones never will.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Write your first test | A test says what should happen | Write one, and name it after what should be true |
| Make sure your test can fail | A test that can't fail proves nothing | Spot a useless test, and choose numbers that show the mistake |
| Compare arrays and objects | Two lists that look alike aren't the same list | Pick `toBe` or `toEqual`, and check that nothing else changed |
| Test that code stops with an error | Code that should stop is easy to break without noticing | Test an error, and see why an `expect` in a `catch` may never run |
| Test the values at the edge | Mistakes live at nothing, one and the limit | Pick the values that find them |
| What code coverage tells you | Coverage counts what ran, not what was checked | Read a coverage report without believing it |
| Test what the code does, not how | Not how it's built | Keep a test that survives a rewrite |
| Checkpoint: the discount bug | | Catch a bug with a red test, fix it and keep it out |

What writing it showed, all the agent's picks:

- Three lessons more than the plan had. Comparing lists and testing errors both need a lesson before a test of real code is possible, and coverage is where people put their trust in the wrong number.
- A learner's test is checked by running it on other copies of the code: ones with a mistake, where it has to fail, and ones written another way, where it has to pass. The learner sees which copy slipped through, by name. That says more than any hint.
- The names of the copies are part of the lesson. They come after the first run, so nobody is told what to test for up front, and the prompt has to promise everything a copy breaks.
- The wrong ideas it aims at, each with its own step: a red test means the code is wrong, `expect` without a matcher checks something, 100 is a good number to test 10 percent with, two equal lists are the same, `expect(ship())` can catch an error, no error in a `try` is noticed, the middle of a range finds bugs, 100% coverage means no bugs, a red test after a rewrite means the rewrite is wrong.
- The tests look like Vitest, because that's what a new project uses today and Jest reads the same. What they learn runs in a real project as it is.

**Intermediate, live.** After this you can test code that waits, sends, pays and looks at the clock, without a server or luck.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Test code that gives a promise | A test that doesn't wait misses what goes wrong | Test a promise, also one that has to fail |
| Use a stand-in for the real thing | Code you can choose the postman for can be tested | Test code that sends an email |
| Check calls with vi.fn | `vi.fn()` writes down its calls | Check what was sent, and leave alone how |
| Make a mock fail on purpose | A stand-in can fail on purpose | Test the day the server is down |
| Test code that uses the time | A clock the test turns | Test "over after 30 minutes" at once |
| Test timers without waiting | A turned clock and a promise wait for each other | Test timers, and a server that never answers |
| Test the real parts together | A stand-in only knows what you told it | Decide where a test belongs |
| Tests that only fail sometimes | A flaky test leans on something it didn't choose | Find the shared state |
| Checkpoint: the bike rental | | Test it without a server, a clock or luck |

What writing it showed, all the agent's picks:

- Four lessons more than the plan had. Nobody can test a service before they can wait for one, so that comes first. Stand-ins are three ideas: choosing who does it, asking what it was told, and making it fail. The clock is two, because a clock that stands still and a promise that waits for it hang together, and that's what people get stuck on in real projects.
- A test that forgets to wait got credit in the first version, because the error that came too late counted as a catch. Now that copy slips through, and the report says that the expect came after its test was over.
- `vi.mock` isn't taught. It swaps a whole file, and hides that the code reaches for something itself. The lesson says passing it in is the easiest way, not the only one.
- The wrong ideas it aims at, each with its own step: a `.then` in a test is waited for, an `expect` in a `catch` notices when nothing fails, everything should be a stand-in, `toHaveBeenCalled` checks who got the mail, green tests with stand-ins say something about the real service, a fake clock makes a slow test quick by itself, trying a flaky test again costs nothing.
- Reviewers ran the lessons next to real Vitest. An `expect(...).rejects` without `await` is red there, so it is here too.

### System design

One app through the whole path: Loket, which sells the tickets of a night fair and lets visitors share photos. The orchestrator thread asked for one app that grows and starts from something that really goes wrong. The rest is the agent's pick.

**Basic, live.** After this you can draw a small app, work out roughly how busy it gets, and say what breaks first.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Phone, server and database | A phone, a server and a database, and what each one remembers | Say what's gone when a server restarts |
| Requests per second | Only the busiest moment counts | Go from people a day to requests a second |
| Estimate the storage | What people save stays, and photos are big | Work out a year of storage, and say where it goes |
| More requests than a server can do | A little over what fits is a line that never ends | Say how long people wait, and leave room |
| The bottleneck | More servers don't help when they all wait for one thing | Find the bottleneck |
| Start with a simple design | Every part is one more that can break | Say when one server and one database is right |
| Caching | A cache is quick and can be out of date | Pick what may be old, and for how long |
| Single points of failure | Take every part away once | Name the single points of failure |
| Backups you've tested | A second database copies mistakes too | Test a backup, and say what's still lost |
| Checkpoint: the photo wall | | Design it, put it under load and defend it |

What writing it showed, all the agent's picks:

- The plan had four lessons and now there are nine. "Do the numbers" was three ideas: how many, how much, and what happens when it doesn't fit. The bottleneck has its own lesson, because "add servers" is the most common wrong answer.
- "Start with a simple design" is new. Without it a path about system design teaches that more is better. Every design step also has a limit on the number of parts, and turning everything up never passes.
- Backups are in Basic. A second database looks like one, so the two are taught next to each other.
- A step where you change a design and put a crowd on it does what `js` steps couldn't: try ten designs in a minute and see why each one fails. How it works is in the README under Designs under load.
- The numbers of the fair (100 requests a server, 400 questions a database) are made up and say so. Real ones differ by a hundred times.
- A senior engineer who read it found advice that would hurt in real life: putting a whole backup back over today's orders, a shared count that still sells a seat twice, and goals that punished spare room. The texts and the goals changed.

Sources: Martin Fowler on [the microservice premium](https://martinfowler.com/bliki/MicroservicePremium.html). GitLab's [postmortem of January 31, 2017](https://about.gitlab.com/blog/2017/02/10/postmortem-of-database-outage-of-january-31/), for backups that failed without anyone hearing about it. Google's SRE book on [data integrity](https://sre.google/sre-book/data-integrity/) (a replica isn't a backup, and only a restore proves one) and on [cascading failures](https://sre.google/sre-book/addressing-cascading-failures/) (what overload does). [The Twelve-Factor App](https://12factor.net/processes) on what a server may remember.

**Intermediate, live.** After this you can take a design from one server to many, and say what may be late, old or refused.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Stateless servers | Many of the same only work when none of them remembers you | Move logins and carts out |
| Health checks | A balancer has to notice, and the others need room | Say how many servers you need when one dies |
| Queues and workers | A queue takes the wait away, not the work | Decide what may be late, and see a queue that never gets empty |
| Jobs that can run twice | Messages come again | Make a job safe to run twice |
| Race conditions | Between looking and writing there's a gap | Check and write in one step |
| Rate limits | Saying no to a few keeps it working for the rest | Write a token bucket |
| Read replicas | A copy can be a moment behind | Say who has to read from the main one |
| Cache stampedes | A cache you can't do without can take everything down | Let one ask for all |
| Checkpoint: the big ticket sale | | Survive ten o'clock, and explain a no to the band |

What writing it showed, all the agent's picks:

- Three lessons are new. A balancer that doesn't notice makes a second server useless, "both saw it was free" is how a seat gets sold twice, and a cache that runs out is how sites go down on a quiet database.
- It needs JavaScript Intermediate, for the promise that many can wait for.
- `Map` stands in for something shared in a few steps. Each one says where that lives in real life, or the level would teach the mistake of its own first lesson.
- "Exactly once is a setting" gets a quiz about a crash right after an email, because a promise about the inside of a queue says nothing about that.
- Reviewers found that the first version of "one asks for all" kept a failed answer forever. Now the step has a case where the database fails once.
- Every design step has a goal for how long people stand in line. Without it, a design that was slowly falling behind still passed.

Sources: AWS on [at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html). Stripe on [idempotency](https://stripe.com/blog/idempotency). PostgreSQL's docs on [standby servers](https://www.postgresql.org/docs/current/warm-standby.html), for how far a copy is behind. Nishtala and others, [Scaling Memcache at Facebook](https://www.usenix.org/system/files/conference/nsdi13/nsdi13-final170_update.pdf), NSDI 2013, for the stampede: letting one fetch took the peak from 17,000 to 1,300 questions a second. Discord on [asking once for many](https://discord.com/blog/how-discord-stores-trillions-of-messages). RFC 6585 for 429 and RFC 9110 for `Retry-After` and 503. [The Twelve-Factor App](https://12factor.net/processes) on sticky sessions.

**Advanced, live.** After this you can name what each choice costs, and read an outage well enough to change the design.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Sharding | The key you split by decides what gets hard | Pick a key, and say which questions go to every database |
| Consistent hashing | Consistent hashing moves few keys | Add a database, and say who gets what another one leaves behind |
| Network partitions | Go on or stay right | Choose per feature, and find the way in between |
| Quorums | Every copy you wait for makes it safer and slower | Say what a quorum gives you, and what it doesn't |
| Retries and circuit breakers | Retries can finish off a sick server | Get a system out of an overload that keeps itself going |
| Tail latency | One in a hundred is rare until you ask a hundred | Read p95, and say when to ask twice |
| Microservices or one app | You swap waiting for people for problems between machines | Say if cutting solves this problem |
| Sagas | No transaction covers two services | Give every step a way back, and send a message for sure |
| Checkpoint: the outage on Saturday | | Explain 47 minutes, and change the design |

What writing it showed, all the agent's picks:

- Four lessons are new: how many copies must agree, the slowest of many, service borders, and one change over two services. Together they're where most of the cost of a big design sits.
- CAP is taught as one question: the network is cut, do you go on or stop? "Pick two of three" is the wrong answer in a quiz.
- The simulation shows an overload that keeps itself going after its cause is gone. Pausing longer doesn't fix it, letting fewer people in does. That's the heart of the level.
- A senior reviewer found that the quorum lesson made two copies sound like enough for a paid seat. It isn't: two buyers can both write. The lesson says now that one copy has to decide who was first.
- The limit in the checkpoint holds for an outage of 12 seconds. For minutes it doesn't, and the hint and the sample answer say so.
- Essays accept both sides. The key points ask for a reason and a cost, never for a choice.

Sources: DeCandia and others, [Dynamo](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf), SOSP 2007, for the ring, places many times on it, and R + W > N. Karger and others, Consistent hashing and random trees, STOC 1997. Brewer, [CAP twelve years later](https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/), and Abadi, Consistency tradeoffs in modern distributed database system design, IEEE Computer 2012. GitHub's [analysis of October 21, 2018](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/): 43 seconds, 24 hours and 11 minutes. Bronson and others, [Metastable failures](https://sigops.org/s/conferences/hotos/2021/papers/hotos21-s11-bronson.pdf), HotOS 2021. Google's SRE book on [cascading failures](https://sre.google/sre-book/addressing-cascading-failures/) (4 tries in 3 layers is 64). Brooker at AWS on [retries and jitter](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter) and on [budgets and breakers](https://brooker.co.za/blog/2022/02/28/retries.html). Dean and Barroso, The tail at scale, CACM 2013: 63 in 100. Fowler, [MicroservicePremium](https://martinfowler.com/bliki/MicroservicePremium.html). Garcia-Molina and Salem, Sagas, SIGMOD 1987.

### Docker and deploys (new)

**Basic, live.** After this you can say what happens between a merge and a live site, and find out where it went wrong.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Pack an app with everything it needs | A container brings along what the app needs | Say what belongs in an image, and what's gone when a container goes |
| Write a Dockerfile | A Dockerfile says how to make the image, line by line | Write one for a small site |
| Make images faster with layers | What changes often goes at the end | Keep a typo from installing everything again |
| Keep settings and secrets out of the image | The image is the same everywhere, the settings aren't | Keep a key out of an image, and out of its layers |
| From a merge to the live site | Check, make, ship, and stop at the first problem | Read the last line of a red deploy and say where it stopped |
| Replace a version while the site stays up | The new version starts before the old one stops | Say what a health check does, and which database change breaks the swap |
| Go back to the version that worked | First get the site up again, then find out why | Go back, and know what doesn't come back |
| Checkpoint: repair a failed deploy | | Repair the files, replace a leaked key and plan the way back |

What writing it showed, all the agent's picks:

- Two lessons more than the plan had: writing a Dockerfile, because layers mean nothing to someone who never wrote one, and the way back, because that's what you need at the worst moment.
- Only six steps are written in files, because only there typing teaches something. The rest is about judgment: what do you tell the owner, where did it stop, what do you do first.
- The runner knows where every file lands, so `COPY . app` gets the message that npm finds no package.json because it's at /app/app. A `RUN` with a server in it never ends, and it says so.
- The checkpoint has a leaked key that keeping the file out of the next image doesn't repair. The key has to be replaced, like in Git Basic.
- The wrong ideas it aims at, each with its own step: a container is a small computer, what a container writes is kept, `RUN` and `CMD` are the same, only the changed file is made again, a removed file is gone from the image, .dockerignore works like .gitignore, green means it works, the same commit gives the same image, a rollback brings the data back, after a rollback the work is done.
- Left out on purpose: more than one `FROM`, Compose, networks, Kubernetes and cloud consoles. None of them is needed to understand a deploy, and reading about buttons doesn't teach them.

Sources: Docker's docs on [what a container is](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/), [the build cache](https://docs.docker.com/build/cache/), [the build context and .dockerignore](https://docs.docker.com/build/concepts/context/), [build secrets](https://docs.docker.com/build/building/secrets/) and [storage](https://docs.docker.com/engine/storage/).

### Learn Go

**Basic, live.** After this you can write a small Go program with loops, decisions and functions of your own. It comes after JavaScript Basic, so it starts from what's different.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Your first Go program | A program starts in `main` | Print two values |
| Variables | `:=` makes, `=` changes | Declare what a line needs |
| Loops with for | `range` gives the position and the value | Add up a list |
| Decisions with if | Only a real true or false decides | Sort a score into a word |
| Choose with switch | A `switch` stops by itself | Price what drives into a garage |
| Repeat until it's enough | `for` goes on until it's enough | Fill a bus without going over |
| Whole numbers and decimals | A whole number has no room for a half | Work out a real average |
| Format text with Printf | `Printf` prints, `Sprintf` hands you the text | Write a line of a receipt |
| Functions | Say the types, and what comes out | Find the highest score |
| Return two values | A result, and whether it worked | Turn what someone typed into a number |
| Checkpoint: the step counter | | Turn a week of numbers into a report |

**Intermediate, live.** After this you can model real data in Go, and say clearly what went wrong when it doesn't fit.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Slices that share values | A slice is a frame on a row of values | Say when two slices share |
| Add to a slice with append | `append` gives a new frame back | Take a name off a list without a trace |
| Maps | Ask with two results to know if it's there | Count votes |
| Letters, bytes and runes | `len` counts bytes, a rune is a letter | Cut a title without breaking an é |
| Structs | A struct is a value, so `=` copies it | Model a song, and change one in a map |
| Pointers | A pointer leads to the real one | Let a function change your struct |
| Methods | The thing in front of the dot goes in as a copy too | Give a type its own methods, or those of another |
| Interfaces | A type fits by what it can do, and nobody declares it | Write one function for many types |
| Return errors | Check it, and hand it back | Stop at the first bad price, and still close the door |
| Add context to an error | `%w` adds words and keeps the error | Tell which item had the bad price |
| Split code into packages | A capital letter opens a name to others | Hide a lock's code in a package |
| Checkpoint: the village bank | | Move money, or say exactly why not |

**Advanced, live.** After this you can write Go that does many things at once, stops when it should, and proves it with tests.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Functions for any type | A function is a value, and a type can be a blank | Sort by anything, and filter a list of anything |
| Different kinds of nil | An interface with a nil pointer in it isn't nil | Repair a check that refuses everything |
| Goroutines | Start it, and wait for it | Shrink ten photos in a second |
| Data races | A lock around reading and writing | Repair a till that loses money |
| Channels | Both sides of a channel have to be there | Ask every shop at once |
| Close a channel | The sender closes, and several can walk one channel | Never do more than two at a time |
| Wait for several channels with select | A timeout is one more case | Take the fastest of two answers |
| Stop work with context | A context asks, and the code has to listen | Give slow work one second |
| Write tests in Go | A table of examples, also at the edge | Write tests that catch broken copies |
| Answer requests with a handler | A handler gets a request and writes an answer | Count visitors who come at once |
| Send and read JSON | Only capitals go out, and what comes in needs a check | Add a book over the web |
| Checkpoint: the price watcher | | Ask every shop at once, and never wait too long |

Not in it: shutting a server down without dropping anyone, errgroup, profiling and `testing/synctest`. The first belongs with Deploys. The browser has one thread, so a race doesn't show by itself. The steps about races look at whether the lock is held, and the text shows what a normal computer prints.

### How JWTs work

**Basic, live.** After this you can read a token and say why it can't be faked. What a token is, The three parts of a JWT, Read the payload, How the signature works, How a server checks a token, then Checkpoint: the scanner at the festival gate. Next to write: The server picks the algorithm, because a token that says how it was sealed can lie (RFC 8725, section 3.1). One level is enough, because what comes next is in Auth.

### How auth works

**Basic, live.** After this you can tell who's asking and pick where a login lives. Authentication and authorization, Session id or JWT, Where to keep a token, then Checkpoint: the login of a library.

**Intermediate, live.** After this you can protect a login from bad scripts and other sites. How a script steals a token, What HttpOnly stops, Three flags that protect a cookie, How another site can use your cookie, then Checkpoint: make a shop safe before it opens.

**Advanced, live.** After this you can design a login and defend every choice. Access tokens and refresh tokens, How to log someone out, Choose where to keep a login, then Checkpoint: the login of a bank. Choose where to keep a login was going to be the checkpoint, but its cases never touch logging out.

### Passwords (new)

**Basic, live.** After this you can build a password login that survives a stolen database.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| A plain hash isn't enough | The same password gives the same hash | Find everyone who shares a leaked password |
| Give everyone their own salt | A random piece per person | Save and check a salted password, and say why the salt isn't a secret |
| Why password hashes are slow | A guess has to cost something | Say why Argon2id and not SHA-256 |
| What makes a password strong | NIST asks for 15 characters when it's the only lock, 8 with a second one, a list of known bad ones, and no rules about symbols | Write a rule that helps people |
| Reset a forgotten password | A reset link is a password for a short while | Refuse an old or used link, and say what else a reset has to do |
| Limit wrong login tries | Slow down guessing without locking people out | Write the wait, and say what a limit never sees |
| Add a code from your phone | Phone and site work out the same code from a secret and the time | Say what a code stops, and that a fake page can still pass it on |
| Checkpoint: the choir's login | | Review a homemade login, fix what gets saved and the reset, and handle a leak |

What writing it showed, all the agent's picks:

- Add a code from your phone is new. Without it the path ends on a hole it never closes: a password from another site's leak is right on the first try. It also sets up Passkeys, because a code can still be typed on a fake page.
- The hash in the code steps is `slowHash`, which gives back `hash of k3v9sunflower`. It says that it's a stand-in, and it shows what went in, which is the lesson. A small real hash would look like something to copy.
- Speeds are measured on one core of a laptop and rounded: 10 million SHA-256 a second, and about 50 Argon2id at the smallest setting OWASP lists.
- A wait that grows doesn't fully stop someone from keeping Ana out, so the text says a reset by mail always has to work.
- Wrong ideas it aims at: a hash is encryption, a salt is a secret, one long salt for everybody is fine, a hash that was never broken is good for passwords, symbols make a password strong, a long password is safe on two sites, a new password throws the thief out, locking an account is the safe choice.

Passkeys can use: the second lock and the fake page that passes the code on. Not in the path: a pepper, and moving old hashes to a new kind.

Sources, checked on 2026-12-28: NIST SP 800-63B-4 (sections 3.1.1, 3.1.2, 3.2.2, 4.2 and appendix A), RFC 6238, and the OWASP cheat sheets on password storage, forgotten passwords, authentication and multifactor authentication.

### Web attacks (new)

**Basic, live.** After this you can spot the hole in a small piece of code and close it in the right place.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| When text becomes an instruction | Glued in text can turn into code | Say where a visitor's text could become an order |
| Stop SQL injection | The value goes next to the query, never in it | Write a query with blanks, also for a number |
| Stop XSS in your pages | Escape for the place where the text ends up, when it's shown | Show a stranger's text and link, and say where escaping isn't enough |
| Find a hole by following the text | A hole is on the way from who wrote it to where it does something | Find one that goes through your own database |
| Check permission on the server | The server asks at every request: may this person do this, with this one | Add the missing check, and find the function without one |
| Checkpoint: check a guest book before it opens | | Close three holes, and say which one goes first |

What writing it showed, all the agent's picks:

- It starts with Ma'ruf, whose name breaks the query by accident. Nobody attacks anything there, so it's clear that the gluing is the mistake and not the visitor.
- Find a hole by following the text is new. The goal is to spot a hole, and that's a way of reading. Without it every hole had a label on it.
- SQL Intermediate has a lesson on placeholders too. This one explains the query from zero, for a track without SQL, and goes on to numbers and to a `DELETE`. How to sort by a column someone picks stays there, with one sentence here.
- Auth teaches what a bad script does with a token, and how another site sends a form. That isn't repeated. Build an API writes an owner check in a server, and here it's about finding the one that's missing.
- Owners are compared by id. Two people can have the same name, and people copy what they see.
- The simulated browser reads the learner's HTML like Chrome does and says if strange code ran. So `escapeHtml` in the wrong place, one `replace` too few, or a check for `javascript:` instead of `https://` all show what they let in.
- An attack is one made-up function, `steal()`, and one text that everyone knows. Longer lists don't make the fix clearer.
- Wrong ideas it aims at: forbid the `'` and it's safe, a number can't hurt, escaping once when saving covers every place, my own database is mine, a link that's escaped is safe, a hidden button is protection, an address nobody knows is a lock.

Sources, checked on 2026-12-28: OWASP Top 10 2025 (A01 and A05), the OWASP cheat sheets on SQL injection, cross site scripting, authorization, insecure direct object references and input validation, and the HTML standard (parsing).

**Intermediate, live.** After this you can limit the damage of a hole you missed.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Decide which scripts may run | A policy tells the browser which scripts belong on the page | Write one for a small site, and say why it doesn't replace escaping |
| Allow your own scripts with a nonce | A nonce lets your own inline script run, and nobody else's | Make one, try a policy without breaking anything, and say what it never stops |
| Stop attackers from using your server | Your server can go where visitors can't (SSRF) | Allow only the sites you need, and check the number you connect to |
| Give each program fewer rights | A break-in is as bad as what the program may do | Decide what a program may do, and send only what the page shows |
| Use packages from other people safely | A package runs with all your keys | Say when an update should wait, and what a lockfile and a hash in the tag stop |
| Write useful and safe logs | A log has to help you, and be worth nothing to a thief | Pick what goes in, and keep one event on one line |
| Checkpoint: after an attack | | Put a break-in in order, stop it, make the next one smaller, and say what the victims have to hear |

What writing it showed, all the agent's picks:

- The policy became two lessons, because a list of sites and a nonce are two ideas. Give each program fewer rights is new: it's what the goal of this level says, and it was missing.
- A policy is judged by what a browser then runs, never by its text. The simulated one was compared with Chrome on 43 policies for scripts and 13 for forms, and they agree.
- `script-src` alone lets a fake login form through, and learners believe the opposite. So the lesson says it, a card asks it, and the last header has `form-action` in it.
- The nonce step reads the word from an earlier page and tries it in the next one, so one word for every page fails.
- The check for an address is only about our own small network. The lesson has two typed checks, a list of hosts and the number you connect to, and the essay asks why looking at the text isn't enough.
- Every step that says what goes out or into a log gets other fields in its second run. So a list of what stays out never passes.
- The checkpoint asks for the first move before any fix: stop it, throw out the logins, throw nothing away.
- Wrong ideas it aims at: a policy replaces escaping, `'unsafe-inline'` only allows my own script, one good random word is enough, a second header adds to the first, an address that looks fine leads somewhere fine, a `^` can't bring in something new overnight, a wrong password is safe to log, a log is enough without an alarm, a closed hole is the end of it.

Left out on purpose: `'strict-dynamic'`, reporting endpoints, how to set up one real cloud or firewall, and signing packages.

Sources, checked on 2026-12-28: CSP level 3, MDN on `form-action` and Subresource Integrity, the OWASP cheat sheets on CSP, SSRF and logging, OWASP Top 10 2025 (A01, A03 and A09), the npm documentation on `npm ci`, and the Postgres documentation on `GRANT`.

### Log in with another site (new)

**Intermediate, live.** After this you can add a Continue with button and explain each redirect. The provider is made up, because GitHub gives no ID token to web apps and would teach the wrong thing in the lesson about them.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Give an app access without your password | A key for one room opens less (OAuth) | Say what each side learns, and where to take the key back |
| How the shop gets a token | A code comes back through the browser, then the servers trade it for a token | Say who carries what, and read what comes back |
| Check who started a login | `state` ties the answer to the browser that asked | Refuse a login someone else started |
| Protect the code with PKCE | PKCE makes the code useless without its secret half | Check the pair, and say why a server needs it too |
| Know who logged in with an ID token | An ID token says who, and for which app (OpenID Connect) | Read one, and recognize someone by `iss` and `sub` |
| Ask only for the access you need | Scopes | Choose the smallest one |
| Checkpoint: check a library's new login button | | Find what's missing in a callback that works |

What writing it showed, all the agent's picks:

- The valet key became a key for one room, because few people outside the US ever handed one over. The password is a big dark key, so the gold key is still the token, like in the auth scenes.
- The addresses are shown in full twice: once with only the basics, and once in Know who logged in with an ID token with `state`, the PKCE print and `openid` in them. Before that second time a learner knew the parts but not where they go.
- `state` and PKCE overlap, and the text says so: PKCE also stops a login someone else started, if the other site supports it.
- With SameSite=Strict the cookie is missing on the way back, but some browsers send it when nobody had to click at the other site. So the lesson says "logins break" and not "never works".
- Wrong ideas it aims at: the button gives the site your password, the code is the token, a constant `state` is enough, a client secret makes PKCE pointless, an access token proves who someone is, the same email address is the same person.
- Left out: mix-up attacks (RFC 9207), refresh tokens, DPoP and native apps. They only matter with more than one provider, or after this.

Sources, checked on 2026-12-28: RFC 6749, RFC 6750 (section 3.1), RFC 7636, RFC 9700 (sections 2.1, 2.3, 2.4, 4.5 and 4.7) and OpenID Connect Core 1.0 (sections 2, 3.1.3.7 and 5.7).

### Passkeys (new)

**Intermediate, live.** After this you can explain why a passkey resists phishing and plan the switch.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| A passkey is a pair of keys | One signs, the other checks | Say who has which, and why a finger never leaves the phone |
| Sign a new number at every login | A fresh number can't be used again | Check a signed answer |
| A passkey works only on its own site | The browser ties a key to an address | Say why a copy of the site gets nothing, and what still works for an attacker |
| Add a passkey to an account | Adding a passkey needs proof first | Add one safely, and tell the owner |
| Get back in after losing a phone | Synced keys, keys in one thing, and a way back in | Judge a way back in, and never lock someone out |
| Checkpoint: a clinic switches to passkeys | | Check a login, fix a plan and move 8,000 people |

What writing it showed, all the agent's picks:

- Add a passkey to an account is new. Whoever adds a passkey has a login of their own, and a new password doesn't take it away. People who switch from passwords don't expect that.
- The private key is a stamp and the public key a picture of its mark. That goes one step further than the seal in the JWT path, where the same stamp seals and checks.
- Codes on paper are a way back in, not a way to log in: a fake page can ask for them too (NIST SP 800-63B-4, section 3.1.2). So someone without a phone gets a security key.
- "Never leaves the phone" is wrong for most passkeys, because they're synced. The text says the site never gets it.
- Wrong ideas it aims at: a passkey is a fingerprint sent to the server, stolen public keys are like stolen hashes, a fake page can pass the number on, a new password throws everyone out, keeping the password just in case does no harm.
- Left out: attestation, signature counters, the exact data format, related origins and public suffixes.

Sources, checked on 2026-12-28: WebAuthn Level 3 (W3C Recommendation of 25 August 2026, sections 5.1.4, 5.8.6, 7.2 and 13.4.9), NIST SP 800-63B-4 (sections 3.1.2, 3.2.5 and appendix B), passkeys.dev, and the OWASP cheat sheet on multifactor authentication.

### Machine learning (new)

Everything is built from scratch, in Python. Zaki, 2026-12-27: "Kita perlu menambahkan python deh, karena ML ini kan bahasa commonnya pakai python". Lessons marked Lib also show the same thing with scikit-learn or PyTorch, to read and not to write: scikit-learn is 21.6 MB more with what it needs, and PyTorch doesn't exist for the browser.

Which levels can be done in JavaScript too, the agent's picks:

| Level | Languages | Why |
| --- | --- | --- |
| Machine learning Basic | Python, or JavaScript by choice | It was live in JavaScript, and Zaki had started it. Plain loops and lists look alike in both, so the words fit both |
| Machine learning Intermediate and Advanced | Python only | They need NumPy, and JavaScript has nothing like it that people use. Loops by hand would teach another subject |
| How LLMs work Basic | Python, or JavaScript by choice | The code is lists and counting, so the switch from Machine learning Basic fits |
| How LLMs work Intermediate | JavaScript only | 5 of its 10 lessons wait for a model with `await`, the checkpoint too. Python for the other half would leave someone who only knows Python stuck at the end |
| How LLMs work Advanced | Python only | Attention is rows times columns, so it needs NumPy, like Machine learning Advanced |

**Basic, live.** After this you can train a small model and say how wrong it is.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Rules or examples | Learning is finding the rule from answers | Sort five problems into "write a rule" and "learn it" |
| Features and labels | What you know, and what you want to know | Turn a house into numbers |
| A straight line as a model | A model is a guess with a knob | Predict a price from a size |
| Measure how wrong a model is | One number for all the mistakes (mean squared error) | Compare two lines |
| The slope of the loss | Nudge the knob and see if the loss falls (the slope) | Take one step on the slope |
| The learning rate | Too big jumps over, too small never arrives (gradient descent, learning rate) | Pick one that gets there |
| Scale the features | A knob for 150 square meters and one for 3 rooms need numbers of the same size | Scale a column, and watch it arrive |
| A model with two knobs | The same step, for slope and start | Fit a line. Lib, with a note that `LinearRegression` solves it without steps |
| Test a model on new houses | Test on examples it never saw | Split the data, and beat always guessing the average |
| Checkpoint: a price tool for Sari | | Fit, test and explain a model |

Tried while planning: on raw sizes from 50 to 200, two knobs either blow up or crawl for 10,000 steps. Scaled, they arrive within 1,000. So the scale lesson has to come before the second knob.

What writing it showed, all the agent's picks:

- The first model has one knob and starts at 0: rooms times what a room is worth. Then the slope, the step size and the scale can each be taught with one number, and the second knob comes last. Rooms (1 to 4) come first and square meters (50 to 200) after, so the scale lesson starts from a walk that worked and now blows up.
- The slope is half the difference between the loss one turn higher and one turn lower. For a squared loss that's exact, so the numbers are round and a learner can check them. Advanced has to say that this costs two runs per knob, and that's why backpropagation exists.
- "Slope" is only for the loss. The line has a `start` and a `perSize`, never a slope, or the same word means two things.
- The word is loss, not error, because an error in this app is code that stops.
- A row is a list, `[size, price]`, because JavaScript Basic had no objects then, and because it becomes a row of an array in NumPy. A counting `for` loop is always given and explained in the prompt, never asked for.
- The best line is a round number in every set of houses (200 a room, or 100 + 800 for the biggest size), and most houses miss it by 10 to 30. Change a price and that's gone, so run the numbers again.
- The learner's `if` answers print "turn up" and "turn down", because walking downhill can mean turning the knob up.

What the Python showed, also the agent's picks:

- The words are the same in both languages, and only names and a few words differ. So write a text without code words where you can.
- Python prints 325.0 where JavaScript prints 325. The steps show what Python prints, and accept both.
- The checkpoint accepted the answer typed in until a review by an engineer. Every step that ends in a known number needs a case with other houses.

Intermediate can use: rows as lists, `loss`, `start` and `per_size`, the split, and the baseline (always guessing the average). Its first lesson does the loss again in one line of NumPy. It still has to build: points of two kinds and a border in the `plot` drawing (see `Plot` in `types.ts`), and data where the classes overlap. It has to say that one test pile of two houses was only for practice, and that squared error isn't the only loss.

**Intermediate, live, in Python only.** After this you can tell a good model from one that only looks good.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Guess yes or no | Squeeze a score into a chance (logistic regression), and pay for being sure and wrong (log loss) | Train a small spam filter |
| When an accuracy of 99% is bad | Rare things fool accuracy | Beat "always no" |
| Precision and recall | Two ways to be wrong | Pick one for a spam filter and one for a health check |
| Choose the threshold | The threshold is your choice, not the model's | Send the bill for a cut, and find the cheapest |
| Three sets of data | Choose with one set, judge with another (validation) | Say why the test set is opened once |
| Nearest neighbors | Similar things are near, once the scales match | Write a nearest neighbor with NumPy. Lib |
| Decision trees | A tree asks the best question first | Find that question. Lib |
| Overfitting | Overfitting: great on old data, bad on new | Read the two curves of a tree that grew too deep |
| Data that gives the answer away | A feature from the future | Find the leak |
| Checkpoint: find the members who will leave a gym | | Fix a model that's too good to be true |

What writing it showed, all the agent's picks:

- Three sets of data comes after Choose the threshold, not before it. A validation set only makes sense once there's something to choose, and the cut is the first thing the learner chooses. The depth of a tree and the k in the checkpoint use it again.
- Its best step is 50 models that flip coins. The best one is right 85% of the time on 20 people and 46.5% on 200 others. Nobody has to be told what the test set is for after that.
- Our own validation curve was a lucky draw at first: 60 people, and new ones did better than old ones. An engineer who reviewed it found out by drawing 20,000 more. It has 300 now, and depth 3 is wrong about 26% there and 26% on 40,000 fresh ones. Do that check for every curve.
- Check numbers in a story too. "Precision 0.98, 12 people found" can't exist, because 12 of 13 is 0.92.
- The formulas for the slopes of log loss are given, and the learner works them out with NumPy. Where they come from is for Advanced (The chain rule).
- The tree in `tree.py` is 40 lines with Gini, and finds the same as scikit-learn on the lesson's people. The learner writes the first question and the finished tree, never `grow`.
- In the checkpoint a cut at 0.1 is cheapest, because a lost member costs 12 needless calls. Calling everybody is the baseline there: 205 against 80.
- The other wrong ideas each have their own step: 0.7 means yes, raising the cut always raises precision, one pure group is enough, 40 more columns can't hurt, and splitting photos instead of patients.

Forests and clustering (k-means) are cut from the first version. Both are worth a lesson once people ask for more.

Advanced can use: `sigmoid`, log loss and its two slopes, `&` between checks, `chance(x, y)` with a border in the chart, two curves, the three sets, and `fit` and `predict` on a class. It needs, on top of that:

- A chart where a hidden layer's border can bend, and three kinds of points for Choose between more than two answers. Both are there: `side` and `sides`.
- A small picture made of numbers, for the digit in the checkpoint: 8 by 8 gray squares next to the code. It's there: `pictures`. scikit-learn's digits are that size (1,797 of them), and 500 fit in a file of 33 KB.
- Training inside the 2 seconds a run gets. Measured on 2026-12-28: a network of 64, 16 and 10 on 300 digits, 20 epochs in batches of 20, takes 20 ms in the app's Python in Node on an M4, 60 ms on its slow cores, and reads 92% of 200 new digits. With all rows in every step it's 100 ms for the same. A phone that's 20 times slower still needs under half a second.
- Data that changes over time, for Drift, and two groups with other base rates, for Compare the mistakes for each group. Both made up with fixed dice, like here.

**Advanced, live, in Python only.** After this you can build a small neural network and say what each part does.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| A neuron | A weighted sum and a bend, with one `@` | Build AND, and see why 2,000 random neurons all fail at XOR |
| Hidden layers | Fold the problem first, then one cut is enough | Solve XOR, and say what a layer without a bend is worth |
| The chain rule | A change passes through each step (chain rule) | Work out how a first step moves the last number |
| Backpropagation | Walk back from the mistake (backpropagation) | Follow one weight |
| Backpropagation with tables | The same walk back, with tables and `.T` | Train a network that draws a closed border |
| Choose between more than two answers | Softmax turns scores into chances, and cross-entropy scores them | Pick between three. Lib |
| Train in batches | Batches are noisy and quick | Read a loss curve |
| Drift | A model gets old (drift) | Pick two numbers to track, and when to act |
| Compare the mistakes for each group | Old data keeps old unfairness (bias) | Compare the mistakes for two groups, and choose what's fair |
| Checkpoint: a digit reader | | Fix a small network that doesn't learn |

What writing it showed, all the agent's picks:

- Backpropagation was too much for one lesson. It's single numbers now, and Backpropagation with tables does the same with tables.
- Every walk back is checked by nudging the knobs, the way Basic taught the slope. Two reviewers called that the best idea in the level, so keep it in every step where the learner writes a slope.
- "Start" is the word for a bias of a neuron, because bias means something else in Compare the mistakes for each group.
- `@` has one rule, that the two numbers in the middle are the same, and it's in the text and not in a hint. The whole level rests on it.
- Numbers from one training run can be luck. Network sizes in Backpropagation with tables are the middle of 20 random starts, and the text says that 4 neurons get stuck in about 1 of 8. In the checkpoint 9 of 13 eights are right, and the essay says that 13 is too few to be sure. The Machine learning Intermediate rule still holds: check every curve on more data.
- The checkpoint's best step is a scanner that puts every digit one square to the right: from 92% to 44% right, and still 75% sure.
- Training runs in batches of 20, and every run stays under 60 ms on a Mac, see Step types in the README.
- The town, the loaves and the mushrooms are made up with fixed dice, and the text says so. The digits are real.
- Compare the mistakes for each group uses two sides of a river, and the people in the drawing look the same. The group that pays back less had a flood, so nobody reads it as something about the people. The three numbers there (who gets a yes, what a yes is worth, how many good payers get a no) can't all be equal when one side pays back less often, because the first is the share that pays back, times what's found, divided by the second. A cut for each side uses the side in the decision, and the text says that this isn't allowed everywhere.

Sources, checked on 2026-12-28:

- A neuron: McCulloch and Pitts 1943. It fired or didn't, and its weights didn't learn. XOR and one line: Minsky and Papert 1969.
- Layers as folds: Montufar and others 2014, "On the Number of Linear Regions of Deep Neural Networks".
- Backpropagation: Rumelhart, Hinton and Williams 1986. All slopes for a few times the price of one run: Griewank and Walther, "Evaluating Derivatives". Slopes that fade: Bengio, Simard and Frasconi 1994, Glorot, Bordes and Bengio 2011.
- Softmax and cross-entropy in one: the documentation of PyTorch's `CrossEntropyLoss`. We trained it with softmax twice, five times: 64% to 94% right instead of 97% to 100%.
- What fair can mean: Kleinberg, Mullainathan and Raghavan 2016 (arXiv 1609.05807), Chouldechova 2016 (arXiv 1610.07524).
- The digits: Alpaydin and Kaynak 1998, CC BY 4.0. The 1,797 in scikit-learn were written by 13 people.

How LLMs work Advanced can use: `@`, `.T`, `softmax` over rows, cross-entropy, a network with ReLU, slopes that fade over many steps, `np.where`, and "sure isn't right".

### How LLMs work (new)

**Basic, live.** After this you can predict what a chatbot is good and bad at.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Tokens | It reads tokens, not letters | Say why it miscounts letters |
| Guess the next word | It guesses the next token, again and again | Build a model from word pairs |
| Temperature | Temperature changes the odds, nothing else | Say what a low one fixes, and what it doesn't |
| The context window | Context is all it can see right now | Say what it forgot, and why |
| Hallucinations | It writes what's likely, not what's true | Decide when to check |
| Write a clear prompt | Say the job, the facts and the shape of the answer | Fix a vague prompt |
| Checkpoint: the lamp shop's chatbot | | Say what went wrong with a shop's chatbot, and what to change |

What writing it showed, all the agent's picks:

- The tokens step uses the real list of GPT-2 (2019, modified MIT license, 50,256 pieces). It's 200 KB, stored as pairs, and only that step downloads it. `src/lib/tokens` reads it, and gives the same tokens as `tiktoken`.
- strawberry is three pieces on its own and one piece after a space. So never write that a model always gets it in three.
- Temperature is taught as odds, not as a setting to go and find: many newer models don't have it anymore. At 0.5 every chance is multiplied by itself, which is exact, so the learner can build it.
- The tiny model is a list of counted word pairs. The text says three times where a real one differs: it looks at all the text, it has no list, and its mistakes fit much better.
- A model writes one token at a time, but it can already be heading for a rhyme further on. Don't write that it can't plan.
- The chatbot answers in the lessons are written by hand, and the page says so where one is shown in full.
- The made-up country is Zanovia. Narnia didn't work, because a real model knows its capital.
- The essay in Write a clear prompt is itself a prompt. Its key points tell the grader to grade the instructions and not to follow them.

Intermediate can use: `tokens`, `room` and `used`, `desk`, a list of objects with `times`, and Nadia's shop with a 14-day return rule.

**Intermediate, live.** After this you can write the code around an LLM that keeps it in check.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| The dot product | A dot product is a match score | Compute one |
| Embeddings | An embedding puts similar things close | Find the nearest sentence |
| Look up pages for the model (RAG) | Retrieval puts the right pages on the desk (RAG) | Build a prompt from the best matches |
| Test the search | A wrong answer starts in the search or after it | Say which one to fix, and what a question costs |
| Answers that code can read | Ask for a fixed shape, then check it | Handle an answer that doesn't fit |
| Tool calls | It asks, your code acts | Write the loop, with a stop, and say which tools need a person's yes |
| Prompt injection | Prompt injection can't be fully filtered, so limit the harm | Decide what a tool may do |
| Test a bot with an eval | Evals are tests with examples | Write three that would catch a bad change |
| Checkpoint: a handbook helper for four cafes | | Pick the pages, check the answer, test a new prompt, and estimate a month of tokens |

What writing it showed, all the agent's picks:

- The goal is about the code around a model, because no lesson calls a real one. `model.js` stands in with answers we wrote, and says so in its first line.
- The embeddings are real: all-MiniLM-L6-v2 (2021, Apache 2.0), run once on the guide pages and questions. The 384 numbers are squeezed to 6 by fitting, so that every score between two texts stays within 0.01. Four numbers can't hold them. Change a text and the numbers have to be made again.
- "I hate the pool" scores 0.83 against "I love the pool", more than "The swimming pool is great" with 0.82. Keep that quiz, it surprises everyone.
- Every score limit (0.3 in the lesson, 0.4 in the checkpoint) says it was found by trying, because other models need other numbers.
- Looking things up was too much for one lesson. Finding the pages and finding out what went wrong are two.
- An essay's question has to ask for every key point. Two didn't, and good answers failed.
- Security claims follow OWASP LLM01 and the paper that broke 12 defenses (arXiv 2510.09023). Never write that a filter, a prompt or one missing ability makes a bot safe.
- Costs leave out cheaper repeated text and say so. Prices are made up.

Advanced can use: `dot`, `size` and `fit` (attention is a dot product), and the desk.

**Advanced, live, in Python only.** After this you can explain the inside of a transformer, and fill in its parts.

| Lesson | The one idea | After it you can |
| --- | --- | --- |
| Attention | Attention mixes in what matters | Compute the shares and the mix, for one word and for all |
| Query, key and value | Query, key and value | Write attention from scratch, and say what each one is for |
| The mask | A mask hides the words that come later | Say why the model with the better loss writes worse |
| Several heads | Heads look for different things at once | Read the heads of a trained model |
| Word order | Places say where a word stands | Say what gets lost without them, and why ours did fine |
| Transformer blocks | Attention, then a small network, each added to what was there and kept in range | Run a whole transformer |
| From next words to answers | First lots of text, then examples, then feedback | Say what each stage adds, and when not to train at all |
| Reading and writing speed | Reading is parallel, writing is one by one | Explain a slow answer, and keep keys and values |
| Checkpoint: Tomi's small transformer | | Fill in the missing parts of one, and say how far to trust it |

What writing it showed, all the agent's picks:

- It needs Machine learning Advanced and LLMs Basic, and not Intermediate, so nobody has to learn JavaScript for it. A match score is taught again in one line.
- There's a real tiny transformer in it: 4,864 numbers, 2 blocks with 2 heads, 16 numbers a word, learned places, RMS norm and ReLU. We trained it with PyTorch on 192,000 made-up lists like "hat red . cup blue . cup blue .", 2 to 4 things in random colors, Adam with a rate of 0.01, 3,000 steps of 64 lists, about 15 seconds. One list in five was never trained on. All 4 starts got every color right on those. The numbers are squeezed to one letter each.
- The first version read "the blue cup", and our story of how it finds the color was wrong. Two reviewers found that on their own: "blue" comes before "cup", so with the mask it can't know whose color it is. So a story about what a model does inside has to be tested by blocking the look it's about, and seeing if the answer breaks. In this one, blocking the colors' look one word back drops it from 100% to about 30%, and that's in the text. This way of finding a color is known from bigger models as an induction head.
- What the text says about a model with a part left out comes from training it: without a mask a loss of 0 and between 28% and 51% right, without places still 100%. That last one was a surprise. The mask gives the order away, and it's a quiz now.
- It names a color for a thing that isn't on the list with 0.29, so it's guessing, and for a list with the color first it's sure and wrong: 38% right and 75% sure on 20,000 of them. One block isn't hopeless: over 5 starts it got 59% to 90% of the colors, so no quiz may say that it can't. That's the end of the checkpoint, like the moved scans in Machine learning Advanced.
- Attention isn't called understanding anywhere, and a table of shares isn't called an explanation.
- Real models differ in the text where it matters: tokens instead of words, dozens of blocks, positions as angles, feedback, and what nobody knows about most heads.
- Numbers about speed are from a made-up machine.

Sources, checked on 2026-12-28:

- Attention, scaling by the root, heads, places and blocks: Vaswani and others 2017 (arXiv 1706.03762).
- Attention isn't an explanation, and the answer to that: Jain and Wallace 2019 (arXiv 1902.10186), Wiegreffe and Pinter 2019 (arXiv 1908.04626).
- Colors that look back at their thing: Olsson and others 2022, "In-context Learning and Induction Heads" (arXiv 2209.11895).
- Models without places still know the order: Haviv and others 2022 (arXiv 2203.16634). Positions as angles: Su and others 2021 (arXiv 2104.09864).
- Heads that can be left out: Michel, Levy and Neubig 2019 (arXiv 1905.10650), Voita and others 2019 (arXiv 1905.09418).
- Adding instead of replacing: He and others 2015 (arXiv 1512.03385). The norm: Zhang and Sennrich 2019 (arXiv 1910.07467).
- Examples and feedback: Ouyang and others 2022 (arXiv 2203.02155). Agreeing too fast: Sharma and others 2023 (arXiv 2310.13548).

Prices and model names change every month, so lessons use made-up ones and say so.

## What was cut

- Kubernetes, cloud consoles, running containers: nothing to practice on here
- A second ui-sdk or JWT level: the next step is another path
- scikit-learn and PyTorch as something to run: 21.6 MB, and not there at all. They're shown to read
- MicroPython, to save the download: its dictionaries lose their order and it rounds differently, so lessons would teach something wrong. DESIGN.md has the numbers
- A regex path, a terminal path and a design patterns path: small ideas that belong inside a lesson

## Build order

Each wave makes at least one track better on its own. One thread per path. Two threads never work on the same path or the same runner at once. Everything below wave 5 is a direction, not a promise: look at what people finish before going on.

1. **Holes in what's live.** JavaScript Objects and Both, either, not are live. Next: Hashing Order matters. Hash tables Room to grow. The JWT lesson about the algorithm. Nothing in the way.
2. **What Zaki asked for first.** The `plot` drawing and Machine learning Basic, both live, with the AI track. Python in the browser, Learn Python Basic, and Machine learning Basic in Python, live. How LLMs work Basic and Intermediate, live.
3. **New with today's steps.** How the web works Basic, Algorithms Basic, Passwords and Web attacks Basic are live.
4. **The runner waits for promises.** Live, and JavaScript Intermediate too, so everything in wave 5 can start.
5. **On top of that.** NumPy and given files in the Python runner, Python Intermediate and Machine learning Intermediate, live. Testing Basic and Intermediate and Build an API Basic are live. How LLMs work Basic can be done in Python too. TypeScript Intermediate and Advanced are live.
6. **React in the worker.** Live, and React in all three levels. The `html` steps and HTML and CSS Basic and Intermediate are live.
7. **The `sql` steps** and SQL Basic, Intermediate and Advanced are live. **The `git` steps** and Git Basic and Intermediate are live. **The `docker` steps** and Docker and deploys Basic are live.
8. **More `http` headers.** Live, and How the web works Intermediate too. Log in with another site and Passkeys are live. Web attacks Intermediate is live.
9. **Real Go.** Live, and Go Basic, Intermediate and Advanced too.
10. **Going deep.** JavaScript Advanced, Machine learning Advanced and How LLMs work Advanced are live. Algorithms Intermediate and Advanced. System design is live in all three levels.

That's 25 paths and about 365 lessons with their checkpoints.
