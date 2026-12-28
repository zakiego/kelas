# Changelog

What changed in [Kelas](https://kelas.zakiego.com), newest day first, with a link to the pull request behind each change. Days are in UTC+8. How to add to it is in [docs/CHANGELOG-RULES.md](docs/CHANGELOG-RULES.md).

## 2026-12-29

### Lessons

- The text of every path is rewritten in English and Indonesian. It says what a thing is and how it works first, with its real name and real numbers, and long exercises are split into short paragraphs ([#144](https://github.com/zakiego/kelas/pull/144), [#145](https://github.com/zakiego/kelas/pull/145), [#147](https://github.com/zakiego/kelas/pull/147), [#148](https://github.com/zakiego/kelas/pull/148), [#149](https://github.com/zakiego/kelas/pull/149), [#150](https://github.com/zakiego/kelas/pull/150), [#151](https://github.com/zakiego/kelas/pull/151), [#152](https://github.com/zakiego/kelas/pull/152), [#155](https://github.com/zakiego/kelas/pull/155), [#157](https://github.com/zakiego/kelas/pull/157), [#158](https://github.com/zakiego/kelas/pull/158), [#159](https://github.com/zakiego/kelas/pull/159), [#162](https://github.com/zakiego/kelas/pull/162), [#163](https://github.com/zakiego/kelas/pull/163), [#164](https://github.com/zakiego/kelas/pull/164), [#166](https://github.com/zakiego/kelas/pull/166))
- Two new kinds of steps, in 22 places. In "Be the computer" you follow a program line by line and say what a value is now, and in "Put it in order" you arrange events or code and run them ([#146](https://github.com/zakiego/kelas/pull/146), [#153](https://github.com/zakiego/kelas/pull/153), [#156](https://github.com/zakiego/kelas/pull/156), [#160](https://github.com/zakiego/kelas/pull/160))
- JavaScript Basic has a new lesson about counting loops, right before the checkpoint ([#167](https://github.com/zakiego/kelas/pull/167))

### App

- Kelas has a dark mode. It follows your device, or you pick Light or Dark yourself ([#161](https://github.com/zakiego/kelas/pull/161), [#165](https://github.com/zakiego/kelas/pull/165))
- In paths with more than one level, each level has its own page with its lessons as cards. An arrow at the top takes you back to the page above ([#154](https://github.com/zakiego/kelas/pull/154))

### Fixes

- Steps where the text and the code disagreed now match, and numbers in the lessons that were off are corrected ([#168](https://github.com/zakiego/kelas/pull/168))
- Decimals in Indonesian have a comma in sentences and a dot in code. Type a comma in your code by mistake, and Kelas says what's wrong ([#169](https://github.com/zakiego/kelas/pull/169))

## 2026-12-28

### Lessons

- Learn Go is complete, from Basic to Advanced. Your code is built and run by the real Go compiler, right in the browser ([#113](https://github.com/zakiego/kelas/pull/113), [#123](https://github.com/zakiego/kelas/pull/123), [#127](https://github.com/zakiego/kelas/pull/127), [#131](https://github.com/zakiego/kelas/pull/131))
- Learn Python is new, with Basic for someone who has never written code and Intermediate up to files, classes and NumPy ([#61](https://github.com/zakiego/kelas/pull/61), [#82](https://github.com/zakiego/kelas/pull/82), [#84](https://github.com/zakiego/kelas/pull/84))
- Machine learning goes all the way to Advanced, where you build a small neural network that reads handwritten digits. Basic can be done in Python or JavaScript ([#71](https://github.com/zakiego/kelas/pull/71), [#93](https://github.com/zakiego/kelas/pull/93), [#117](https://github.com/zakiego/kelas/pull/117), [#126](https://github.com/zakiego/kelas/pull/126))
- How LLMs work is new, from guessing the next word to running a small transformer you wrote yourself. Basic can be done in Python or JavaScript ([#57](https://github.com/zakiego/kelas/pull/57), [#69](https://github.com/zakiego/kelas/pull/69), [#104](https://github.com/zakiego/kelas/pull/104), [#129](https://github.com/zakiego/kelas/pull/129))
- SQL and databases is new, in three levels. Your queries run on a real SQLite in the browser ([#75](https://github.com/zakiego/kelas/pull/75), [#83](https://github.com/zakiego/kelas/pull/83), [#91](https://github.com/zakiego/kelas/pull/91), [#97](https://github.com/zakiego/kelas/pull/97))
- Learn React is new, in three levels. You write components for the real React and use them right next to your code ([#76](https://github.com/zakiego/kelas/pull/76), [#87](https://github.com/zakiego/kelas/pull/87), [#90](https://github.com/zakiego/kelas/pull/90), [#95](https://github.com/zakiego/kelas/pull/95))
- HTML and CSS is new, with Basic and Intermediate. You see your page change while you type, and what a screen reader says about it ([#81](https://github.com/zakiego/kelas/pull/81), [#89](https://github.com/zakiego/kelas/pull/89), [#96](https://github.com/zakiego/kelas/pull/96))
- Git is new, with Basic and Intermediate. You type commands in a terminal that answers like real Git, and a drawing of your commits moves along ([#101](https://github.com/zakiego/kelas/pull/101), [#111](https://github.com/zakiego/kelas/pull/111), [#120](https://github.com/zakiego/kelas/pull/120))
- Algorithms and Big O is new, in three levels. Kelas counts the steps your answer takes, so you can see when it does too much work ([#60](https://github.com/zakiego/kelas/pull/60), [#70](https://github.com/zakiego/kelas/pull/70), [#77](https://github.com/zakiego/kelas/pull/77), [#92](https://github.com/zakiego/kelas/pull/92))
- System design is new, in three levels. You change a design, send a crowd through it and see who gets an answer ([#100](https://github.com/zakiego/kelas/pull/100), [#105](https://github.com/zakiego/kelas/pull/105), [#124](https://github.com/zakiego/kelas/pull/124))
- How the web works is new, with Basic and Intermediate, from typing an address to caching and calling an API ([#63](https://github.com/zakiego/kelas/pull/63), [#66](https://github.com/zakiego/kelas/pull/66), [#80](https://github.com/zakiego/kelas/pull/80))
- Testing is new, with Basic and Intermediate. Your tests run on broken copies of the code, and you see which bugs slipped through ([#85](https://github.com/zakiego/kelas/pull/85), [#94](https://github.com/zakiego/kelas/pull/94))
- Learn TypeScript has Intermediate and Advanced now ([#58](https://github.com/zakiego/kelas/pull/58), [#65](https://github.com/zakiego/kelas/pull/65))
- Learn JavaScript has Advanced now, about pages that freeze, get slower or show old results ([#74](https://github.com/zakiego/kelas/pull/74))
- Web attacks is new, with Basic and Intermediate: find the holes in a small site, close them, and limit the damage of the ones you missed ([#109](https://github.com/zakiego/kelas/pull/109), [#119](https://github.com/zakiego/kelas/pull/119))
- Passwords is new: how to keep them, and what helps on the day a database gets stolen ([#73](https://github.com/zakiego/kelas/pull/73))
- Passkeys is new: why they resist phishing, and how to move people to them without locking anyone out ([#88](https://github.com/zakiego/kelas/pull/88))
- Log in with another site is new: what happens behind a "Continue with" button ([#79](https://github.com/zakiego/kelas/pull/79))
- Build an API is new: write the server behind an app, and answer well when the request is wrong ([#98](https://github.com/zakiego/kelas/pull/98))
- Docker and deploys is new: what happens between a merge and a live site, and how to go back when it's down ([#121](https://github.com/zakiego/kelas/pull/121))
- The Learn ui-sdk lessons run the real library, so you can open the dialog you just wrote ([#99](https://github.com/zakiego/kelas/pull/99))
- Hash tables, JWTs, variables, arrays and CORS have new drawings that show what happens ([#62](https://github.com/zakiego/kelas/pull/62), [#67](https://github.com/zakiego/kelas/pull/67), [#68](https://github.com/zakiego/kelas/pull/68), [#86](https://github.com/zakiego/kelas/pull/86))
- Three questions that made you type a choice are now cards to sort ([#55](https://github.com/zakiego/kelas/pull/55))

### App

- The landing page says in one message what Kelas is for, and lets you try a hash ([#64](https://github.com/zakiego/kelas/pull/64))
- Every goal on the Roadmap has its own page, and Home follows the goal you picked ([#106](https://github.com/zakiego/kelas/pull/106), [#108](https://github.com/zakiego/kelas/pull/108))
- The Paths page has groups, starting with "Start here", and says what each path is about. A typo in your code gets a "Did you mean" ([#137](https://github.com/zakiego/kelas/pull/137))
- When your JavaScript doesn't work, Kelas says what the mistake probably is, with your own line in it ([#140](https://github.com/zakiego/kelas/pull/140))
- Cards you sort can be dragged into a group, with a mouse or on a touch screen. Pressing a group still works too ([#143](https://github.com/zakiego/kelas/pull/143))
- Lessons and checkpoints say how long they really take ([#133](https://github.com/zakiego/kelas/pull/133))
- Comments inside exercises are in Indonesian too when you pick Indonesian ([#135](https://github.com/zakiego/kelas/pull/135))
- Ask AI and the essay check have a limit on questions in a row, and lessons keep working when AI is turned off ([#112](https://github.com/zakiego/kelas/pull/112))
- The landing page links to a list of everyone whose work Kelas uses, with their licenses ([#125](https://github.com/zakiego/kelas/pull/125))

### Fixes

- The first JavaScript and Python lessons explain things before you need them, and Python errors point at the right line ([#139](https://github.com/zakiego/kelas/pull/139))
- Python code that works but prints nothing now gets told so ([#141](https://github.com/zakiego/kelas/pull/141))
- Many steps that passed a wrong answer, or refused a right one, now grade it right, also in the security lessons ([#102](https://github.com/zakiego/kelas/pull/102), [#132](https://github.com/zakiego/kelas/pull/132))
- Go Advanced refuses answers that only work in a browser and would break on a server, and says why ([#136](https://github.com/zakiego/kelas/pull/136), [#138](https://github.com/zakiego/kelas/pull/138))
- Every level on a roadmap comes after what it needs, and paths agree with each other about tokens and expiry ([#134](https://github.com/zakiego/kelas/pull/134))
- On a shared computer everyone keeps their own progress and goal, and links on the Roadmap open the level they name ([#107](https://github.com/zakiego/kelas/pull/107), [#128](https://github.com/zakiego/kelas/pull/128))
- You can leave the code editor with the keyboard, the focus stays in place after Continue, and small text is easier to read ([#118](https://github.com/zakiego/kelas/pull/118))
- You stay signed in while the database is away, and your progress catches up later ([#59](https://github.com/zakiego/kelas/pull/59))
- You can finish a checkpoint when the AI check is down, by comparing your essay with a sample answer ([#103](https://github.com/zakiego/kelas/pull/103))
- A mistyped address shows a "Page not found" page with a way back ([#122](https://github.com/zakiego/kelas/pull/122))
- Two lessons that showed a drawing from another lesson show their own again ([#114](https://github.com/zakiego/kelas/pull/114))

### Behind the scenes

- The server only saves progress for steps that exist, and limits how often one person can save ([#115](https://github.com/zakiego/kelas/pull/115))
- Kelas started to test stricter rules for what may run on its pages ([#130](https://github.com/zakiego/kelas/pull/130))
- The curriculum has a plan for the rest of Python and machine learning ([#72](https://github.com/zakiego/kelas/pull/72))

## 2026-12-27

### Lessons

- Paths have levels from Basic to Advanced. Each ends with a checkpoint, a small real task you can also take right away to skip ahead. The Roadmap has four tracks to pick from ([#46](https://github.com/zakiego/kelas/pull/46))
- Learn JavaScript has Intermediate now, about slow, messy and failing data ([#51](https://github.com/zakiego/kelas/pull/51))
- JavaScript Basic teaches objects and joined checks ([#49](https://github.com/zakiego/kelas/pull/49))
- Machine learning Basic is new. You build a small model by hand and watch its line move on a chart ([#48](https://github.com/zakiego/kelas/pull/48))
- Some questions are now cards you sort into groups ([#52](https://github.com/zakiego/kelas/pull/52))
- The hashing and auth lessons have drawn scenes that play out as you click ([#39](https://github.com/zakiego/kelas/pull/39), [#42](https://github.com/zakiego/kelas/pull/42), [#43](https://github.com/zakiego/kelas/pull/43), [#44](https://github.com/zakiego/kelas/pull/44))

### App

- On a laptop, the task sits next to your code and its result, so you don't have to scroll between them ([#34](https://github.com/zakiego/kelas/pull/34))
- Run your code with Cmd+Enter or Ctrl+Enter, and press it again to continue ([#53](https://github.com/zakiego/kelas/pull/53))
- What you typed is still there after a refresh or a visit to another page ([#40](https://github.com/zakiego/kelas/pull/40))
- Opening a finished lesson again starts with empty answers, so you can practice ([#36](https://github.com/zakiego/kelas/pull/36))
- Lesson settings have a slider for code size and a switch for the language ([#37](https://github.com/zakiego/kelas/pull/37))
- Pages open right after the tap, and a page only downloads the lessons of its own path ([#38](https://github.com/zakiego/kelas/pull/38), [#45](https://github.com/zakiego/kelas/pull/45))

### Fixes

- A right answer is no longer marked wrong when part of the app didn't download ([#41](https://github.com/zakiego/kelas/pull/41))
- The collapsed sidebar stays collapsed when you move around, and it's easier to see which page you're on ([#54](https://github.com/zakiego/kelas/pull/54))

### Behind the scenes

- Lessons can use promises, `await`, more than one file and real Python, ready for the paths that follow ([#50](https://github.com/zakiego/kelas/pull/50), [#56](https://github.com/zakiego/kelas/pull/56))
- The whole curriculum is planned in writing, with a guide on how to write lessons ([#47](https://github.com/zakiego/kelas/pull/47))

## 2026-12-26

### Lessons

- Some lessons ask you to explain an idea in your own words, and AI checks if you've got it ([#26](https://github.com/zakiego/kelas/pull/26))

### App

- Kelas is in English and Indonesian, and you can switch at any time ([#30](https://github.com/zakiego/kelas/pull/30))
- Home shows your next lesson, how far you are in the path and what comes after ([#33](https://github.com/zakiego/kelas/pull/33))
- The code editor has a Format button that tidies your code ([#28](https://github.com/zakiego/kelas/pull/28))
- The code editor suggests names while you type ([#31](https://github.com/zakiego/kelas/pull/31))
- You can pick how big the code in lessons is ([#29](https://github.com/zakiego/kelas/pull/29))
- Ask AI is a small window you can move, so you can keep reading and coding next to it ([#35](https://github.com/zakiego/kelas/pull/35))
- Ask AI answers with a newer model, Claude Opus 5.6 ([#27](https://github.com/zakiego/kelas/pull/27))

### Behind the scenes

- Two old kinds of steps that no lesson used are gone ([#32](https://github.com/zakiego/kelas/pull/32))

## 2026-12-25

### Lessons

- How auth works is new: where to keep a login token, how one gets stolen, and why logging out is hard ([#23](https://github.com/zakiego/kelas/pull/23))
- You write typed answers from an empty editor instead of filling in a blank, and any answer that works passes ([#24](https://github.com/zakiego/kelas/pull/24), [#25](https://github.com/zakiego/kelas/pull/25))

### Fixes

- The next lesson opens right after you finish one, instead of saying it's locked ([#22](https://github.com/zakiego/kelas/pull/22))
- Review opens a finished lesson at its first step, not on its finish screen ([#20](https://github.com/zakiego/kelas/pull/20))
- Code on a phone has space on both sides ([#21](https://github.com/zakiego/kelas/pull/21))

## 2026-12-07

### Fixes

- Continue skips the lessons you've already finished ([#19](https://github.com/zakiego/kelas/pull/19))

## 2026-12-05

### Lessons

- The Web developer roadmap is new, with full paths from your first line of JavaScript to login tokens ([#16](https://github.com/zakiego/kelas/pull/16))
- Pictures play out step by step as you click, and the analogy is part of the text ([#10](https://github.com/zakiego/kelas/pull/10))
- In a TypeScript lesson you drag values into typed boxes, and a wrong type bounces back ([#15](https://github.com/zakiego/kelas/pull/15))

### App

- Kelas has a landing page where you can try a lesson step right away ([#11](https://github.com/zakiego/kelas/pull/11))
- Select text in a lesson and ask an AI tutor about it. It gives hints before answers ([#12](https://github.com/zakiego/kelas/pull/12))
- You sign in before you start, so your progress is on all your devices ([#2](https://github.com/zakiego/kelas/pull/2))
- Signing in is only for approved accounts ([#14](https://github.com/zakiego/kelas/pull/14))
- A Back button takes you to the previous step ([#17](https://github.com/zakiego/kelas/pull/17))
- Finishing a lesson shows one clear Next button ([#1](https://github.com/zakiego/kelas/pull/1))
- Screens have a lot less text around the lessons ([#4](https://github.com/zakiego/kelas/pull/4))
- Everything is bigger on big screens ([#7](https://github.com/zakiego/kelas/pull/7))
- The sidebar lists paths by name, without letter tiles ([#5](https://github.com/zakiego/kelas/pull/5))
- The bar under a lesson stays neutral after a right answer, so there's less color at once ([#6](https://github.com/zakiego/kelas/pull/6))

### Fixes

- Your progress is there as soon as a page shows, and nothing jumps around on a slow connection ([#18](https://github.com/zakiego/kelas/pull/18))
- Blanks grow while you type, so long answers aren't cut off ([#8](https://github.com/zakiego/kelas/pull/8))
- Tooltips in the open sidebar don't pile up anymore ([#13](https://github.com/zakiego/kelas/pull/13))

### Behind the scenes

- A page for developers shows the app's components in their different states, for quick screenshots ([#9](https://github.com/zakiego/kelas/pull/9))
