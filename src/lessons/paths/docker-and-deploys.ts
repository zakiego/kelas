import { definePath } from "../types"

// The website of a small lunch place, on its way from a laptop to a server. The seconds
// are made up. No container runs here, src/lib/docker-lite.ts reads the files instead.

const START = `FROM node:24
WORKDIR /app`
// The whole file, the way it should be.
const GOOD = `${START}
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "server.js"]`
const IGNORE = `["node_modules", ".env"]`
const starts = `console.log($start($image({ dockerfile: $mine.dockerfile, ignore: ${IGNORE} })))`

export const dockerAndDeploys = definePath({
  slug: "docker-and-deploys",
  title: "Docker and deploys",
  summary: "What happens between a merge and a live site, and the way back",
  levels: [
    {
      id: "basic",
      goal: "say what happens between a merge and a live site, and find out where it went wrong",
      needs: "How the web works Basic, Git Basic",
      lessons: [
        {
          slug: "works-on-my-machine",
          title: "Works on my machine",
          summary: "A container brings along what the app needs",
          blocks: [
            {
              kind: "read",
              title: "Bring your own kitchen",
              body: "At home your cake is perfect. At the market there's another oven and no cinnamon, and it burns. The recipe was fine, the kitchen was different. An app needs more than your code too: Node, libraries and so on. An image packs it all. A container is a program that runs from an image, the same way on every server with that kind of processor.",
              figure: "kitchen-box",
            },
            {
              kind: "quiz",
              title: "Fine here, broken there",
              question:
                "On your laptop everything works. On the server the app stops with: `sharp is not installed`. You never noticed that you needed it. What happened?",
              options: [
                "The server is too slow for it, and gave up waiting after a while",
                "You installed it on your laptop once, and nothing told the server",
                "There's a mistake in your code that only comes out on a server",
              ],
              answer: 1,
              why: "A laptop collects things for years. Your app uses some of them, and nobody wrote that down. In an image there's only what you put in, so what's missing comes out on your own laptop, and not in front of your customers",
            },
            {
              kind: "sort",
              title: "What goes in the box",
              question:
                "You make an image of your app. What should be in it, and what comes from outside when it starts?",
              groups: ["In the image", "From outside"],
              items: [
                {
                  text: "The code of your app",
                  group: 0,
                  why: "Without it there's nothing to run, and it's the same on every server",
                },
                {
                  text: "The orders your customers made yesterday",
                  group: 1,
                  why: "They change every minute. An image never changes after it's made",
                },
                {
                  text: "Node, in the version you tested with",
                  group: 0,
                  why: "Another version can act differently, so you bring your own",
                },
                {
                  text: "The password of the database",
                  group: 1,
                  why: "Whoever gets the image could read it. And a test server needs another one",
                },
                {
                  text: "The libraries your code uses",
                  group: 0,
                  why: "Your code can't do without them, and they should be the ones you tested",
                },
                {
                  text: "Whether this is the test server or the real one",
                  group: 1,
                  why: "The same image should run in both places. Only the place knows which one it is",
                },
              ],
              hint: "Is it the same on every server, and may everybody see it?",
            },
            {
              kind: "quiz",
              title: "Not a small computer",
              question:
                "A virtual machine needs a minute to start, and a container less than a second. Why?",
              options: [
                "A container is a smaller virtual machine, with less memory and a smaller disk",
                "A container doesn't start a system of its own, only a program next to the others",
                "A container is always running already, and only wakes up when it's needed",
              ],
              answer: 1,
              why: "A virtual machine acts like a whole computer, with its own operating system. A container is a normal program, shut off from the others. All containers on a server share the core of its system. That's why dozens of them fit on one server, and why the walls between them are thinner",
            },
            {
              kind: "quiz",
              title: "Where are the photos",
              question:
                "Customers can upload photos, and your app saves them in a folder in its container. You put a new version live, and all the photos are gone. Why?",
              options: [
                "Every version gets a new container, and the old one is gone",
                "The new version has a mistake that deletes photos",
                "The photos are in the old image, so start that one again",
              ],
              answer: 0,
              why: "What a container writes stays in that container, and goes when it's removed. Every deploy, which is putting a new version live, makes new ones. So what has to stay goes outside: in a database, in storage for files, or in a folder of the server that you connect to it",
            },
          ],
        },
        {
          slug: "the-recipe",
          title: "The recipe",
          summary: "A Dockerfile says how to make the image, line by line",
          blocks: [
            {
              kind: "read",
              title: "From top to bottom",
              body: "A Dockerfile is the recipe for an image. `FROM` is the start, here a system with Node, which runs your code. `WORKDIR` is the folder to work in. In `COPY . .` the first dot is your whole project, the second is that folder. `RUN` does something while the image is made. `CMD` runs when a container starts, every word in its own quotes.",
              code: {
                lang: "docker",
                src: `FROM node:24
WORKDIR /app
COPY . .
CMD ["node", "server.js"]`,
              },
            },
            {
              kind: "write",
              title: "The libraries are missing",
              prompt:
                "Your site uses libraries now: code from others, on the list in package.json. On your laptop you get them with `npm ci`. The image doesn't have them, so the app stops. Add the line that's missing",
              lang: "docker",
              file: "Dockerfile",
              before: `${START}
COPY . .`,
              after: `CMD ["node", "server.js"]`,
              solution: "RUN npm ci",
              sim: starts,
              expected: "The app starts",
              hints: [
                "It has to happen while the image is made, so it's there when a container starts",
                "Which of the words from the step before does something while the image is made?",
                "The word is RUN, and behind it comes the same thing you type on your laptop",
              ],
            },
            {
              kind: "quiz",
              title: "Now or later",
              question:
                "Somebody writes `RUN node server.js` instead of the line with `CMD`. What happens?",
              options: [
                "The same, they're two words for one thing",
                "The app starts faster, because it's running in the image already",
                "Making the image never ends",
              ],
              answer: 2,
              why: "`RUN` is for the kitchen: it happens once, while the image is made, and what it leaves behind is kept. `CMD` is a note for later. An image is only files, so a running program can't be in it",
            },
            {
              kind: "write",
              title: "The rest of the recipe",
              prompt:
                "Write the rest of the file yourself. The project has package.json, package-lock.json, server.js and menu.js, and it needs its libraries. A container has to start server.js with Node",
              lang: "docker",
              file: "Dockerfile",
              before: START,
              solution: `COPY . .
RUN npm ci
CMD ["node", "server.js"]`,
              sim: starts,
              expected: "The app starts",
              hints: [
                "Three things have to happen: get the files, install the libraries, and say how it starts",
                "npm reads package.json to know what to install. So what has to be there before it?",
                "COPY with two dots, then RUN npm ci, then the line with CMD from the first step",
              ],
            },
          ],
        },
        {
          slug: "layers",
          title: "Layers",
          summary: "What changes often goes at the end",
          blocks: [
            {
              kind: "read",
              title: "A cake with layers",
              body: "Every line of a Dockerfile makes a layer, on top of the one before. So the last line is the top of the cake. Docker keeps them. If a line and its files are still the same, it takes the old layer, and that costs no time. But when one changes, everything on top is made again. The order decides how long you wait.",
              figure: "cake-layers",
            },
            {
              kind: "quiz",
              title: "Only a typo",
              question:
                "You fix a typo in README.md. That's a note for colleagues, and the app never opens it. Then you make the image again. Installing the libraries takes a minute. How long do you wait?",
              code: {
                lang: "docker",
                src: `FROM node:24
WORKDIR /app
COPY . .
RUN npm ci
CMD ["node", "server.js"]`,
              },
              options: [
                "About a second, because the app doesn't use that file",
                "No time at all, Docker sees that it's only a note",
                "More than a minute",
              ],
              answer: 2,
              why: "`COPY . .` takes every file, also one the app never opens. It changed, so that layer is made again, and so is everything on top of it: `npm ci` too. Docker doesn't know that npm only looks at two of the files",
            },
            {
              kind: "write",
              title: "Don't wait for a comma",
              prompt:
                "Write the rest of the file, so that a change in server.js or menu.js doesn't install the libraries again. npm only needs the two files that start with `package`, and `COPY package*.json ./` takes just those",
              lang: "docker",
              file: "Dockerfile",
              before: START,
              solution: `COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "server.js"]`,
              sim: `const image = $image({ dockerfile: $mine.dockerfile, ignore: ${IGNORE} })
console.log($start(image))
const slow = (s) => s < 10 ? "quick" : "slow, the libraries are installed again"
if (!image.trouble) {
  console.log("A change in server.js: " + slow(image.after("server.js")))
  console.log("A change in menu.js: " + slow(image.after("menu.js")))
  console.log("Another library: " + slow(image.after("package.json", "package-lock.json")))
}`,
              expected: `The app starts
A change in server.js: quick
A change in menu.js: quick
Another library: slow, the libraries are installed again`,
              hints: [
                "What changes ten times a day, and what once a week? The second one goes first",
                "You can use COPY twice: once for the list of libraries, and later for everything",
                "COPY the package files, RUN npm ci, COPY the rest with two dots, and then CMD",
              ],
            },
            {
              kind: "sort",
              title: "What's made again",
              question:
                "With the good file, which changes make Docker install the libraries again?",
              code: {
                lang: "docker",
                src: GOOD,
              },
              groups: ["Installs again", "Uses the old layer"],
              items: [
                {
                  text: "You fix the price of soup in menu.js",
                  group: 1,
                  why: "That file only comes in after the libraries",
                },
                {
                  text: "You add a library for sending emails",
                  group: 0,
                  why: "It's written in package.json, and that's copied right before npm",
                },
                {
                  text: "You go to a newer Node in the first line",
                  group: 0,
                  why: "Everything stands on that line, so all of it is made once more",
                },
                {
                  text: "You make the image again on the same computer, without changing anything",
                  group: 1,
                  why: "Every line and every file is still the same",
                },
                {
                  text: "You put a new photo in the project",
                  group: 1,
                  why: "The photo comes in with the second COPY, after the libraries",
                },
              ],
              hint: "Find the line where the change comes in. Does `RUN npm ci` come after it in the file?",
            },
          ],
        },
        {
          slug: "settings-and-secrets",
          title: "Settings and secrets",
          summary: "The image is the same everywhere, the settings aren't",
          blocks: [
            {
              kind: "read",
              title: "A note at the door",
              body: "The same image runs on the test server and on the real one. What differs is handed over when the container starts: which database, which key. These are environment variables. You fill them in where your site is hosted, and your code reads them. A secret never goes in the image, also not with `ENV`, because whoever has the image can read everything in it.",
              code: {
                lang: "js",
                src: `// In your code: read what the server handed over
const key = process.env.PAY_KEY`,
              },
            },
            {
              kind: "write",
              title: "What stays home",
              prompt:
                "`COPY . .` takes your whole folder: also `.env` with your keys, and `node_modules`, with libraries that may only fit your laptop. A file called .dockerignore keeps things out, with one name on each line. Write it, so both stay home and everything else still goes in",
              lang: "docker",
              file: ".dockerignore",
              solution: `.env
node_modules`,
              sim: `const image = $image({ dockerfile: ${JSON.stringify(GOOD)}, ignore: $mine.ignore })
console.log($start(image))
console.log("Your keys are " + (image.had(".env") ? "in the image" : "not in the image"))
console.log("node_modules comes from " + (image.had("node_modules") ? "your laptop" : "npm ci"))
console.log("The photos are " + (image.had("photos") ? "in the image" : "not in the image"))`,
              expected: `The app starts
Your keys are not in the image
node_modules comes from npm ci
The photos are in the image`,
              hints: [
                "It's a list of what Docker shouldn't see. Which two names does the task mention?",
                "Only names, one on each line. No COPY and no quotes",
                "The first line is .env and the second one is node_modules",
              ],
            },
            {
              kind: "quiz",
              title: "One folder deeper",
              question:
                "Your .dockerignore says `.env`. The part of the site that takes orders is in a folder of its own, and there's a second file with keys: `api/.env`. Does that one stay out?",
              options: [
                "Yes, a name counts in every folder, like in .gitignore",
                "No, here a name only counts at the top",
                "Yes, files that start with a dot are never copied",
              ],
              answer: 1,
              why: "It looks like .gitignore, but it isn't the same. Write `**/.env` for every folder. Put `.git` on the list too, because that has every old version of your files in it. And `.env*` also catches names like .env.production",
            },
            {
              kind: "quiz",
              title: "Copied and removed",
              question:
                "Somebody needs a key while the image is made, and cleans up after it. Is the key in the image?",
              code: {
                lang: "docker",
                src: `COPY key.txt .
RUN node get-photos.js
RUN rm key.txt`,
              },
              options: [
                "No, the last line removed it",
                "Yes, it's still in the layer of the first line",
                "Only until the first container starts",
              ],
              answer: 1,
              why: "It's like a password in an old commit. Every line adds a layer, and the ones below stay the way they are, so whoever has the image can open that one. Docker has secrets for this: they're there for one line and never saved. And a key that was in an image has to be replaced",
            },
            {
              kind: "sort",
              title: "Where does it go",
              question: "Where does each of these belong?",
              groups: ["In the image", "A setting", "A secret"],
              items: [
                {
                  text: "The key to charge customers through the payment company",
                  group: 2,
                  why: "Whoever has it can use it, so as few people and places as possible should",
                },
                {
                  text: "The photo on the front page",
                  group: 0,
                  why: "It belongs to this version of the site, and everybody may see it",
                },
                {
                  text: "The address of the database, without a password in it: another one on each server",
                  group: 1,
                  why: "It differs per place, and knowing it doesn't open anything yet",
                },
                {
                  text: "The password that goes with that database",
                  group: 2,
                  why: "It opens the door to every order and every address",
                },
                {
                  text: "How much the logs should say: a little on the real site, a lot while testing",
                  group: 1,
                  why: "Not dangerous at all, but you want to change it without making the site again",
                },
                {
                  text: "The code that works out the price of an order",
                  group: 0,
                  why: "It has to be exactly the one you tested",
                },
              ],
              hint: "First: may everybody see it? Then: is it the same in every place?",
            },
          ],
        },
        {
          slug: "the-line-to-live",
          title: "The line to live",
          summary: "Check, build, ship, and stop at the first problem",
          blocks: [
            {
              kind: "read",
              title: "Three gates",
              body: "You merge into `main`, and a program takes over, like GitHub Actions. First it checks: do the tests pass? Then it makes one image with a number, and puts it in a store for images. The test server gets it from there, then the real one. That's a deploy. When a gate fails, the ones behind it stay shut and the live site keeps running.",
              code: {
                lang: "text",
                src: `merge -> check -> build -> test server -> live
           1 min    2 min     5 min`,
              },
            },
            {
              kind: "quiz",
              title: "Everything's green",
              question:
                "All tests pass, the image is built, and it's live. The whole line is green. What do you know for sure?",
              options: [
                "That the site works for your customers",
                "That there are no mistakes in the new version",
                "That nothing you check for went wrong",
              ],
              answer: 2,
              why: "Green means that no gate found a problem. No gate looked at what nobody thought of: the button that's out of sight on a phone, the payment company that says no. So look at the real site after a deploy. Order something yourself, and watch the errors for a while",
            },
            {
              kind: "sort",
              title: "Who should have caught it",
              question:
                "Something went wrong. Where's the earliest place that could have caught it?",
              groups: ["Tests", "Making the image", "After it's live"],
              items: [
                {
                  text: "Twelve cups get no discount, though ten should be enough",
                  group: 0,
                  why: "It's a sum with a known answer. Nothing has to be packed or started for that",
                },
                {
                  text: "The Dockerfile copies a file that somebody renamed yesterday",
                  group: 1,
                  why: "There's nothing with that name anymore, so the line stops there and no image comes out",
                },
                {
                  text: "With four hundred customers at noon, the database can't keep up",
                  group: 2,
                  why: "Without real people the crowd isn't there. Only watching the numbers shows it",
                },
                {
                  text: "Ordering with an empty cart gives an error, and it should say that the cart is empty",
                  group: 0,
                  why: "You can write down what should happen, and check it in a second",
                },
                {
                  text: "The real server still has last year's key for the payment company",
                  group: 2,
                  why: "That key is only on that server, so nowhere else does it get used",
                },
              ],
              hint: "What does it need to show up: only the code, the making of the image, or the real place with real people?",
            },
            {
              kind: "sort",
              title: "Where did it stop",
              question:
                "The line is red, and this is the last thing it wrote. Which gate was it at?",
              groups: ["Checking", "Making the image", "Starting the app"],
              items: [
                {
                  text: "`FAIL discount for 12 cups: expected 36, received 40`",
                  group: 0,
                  why: "A test compares what came out with what should come out",
                },
                {
                  text: "`COPY failed: menu.js not found`",
                  group: 1,
                  why: "COPY is a line of the Dockerfile, so it was still packing",
                },
                {
                  text: "`Error: Cannot find module './menu.js'`",
                  group: 2,
                  why: "The image was made without a word. Only the running app noticed that a file isn't there",
                },
                {
                  text: "`npm ci: package-lock.json doesn't match package.json`",
                  group: 1,
                  why: "npm installs the libraries while the image is made",
                },
                {
                  text: "`/health gave no answer in 30 seconds`",
                  group: 2,
                  why: "It started, and doesn't answer. Maybe it stopped, or it listens on another port than the server asks",
                },
                {
                  text: "`PAY_KEY is not set`",
                  group: 2,
                  why: "Settings are handed over at the start, so nothing before that can miss them",
                },
              ],
              hint: "Is it about a number that's wrong, about a line of the Dockerfile, or about an app that's running?",
            },
            {
              kind: "quiz",
              title: "Tested, and made again",
              question:
                "On the test server all is well. For the real site, a colleague makes the image once more from the same commit. Is that fine?",
              options: [
                "Yes, the same commit always gives the same image",
                "Yes, and it's even better, because it's fresher",
                "No, that one was never tested",
              ],
              answer: 2,
              why: "The system behind `FROM` can be a newer one by now, and so can anything that's downloaded on the way. Then customers get a version nobody has seen. Make it once, and move that same image from place to place. Only the settings change",
            },
            {
              kind: "essay",
              title: "It was green",
              question:
                "This morning nobody could pay. You put the version from before back, and paying works again. A colleague says: it can't have been our deploy, everything was green. What do you tell them, and what do you want to look at first?",
              points: [
                "Green only means that the things that were checked passed, so the deploy can still be the cause",
                "Look at the live site or its errors, and at what changed in that deploy, such as the code or a setting on the real server",
              ],
              sample:
                "Green means that no test failed and the image could be made. If nobody wrote a test for paying with the real payment company, nothing could turn red. It started right after the deploy, and it was over when we went back, so the deploy is my first suspect. I'd look at the errors on the live site from this morning. Then I'd look at what went out: which commits, and whether a setting or a key on the real server is different from the test server.",
            },
          ],
        },
        {
          slug: "swap-without-a-gap",
          title: "Swap without a gap",
          summary: "The new version starts before the old one stops",
          blocks: [
            {
              kind: "read",
              title: "Two stalls for a minute",
              body: "Close the old version first, and customers stand in front of a shut door. So the new one starts next to it. The server asks: are you ready? That's a health check, often a page like `/health`. After a yes, new visitors go there, and the old one gets a moment to finish. Many places that host sites do this for you. Docker alone doesn't.",
              figure: "two-stalls",
            },
            {
              kind: "order",
              title: "Replace a version without downtime",
              prompt:
                "A new version of the shop goes live while people are ordering. Put the steps in order, so nobody sees an error",
              pieces: [
                { text: "Start the new version next to the old one" },
                {
                  text: "Wait until the new version answers its health check",
                  early:
                    "The new version isn't running yet, so nothing can answer the health check",
                },
                {
                  text: "Send new visitors to the new version",
                  early:
                    "Nobody checked if the new version is ready. Visitors who are sent there now can get an error",
                },
                {
                  text: "Let the old version finish the requests it still has",
                  early:
                    "New visitors still go to the old version, so it keeps getting new requests and is never finished",
                },
                {
                  text: "Stop the old version",
                  early:
                    "The old version was still answering people. Their requests are cut off, and they see an error",
                },
              ],
              start: [4, 2, 0, 3, 1],
              hint: "Ask this for every step: who answers the visitors at this moment, and is that version ready for it?",
              why: "The old version keeps answering until the new one has shown that it's ready. So if the new version never answers its health check, the deploy stops at that step and visitors don't notice anything: they still get the old version",
            },
            {
              kind: "quiz",
              title: "Ready for what",
              question:
                "`/health` always answers yes, as soon as the program runs. The new version can't reach the database. What happens?",
              options: [
                "Customers are sent to a version that can't show them anything",
                "The server notices that the database is missing, and waits until it's back",
                "The old version keeps working, so nothing happens",
              ],
              answer: 0,
              why: "The server only knows what the answer tells it. Before the switch, a good check looks at what the app can't do without, like asking the database one small question. Not too much either: if it also asks the weather service, your site goes down with the weather",
            },
            {
              kind: "sort",
              title: "Both at the same time",
              question:
                "For a minute the old and the new version use the same database. Which changes go well?",
              groups: ["Goes well", "Something breaks"],
              items: [
                {
                  text: "The new version adds a column for a phone number, that may stay empty",
                  group: 0,
                  why: "The old one doesn't know the column and never looks at it",
                },
                {
                  text: "The column `name` is called `full_name` from now on",
                  group: 1,
                  why: "The old one still asks for `name`, and it's not there anymore",
                },
                {
                  text: "The new version allows longer notes for the cook, in a column with room for them",
                  group: 0,
                  why: "The old one shows a long note just as well as a short one",
                },
                {
                  text: "The column with the price is removed, because the new version works it out",
                  group: 1,
                  why: "For another minute somebody is served by a version that reads it",
                },
                {
                  text: "Every order has to have a phone number now, or the database refuses it",
                  group: 1,
                  why: "Orders that come in through the old one don't have it",
                },
              ],
              hint: "Imagine you're the old version, and somebody changed the database behind your back. What do you still need?",
            },
          ],
        },
        {
          slug: "the-way-back",
          title: "The way back",
          summary: "First get the site up again, then find out why",
          blocks: [
            {
              kind: "read",
              title: "The old stall is still there",
              body: "The site is down after your change. You could look for the mistake now, with everybody waiting. Or you first go back: start the image from before, the one that worked. That takes a minute, because it's made already and still in the store. This is a rollback. Now customers can order again, and you can look for the mistake in peace.",
              code: {
                lang: "text",
                src: `10:02  version 41 is live
10:04  customers can't order
10:06  back to version 40
10:07  customers can order again
10:30  found it, and the fix is in version 42`,
              },
            },
            {
              kind: "quiz",
              title: "I see the mistake already",
              question:
                "Two minutes after your deploy the site is down. You think you know which line it is. What do you do?",
              options: [
                "Fix that line of code, merge it, and wait for the deploy",
                "Look for the cause first, so you don't do the wrong thing",
                "Go back to the version from before",
              ],
              answer: 2,
              why: "A fix has to go through every gate again, and that takes minutes, if you're right the first time. The version from before worked ten minutes ago, and your new code is still in Git. Check one thing first: did this deploy change the database or a setting? Then the old version may not fit anymore",
            },
            {
              kind: "quiz",
              title: "What doesn't come back",
              question:
                "The new version removed the old addresses from the database, and it shouldn't have. You go back to the version from before. What's fixed?",
              options: [
                "Only the program. The addresses are still gone",
                "Everything, because the old version had the addresses",
                "Nothing, a rollback is only for the test server",
              ],
              answer: 0,
              why: "An image has the program in it, not the data. Going back brings the old code, and it finds the database the way it is now. For the data you need a backup. So never remove something in the same deploy that stops using it. Wait until you're sure you won't go back",
            },
            {
              kind: "quiz",
              title: "Back again",
              question:
                "You went back to version 40, and all is well. In the afternoon a colleague deploys something small, and the site is down in the same way as this morning. Why?",
              options: [
                "Their change happens to have the same mistake in it",
                "The bad commit is still on `main`",
                "Version 40 was broken too, and nobody noticed it before",
              ],
              answer: 1,
              why: "A rollback changes what runs, not what's in Git. The next image is made from `main`, with this morning's mistake still in it. So after going back there's a second job: `git revert` makes a commit that undoes the bad one. Push that before anybody else merges something",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The failed deploy",
          summary: "Find out what went wrong and plan the way back",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Ten to twelve",
              body: "The lunch place opens its orders at noon. At ten to twelve you merged two things: a new page with photos, and a cleanup of the Dockerfile. The line stopped with a red cross. The owner calls: is the site down? You also see that somebody committed `.env` weeks ago, with the key for payments in it. You have ten minutes.",
            },
            {
              kind: "quiz",
              title: "Is the site down",
              question:
                "There's no test server here, so this is from the real one. What do you tell the owner?",
              code: {
                lang: "text",
                src: `11:50:02  version 58: starting
11:50:03  version 58: Error: Cannot find module './menu.js'
11:50:03  version 58: stopped
11:50:33  version 58: /health gave no answer, giving up
11:50:33  version 57: still serving visitors`,
              },
              options: [
                "The site is down, and it'll take a while to repair",
                "The site works, only the new page isn't there yet",
                "The new page is live, but the menu is missing from it",
              ],
              answer: 1,
              why: "Version 58 stopped before anybody was sent to it. Version 57 never went away, so nobody noticed. You can read the error without a rush",
            },
            {
              kind: "write",
              title: "The cleanup",
              prompt:
                "The error is about menu.js, because the cleanup copies only server.js. Write this part again, so the site starts with all of its files, photos too, and a change in the code still doesn't install the libraries again",
              lang: "docker",
              file: "Dockerfile",
              before: START,
              after: `CMD ["node", "server.js"]`,
              solution: `COPY package*.json ./
RUN npm ci
COPY . .`,
              sim: `const image = $image({ dockerfile: $mine.dockerfile, ignore: ${IGNORE} })
console.log($start(image))
console.log("The photos are " + (image.had("photos") ? "in the image" : "not in the image"))
if (!image.trouble)
  console.log("A change in menu.js: " + (image.after("menu.js") < 10 ? "quick" : "slow, the libraries are installed again"))`,
              expected: `The app starts
The photos are in the image
A change in menu.js: quick`,
              hints: [
                "Two things have to be in the image: the libraries, and all of your own files",
                "What changes the least goes first",
                "COPY the package files, RUN npm ci, and then COPY everything",
              ],
            },
            {
              kind: "write",
              title: "The key for payments",
              prompt:
                "`COPY . .` takes `.env` along too, and `node_modules` from your laptop. Write the .dockerignore, so neither of them ends up in the image. All the other files have to go in",
              lang: "docker",
              file: ".dockerignore",
              solution: `.env
node_modules`,
              sim: `const image = $image({ dockerfile: ${JSON.stringify(GOOD)}, ignore: $mine.ignore })
console.log($start(image))
console.log("The key is " + (image.had(".env") ? "in the image" : "not in the image"))
console.log("node_modules comes from " + (image.had("node_modules") ? "your laptop" : "npm ci"))
console.log("The photos are " + (image.had("photos") ? "in the image" : "not in the image"))`,
              expected: `The app starts
The key is not in the image
node_modules comes from npm ci
The photos are in the image`,
              hints: [
                "It's a list of names",
                "One name on each line, like in .gitignore",
                ".env on one line, node_modules on the next",
              ],
            },
            {
              kind: "quiz",
              title: "Is the key safe now",
              question:
                "Version 59 has no `.env` in it. The versions from 50 on do, and they're all in the store for images. What about the key?",
              options: [
                "It's fine, because nobody runs those versions anymore",
                "It has to be replaced, and the old one switched off",
                "Remove `.env` from the project too, and then it's safe",
              ],
              answer: 1,
              why: "Whoever can get one of those images can read the key, and it's in the history of Git as well. So ask for a new one first, and clean up after that. The new key goes where the site is hosted, as an environment variable, and never in the project",
            },
            {
              kind: "essay",
              title: "Five past one",
              question:
                "Version 59 goes live at one. Five minutes later nobody can pay with a card anymore. The owner wants to know what you're doing now, and how you make sure that it isn't back tomorrow. Write your answer, and say which version you go to.",
              points: [
                "First go back to version 57, the last one that worked, and only then look for the cause",
                "Undo or fix it in Git as well, because the next deploy is made from main and would bring the mistake back",
              ],
              sample:
                "First I go back to version 57, the last one where paying worked. Version 58 never ran. It's still there, so that takes about a minute. I try to pay with a card myself to be sure, and I ask everybody to wait with merging. Then I look for the cause, without a line of hungry customers. As soon as I know which commit it was, I revert it on main, because otherwise the next deploy brings the same mistake back. And I add a test for paying, so next time it stops before it's live.",
            },
          ],
        },
      ],
    },
  ],
})
