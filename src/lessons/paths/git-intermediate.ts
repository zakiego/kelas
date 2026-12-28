import { defineLevel } from "../types"

// The café of Git Basic, with Budi working on it too. There's a copy on a server, one on
// his laptop and one on yours.

const SERVER = "https://git.example/cafe.git"
const MENU = `echo "tea 5" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 6" >> menu.txt
echo "water 2" >> menu.txt`
const TEAM = `git init --bare ${SERVER}
git clone ${SERVER} budi
cd budi
git config user.name Budi
git config user.email budi@kelas.example
${MENU}
git add .
git commit -m "Add the menu"
echo "open 8 to 5" > hours.txt
git add .
git commit -m "Add the opening hours"
git push
cd ..
git clone ${SERVER} cafe
cd cafe`
// What Budi does on his own laptop, before it's your turn again.
const budi = (what: string) => `cd ../budi
${what}
cd ../cafe`
const BUDI_ADDRESS = budi(`echo "Jalan Melati 12" > address.txt
git add .
git commit -m "Add the address"
git push`)
const MY_HOURS = `echo "open 9 to 5" > hours.txt
git commit -am "Open an hour later"`

const BRANCH = `${TEAM}
git switch -c summer-hours
echo "open 7 to 7" > hours.txt
git commit -am "Longer hours in summer"`
const REVIEWED = `${BRANCH}
git push -u origin summer-hours`

// A bad idea on the server, with something good on top of it. Budi has both.
const HALF_PRICE = `${TEAM}
${budi(`echo "tea 2" > menu.txt
echo "coffee 4" >> menu.txt
echo "juice 3" >> menu.txt
echo "water 1" >> menu.txt
git commit -am "Everything half price"
echo "Jalan Melati 12" > address.txt
git add .
git commit -m "Add the address"
git push`)}
git pull`

const CAKES = `${TEAM}
git switch -c cakes
echo "carrot cake 4" > cakes.txt
git add .
git commit -m "Add a page about cakes"
echo "apple pie 5" >> cakes.txt
git commit -am "Add apple pie"
git switch main
${MY_HOURS}
git switch cakes`

const AMENDED = `${REVIEWED}
echo "open 7 to 8" > hours.txt
git commit -a --amend -m "Even longer hours in summer"`

// The checkpoint, one step after the other.
const SATURDAY = `${TEAM}
${budi(`echo "tea 50" > menu.txt
echo "coffee 80" >> menu.txt
echo "juice 60" >> menu.txt
echo "water 20" >> menu.txt
git commit -am "New prices for the summer"
echo "Terrace is open" > terrace.txt
git add .
git commit -m "Add the terrace"
echo "Jalan Melati 12" > address.txt
git add .
git commit -m "Add the address"
git push
echo "We're looking for a cook" > jobs.txt
git add .
git commit -m "Start a page about jobs"`)}
git pull`

