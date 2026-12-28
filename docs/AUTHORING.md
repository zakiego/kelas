# Writing lessons

For whoever writes a path from [CURRICULUM.md](CURRICULUM.md). The words and the glossary are in [DESIGN.md](../DESIGN.md) under Languages, the file names are in the [README](../README.md) under "Add a path". This page is about teaching.

A rule marked ✓ is checked by `pnpm check:lessons`.

## One lesson

- One idea. If the title needs "and", it's two lessons.
- 3 to 7 steps ✓, and about 5 to 20 minutes. Never write the minutes down: the build works them out from the steps with the rules in `src/lessons/minutes.ts`, and the check stops at 30 ✓, or 45 for a checkpoint ✓. When a real person needs much longer or shorter, change the rules there, never one lesson.
- Start with a reading step that explains the idea, see [Explain it](#explain-it). A lesson that only practices the one before can skip it.
- Then the learner does something. Never two reading steps in a row without a reason, and never more than two ✓.
- One step uses something from an earlier lesson again, so old ideas don't fade.
- End on the hardest step, usually a situation they haven't seen.
- The first lesson of a path is gentle. Nobody should fail in the first minute.

## Explain it

Zaki, 2026-12-28, after reading a lot of lessons: "kayaknya teks penjelasan masih ai slop, perlu better writing as materi. Karena banyak teks itu teks untuk hero landing page yang puitis. Sementara untuk materi kamu perlu menjelaskan, bukan puitis".

After the reading step, someone new can say in their own words what the thing is, how it works, why it matters, and what each part of the code sample does. If they can't, the text isn't done, however nice it sounds.

A reading step goes in this order:

1. The idea, said directly and with its real name, so they can look it up and recognize it at work. A question or a problem can come first when it's one plain sentence.
2. How it works, with real values: "With 4 photos that's 4 × 4 = 16 steps. With 8 photos it's 8 × 8 = 64."
3. What follows from it, or when to use it.
4. What the drawing and the code show. Say what each part stands for: "each ant is one round of the outer loop, and each lamp is one comparison".

- 130 words at most, in paragraphs of 65 at most ✓. Most need 90 to 120. An empty line (`\n\n`) starts a new paragraph. An idea that doesn't fit needs a worked example in the code box, or it's two lessons.
- An analogy never replaces the explanation. It comes after it, only when it helps, tied to it part by part, and the text says where it stops being true. A drawn scene stays, because the text says how to read it.
- A comparison of numbers or of things with the same parts is a `table`, never text with spaces in a code box. The caption says what the numbers are ("Number of steps the code takes"), and every heading and row name says what it means on its own ("Nested loop, compare every pair", not "all next to all"). Four columns fit a phone.
- Titles say what the learner finds out or does: "Nested loops compare every pair", not "A floor for every photo". Nobody should need the lesson to understand its title. The title of a question never gives the answer away.
- Everyday words, and one idea in a sentence. Sentences are connected: because, so, for example, but. A row of short, clever fragments sounds good and explains nothing.
- Use the same word for the same thing. When it's a step in the text, it isn't a look, a walk or a round in the question.
- Captions say what happened in the drawing and what it means: "The honey is in the fifth pot. She opened 5 pots to find it, so this search took 5 steps".
- A prompt says exactly what to make: what goes in, what comes out, and what happens at the edges. It doesn't say how. When a new sign or some data has to be explained first, that gets its own paragraph with an empty line after it, and the next one starts with the task: "Write", "Print", "Choose".
- The why after an answer says how to get there, with the numbers filled in, and what's wrong with the option people pick most. It doesn't only repeat the rule.
- A hint is a full sentence that makes sense to someone who's stuck.
- Read it back as someone who never saw the subject. Every "it", "that" and "one" has to point at something they can name.

Before and after, from Algorithms Basic:

|       | Before                                                                                                                                                                                                                                                     | After                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title | A floor for every photo                                                                                                                                                                                                                                    | Nested loops compare every pair                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Text  | Which photos did you save twice? The first idea: take one photo, walk past all of them with it, then take the next one. Picture an ant hill where every ant gets a floor of her own to do that. One more photo makes every floor longer, and adds a floor. | You want to find the photos you saved twice. The simplest way is to compare each photo with every photo in the list. In code that's a loop inside a loop, called a nested loop. The outer loop picks one photo, `a`. Then the inner loop goes through the whole list, so `a` gets compared with every photo `b`. With 4 photos, that's 4 comparisons for each of the 4 photos: 4 × 4 = 16 steps. With 8 photos it's 8 × 8 = 64. So a list that's twice as long takes four times the work. |
| Teks  | Foto mana yang tersimpan dua kali? Ide pertama: ambil satu foto, bawa melewati semuanya, lalu ambil foto berikutnya. Bayangkan sarang semut di mana tiap semut punya lantai sendiri untuk itu.                                                             | Kamu mau mencari foto yang tersimpan dua kali. Cara paling sederhana: bandingkan setiap foto dengan semua foto di daftar. Di kode, itu berarti loop di dalam loop, dan namanya nested loop. Loop luar mengambil satu foto, `a`. Lalu loop dalam menelusuri seluruh daftar, jadi `a` dibandingkan dengan setiap foto `b`.                                                                                                                                                                  |
| Why   | Each of the 300 names goes past all 200 others, so it's 300 times 200. A loop in a loop multiplies                                                                                                                                                         | The outer loop runs 300 times, and each time the inner loop goes through all 200 names. That's 300 × 200 = 60,000. So with a nested loop you multiply the two lengths                                                                                                                                                                                                                                                                                                                     |

## Pick the step type

Ask what the learner does in their head. The step should ask for that and nothing else.

- `write` when writing the code teaches something: a new sign, an order that matters, a piece they'll need again. It starts from an empty editor, and it's allowed to be hard.
- `trace` when the answer is what a value is after a line: a total that grows in a loop, a copy that didn't follow, what came back from a function. See [Trace steps](#trace-steps). When the question is only what a program prints at the end, or which branch runs, it's a quiz.
- `order` when what matters is what comes before what: the steps of a login, a deploy, commands, or the lines of a function. See [Order steps](#order-steps).
- `sort` when the answer is the same decision about several things: which of these is a label, which cookie comes along, which needs examples.
- `quiz` when the answer is one decision with three or four believable options.
- `load` when the answer is a design, and what happens to the people in it says if it's right. See [Designs under load](../README.md#designs-under-load).
- `essay` when explaining it is the point.

If the code is only a way to hand in the answer, it's not a `write` step. Typing `"rule"` and `"examples"` in an array in the right order is a chore, and so is a value copied from the text. A prediction ("what does this print?") is a quiz, and it's a trace when the way there is what people get wrong.

Swapping a `write` step for a choice never makes it easier. The options have to catch someone who half understands.

## Trace steps

The learner is the computer. A program runs by itself, one line at a time, and stops at some lines. There they type what a value is once that line is done.

- 3 to 6 questions ✓, only at the lines where someone can be wrong. Never every round of a loop, and never a value that's written on the line itself ✓.
- The value can't be read off the screen. A line that prints what's in the boxes asks nothing ✓, so let it print a difference, or something that isn't in `watch`. The box of the value they're asked about shows its old value, so don't watch something that jumps to the answer by itself, like the `count` of another closure.
- `round` is for a line in a loop. For a function that's called more than once, ask at the lines that call it.
- Every question catches a way of thinking that's wrong: the copy that follows, the total that starts again, `price` as a place and not a value. Write those down in `scripts/tries/traces.mjs`: at least two wrong rows, and a wrong value for every question ✓. If you can't think of one, don't ask.
- One question should be about something that doesn't change. People expect every line to do something to the value they're asked about.
- You never write the value. `pnpm record:traces` runs the code and saves what happened, and the check runs it again ✓. Read what it prints before you write the reasons.
- `why` says what the line did, for someone who just got it wrong. It never has the value in it ✓. Name the variables and what happened to them, plainly.
- A value is at most 16 characters ✓. Ask for `cart.length`, not for the whole array.
- At most 14 lines of at most 40 characters ✓, 40 lines that run ✓, and 4 values on screen with names up to 14 letters ✓. In a function, use other names than outside it, or two values share one box.
- Quotes and spaces never count, unless the step sets `strict` because "5" against 5 is what it teaches.
- Give every loop `{ }`, and one statement a line.

## Order steps

The learner puts pieces in order and runs them. The first piece that comes too early says what goes wrong, and code really runs.

- 4 to 7 pieces, and at most 2 that don't belong ✓. An extra piece is a mistake people really make, like asking for a password that isn't yours to ask, and never a joke.
- Every piece needs something the ones before it made. If two pieces can swap and nothing changes, say so with `needs`, and both orders are right ✓. If most pieces can swap, it's not an order step.
- `early` says what really happens when the piece comes too soon: "The shop has no access token yet, so the photo site refuses the request". Never "this comes later" or which step was forgotten. It's true wherever the piece stands before something it needs, also when it's the first card and everything is missing. When a piece needs two things, say "at least one of them isn't there yet".
- `start` puts a tempting mistake at the top, and never the first two pieces in their right place ✓.
- A piece is at most 16 words, or 40 letters of code ✓. It says who does it with `who`, not in the text.
- The hint is the question to ask about every piece. `why` says why this order works, with the real name of what they just built, and what follows from it.
- With `run`, js pieces print something, and the check runs every order: those that print the right thing have to be the ones `needs` allows ✓. Git commands run in the small Git, so the learner reads its real answers.
- Put wrong orders in `scripts/tries/orders.mjs`, with the piece where each of them stops ✓, and the other right ones when there are any ✓.

## Sorting steps

- 4 to 7 cards and two or three groups ✓. Every group gets at least one card ✓, and the order has no pattern.
- A card is a real situation of at most 18 words ✓, never the name of a thing. It never has a group's name in it ✓, and nobody should be able to sort it by one word.
- At least two cards look like they belong in the other group. That's where the idea gets tested: a long rule that's still a rule, a simple question nobody can write steps for.
- A group's name is at most 20 letters ✓, and with three groups no word is over 11 ✓, so they fit next to each other on a phone. Keep it to one to three words.
- The reason is one or two short sentences, 25 words at most ✓. It says what to look at and never names a group ✓, because a wrong card shows its reason too before it's tried again.
- The hint is the question to ask about every card, not a clue about one of them.

## Questions

- Use a typed question only when writing the code is what teaches the idea, see [Pick the step type](#pick-the-step-type). Nobody should have to type a label or copy a value. Zaki, about a step that wanted an array of "rule" and "examples": "Ini aneh deh soalnya, mestinya pilihan aja".
- Typed questions start from an empty editor. The prompt says what the result should do, never which word to type.
- Ask about a situation the text didn't show. If copying the example passes, it's not a question.
- Every sign and method a solution needs has to be shown before it: in an earlier step, in JavaScript Basic, in JavaScript Intermediate when the level's `needs` says so, or in the prompt. The check does this for `js`, `py` and `sql` ✓. For the other languages, look yourself.
- Look for the case that's missing, because most gaps are one of these. "More than 30" needs something at exactly 30. "In the same order" needs a first one that's slower. An address needs one that only starts or ends like the right one. "Only once" needs an older question that comes back. "It keeps nothing itself" needs a parent that says something else.
- When two ways are right and the check can only take one, the prompt says which: what the value is when there's nothing, which of two equal things goes first, whether a type is wanted. An answer the prompt allows is never refused.
- Don't compare what doesn't matter, like the order of the fields in an object or the last digits of a fraction.
- An `http` step prints what happens in a sentence: who asked the server again, what Budi sees, which page may read the answer. Never print the header back. Several headers can be right, and the learner has to see what a wrong one does.
- Check code by running it, with `cases` whose values aren't on screen ✓. A step can only go without when nothing could change, like a fixed line of text.
- A `ts` step checks the types too, not only the output. Write `probes` for what should fit and what shouldn't, with `any` in mind. When the answer has to keep up with a change, like a new status, add `again`: the same answer with other given code. Use `needs` to refuse `any` only where it would dodge the point.
- An `html` step asks the page, never the code. Ask in the words of someone using it: is there a heading called this, can they read it, does it stick out at 320px. `say` tells what's wrong with the page now, never which tag to type. Put the most basic question first, because only the first no is told.
- An `html` step needs other answers in `scripts/tries/html.mjs`: at least two right in another way, and two wrong ones ✓. Think of `<header>` and `role="banner"`, `gap` and `margin`, grid where the lesson says flexbox. Run `pnpm check:html`, because `pnpm check:lessons` can't lay out a page.
- A Python step needs other answers in `scripts/tries`: at least two that are right in another way, and two wrong ones beginners really write ✓. The check grades them all. It finds cases that are missing better than reading does.
- A Go step needs those too ✓. The given code is a whole program, with its first lines in `fold`.
- An SQL step needs those too ✓, and a case where the rows are different ✓. Ask what someone who misunderstood would write, and make sure the rows on screen or in a case catch it. Say in the prompt which columns should come back. Set `ordered` only when the prompt asks for an order, and then say what decides a tie.
- A Git step asks what the project looks like, never which command was typed. Try the other ways that end up right: `git checkout`, `git reset`, `git revert`, typing the file again. They belong in `scripts/tries/git.mjs`, with wrong ones and the number of the check that should tell them ✓. When a way is right in the drawing but dangerous, say so in a check of its own ("older commits are gone from your branch").
- A docker step needs answers in `scripts/tries` for what people really write: `COPY . app`, `CMD ["node server.js"]`, single quotes, `npm install`. A wrong one has to get a sentence that's true in real Docker.
- Never teach something that only works in SQLite. When Postgres or MySQL do it differently and it matters, say so in a few words.
- When being quick is the point, give the step `work`: the answer runs again with a lot of data, and its steps are counted, see the README. Say in the prompt that it has to be quick, or a right answer that fails feels like a trick. Put a slow answer, other right ones and wrong ones in `scripts/tries` ✓, and leave room in `most` for every good way to write it.
- A step where the learner writes tests needs `copies`: the same code with one mistake each, and at least one that's right but written another way when a test could look at the inside. The prompt has to promise everything a copy breaks, or a good test gets refused. Say what a copy does wrong the way a customer would ("9 cups get 5 off already"), because that's what they read when it slips through.
- A `load` step starts from a design that fails, so there's something to fix ✓. The goals pull in two directions, for example enough servers and not too many parts, so turning everything up never passes ✓. At most 4 in 10 of all designs hold ✓, and the solution holds with other people too ✓. Say in the prompt what goes wrong, not which part to change, and let the wrong idea be the first thing they try.
- Quiz options have to be things a real beginner would believe. Each wrong one is a known mistake, not a joke.
- Spread the right answers over the positions. In a level with four quizzes or more, no position may hold more than 60% of them ✓.
- Quizzes, sorting steps, traces and order steps can be passed by trying, so they never carry a level alone.
- Use an essay when explaining is the skill: a teammate to convince, a report to answer, a choice to defend. Two or three key points, each taught before this step, never a definition. One in every level is a good number.
- Hints go idea, where to look, nearly there. None of them is the answer.

## Levels

- A level is 2 to 11 lessons and a checkpoint, in that order ✓. Past 9, ask first if it isn't two levels.
- Its goal finishes "After this you can" and names something you can see someone do. No "understand", no full stop ✓.
- `needs` says what the learner should already know, in a few words. Leave it out when that's nothing.
- Basic: one new idea at a time, 1 to 3 lines of code. Intermediate: the new idea together with an old one, and an edge case. Advanced: trade-offs, broken code to fix, and choices without one right answer.
- The step up between levels should feel like a new kind of question, not longer code.
- Don't invent a level to fill the row. One good level is a finished path.

## Checkpoints

A checkpoint is one small, real job that needs the level's lessons together. It's the last lesson of a level, its slug is `checkpoint-basic`, `checkpoint-intermediate` or `checkpoint-advanced`, and it has `checkpoint: true` ✓.

- It's open from the first day, because it's also how someone skips a level. Someone who opens it before the lessons gets no hints, no "Show answer" and no Ask AI, so passing means something. In a checkpoint, reading the sample essay never finishes the step.
- It opens with a short reading step that sets the scene: who needs what, what's wrong now, and what the learner makes in this checkpoint. It teaches nothing new. Words that only make sense inside Kelas, like "day pass", don't belong here.
- At least two steps are written code or an essay ✓. At most two steps that aren't, like quizzes and sorting steps ✓.
- Every step is part of the same job, and later steps use what the earlier ones made.
- Ask yourself for each lesson of the level: could someone pass without it? If so, change a step.
- Name it after the job, not after the subject: "The shop receipt", not "JavaScript test".

## Figures

- A figure is a drawn scene that acts out the idea in the text, not boxes with labels. The text and the captions say what each part of it stands for. The rules are in DESIGN.md under Auth scenes and Hashing scenes.
- It only moves when the learner presses its button, one step per press, and every step is a clear still picture too.
- Not every lesson needs one. Draw the idea people get wrong.
- A figure from another path can teach the wrong rule. The boxes that refuse the wrong type are right in TypeScript, and in JavaScript every box takes every value.
- Before it ships, show someone only the pictures and ask what happens.
- A path's figures go in their own file, so other paths don't download them. See the README.

## Two languages

- Write the English first. Then explain the idea again in Indonesian, the way a good Indonesian teacher would. Don't translate the sentence. Read it out loud: when you'd never say it like that, write it again.
- Names people use at work stay as they are, like nested loop and binary search. Explain them in Indonesian the first time.
- Swap an analogy that doesn't land. The figure has to fit both.
- Use the glossary, and add a row when a new term comes up twice.
- Facts mean exactly the same in both.
- A decimal has a comma in Indonesian sentences and a dot in code: 0,75 and `0.75`. Say which one to type, see DESIGN.md under Languages.
- When a comment in given code says something nobody else says, like that `slowHash` only stands in for a real one, put it in `src/i18n/id/comments.ts` too. Code, names and output stay English.

## Python and JavaScript in one lesson

- Only where the idea has nothing to do with the language, like machine learning Basic. CURRICULUM.md says which levels.
- The words fit both. Write "keep it in a variable", not "keep it in a const". What has to differ is `{{Python|JavaScript}}`, and names change by themselves. See the README.
- Each language is written the way its people write it: `snake_case`, `for row in rows`, and no `sum` as a name in Python.
- What a step prints comes from running it in that language. 325.0 and 325 are both fine as an answer.

## Facts

- Check every claim against the source that decides it: the spec, the RFC, the language's own docs, OWASP or NIST for security, the paper for machine learning. A blog post isn't one.
- Write the sources in the pull request, one line each, next to the claim.
- Run every code sample. Numbers in the text come from running it, not from memory.
- A rule is the same in every path. A token is refused from the second in its `exp` on (RFC 7519, 4.1.4), so every check has a case at that second, and every task says it.
- One word, one idea. A JWT is sealed (anyone can read it), https is locked (nobody can). When a second path uses a word another way, pick another word.
- When someone can arrive having seen it already, say so in a few words: "you may know `Map` from hash tables". Never present it as new twice.
- Leave out what changes every month: prices, model names, version numbers.
- Never let a small example look like the real thing where that's dangerous. A lesson that hashes a password with SHA-256 has to say real sites don't.
- When the simple version isn't quite true, say so in a few words: "in this lesson", "most browsers".

## Never lose progress

Progress is saved as `path/lesson` with step numbers, in three places. So, once a lesson is live:

- Its steps never grow and its address never disappears ✓. `src/lessons/released.json` holds every live lesson with its number of steps.
- Swap a step in place, for one that teaches the same thing.
- Need another step? Write another lesson.
- Moving a lesson to another path, or renaming its slug, is fine: give it `was: ["old-path/old-lesson"]` ✓. The old link redirects and saved progress stays, because it's still saved under the old address.
- New lessons go right before the checkpoint, or into a new level. Then nothing that's open today locks.
- After adding a lesson, run `pnpm check:lessons --save` and commit `released.json`.

## Before the pull request

1. `pnpm typecheck` finds a missing translation, step, option or hint.
2. `pnpm check:lessons` runs every solution in both languages and checks the rules marked ✓.
3. `pnpm check:html` grades html steps in two browsers. Only needed when you changed one.
4. Do the whole path yourself in both languages, at 320px and on a desktop. Type the answers, don't paste them.
5. Do the checkpoint first, before the lessons, the way someone skipping would.
6. Give a fresh reader only the text, as a beginner, and let them explain the idea back. What couldn't they say, and what did they believe was true that isn't?
7. Change the path's status in CURRICULUM.md.
