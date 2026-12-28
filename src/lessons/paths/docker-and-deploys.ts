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
  summary:
    "Pack a website in an image, put it live and go back when something breaks",
  levels: [
    {
      id: "basic",
      goal: "pack an app in an image, find out where a deploy went wrong and get a broken site working again",
      needs: "How the web works Basic, Git Basic",
      lessons: [
        {
          slug: "works-on-my-machine",
          title: "Pack an app with everything it needs",
          summary:
            "Why an app works on your laptop and not on a server, and how a container helps",
          blocks: [
            {
              kind: "read",
              title: "An image holds the app and everything it needs",
              body: "An app needs more than your code. It also needs Node, the program that runs JavaScript on a server, and the libraries you use. On your laptop those are installed. On a server one can be missing, or have another version, and then the app breaks.\n\nWith Docker you pack the app and everything it needs in an image, a package of files. A container is a program that runs from an image. It runs the same way on every server with the same kind of processor.\n\nIn the drawing, the recipe is your code, and the kitchen is what it needs. With only the recipe, the cake burns at the market. The box with the whole kitchen is the image, and with that the cake is fine.",
              figure: "kitchen-box",
            },
            {
              kind: "quiz",
              title: "Why the app only works on your laptop",
              question:
                "On your laptop everything works. On the server the app stops with `sharp is not installed`. That's a library, and you didn't know that your app uses it. What happened?",
              options: [
                "The server is too slow, and it stopped waiting for the library",
                "You installed it on your laptop once, and it was never installed on the server",
                "There's a mistake in your code that only shows up on a server",
              ],
              answer: 1,
              why: "A laptop gets more and more programs and libraries over the years. Your app used one of them, and nobody wrote that down. In an image there's only what you put in. So when something is missing, the container already stops on your own laptop, and you can fix it before your customers see it",
            },
            {
              kind: "sort",
              title: "What belongs in the image",
              question:
                "You make an image of your app. What should be in it, and what should the container get from outside?",
              groups: ["In the image", "From outside"],
              items: [
                {
                  text: "The code of your app",
                  group: 0,
                  why: "Without the code there's nothing to run, and it's the same on every server",
                },
                {
                  text: "The orders your customers made yesterday",
                  group: 1,
                  why: "New orders come in all the time, and an image doesn't change after you've made it",
                },
                {
                  text: "Node, in the version you tested with",
                  group: 0,
                  why: "Another version can behave differently, so bring the one you know works",
                },
                {
                  text: "The password of the database",
                  group: 1,
                  why: "Whoever gets the image could read the password, and the test server needs another one",
                },
                {
                  text: "The libraries your code uses",
                  group: 0,
                  why: "Your code doesn't run without them, and they should be the versions you tested",
                },
                {
                  text: "Whether this is the test server or the real one",
                  group: 1,
                  why: "The same image should run on both servers, so only the server can tell which one it is",
                },
              ],
              hint: "Is it the same on every server, and may everybody see it?",
            },
            {
              kind: "quiz",
              title: "Why a container starts so fast",
              question:
                "A virtual machine is a whole computer, imitated by a program. It often needs a minute to start, and a container less than a second. Why?",
              options: [
                "A container is a smaller virtual machine, with less memory and a smaller disk",
                "A container doesn't start an operating system, only a program next to the others",
                "A container is always running already, and only has to wake up",
              ],
              answer: 1,
              why: "A virtual machine has its own operating system, and that has to start first. A container is a normal program, kept apart from the other programs. All containers on a server share the core of the server's own operating system, which is running already. That's why dozens of them fit on one server. It's also why they're less strictly separated than virtual machines",
            },
            {
              kind: "quiz",
              title: "Why the uploaded photos are gone",
              question:
                "Customers can upload photos, and your app saves them in a folder in its container. You put a new version of the app live, and all the photos are gone. Why?",
              options: [
                "The new version runs in a new container, and the old one was removed",
                "There's a mistake in the new version that deletes photos",
                "The photos are in the old image, so you have to start that one again",
              ],
              answer: 0,
              why: "What a container writes is kept in that container, and it's gone when the container is removed. The image doesn't change, so the photos aren't in there either. Putting a new version live is called a deploy, and every deploy makes a new container. So keep things that have to stay outside: in a database, in file storage, or in a folder of the server that you connect to the container",
            },
          ],
        },
        {
          slug: "the-recipe",
          title: "Write a Dockerfile",
          summary: "Say line by line how Docker makes your image",
          blocks: [
            {
              kind: "read",
              title: "A Dockerfile has the steps to make an image",
              body: "A Dockerfile is a text file that says how to make an image. Docker goes through it from top to bottom.\n\n`FROM` says what you start with, here a system that already has Node. `WORKDIR` is the folder in the image where the next lines work. `COPY . .` copies files into the image: the first dot is your whole project, and the second is the folder from `WORKDIR`.\n\n`CMD` says which program runs when a container starts. Every word gets its own quotes, so here it's `node` with the file `server.js`. `RUN` isn't in this example. It runs a command while the image is being made, and what it adds stays in the image. So `RUN mkdir photos` adds a folder.",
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
              title: "Install the libraries in the image",
              prompt:
                "Your site uses libraries now, which is code that others wrote. They're listed in package.json. On your laptop you install them with `npm ci`. The image doesn't have them yet, so the app stops right after it starts. Add the line that's missing",
              lang: "docker",
              file: "Dockerfile",
              before: `${START}
COPY . .`,
              after: `CMD ["node", "server.js"]`,
              solution: "RUN npm ci",
              sim: starts,
              expected: "The app starts",
              hints: [
                "The libraries have to be installed while the image is being made, so they're there when a container starts",
                "Which word from the reading step runs a command while the image is being made?",
                "Write RUN, and after it the same command you type on your laptop",
              ],
            },
            {
              kind: "quiz",
              title: "Start the app with RUN",
              question:
                "Somebody writes `RUN node server.js` in the Dockerfile, instead of the line with `CMD`. The program server.js keeps running and waits for visitors. What happens?",
              options: [
                "The same as with `CMD`, because both words start a program",
                "The app starts faster, because it's already running in the image",
                "Docker never finishes making the image",
              ],
              answer: 2,
              why: "With `RUN`, Docker waits until the command is done before it goes on. But server.js never stops by itself, so Docker stays on that line. An image only has files in it, so a running program can't be saved in there. `CMD` runs nothing yet: it only says what has to start later, in the container",
            },
            {
              kind: "write",
              title: "Finish a Dockerfile yourself",
              prompt:
                "Write the rest of the file. The project has package.json, package-lock.json, server.js and menu.js, and the app needs its libraries. When a container starts, it has to run server.js with Node",
              lang: "docker",
              file: "Dockerfile",
              before: START,
              solution: `COPY . .
RUN npm ci
CMD ["node", "server.js"]`,
              sim: starts,
              expected: "The app starts",
              hints: [
                "Three things have to happen: copy the files, install the libraries, and say which program starts",
                "npm reads in package.json what it has to install. So what has to be in the image before that?",
                "Write COPY with two dots, then RUN npm ci, and then the line with CMD from the reading step",
              ],
            },
          ],
        },
        {
          slug: "layers",
          title: "Make images faster with layers",
          summary:
            "Put the lines in an order where little has to be made again",
          blocks: [
            {
              kind: "read",
              title: "Every line of a Dockerfile makes a layer",
              body: "An image is made of layers. Each line of the Dockerfile adds one, on top of the layer from the line before. Docker keeps them for the next time. When you make the image again, and a line and the files it copies are still the same, Docker uses the old layer. That takes almost no time.\n\nBut when a layer changed, that one and all the layers on top of it are made again. So the order of the lines decides how long you wait.\n\nIn the drawing, the cake is the image. At first the code is under the libraries, so a change in the code means installing the libraries again. Later the code is on top, and only that layer is made again.",
              figure: "cake-layers",
            },
            {
              kind: "quiz",
              title: "Change a file the app never uses",
              question:
                "You fix a typo in README.md, a file with notes for colleagues that the app never opens. Then you make the image again. Installing the libraries takes a minute. How long do you wait?",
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
                "No time at all, because Docker knows it's only a note",
                "More than a minute",
              ],
              answer: 2,
              why: "`COPY . .` copies every file, so README.md too. That file changed, so Docker makes this layer again, and also everything on top of it. The next line is `RUN npm ci`, and that takes a minute. Docker only looks if one of the copied files changed. It doesn't know which of them npm or the app really needs",
            },
            {
              kind: "write",
              title: "Don't install the libraries for every change",
              prompt:
                "Write the rest of the file, so the app starts, and a change in server.js or menu.js doesn't install the libraries again. A new library still has to be installed. npm only needs the two files that start with `package`, and `COPY package*.json ./` copies only those, because the star stands for any text",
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
                "What changes many times a day, and what maybe once a week? The one that changes less often comes first",
                "You can use COPY twice: first for the list of libraries, and later for all the files",
                "Write the COPY for the package files, then RUN npm ci, then COPY with two dots, and then CMD",
              ],
            },
            {
              kind: "sort",
              title: "Which changes install the libraries again",
              question:
                "This is the Dockerfile from the last exercise. After which changes does Docker install the libraries again?",
              code: {
                lang: "docker",
                src: GOOD,
              },
              groups: ["Installs again", "Uses the old layer"],
              items: [
                {
                  text: "You fix the price of soup in menu.js",
                  group: 1,
                  why: "menu.js is only copied after the libraries are installed, so their layer stays",
                },
                {
                  text: "You add a library for sending emails",
                  group: 0,
                  why: "The new library is written in package.json, and that file is copied right before npm runs",
                },
                {
                  text: "You change the first line to a newer version of Node",
                  group: 0,
                  why: "All the other layers are on top of this one, so everything is made once more",
                },
                {
                  text: "You make the image again on the same computer, without changing anything",
                  group: 1,
                  why: "Every line and every copied file is still the same",
                },
                {
                  text: "You put a new photo in the project",
                  group: 1,
                  why: "The photo is only copied by the second COPY, and that comes after the libraries",
                },
              ],
              hint: "Find the first line that the change touches. Does `RUN npm ci` come after that line?",
            },
          ],
        },
        {
          slug: "settings-and-secrets",
          title: "Keep settings and secrets out of the image",
          summary: "Give them to the container when it starts",
          blocks: [
            {
              kind: "read",
              title: "Environment variables give a container its settings",
              body: "The same image runs on the test server and on the real one, but some values differ. The test server uses another database, for example, and another key for payments. The container gets those values when it starts, as environment variables. That's a value with a name, kept outside your code. You fill them in where your site is hosted.\n\nA secret, like a key or a password, never goes in the image. Writing it in the Dockerfile with `ENV` is wrong too, because that saves the value in the image, and whoever has the image can read everything in it.\n\nIn the code, `process.env` holds all environment variables in Node, and `PAY_KEY` is the name of one.",
              code: {
                lang: "js",
                src: `// In your code: read what the server handed over
const key = process.env.PAY_KEY`,
              },
            },
            {
              kind: "write",
              title: "Leave files out of the image",
              prompt:
                "`COPY . .` copies your whole folder. That includes `.env`, a file with your keys, and `node_modules`, with libraries that may only work on your laptop. Docker leaves out everything that's listed in a file called .dockerignore, with one name on each line. Write that file, so these two stay out of the image and everything else still goes in",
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
                "The file is a list of what Docker should leave out. Which two names does the task mention?",
                "Write only the names, one on each line, without COPY and without quotes",
                "The first line is .env and the second one is node_modules",
              ],
            },
            {
              kind: "quiz",
              title: "What .dockerignore does with folders",
              question:
                "Your .dockerignore has the line `.env`. The part of your site that takes orders is in the folder `api`, and that has its own file with keys: `api/.env`. Does that file stay out of the image too?",
              options: [
                "Yes, a name counts in every folder, like in .gitignore",
                "No, a name only counts in the top folder of the project",
                "Yes, files that start with a dot are never copied",
              ],
              answer: 1,
              why: "In .gitignore a name like `.env` counts in every folder, but in .dockerignore it only counts at the top. To leave the file out everywhere, write `**/.env`, where the two stars stand for any folder. There's more that belongs on the list: `.git`, because it has every old version of your files, and `.env*`, which also covers names like .env.production",
            },
            {
              kind: "quiz",
              title: "Copy a key and remove it again",
              question:
                "Somebody needs a key while the image is being made, to download photos. `RUN rm` deletes the file again after that. Is the key in the finished image?",
              code: {
                lang: "docker",
                src: `COPY key.txt .
RUN node get-photos.js
RUN rm key.txt`,
              },
              options: [
                "No, because the last line removed it",
                "Yes, it's still in the layer from the first line",
                "Yes, but only until the first container starts",
              ],
              answer: 1,
              why: "Every line adds a layer, and the layers below don't change. So the last line only hides the file, and whoever has the image can still open the first layer. It's like a password in an old commit. Docker has build secrets for this: a key that's only there during one line, and never saved. And if a key was in an image that others can get, replace it",
            },
            {
              kind: "sort",
              title: "Image, setting or secret",
              question: "Where does each of these belong?",
              groups: ["In the image", "A setting", "A secret"],
              items: [
                {
                  text: "The key to charge customers through the payment company",
                  group: 2,
                  why: "Whoever has this key can use it, so as few people and places as possible should have it",
                },
                {
                  text: "The photo on the front page",
                  group: 0,
                  why: "It belongs to this version of the site, and everybody may see it",
                },
                {
                  text: "The address of the database, without a password in it, and different on each server",
                  group: 1,
                  why: "It's different on each server, and with only the address nobody gets in",
                },
                {
                  text: "The password that goes with that database",
                  group: 2,
                  why: "With it, somebody can read every order and every customer's address",
                },
                {
                  text: "How much the logs should say: little on the real site, a lot while testing",
                  group: 1,
                  why: "It isn't dangerous when others see it, but you want to change it without making everything again",
                },
                {
                  text: "The code that works out the price of an order",
                  group: 0,
                  why: "It has to be exactly the code you tested, on every server",
                },
              ],
              hint: "First ask if everybody may see it. If so, ask if it's the same on every server",
            },
          ],
        },
        {
          slug: "the-line-to-live",
          title: "From a merge to the live site",
          summary: "Follow a deploy, and see which step stopped it",
          blocks: [
            {
              kind: "read",
              title: "A pipeline deploys your site step by step",
              body: "After you merge into `main`, a program like GitHub Actions can do the whole deploy for you. It goes through fixed steps, and that's called a pipeline.\n\nFirst it checks the code, for example by running the tests. Then it makes one image, gives it a number and saves it in a registry, a store for images. The test server gets the image from there. When it works on that server, the real server gets the same image, and the new version is live.\n\nIf a step fails, the pipeline stops there. The steps after it don't run, so the live site keeps running the old version. The code shows the order, with how long each step before live takes.",
              code: {
                lang: "text",
                src: `merge -> check -> build -> test server -> live
           1 min    2 min     5 min`,
              },
            },
            {
              kind: "quiz",
              title: "What a green pipeline tells you",
              question:
                "All tests pass, the image is made, and the new version is live. Every step of the pipeline is green. What do you know for sure?",
              options: [
                "The site works for your customers",
                "There are no mistakes in the new version",
                "Everything the pipeline checks went well",
              ],
              answer: 2,
              why: "A step is only green because it found no problem in what it checks. It says nothing about things nobody wrote a check for, like a button that's off the screen on a phone, or a payment company that refuses your key. So look at the real site after a deploy: order something yourself, and watch the errors for a while",
            },
            {
              kind: "sort",
              title: "Where a mistake shows up first",
              question:
                "Each of these went wrong. What's the earliest moment when you could have found out?",
              groups: ["Tests", "Making the image", "After it's live"],
              items: [
                {
                  text: "Twelve cups get no discount, though ten should be enough for one",
                  group: 0,
                  why: "It's a sum with a known answer, so you can check it with only the code",
                },
                {
                  text: "The Dockerfile copies a file that somebody renamed yesterday",
                  group: 1,
                  why: "Docker can't find a file with the old name, so it stops at that line of the Dockerfile",
                },
                {
                  text: "At noon there are four hundred customers, and the database can't keep up",
                  group: 2,
                  why: "You need real visitors, and that many at once, to see this. Watching the numbers of the site shows it",
                },
                {
                  text: "Ordering with an empty cart gives an error, but it should say that the cart is empty",
                  group: 0,
                  why: "You know what should happen here, so you can write that down and check it with only the code",
                },
                {
                  text: "The real server still has last year's key for the payment company",
                  group: 2,
                  why: "Only that server uses this key, so no step before it can see that the key is old",
                },
              ],
              hint: "What do you need to see this problem: only the code, the Dockerfile, or the real server with real visitors?",
            },
            {
              kind: "sort",
              title: "Find the step that failed",
              question:
                "A pipeline failed, and this is the last line it printed. Which step was it at?",
              groups: ["Checking", "Making the image", "Starting the app"],
              items: [
                {
                  text: "`FAIL discount for 12 cups: expected 36, received 40`",
                  group: 0,
                  why: "A test expected 36 and got 40, and tests run on the code before anything is packed",
                },
                {
                  text: "`COPY failed: menu.js not found`",
                  group: 1,
                  why: "COPY is a line of the Dockerfile, so Docker was still copying files",
                },
                {
                  text: "`Error: Cannot find module './menu.js'`",
                  group: 2,
                  why: "Node says this when it runs the code and a file isn't there. Docker didn't notice that it wasn't copied",
                },
                {
                  text: "`npm ci: package-lock.json doesn't match package.json`",
                  group: 1,
                  why: "npm ci is in the Dockerfile, so it runs before there's a finished package to start",
                },
                {
                  text: "`/health gave no answer in 30 seconds`",
                  group: 2,
                  why: "The server asked the new version for an answer. Maybe the program stopped, or it listens on another port than the server asks",
                },
                {
                  text: "`PAY_KEY is not set`",
                  group: 2,
                  why: "A container only gets its environment variables when it starts, so nothing before that can miss them",
                },
              ],
              hint: "Is the message about a wrong result, about a line of the Dockerfile, or from a program that's running?",
            },
            {
              kind: "quiz",
              title: "Make a second image for the real site",
              question:
                "Everything works on the test server. For the real site, a colleague makes the image again, from the same commit. Is that a good idea?",
              options: [
                "Yes, because the same commit always gives the same image",
                "Yes, because a newer image is safer",
                "No, because nobody has tested the second image",
              ],
              answer: 2,
              why: "The commit is the same, but the rest can change between the two times. The system from `FROM` may have a newer version, and so may anything else that's downloaded. Then customers get a version nobody has tried. So make the image once, and use that same image on every server. Only the environment variables differ",
            },
            {
              kind: "essay",
              title: "Answer a colleague who trusts the green pipeline",
              question:
                "This morning nobody could pay. You put the version from before back, and paying works again. A colleague says: it can't have been our deploy, because every step was green. What do you tell them, and what do you want to look at first?",
              points: [
                "Green only means that the things that were checked passed, so the deploy can still be the cause",
                "Look at the live site or its errors, and at what changed in that deploy, such as the code or a setting on the real server",
              ],
              sample:
                "Green means that no test failed and that the image could be made. If nobody wrote a test for paying with the real payment company, no step could fail on it. The problem started right after the deploy, and it was over when we went back, so the deploy is the most likely cause. I'd look at the errors on the live site from this morning first. Then I'd look at what changed: which commits went live, and whether a setting or a key on the real server is different from the test server.",
            },
          ],
        },
        {
          slug: "swap-without-a-gap",
          title: "Replace a version while the site stays up",
          summary:
            "Start the new version first, and stop the old one after that",
          blocks: [
            {
              kind: "read",
              title: "The old and the new version run side by side",
              body: "If you stop the old version before the new one runs, nobody can use the site in between. So the new version starts while the old one still runs.\n\nThen the server asks the new version if it's ready. That's a health check, often a page like `/health` that has to give a good answer. After that, new visitors go to the new version. The old one finishes what it's still working on, and stops.\n\nIn the drawing, stall 1 is the old version and stall 2 the new one. The shutter of stall 2 only opens after the health check. Many companies that host sites do all of this for you. Docker alone doesn't.",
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
              title: "A health check that always says yes",
              question:
                "As soon as the program runs, `/health` answers that it's ready, and it checks nothing else. The new version can't reach the database. What happens in the deploy?",
              options: [
                "Customers are sent to a version that can't show them the menu",
                "The server notices that the database is missing, and waits for it",
                "The old version keeps running, so customers notice nothing",
              ],
              answer: 0,
              why: "The server only knows what `/health` tells it, and that said yes. A better check also tries what the app can't work without, for example one small question to the database. But don't check too much. If it also asks a weather service, and that service is down, your own site counts as broken too",
            },
            {
              kind: "sort",
              title: "Which database changes are safe",
              question:
                "During a deploy, the old and the new version use the same database for a minute. After which changes do both versions still work?",
              groups: ["Both still work", "One breaks"],
              items: [
                {
                  text: "The new version adds a column for a phone number, and it may stay empty",
                  group: 0,
                  why: "The old version doesn't use this column, and its orders may leave it empty",
                },
                {
                  text: "The new version gives the column `name` another name: `full_name`",
                  group: 1,
                  why: "The old version still asks for `name`, and that column isn't there anymore",
                },
                {
                  text: "The new version allows longer notes for the cook, and the column already has room for them",
                  group: 0,
                  why: "The database doesn't change, and the old version can show a long note just like a short one",
                },
                {
                  text: "The column with the price is removed, because the new version works out the price itself",
                  group: 1,
                  why: "The old version still reads this column, and it serves visitors for another minute",
                },
                {
                  text: "From now on the database refuses every order without a phone number",
                  group: 1,
                  why: "The old version doesn't ask for a phone number, so the orders it takes are refused",
                },
              ],
              hint: "Think of the old version, which doesn't know about the change. Is everything it reads and writes still allowed?",
            },
          ],
        },
        {
          slug: "the-way-back",
          title: "Go back to the version that worked",
          summary:
            "Get the site working first, and look for the cause after that",
          blocks: [
            {
              kind: "read",
              title: "A rollback starts the old image again",
              body: "After your deploy the site doesn't work anymore. You could look for the mistake right away, but customers have to wait until you've found it. It's faster to go back first: you start the image from before, the one that worked. That's called a rollback. It takes about a minute, because that image is still in the registry and doesn't have to be made again.\n\nThe log below shows how that goes. At 10:04 customers can't order, and at 10:07 they can again, so that's 3 minutes. The mistake was only found at 10:30. Without the rollback, customers would have waited at least 26 minutes.",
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
              title: "What to do first when the site is down",
              question:
                "Two minutes after your deploy the site is down. You think you know which line of code is wrong. What do you do first?",
              options: [
                "Fix that line, merge it, and wait for the deploy",
                "Find out the exact cause, so you don't make it worse",
                "Go back to the version from before",
              ],
              answer: 2,
              why: "A fix has to go through the whole pipeline again. That takes minutes, and only helps if you're right about the line. The version from before worked just now, and your new code is still in Git. Check one thing first: did this deploy also change the database or a setting? Then the old version may not work with it anymore",
            },
            {
              kind: "quiz",
              title: "What a rollback doesn't bring back",
              question:
                "The new version deleted the old addresses from the database by mistake. You go back to the version from before. What's working again?",
              options: [
                "Only the program, because the addresses are still gone",
                "Everything, because the old version still had the addresses",
                "Nothing, because a rollback only works on a test server",
              ],
              answer: 0,
              why: "An image has the program in it, and the data is in the database. So a rollback starts the old code, but the database stays the way it is now. To get the addresses back, you need a backup. That's why you don't delete data in the same deploy that stops using it. Wait until you're sure you won't go back to the old version",
            },
            {
              kind: "quiz",
              title: "Why the same mistake comes back",
              question:
                "In the morning you went back to version 40, and the site works. In the afternoon a colleague deploys a small change, and the site is down in the same way as in the morning. Why?",
              options: [
                "Your colleague's change happens to have the same mistake",
                "The commit with the mistake is still on `main`",
                "Version 40 was broken too, but nobody had noticed",
              ],
              answer: 1,
              why: "A rollback changes which image runs, and it changes nothing in Git. Your colleague's image was made from `main`, and this morning's mistake was still in there. So after a rollback you also have to undo the commit, for example with `git revert`, and push that before anybody else merges something",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "Repair a failed deploy",
          summary:
            "Find out what went wrong, fix the image and plan a rollback",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "A deploy failed ten minutes before noon",
              body: "A lunch place takes orders on its site from noon. At ten to twelve you merged two changes: a new page with photos, and a shorter Dockerfile. The pipeline failed. The owner calls and wants to know if the site is down.\n\nYou also see that somebody committed the file `.env` weeks ago, with the key for payments in it.\n\nIn this checkpoint you find out what customers see now, repair the Dockerfile, and make sure the key doesn't go in the image. At the end, another deploy goes wrong, and you write down what you do.",
            },
            {
              kind: "quiz",
              title: "Tell the owner if the site is down",
              question:
                "There's no test server here, so this log is from the real server. What do you tell the owner?",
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
                "The site works, but the new page isn't on it yet",
                "The new page is live, but the menu is missing",
              ],
              answer: 1,
              why: "Version 58 stopped with an error, so it never answered the health check, and no visitor was sent to it. The last line says that version 57 is still serving visitors. So customers can order at noon, and you can read the error without a rush",
            },
            {
              kind: "write",
              title: "Repair the Dockerfile",
              prompt:
                "The app can't find menu.js, because the shorter Dockerfile only copies server.js. Write this part again. The app has to start with all of its files in the image, the photos too, and a change in the code shouldn't install the libraries again",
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
                "Put what changes least often first, so its layer can be used again",
                "COPY the package files, then RUN npm ci, and then COPY everything",
              ],
            },
            {
              kind: "write",
              title: "Leave the payment key out of the image",
              prompt:
                "`COPY . .` also copies `.env` with the key, and `node_modules` from your laptop. Write the file .dockerignore, so those two don't end up in the image. All the other files have to go in",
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
                "The file is a list of names that Docker leaves out",
                "Write one name on each line, like in .gitignore",
                "Write .env on one line and node_modules on the next",
              ],
            },
            {
              kind: "quiz",
              title: "What to do with the old key",
              question:
                "Version 59 doesn't have `.env` in it anymore. Versions 50 to 58 do, and those images are all still in the registry. What about the key?",
              options: [
                "You can keep using it, because nobody runs those versions anymore",
                "You need a new key, and the old one has to be switched off",
                "It's safe as soon as you remove `.env` from the project too",
              ],
              answer: 1,
              why: "Whoever can get one of the old images can read the key in it, and it's in the history of Git too. Deleting the file now doesn't change that. So ask for a new key first and switch the old one off, and clean up after that. The new key goes where the site is hosted, as an environment variable, and never in the project",
            },
            {
              kind: "essay",
              title: "Explain your plan to the owner",
              question:
                "Version 59 goes live at one. Five minutes later nobody can pay with a card anymore. The owner wants to know what you're doing now, and how you make sure the problem doesn't come back tomorrow. Write your answer, and say which version you go back to.",
              points: [
                "First go back to version 57, the last one that worked, and only then look for the cause",
                "Undo or fix it in Git as well, because the next deploy is made from main and would bring the mistake back",
              ],
              sample:
                "First I go back to version 57, the last one where paying worked. Version 58 never served anybody, because it stopped with an error. The image of 57 is still there, so that takes about a minute. I try to pay with a card myself to be sure, and I ask everybody to wait with merging. Then I look for the cause, while customers can order again. As soon as I know which commit it was, I revert it on main, because otherwise the next deploy brings the same mistake back. And I add a test for paying, so next time the pipeline stops before it's live.",
            },
          ],
        },
      ],
    },
  ],
})