export const intermediate = defineLevel({
  id: "intermediate",
  goal: "work with a team in Git, undo a release and rescue lost work",
  needs: "Git Basic",
  lessons: [
    {
      slug: "another-copy",
      title: "Another copy",
      summary:
        "The server only knows what you push, and you only what you fetch",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "Two shelves",
          body: "In a team everybody has a copy of the project with its whole history, and there's one on a server. Git calls that one `origin`. The copies don't hear from each other by themselves. `git push` brings your commits to the server. `git fetch` gets what's new there. And `origin/main` is your note about where the server was when you last looked.",
          figure: "two-shelves",
          setup: `${TEAM}
${BUDI_ADDRESS}`,
          code: {
            lang: "git",
            run: true,
            src: `git fetch
git status`,
          },
        },
        {
          kind: "write",
          title: "Budi can't see it",
          prompt:
            "You changed the opening hours and made a commit. Budi looks on the server and still finds the old ones. Get your commit there",
          lang: "git",
          setup: `${TEAM}
${MY_HOURS}`,
          see: ["graph", "server"],
          solution: "git push",
          goal: [
            {
              say: "The server doesn't have your new hours yet",
              ok: (repo) =>
                /9 to 5/.test(repo.server.at("main")?.files["hours.txt"] ?? ""),
            },
            {
              say: "The hours are on the server, but not in the commit you had already",
              ok: (repo) => repo.server.has("main", repo.start.at()?.id),
            },
          ],
          hints: [
            "A commit stays on your laptop until you bring it to the server",
            "It's one short command, and git status even names it",
            "Type git push",
          ],
        },
        {
          kind: "quiz",
          title: "Up to date",
          question:
            "Budi pushed something ten minutes ago. You type `git status`, and it says this. How can that be?",
          setup: `${TEAM}
${BUDI_ADDRESS}`,
          see: ["graph", "server"],
          code: { lang: "git", run: true, src: "git status" },
          options: [
            "Budi's push failed, or Git would know",
            "Git compares with your note from the last time you looked",
            "You're up to date, because you didn't change those files",
          ],
          answer: 1,
          why: "`origin/main` is on your own laptop, and `git status` never asks the server. It can be ten minutes old, or three weeks. Only `git fetch` or `git pull` brings it up to date",
        },
        {
          kind: "read",
          title: "Look before you take it",
          body: "After a fetch, Budi's commits are in your copy under the name `origin/main`, and that works like any branch. `git log main..origin/main` lists what it has and `main` doesn't. The two dots go from here to there. `git diff main origin/main` shows the lines: a plus is what you'd get. And `git merge origin/main` takes it into your own `main`.",
          setup: `${TEAM}
${BUDI_ADDRESS}
git fetch`,
          see: ["graph"],
          code: {
            lang: "git",
            run: true,
            src: "git log --oneline main..origin/main\ngit diff main origin/main",
          },
        },
        {
          kind: "write",
          title: "What did Budi do",
          prompt:
            "Budi pushed again and says: have a look before you take it in. Look at what's new on the server, and then get it on your own `main`",
          lang: "git",
          setup: `${TEAM}
${BUDI_ADDRESS}`,
          see: ["graph", "server"],
          solution: `git fetch
git log --oneline main..origin/main
git diff main origin/main
git merge origin/main`,
          goal: [
            {
              say: "Budi's commit is gone from the server, and you did that. Press Start over",
              ok: (repo) =>
                repo.server.has("main", repo.start.server.at("main")?.id),
            },
            {
              say: "Budi's commit isn't in your copy yet",
              ok: (repo) =>
                repo.has("origin/main", repo.start.server.at("main")?.id) ||
                repo.has("main", repo.start.server.at("main")?.id),
            },
            {
              say: "You have it in your copy now, but `main` is still where it was",
              ok: (repo) => repo.has("main", repo.start.server.at("main")?.id),
            },
          ],
          hints: [
            "First get the news, without changing anything of yours. Then look at the drawing",
            "After git fetch, the new commit has the name origin/main on it. The step before this one has a command for each part",
            "git fetch, git diff main origin/main, git merge origin/main",
          ],
        },
        {
          kind: "sort",
          title: "Can it change my files",
          question:
            "You're in the middle of writing. Which commands can change the files in your folder?",
          groups: ["Can change them", "Leaves them"],
          items: [
            {
              text: "`git fetch`, to see if Budi did something",
              group: 1,
              why: "It gets new commits and moves origin/main, and that's all",
            },
            {
              text: "`git restore menu.txt`, because of a typo",
              group: 0,
              why: "It puts the last saved version in place of yours",
            },
            {
              text: "`git push`, with the commit you just made",
              group: 1,
              why: "It copies commits from you to the server, not the other way around",
            },
            {
              text: "`git switch main`, to look at something else",
              group: 0,
              why: "Your folder gets the files of the other branch",
            },
            {
              text: "`git log origin/main`, to read what Budi wrote",
              group: 1,
              why: "It only prints. Nothing in your copy moves",
            },
            {
              text: "`git merge origin/main`, after reading",
              group: 0,
              why: "Your branch gets new commits, so the files in your folder do too",
            },
          ],
          hint: "Does your own branch, or the branch you're on, change?",
        },
      ],
    },
    {
      slug: "look-then-join",
      title: "Look, then join",
      summary: "A pull is a fetch and a merge, and the merge can surprise you",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "Two commands in one",
          body: "`git pull` is `git fetch`, and then a merge with what it got. Most days that's fine. But a merge can meet changes you didn't save, or a conflict, when you only wanted to be up to date. So commit first. If you both have new commits, it stops until you say how to join them. `git pull --no-rebase` means: with a merge.",
          setup: `${TEAM}
${BUDI_ADDRESS}
${MY_HOURS}
git fetch`,
          see: ["graph"],
          code: {
            lang: "git",
            run: true,
            src: "git log --oneline main..origin/main",
          },
        },
        {
          kind: "write",
          title: "Budi was first",
          prompt:
            "You want your new hours on the server, but Budi pushed something in the meantime. Get your commit there too, and leave his where it is. Start with a push and read what Git says",
          lang: "git",
          setup: `${TEAM}
${BUDI_ADDRESS}
${MY_HOURS}`,
          see: ["graph", "server"],
          solution: `git push
git pull --no-rebase
git push`,
          next: `cd ../budi
git pull`,
          goal: [
            {
              say: "Your new hours aren't on the server yet",
              ok: (repo) =>
                /9 to 5/.test(repo.server.at("main")?.files["hours.txt"] ?? ""),
            },
            {
              say: "Budi's commit is gone from the server. Press Start over and get his work into your copy first",
              ok: (repo) =>
                "address.txt" in (repo.server.at("main")?.files ?? {}),
            },
            {
              say: "Budi can't pull anymore, because his history and the server's don't fit together",
              ok: (repo) => repo.next.worked,
            },
          ],
          hints: [
            "Git says there's work on the server that you don't have. What has to happen before you can push?",
            "Get his commit and join it with yours. If Git asks how, the first step of this lesson has the answer",
            "git pull --no-rebase, and then git push again",
          ],
        },
        {
          kind: "quiz",
          title: "Nobody typed that one",
          question:
            "You did what you did just now, and this is your log. Nobody typed `git commit` for the commit on top. Where does it come from?",
          setup: `${TEAM}
${BUDI_ADDRESS}
${MY_HOURS}
git pull --no-rebase`,
          code: { lang: "git", run: true, src: "git log --oneline --graph" },
          options: [
            "Budi made it when he pushed the address",
            "The pull joined two lines, and that takes a commit of its own",
            "The server made it, because two people pushed",
          ],
          answer: 1,
          why: "You and Budi both went on from the same commit, so Git made one that has both before it. Many people leave it at that. `git config pull.rebase false` makes a merge the answer from now on, and then a plain `git pull` doesn't stop anymore",
        },
        {
          kind: "write",
          title: "In the middle of something",
          prompt:
            "You added soup to the menu and didn't save it yet. Budi changed the price of tea, and it's on the server. You want both in the menu, in a commit on your `main`",
          lang: "git",
          setup: `${TEAM}
${budi(`echo "tea 6" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 6" >> menu.txt
echo "water 2" >> menu.txt
git commit -am "Tea costs 6 now"
git push`)}
echo "soup 9" >> menu.txt`,
          solution: `git pull
git commit -am "Add soup"
git pull --no-rebase`,
          goal: [
            {
              say: "Budi's commit is gone from the server, and you did that. Press Start over",
              ok: (repo) =>
                repo.server.has("main", repo.start.server.at("main")?.id),
            },
            {
              say: "Your soup isn't in a commit on `main` yet",
              ok: (repo) =>
                /soup 9/.test(repo.at("main")?.files["menu.txt"] ?? ""),
            },
            {
              say: "`main` doesn't have Budi's commit yet. Get it from the server",
              ok: (repo) => repo.has("main", repo.start.server.at("main")?.id),
            },
            {
              say: "The menu on `main` should have tea 6, coffee 8, juice 6, water 2 and soup 9, each of them once",
              ok: (repo) =>
                (repo.at("main")?.files["menu.txt"] ?? "")
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean)
                  .sort()
                  .join() === "coffee 8,juice 6,soup 9,tea 6,water 2",
            },
          ],
          hints: [
            "What would happen to your soup if Git simply put Budi's menu over yours? That's why it refuses",
            "A commit is the safe place for what you have. After that, there are two lines to join",
            "git commit -am with a note, and then git pull --no-rebase",
          ],
        },
      ],
    },
    {
      slug: "ask-first",
      title: "Ask before you join",
      summary: "Push a branch, so others can read it first",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "A branch for others to read",
          body: "You and Budi push small things to `main`. In most teams you push a branch, and others read it first. GitHub calls that a pull request. It's no Git command, but a page that shows what your branch would change. When people like it, somebody presses Merge there. The first push of a branch says where it goes: `git push -u origin` and its name.",
          setup: BRANCH,
          code: {
            lang: "git",
            run: true,
            src: "git push -u origin summer-hours",
          },
        },
        {
          kind: "write",
          title: "Ready to be read",
          prompt:
            "Your page about jobs is done, on a branch called `jobs`. Put that branch on the server so Budi can read it. `main` on the server has to stay the way it is",
          lang: "git",
          setup: `${TEAM}
git switch -c jobs
echo "We're looking for a cook" > jobs.txt
git add .
git commit -m "Add a page about jobs"`,
          see: ["graph", "server"],
          solution: "git push -u origin jobs",
          goal: [
            {
              say: "The page is on `main` of the server already, and nobody has read it",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.at("origin/main")?.id,
            },
            {
              say: "There's no branch `jobs` on the server yet",
              ok: (repo) => repo.server.branches.includes("jobs"),
            },
            {
              say: "The branch `jobs` on the server doesn't have your page",
              ok: (repo) => "jobs.txt" in (repo.server.at("jobs")?.files ?? {}),
            },
          ],
          hints: [
            "A push without anything behind it doesn't know yet where a new branch goes",
            "Try git push, and read the line Git gives you. Or look at the step before this one",
            "git push -u origin jobs",
          ],
        },
        {
          kind: "write",
          title: "Sunday is missing",
          prompt:
            "Budi read your branch `summer-hours` and writes: what about Sunday? Add a line about Sunday to hours.txt, and make sure he finds it in the same place",
          lang: "git",
          setup: REVIEWED,
          see: ["graph", "files", "server"],
          solution: `echo "sunday 9 to 3" >> hours.txt
git commit -am "Add the hours on Sunday"
git push`,
          goal: [
            {
              say: "There's no line about Sunday in hours.txt yet",
              ok: (repo) => /\bsun/i.test(repo.folder["hours.txt"] ?? ""),
            },
            {
              say: "The line about Sunday isn't in a commit on `summer-hours`",
              ok: (repo) =>
                /\bsun/i.test(
                  repo.at("summer-hours")?.files["hours.txt"] ?? ""
                ),
            },
            {
              say: "Budi still sees your branch without Sunday",
              ok: (repo) =>
                /\bsun/i.test(
                  repo.server.at("summer-hours")?.files["hours.txt"] ?? ""
                ),
            },
            {
              say: "Your summer hours are gone from hours.txt, and only a line had to be added",
              ok: (repo) =>
                /7 to 7/.test(
                  repo.server.at("summer-hours")?.files["hours.txt"] ?? ""
                ),
            },
            {
              say: "It's on `main` of the server now, and Budi hasn't said yes yet",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.at("origin/main")?.id,
            },
          ],
          hints: [
            "A pull request always shows the branch the way it is on the server now. So what has to get there?",
            "No new branch and no new request. One more commit on the same branch is enough",
            "Change hours.txt, commit it on summer-hours, and git push",
          ],
        },
        {
          kind: "write",
          title: "It's merged",
          prompt:
            "Budi said yes, and the server merged `summer-hours` into its `main` and removed the branch there. Clean up on your laptop: be on `main`, with everything the server has, and without the old branch",
          lang: "git",
          setup: `${REVIEWED}
${budi(`git fetch
git merge --no-ff origin/summer-hours -m "Merge summer-hours"
git push
git push origin --delete summer-hours`)}`,
          see: ["graph", "server"],
          solution: `git switch main
git pull
git branch -d summer-hours`,
          goal: [
            {
              say: "The merge is gone from the server, and you did that. Press Start over",
              ok: (repo) =>
                repo.server.has("main", repo.start.server.at("main")?.id),
            },
            {
              say: "You're not on `main`",
              ok: (repo) => repo.branch === "main",
            },
            {
              say: "Your `main` isn't where the server's is",
              ok: (repo) =>
                repo.at("main")?.id === repo.start.server.at("main")?.id,
            },
            {
              say: "You still have the branch `summer-hours`",
              ok: (repo) => !repo.branches.includes("summer-hours"),
            },
          ],
          hints: [
            "The merge happened on the server. Does your main know about it?",
            "First go to main and get the news. After that all your work is in there, and the name of the branch can go",
            "git switch main, git pull, git branch -d summer-hours",
          ],
        },
        {
          kind: "quiz",
          title: "Not fully merged",
          question:
            "Budi merged your branch `jobs` with the button Squash and merge. You pulled, and now Git doesn't want to remove the branch. What's going on?",
          setup: `${TEAM}
git switch -c jobs
echo "We're looking for a cook" > jobs.txt
git add .
git commit -m "Start a page about jobs"
echo "and a waiter" >> jobs.txt
git commit -am "Add the waiter"
git push -u origin jobs
${budi(`git fetch
git show origin/jobs:jobs.txt > jobs.txt
git add .
git commit -m "Add a page about jobs (#12)"
git push
git push origin --delete jobs`)}
git fetch --prune
git switch main
git pull`,
          see: ["graph"],
          code: { lang: "git", run: true, src: "git branch -d jobs" },
          options: [
            "Some of your work is missing, so it has to be merged again",
            "Your two commits became one new commit on `main`, and Git looks for the two",
            "The branch still exists on the server, so Git keeps yours too",
          ],
          answer: 1,
          why: "Squash puts all your commits together in a new one. The lines are on `main`, but your own commits aren't, and that's all Git checks. Many teams merge this way. So look if your work is on `main`, and then `git branch -D jobs` is fine",
        },
      ],
    },
    {
      slug: "undo-for-everybody",
      title: "Undo for everybody",
      summary: "Revert adds the opposite, reset takes a step back",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "Two ways back",
          body: "`git reset --hard HEAD~1` takes your branch back to one commit before where you are. It also wipes what isn't in a commit, so look at `git status` first. And it's only fine while nobody else has that commit. `git revert` adds a commit that does the opposite. The mistake stays in the log, and everybody can pull the undo.",
          figure: "undo",
          setup: HALF_PRICE,
          code: {
            lang: "git",
            run: true,
            src: "git log --oneline\ngit revert 064e889",
          },
        },
        {
          kind: "write",
          title: "Not half price",
          prompt:
            "Everything at half price was a bad idea, and it's on the server. Budi has it too, and went on after it. Undo only that commit, for everybody. The address has to stay",
          lang: "git",
          setup: HALF_PRICE,
          see: ["graph", "server"],
          solution: `git log --oneline
git revert HEAD~1
git push`,
          next: `cd ../budi
git pull`,
          goal: [
            {
              say: "The menu in your newest commit isn't the one from before: tea 5, coffee 8, juice 6 and water 2",
              ok: (repo) =>
                (repo.at("main")?.files["menu.txt"] ?? "")
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean)
                  .sort()
                  .join() === "coffee 8,juice 6,tea 5,water 2",
            },
            {
              say: "The address is gone, and it had to stay",
              ok: (repo) => "address.txt" in (repo.at("main")?.files ?? {}),
            },
            {
              say: "Commits that Budi has are gone from your `main`. For him that's not an undo but a puzzle. Press Start over",
              ok: (repo) => repo.has("main", repo.start.at()?.id),
            },
            {
              say: "The undo is on your laptop, and not on the server yet",
              ok: (repo) =>
                (repo.server.at("main")?.files["menu.txt"] ?? "")
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean)
                  .sort()
                  .join() === "coffee 8,juice 6,tea 5,water 2",
            },
            {
              say: "Budi can't pull anymore, because his history and the server's don't fit together",
              ok: (repo) => repo.next.worked,
            },
          ],
          hints: [
            "Others have this commit. Which of the two ways back can they pull?",
            "It's not the newest commit. Look up its short name in the log, and give that to the command",
            "git revert with the name of Everything half price, and then git push",
          ],
        },
        {
          kind: "sort",
          title: "Which way back",
          question:
            "Which one fits: a new commit that undoes it, or a step back?",
          groups: ["Revert", "Reset"],
          items: [
            {
              text: "A wrong price went live yesterday, and three people have pulled since",
              group: 0,
              why: "They all have the commit. A new one on top reaches them with their next pull",
            },
            {
              text: "You made a commit a minute ago, only on your laptop, and it was a silly experiment",
              group: 1,
              why: "Nobody has it. You can act like it never was there",
            },
            {
              text: "Three commits of yours on the server's `main` broke the menu, and nobody has said a word",
              group: 0,
              why: "That nobody says a word doesn't mean nobody has them. What's on a shared branch belongs to everyone",
            },
            {
              text: "A commit from last month broke the search, and there are forty on top of it",
              group: 0,
              why: "A step back would take the other forty along. The opposite of one commit leaves them alone",
            },
            {
              text: "You merged `main` into your branch by accident. That made a merge commit, and you didn't push it",
              group: 1,
              why: "The merge is only in your own copy, and it's the last thing you did",
            },
          ],
          hint: "Could somebody else have this commit? And is there something on top of it that should stay?",
        },
        {
          kind: "write",
          title: "It never happened",
          prompt:
            "You tried something in the last two commits, and it's no good. Nobody has them. Get your `main` back to where the server is, as if you never did it",
          lang: "git",
          setup: `${TEAM}
echo "tea 5 or maybe 6" > menu.txt
git commit -am "Try a new menu"
echo "robots only" > hours.txt
git commit -am "Try new hours"`,
          see: ["graph", "server"],
          solution: "git reset --hard HEAD~2",
          goal: [
            {
              say: "The log of `main` still has your two tries",
              ok: (repo) => !repo.has("main", repo.start.at()?.id),
            },
            {
              say: "`main` isn't on the same commit as the server",
              ok: (repo) => repo.at("main")?.id === repo.server.at("main")?.id,
            },
            {
              say: "`main` is right, but your folder still has the files of your tries",
              ok: (repo) => repo.clean,
            },
            {
              say: "Something changed on the server, and that wasn't needed",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.at("origin/main")?.id,
            },
          ],
          hints: [
            "Only you have these commits, so this time you may take a step back",
            "How many commits back is the server? Or give Git the name of the place you want to go to",
            "git reset --hard HEAD~2, or git reset --hard origin/main",
          ],
        },
        {
          kind: "quiz",
          title: "What does it cost",
          question:
            "You've been changing the menu for two hours, without a commit. The commit before that was wrong, so you type `git reset --hard HEAD~1`. What happens to those two hours?",
          options: [
            "They stay in the folder, because a reset is about commits",
            "Git asks first, because they'd be lost",
            "They're gone, and there's no copy to get back",
          ],
          answer: 2,
          why: "`--hard` puts the old files over yours and asks nothing. A commit you step back over can still be found, and there's a lesson about that. What was never in one can't. Without `--hard`, a reset takes back the commit and leaves the files in your folder alone",
        },
      ],
    },
    {
      slug: "fix-the-last-one",
      title: "Fix the last one",
      summary: "An amended commit is a new commit in the same place",
      minutes: 10,
      blocks: [
        {
          kind: "read",
          title: "One jar in the place of another",
          body: "You made a commit, and a file is missing. Put it on the tray and type `git commit --amend`. It looks like the commit changed, but commits never change. Git made a new one, with a new name, and your branch leads to that one now. The old one is left behind. So do this only while nobody else has it. `--no-edit` keeps the note.",
          setup: `${TEAM}
echo "Jalan Melati 12" > address.txt
echo "find us at the market" > map.txt
git add address.txt
git commit -m "Add the address and a map"
git add map.txt
git commit --amend --no-edit`,
          see: ["graph"],
          code: {
            lang: "bash",
            src: "git add map.txt\ngit commit --amend --no-edit",
          },
        },
        {
          kind: "write",
          title: "Forgot a file",
          prompt:
            "You just committed the page about jobs, but not the list of pages, and without it nobody finds jobs.txt. The two belong together. Get both in one commit, right after Add the opening hours",
          lang: "git",
          setup: `${TEAM}
echo "menu, hours, jobs" > pages.txt
echo "We're looking for a cook" > jobs.txt
git add jobs.txt
git commit -m "Add a page about jobs"`,
          solution: `git add pages.txt
git commit --amend --no-edit`,
          goal: [
            {
              say: "pages.txt isn't in a commit yet",
              ok: (repo) => "pages.txt" in (repo.at()?.files ?? {}),
            },
            {
              say: "jobs.txt is gone from your newest commit",
              ok: (repo) => "jobs.txt" in (repo.at()?.files ?? {}),
            },
            {
              say: "There are two commits now, and it should be one. `git reset HEAD~1` takes back the last one and leaves your files alone",
              ok: (repo) =>
                repo.at()?.parents[0] === repo.start.at()?.parents[0],
            },
            {
              say: "Another file is gone from your newest commit",
              ok: (repo) =>
                Object.keys(repo.at()?.files ?? {})
                  .sort()
                  .join() === "hours.txt,jobs.txt,menu.txt,pages.txt",
            },
            {
              say: "The commit without the list is on the server now, so others may have it. Press Start over",
              ok: (repo) =>
                repo.server.at("main")?.id ===
                  repo.start.server.at("main")?.id ||
                repo.server.at("main")?.id === repo.at()?.id,
            },
          ],
          hints: [
            "You don't need a second commit. The last one may be replaced, because nobody has it",
            "The missing file goes on the tray first, like for any commit",
            "git add pages.txt, then git commit --amend --no-edit",
          ],
        },
        {
          kind: "write",
          title: "On the wrong branch",
          prompt:
            "You made a commit about the terrace, and then you see it: you're on `main`. It should be on a branch of its own called `terrace`, and `main` should be where the server is. Nobody has the commit yet",
          lang: "git",
          setup: `${TEAM}
echo "Terrace is open" > terrace.txt
git add .
git commit -m "Add the terrace"`,
          solution: `git branch terrace
git reset --hard HEAD~1`,
          goal: [
            {
              say: "There's no branch called `terrace` yet",
              ok: (repo) => repo.branches.includes("terrace"),
            },
            {
              say: "The branch `terrace` doesn't have your work. Press Start over, and give the commit its new name before you move `main`",
              ok: (repo) => "terrace.txt" in (repo.at("terrace")?.files ?? {}),
            },
            {
              say: "`main` still has the commit about the terrace",
              ok: (repo) =>
                repo.at("main")?.id === repo.start.at("origin/main")?.id,
            },
            {
              say: "The server's `main` changed, and it had to stay. Press Start over",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.server.at("main")?.id,
            },
            {
              say: "`main` is right, but terrace.txt is still in its folder. It's safe on the branch, so it can go here",
              ok: (repo) =>
                repo.clean &&
                (repo.branch !== "main" || !("terrace.txt" in repo.folder)),
            },
          ],
          hints: [
            "A branch is only a name on a commit. Which name is missing, and which one is in the wrong place?",
            "First give the commit its new name, so it doesn't get lost. Then move main back",
            "git branch terrace, and then git reset --hard HEAD~1 while you're on main",
          ],
        },
        {
          kind: "quiz",
          title: "The push is refused",
          question:
            "You pushed a commit, amended it, and push again. Git refuses. Why?",
          setup: `${AMENDED}`,
          see: ["graph", "server"],
          options: [
            "The server has the old commit, and yours is another one now",
            "Somebody else pushed to that branch in the meantime",
            "A commit that was amended can't be pushed anymore",
          ],
          answer: 0,
          why: "To the server it looks like two people who both went on from the same place. It won't throw the old commit away on its own. Git's hint says to pull, but here that would join the old version with the new one. What to do instead has a lesson of its own, because it can cost somebody their work",
        },
      ],
    },
    {
      slug: "move-your-line",
      title: "Move your line",
      summary: "A rebase copies your commits onto a new start",
      minutes: 12,
      blocks: [
        {
          kind: "read",
          title: "Copies on a new start",
          body: "While you worked on a branch, `main` went on. A merge ties the two lines together. A rebase copies your commits onto the end of `main`, one by one, as if you had started today. The log stays one line. The copies are new commits, so move only what nobody else has. Stuck halfway? `git rebase --abort` puts it all back.",
          figure: "redo-on-top",
          setup: `${CAKES}
git rebase main`,
          see: ["graph"],
          code: {
            lang: "bash",
            src: "git switch cakes\ngit rebase main",
          },
        },
        {
          kind: "write",
          title: "As if you started today",
          prompt:
            "Your branch `cakes` started before the new opening hours. Put your two commits after them, in one straight line, without a merge. `main` stays where it is",
          lang: "git",
          setup: CAKES,
          solution: "git rebase main",
          goal: [
            {
              say: "`main` moved, and it had to stay. Press Start over",
              ok: (repo) => repo.at("main")?.id === repo.start.at("main")?.id,
            },
            {
              say: "`cakes` doesn't have the new opening hours yet",
              ok: (repo) => repo.has("cakes", repo.start.at("main")?.id),
            },
            {
              say: "There's a merge on `cakes`, and it should be a straight line",
              ok: (repo) =>
                repo.log("cakes").every((c) => c.parents.length < 2),
            },
            {
              say: "Some of your work on the cakes is missing",
              ok: (repo) =>
                /carrot[\s\S]*pie/.test(
                  repo.at("cakes")?.files["cakes.txt"] ?? ""
                ) && repo.log("cakes").length === repo.log("main").length + 2,
            },
            {
              say: "The server's `main` changed, and it had to stay. Press Start over",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.server.at("main")?.id,
            },
          ],
          hints: [
            "Which branch should move, and are you on it? The other name is where it goes",
            "In the drawing: the two commits of cakes have to end up above the newest one of main",
            "You're on cakes already. Type git rebase main",
          ],
        },
        {
          kind: "write",
          title: "It stops halfway",
          prompt:
            "Move your branch `prices` onto `main`. Both changed the price of tea, so Git stops and asks. Tea costs 7, and the hours of `main` stay. This time the part under HEAD is `main`, because your commit is put on top of that. It should end up in one straight line",
          lang: "git",
          setup: `${TEAM}
git switch -c prices
echo "tea 7" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 6" >> menu.txt
echo "water 2" >> menu.txt
git commit -am "Tea costs 7"
git switch main
echo "tea 6" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 6" >> menu.txt
echo "water 2" >> menu.txt
echo "open 9 to 5" > hours.txt
git commit -am "Tea costs 6, and new hours"
git switch prices`,
          solution: `git rebase main
cat > menu.txt <<'END'
tea 7
coffee 8
juice 6
water 2
END
git add menu.txt
git rebase --continue`,
          goal: [
            {
              say: "`prices` hasn't moved onto `main` yet",
              ok: (repo) =>
                repo.busy || repo.has("prices", repo.start.at("main")?.id),
            },
            {
              say: "There are still lines with arrows or ======= in the menu",
              ok: (repo) =>
                !/^(?:<<<<<<<|=======|>>>>>>>)/m.test(
                  repo.folder["menu.txt"] ?? ""
                ),
            },
            {
              say: "The menu should say tea 7, and coffee, juice and water like before, each of them once",
              ok: (repo) =>
                (repo.folder["menu.txt"] ?? "")
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean)
                  .sort()
                  .join() === "coffee 8,juice 6,tea 7,water 2",
            },
            {
              say: "The menu is right, but the rebase isn't finished",
              ok: (repo) => !repo.busy,
            },
            {
              say: "The commit on `prices` has another menu than your folder. Stage the menu, and `git commit --amend` puts it in there",
              ok: (repo) =>
                (repo.at("prices")?.files["menu.txt"] ?? "")
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean)
                  .sort()
                  .join() === "coffee 8,juice 6,tea 7,water 2",
            },
            {
              say: "`main` opens at 9 now, and hours.txt on `prices` should say so too",
              ok: (repo) =>
                /^open 9 to 5\s*$/.test(
                  repo.at("prices")?.files["hours.txt"] ?? ""
                ),
            },
            {
              say: "It should be a straight line: your one commit, right on top of `main`",
              ok: (repo) =>
                repo.at("prices")?.parents.join() === repo.start.at("main")?.id,
            },
            {
              say: "`main` moved, and it had to stay. Press Start over",
              ok: (repo) => repo.at("main")?.id === repo.start.at("main")?.id,
            },
          ],
          hints: [
            "A rebase puts your commit down again, and here it doesn't fit. Solving that is the same as in a merge",
            "Fix menu.txt under Files and stage it. git status says how to go on, and it isn't git commit",
            "git rebase main, fix the menu, git add menu.txt, git rebase --continue",
          ],
        },
        {
          kind: "quiz",
          title: "Budi is on it too",
          question:
            "You and Budi both work on the branch `cakes`, and both have its commits. You rebase it and put your version on the server by force. Then Budi types `git pull --no-rebase`. What does he get?",
          options: [
            "Nothing new, because Git sees that it's the same work",
            "The new commits in the place of his old ones",
            "The copies next to his old ones, so all the work is in there twice",
          ],
          answer: 2,
          why: "To Git the copies are other commits. So the pull joins two lines with the same work in them. Everything is in the log twice, and that can bring strange conflicts. That's why you leave alone what others have. If it has to happen, tell them first",
        },
      ],
    },
    {
      slug: "push-over",
      title: "Don't push over others",
      summary: "A force push throws away what's on the server",
      minutes: 15,
      blocks: [
        {
          kind: "read",
          title: "The push that throws away",
          body: "After an amend or a rebase, a normal push is refused. `git push --force` puts yours there and throws away whatever others pushed. `--force-with-lease` first looks if the server is still where your last fetch saw it. If not, it says stale info and stops, and you know somebody was there. Use only that one, and only on a branch that's yours alone.",
          setup: `${REVIEWED}
${budi(`git fetch
git switch summer-hours
echo "sunday 9 to 3" >> hours.txt
git commit -am "Add Sunday"
git push`)}
echo "open 7 to 8" > hours.txt
git commit -a --amend -m "Even longer hours in summer"`,
          code: {
            lang: "git",
            run: true,
            src: "git push --force-with-lease",
          },
        },
        {
          kind: "write",
          title: "Your own branch",
          prompt:
            "You amended a commit on `summer-hours` that was on the server already. Nobody else works on this branch, so here you may replace it. Get the new version there, with the push that looks first",
          lang: "git",
          setup: AMENDED,
          see: ["graph", "server"],
          solution: "git push --force-with-lease",
          goal: [
            {
              say: "The server still has the old commit on `summer-hours`",
              ok: (repo) =>
                repo.server.at("summer-hours")?.id === repo.start.at()?.id,
            },
            {
              say: "`main` on the server changed, and it had to stay",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.at("origin/main")?.id,
            },
          ],
          hints: [
            "A normal push is refused, because the server would lose the old commit. Here that's what you want",
            "The step before this one has two ways to do it. Take the one that looks first, and make it a habit",
            "git push --force-with-lease",
          ],
        },
        {
          kind: "write",
          title: "Somebody was there",
          prompt:
            "You amended your commit on `summer-hours`: open until 8, not 7. You think you're alone on that branch, but you aren't. Try `git push --force-with-lease` and see. Then get your new hours on the server, with everything the other one did still there",
          lang: "git",
          setup: `${REVIEWED}
${budi(`git fetch
git switch summer-hours
echo "sunday 9 to 3" >> hours.txt
git commit -am "Add Sunday"
git push`)}
echo "open 7 to 8" > hours.txt
git commit -a --amend -m "Even longer hours in summer"`,
          see: ["graph", "files", "server"],
          solution: `git push --force-with-lease
git fetch
git reset --hard origin/summer-hours
cat > hours.txt <<'END'
open 7 to 8
sunday 9 to 3
END
git commit -am "Even longer hours in summer"
git push`,
          goal: [
            {
              say: "Budi's commit is gone from the server, and you did that. Press Start over",
              ok: (repo) =>
                repo.server.has(
                  "summer-hours",
                  repo.start.server.at("summer-hours")?.id
                ),
            },
            {
              say: "The server still says you close at 7 in summer",
              ok: (repo) =>
                /^open 7 to 8\s*$/m.test(
                  repo.server.at("summer-hours")?.files["hours.txt"] ?? ""
                ),
            },
            {
              say: "hours.txt on the server should have your new hours and Budi's Sunday, each of them once, and nothing else",
              ok: (repo) =>
                (repo.server.at("summer-hours")?.files["hours.txt"] ?? "")
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean)
                  .sort()
                  .join() === "open 7 to 8,sunday 9 to 3",
            },
          ],
          hints: [
            "stale info means that the server moved since you looked. So fetch first, and see in the drawing who was there",
            "The easiest way: make your branch the same as origin/summer-hours, and make your small change again on top of that. Then a normal push is enough",
            "git fetch, git reset --hard origin/summer-hours, change hours.txt, git commit -am with a note, git push",
          ],
        },
        {
          kind: "quiz",
          title: "Where's my page",
          question:
            "Budi pushed a page about jobs to `main`. A minute later you type `git push --force`, because a normal push was refused. What's true now?",
          options: [
            "The server has both, because a push only adds commits",
            "The server doesn't have the page anymore, and Budi still has it on his laptop",
            "The page is gone everywhere, also on Budi's laptop",
          ],
          answer: 1,
          why: "A force push changes only the server. Budi's copy still has the commit, so he can bring it back. But tell him now: with `git pull --rebase`, Git would think it was thrown away on purpose and drop it from his branch too. The refused push wasn't the problem. It was the warning",
        },
        {
          kind: "write",
          title: "Put it back",
          prompt:
            "Sari pushed to `main` by force this morning, and Budi's address is gone from the server. You pulled yesterday, so your copy still has it. Make sure the server has the work of both, and don't throw anything away yourself",
          lang: "git",
          setup: `${TEAM}
cd ..
git clone ${SERVER} sari
cd sari
git config user.name Sari
git config user.email sari@kelas.example
cd ../cafe
${BUDI_ADDRESS}
git pull
cd ../sari
echo "We're looking for a cook" > jobs.txt
git add .
git commit -m "Add a page about jobs"
git push --force
cd ../cafe
git fetch`,
          see: ["graph", "server"],
          solution: `git pull --no-rebase
git push`,
          next: `cd ../sari
git pull
cd ../budi
git pull`,
          goal: [
            {
              say: "The address still isn't on the server. If it's gone from your own `main` too, press Start over and join the two with a merge",
              ok: (repo) =>
                "address.txt" in (repo.server.at("main")?.files ?? {}),
            },
            {
              say: "Now Sari's page is gone from the server. Press Start over",
              ok: (repo) => "jobs.txt" in (repo.server.at("main")?.files ?? {}),
            },
            {
              say: "Sari or Budi can't pull, because their history and the server's don't fit together. Press Start over and join the two with a merge, not a rebase",
              ok: (repo) => repo.next.worked,
            },
          ],
          hints: [
            "Your main has the address, the server has Sari's page. It's two lines that both went on, and you know what to do with those",
            "Join the two in your own copy first. After that, a normal push is enough",
            "git pull --no-rebase, then git push",
          ],
        },
        {
          kind: "essay",
          title: "It always works",
          question:
            "A colleague tells you: when Git refuses my push, I just add --force. It always works. What do you tell them, and what should they do instead?",
          points: [
            "A refused push means the server has commits their branch doesn't have, mostly somebody else's, and a force push throws those off the server",
            "Get the others' commits first, join them with their own, and then push normally",
          ],
          sample:
            "It works in the sense that Git stops complaining. But Git refused for a reason: the server has commits that you don't have, most likely from somebody else. With --force your version takes its place, and that person's commits aren't on the server anymore. Get their work first with git pull, join it with yours, and then a normal push goes through. Only on a branch that's yours alone, after an amend or a rebase, it's fine. And even then use --force-with-lease, because that one looks if the server is still where you last saw it.",
        },
      ],
    },
    {
      slug: "hard-to-lose",
      title: "Commits are hard to lose",
      summary: "The reflog remembers where you were",
      minutes: 11,
      blocks: [
        {
          kind: "read",
          title: "Jars without a label",
          body: "You removed a branch, or a reset went too far. The commits stay for about a month, only no name leads to them. `git reflog` is a diary of where you've been, newest first. Each line starts with the short name of a commit. `git branch catering` with that name behind it brings it back. The diary only knows commits, and only yours.",
          figure: "diary",
          setup: `${TEAM}
git switch -c catering
echo "We cook for your party" > catering.txt
git add .
git commit -m "Add a page about catering"
git switch main
git branch -D catering`,
          see: ["graph"],
          code: { lang: "git", run: true, src: "git reflog" },
        },
        {
          kind: "write",
          title: "The wrong branch",
          prompt:
            "You cleaned up your branches and removed `catering`. That was two days of work! Bring the branch back, with everything that was in it",
          lang: "git",
          setup: `${TEAM}
git switch -c catering
echo "We cook for your party" > catering.txt
git add .
git commit -m "Start a page about catering"
echo "from 20 people" >> catering.txt
git commit -am "Finish the page about catering"
git switch main
${MY_HOURS}
git branch -D catering`,
          solution: `git reflog
git branch catering HEAD@{2}`,
          goal: [
            {
              say: "There's no branch `catering` yet",
              ok: (repo) => repo.branches.includes("catering"),
            },
            {
              say: "The branch is there, but on the wrong commit. Remove it, and this time put the short name of the right commit behind it",
              ok: (repo) =>
                /from 20 people/.test(
                  repo.at("catering")?.files["catering.txt"] ?? ""
                ),
            },
            {
              say: "`main` changed too, and it had to stay",
              ok: (repo) => repo.at("main")?.id === repo.start.at("main")?.id,
            },
            {
              say: "The server's `main` changed, and it had to stay. Press Start over",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.server.at("main")?.id,
            },
          ],
          hints: [
            "The commits are still there, dashed in the drawing. You only need the name of the last one",
            "In the diary, find the line where you finished the page. The short name in front is the commit",
            "git reflog, and then git branch catering with the short name of Finish the page about catering",
          ],
        },
        {
          kind: "write",
          title: "Too many steps back",
          prompt:
            "You only wanted to take back your last commit, the one with one price for everything. But you took back three. The other two, about the address and the jobs, were good. Get `main` back to where only the bad one is missing",
          lang: "git",
          setup: `${TEAM}
echo "Jalan Melati 12" > address.txt
git add .
git commit -m "Add the address"
echo "We're looking for a cook" > jobs.txt
git add .
git commit -m "Add a page about jobs"
echo "everything 20" > menu.txt
git commit -am "One price for everything"
git reset --hard HEAD~3`,
          solution: `git reflog
git reset --hard HEAD@{2}`,
          goal: [
            {
              say: "`main` doesn't have the pages about the address and the jobs yet",
              ok: (repo) =>
                "address.txt" in (repo.at("main")?.files ?? {}) &&
                "jobs.txt" in (repo.at("main")?.files ?? {}),
            },
            {
              say: "The menu with one price for everything is back too",
              ok: (repo) =>
                !/everything/.test(repo.at("main")?.files["menu.txt"] ?? ""),
            },
            {
              say: "`main` is right, but your folder has other files",
              ok: (repo) => repo.clean,
            },
            {
              say: "The server's `main` changed, and it had to stay. Press Start over",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.server.at("main")?.id,
            },
          ],
          hints: [
            "Every place you've been is in the diary, also the one between the good commits and the bad one",
            "Which line says that you just added the page about jobs? That's where main has to be, and git reset takes a short name too",
            "git reset --hard with the short name in front of Add a page about jobs",
          ],
        },
        {
          kind: "quiz",
          title: "Before the rebase",
          question:
            "You rebased `cakes`, and the result is a mess. You want everything back the way it was right before. `HEAD@{4}` and the like are names for a commit too. Which one do you go back to?",
          setup: `${CAKES}
git rebase main`,
          code: { lang: "git", run: true, src: "git reflog" },
          options: ["To HEAD@{0}", "To HEAD@{3}", "To HEAD@{4}"],
          answer: 2,
          why: "Read it from the bottom up, like a diary. The rebase starts at HEAD@{3}, and that's already on `main`. The line below it is the last place before it: you had just gone back to your branch. `git reset --hard HEAD@{4}` and it's as if nothing happened",
        },
        {
          kind: "sort",
          title: "Is it in the diary",
          question: "Something is gone. Can the reflog on your laptop help?",
          groups: ["It can help", "It can't"],
          items: [
            {
              text: "You amended a commit and want its old version back",
              group: 0,
              why: "The old commit is only without a name. The line before the amend leads to it",
            },
            {
              text: "You typed `git reset --hard` with an hour of changes you never committed",
              group: 1,
              why: "The diary is about commits, and that hour never was in one",
            },
            {
              text: "Your laptop was stolen, and you cloned the project on a new one",
              group: 1,
              why: "A clone gets the commits of the server, and starts with an empty diary of its own",
            },
            {
              text: "A rebase went wrong, and you solved every conflict the wrong way around",
              group: 0,
              why: "The commits from before the rebase are all still there",
            },
            {
              text: "You made a commit while you weren't on any branch, and went back to `main`",
              group: 0,
              why: "It was in a commit, so the place where you were is written down",
            },
          ],
          hint: "Was it in a commit, and in this copy of the project?",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "The bad release",
      summary: "Undo it, and keep a teammate's work whole",
      minutes: 15,
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "Saturday morning",
          body: "Budi pushed three commits to `main` last night: new prices, the terrace and the address. This morning tea costs 50 on the site, and customers walk away. Budi is on a train, with one more commit on his laptop that he hasn't pushed yet. You have everything that's on the server. The owner wants the old prices back, now.",
        },
        {
          kind: "write",
          title: "The old prices, now",
          prompt:
            "Take back only the new prices, on the server. The terrace and the address are fine. Budi will pull on the train, with that commit of his own, and has to end up with the old prices too",
          lang: "git",
          setup: SATURDAY,
          see: ["graph", "server"],
          solution: `git log --oneline
git revert HEAD~2
git push`,
          next: `cd ../budi
git pull --no-rebase`,
          goal: [
            {
              say: "The menu on `main` of the server isn't the old one yet: tea 5, coffee 8, juice 6 and water 2",
              ok: (repo) =>
                (repo.server.at("main")?.files["menu.txt"] ?? "")
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean)
                  .sort()
                  .join() === "coffee 8,juice 6,tea 5,water 2",
            },
            {
              say: "The terrace or the address is gone from the server too",
              ok: (repo) =>
                "terrace.txt" in (repo.server.at("main")?.files ?? {}) &&
                "address.txt" in (repo.server.at("main")?.files ?? {}),
            },
            {
              say: "Commits that Budi has are gone from the server. When he pulls and pushes, the wrong prices are back",
              ok: (repo) => repo.server.has("main", repo.start.at()?.id),
            },
            {
              say: "Budi's pull doesn't work anymore, or he doesn't have the old prices after it",
              ok: (repo) =>
                repo.next.worked &&
                /^tea 5 *$/m.test(
                  repo.next.in("budi").at("main")?.files["menu.txt"] ?? ""
                ),
            },
          ],
          hints: [
            "Others have these commits, and there are good ones on top",
            "Make the opposite of one commit, and bring that to the server",
            "git revert with the short name of New prices for the summer, then git push",
          ],
        },
        {
          kind: "write",
          title: "This time with a look",
          prompt:
            "The prices should go up a little after all: tea costs 6. This time Budi reads it before customers do. Put it on a branch called `prices`, get that on the server, and leave `main` alone",
          lang: "git",
          setup: `${SATURDAY}
git revert --no-edit HEAD~2
git push`,
          see: ["graph", "files", "server"],
          solution: `git switch -c prices
cat > menu.txt <<'END'
tea 6
coffee 8
juice 6
water 2
END
git commit -am "Tea costs 6"
git push -u origin prices`,
          goal: [
            {
              say: "The price is on `main` of the server, and nobody has read it. Press Start over",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.server.at("main")?.id,
            },
            {
              say: "There's no branch `prices` on the server yet",
              ok: (repo) => repo.server.branches.includes("prices"),
            },
            {
              say: "On the server, tea doesn't cost 6 on the branch `prices`",
              ok: (repo) =>
                /^tea 6 *$/m.test(
                  repo.server.at("prices")?.files["menu.txt"] ?? ""
                ),
            },
            {
              say: "Something else changed too, and only the price of tea had to",
              ok: (repo) =>
                (repo.server.at("prices")?.files["menu.txt"] ?? "")
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean)
                  .sort()
                  .join() === "coffee 8,juice 6,tea 6,water 2" &&
                Object.keys(repo.server.at("prices")?.files ?? {})
                  .sort()
                  .join() === "address.txt,hours.txt,menu.txt,terrace.txt",
            },
            {
              say: "Your own `main` has the new price too. The branch has the commit already, so take `main` back to where the server is",
              ok: (repo) => repo.at("main")?.id === repo.start.at("main")?.id,
            },
          ],
          hints: [
            "What comes first, the branch or the commit?",
            "The first push of a new branch says where it goes",
            "git switch -c prices, change the menu, commit, git push -u origin prices",
          ],
        },
        {
          kind: "write",
          title: "In all that hurry",
          prompt:
            "While you were busy, you removed the branch `music`, and it had the program for tonight. Bring it back, and move it onto the newest `main` in a straight line, so Budi can read it. `main` itself stays where it is",
          lang: "git",
          setup: `${TEAM}
git switch -c music
echo "tonight: Sari and her guitar" > music.txt
git add .
git commit -m "Add tonight's program"
git switch main
${MY_HOURS}
git branch -D music`,
          solution: `git reflog
git branch music HEAD@{2}
git switch music
git rebase main`,
          goal: [
            {
              say: "There's no branch `music` yet",
              ok: (repo) => repo.branches.includes("music"),
            },
            {
              say: "The branch `music` doesn't have the program for tonight",
              ok: (repo) =>
                /guitar/.test(repo.at("music")?.files["music.txt"] ?? ""),
            },
            {
              say: "`music` doesn't have what's new on `main`",
              ok: (repo) => repo.has("music", repo.start.at("main")?.id),
            },
            {
              say: "There's a merge in there, and it should be a straight line",
              ok: (repo) =>
                repo.log("music").every((c) => c.parents.length < 2),
            },
            {
              say: "`main` changed, and it had to stay",
              ok: (repo) => repo.at("main")?.id === repo.start.at("main")?.id,
            },
            {
              say: "The server's `main` changed, and it had to stay. Press Start over",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.server.at("main")?.id,
            },
          ],
          hints: [
            "First find the commit, then give it its name back, then move it",
            "The diary has the short name of the commit with the program",
            "git reflog, git branch music with that name, git switch music, git rebase main",
          ],
        },
        {
          kind: "essay",
          title: "Why is it still in the log",
          question:
            "The owner sees the log and asks: why is the commit with the wrong prices still there? Couldn't you just remove it from the server? Explain what you did and why.",
          points: [
            "A revert made a new commit that undoes the wrong prices, so the site has the old prices and the history stays",
            "Removing the commit from the server would break it for Budi, who has it on his laptop: his history wouldn't fit, or the wrong prices would come back with his next push",
          ],
          sample:
            "I made a new commit that does exactly the opposite of the wrong one, so the site has the old prices again. The wrong commit is still in the log, but it doesn't do anything anymore. I could have thrown it off the server, but Budi already has it on his laptop, and he worked on after it. His history wouldn't fit the server's then, and with his next push the wrong prices could simply be back. This way he pulls and gets the fix. And in a month we can still read what happened.",
        },
      ],
    },
  ],
})
