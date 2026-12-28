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
  goal: "share your work with a team in Git, undo a commit others have and bring lost commits back",
  needs: "Git Basic",
  lessons: [
    {
      slug: "another-copy",
      title: "Work with the copy on the server",
      summary: "Send your commits to the server, and get the ones from others",
      blocks: [
        {
          kind: "read",
          title: "Everybody in a team has their own copy",
          body: "In a team, everybody has their own copy of the project with all its commits. There's one more copy on a server, which Git calls `origin`. The copies don't update each other by themselves. `git push` sends your commits to the server, and `git fetch` gets the commits from there that you don't have yet.\n\nYour copy also remembers where `main` was on the server when you last looked. That's `origin/main`. A fetch moves it, but your own `main` stays where it is until you merge.\n\nIn the drawing, each shelf is one copy. In the code, `git fetch` gets a new commit of your teammate Budi. After that `git status` says that your branch is behind by 1 commit.",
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
          title: "Send your commit to the server",
          prompt:
            "You changed the opening hours and committed that. Budi looks on the server, and it still has the old hours. Make sure your commit is on the server too",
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
              say: "The new hours are on the server, but in a different commit than the one you had",
              ok: (repo) => repo.server.has("main", repo.start.at()?.id),
            },
          ],
          hints: [
            "A commit stays on your laptop until you send it to the server",
            "It's one short command. git status names it too, because your branch is ahead of the server",
            "Type git push",
          ],
        },
        {
          kind: "quiz",
          title: "When git status doesn't know the news",
          question:
            "Budi pushed a commit ten minutes ago. You type `git status`, and it says that your branch is up to date with `origin/main`. How is that possible?",
          setup: `${TEAM}
${BUDI_ADDRESS}`,
          see: ["graph", "server"],
          code: { lang: "git", run: true, src: "git status" },
          options: [
            "Budi's push failed, because otherwise Git would know about it",
            "Git compares with where the server was at your last fetch",
            "You really are up to date, because you didn't change Budi's files",
          ],
          answer: 1,
          why: "`origin/main` is kept on your own laptop, and `git status` never asks the server. So it can be ten minutes old, or three weeks. It only moves when you talk to the server, for example with `git fetch` or `git pull`",
        },
        {
          kind: "read",
          title: "Read new commits before you merge them",
          body: "After a fetch, you can read the new commits before you merge them. They're in your copy under the name `origin/main`, and you can use that name like a branch.\n\n`git log main..origin/main` lists the commits that `origin/main` has and your `main` doesn't. The two dots mean from the first name to the second. `git diff main origin/main` shows the lines that differ. Here a plus is a line you'd get. When it looks right, `git merge origin/main` brings the commits to your own `main`.\n\nIn the code, Budi has one new commit, `Add the address`. It adds the file address.txt with one line. In the drawing, `origin/main` is one commit further than `main`.",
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
          title: "Read Budi's commit, then merge it",
          prompt:
            "Budi pushed again, and asks you to read his commit before you take it. Look at what's new on the server, and then bring it to your own `main`",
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
              say: "Budi's commit isn't on the server anymore. Press Start over",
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
              say: "Budi's commit is in your copy now, but not on your own `main` yet",
              ok: (repo) => repo.has("main", repo.start.server.at("main")?.id),
            },
          ],
          hints: [
            "First get the new commit without changing your own main. Then look at the drawing to see where it is",
            "After git fetch, the new commit has the name origin/main. The last reading step has a command to read it and one to merge it",
            "Type git fetch, then git diff main origin/main, and then git merge origin/main",
          ],
        },
        {
          kind: "sort",
          title: "Which commands change your files",
          question:
            "You're in the middle of writing. Which of these commands can change the files in your folder?",
          groups: ["Can change them", "Can't change them"],
          items: [
            {
              text: "`git fetch`, to see if Budi pushed something",
              group: 1,
              why: "It only gets new commits and moves origin/main. Your own branch and your folder stay the way they are",
            },
            {
              text: "`git restore menu.txt`, because you made a typo",
              group: 0,
              why: "It writes the version from the staging area over the file in your folder",
            },
            {
              text: "`git push`, with the commit you just made",
              group: 1,
              why: "It copies commits from your laptop to the server, and nothing comes back to your folder",
            },
            {
              text: "`git switch main`, to look at something there",
              group: 0,
              why: "Your folder gets the files from the last commit of that branch",
            },
            {
              text: "`git log origin/main`, to read Budi's notes",
              group: 1,
              why: "It only prints a list of commits",
            },
            {
              text: "`git merge origin/main`, after you read what's new",
              group: 0,
              why: "Your branch gets Budi's commits, so his versions of the files come into your folder",
            },
          ],
          hint: "Does the command put another version of a file in your folder, or does it only read, get or send commits?",
        },
      ],
    },
    {
      slug: "look-then-join",
      title: "Get and merge with git pull",
      summary: "See what a pull does when both of you have new commits",
      blocks: [
        {
          kind: "read",
          title: "git pull is a fetch and a merge",
          body: "`git pull` does two things: a `git fetch`, and then a merge of the new commits into your branch. Often that's what you want. But the merge can give a conflict. And if a new commit changes a file that you've also changed but not committed, Git refuses. So commit before you pull.\n\nIf you and a teammate both have new commits, Git stops and asks how to join them. `git pull --no-rebase` says with a merge. The other way is a rebase, which has its own lesson.\n\nThe drawing shows that case: you and Budi both made a commit after the same one. The code lists the one you don't have on `main` yet, Budi's address.",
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
          title: "Push when somebody else was first",
          prompt:
            "You want your new hours on the server, but Budi pushed a commit in the meantime. Get your commit there too, and keep his. Start with a normal push, and read what Git says",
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
              say: "Budi's commit is gone from the server. Press Start over",
              ok: (repo) =>
                "address.txt" in (repo.server.at("main")?.files ?? {}),
            },
            {
              say: "Budi can't pull anymore, because the server no longer has all the commits he has",
              ok: (repo) => repo.next.worked,
            },
          ],
          hints: [
            "Git says that the server has work you don't have. What has to happen before you can push?",
            "Get his commit and join it with yours. If Git asks how to join them, the reading step has the answer",
            "Type git pull --no-rebase, and then git push again",
          ],
        },
        {
          kind: "quiz",
          title: "Where the extra commit comes from",
          question:
            "After the pull from the last exercise, your log looks like this. Nobody typed `git commit` for the commit at the top. Where does it come from?",
          setup: `${TEAM}
${BUDI_ADDRESS}
${MY_HOURS}
git pull --no-rebase`,
          code: { lang: "git", run: true, src: "git log --oneline --graph" },
          options: [
            "Budi made it when he pushed the address",
            "The pull made it, because it had to join two commits",
            "The server made it, because two people pushed",
          ],
          answer: 1,
          why: "You and Budi both made a commit after the same one. To join those, the merge in the pull needs a merge commit, and it comes after both. That's normal, and many teams leave it like that. If you type `git config pull.rebase false` once, a plain `git pull` always joins with a merge and doesn't ask anymore",
        },
        {
          kind: "write",
          title: "Pull while you have unsaved changes",
          prompt:
            "You added soup to the menu and haven't committed it yet. Budi changed the price of tea in the same file, and pushed that.\n\nGet both changes in the menu, in a commit on your own `main`. With `git commit -am` and a message, you stage and commit in one command. It takes every changed file that Git already knows, so no new files",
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
              say: "Budi's commit isn't on the server anymore. Press Start over",
              ok: (repo) =>
                repo.server.has("main", repo.start.server.at("main")?.id),
            },
            {
              say: "Your soup isn't in a commit on `main` yet",
              ok: (repo) =>
                /soup 9/.test(repo.at("main")?.files["menu.txt"] ?? ""),
            },
            {
              say: "`main` doesn't have Budi's commit yet",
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
            "Your soup is only in your folder. What would happen to it if Git wrote Budi's menu over yours?",
            "Commit your own change first. After that you and Budi both have a new commit, like in the exercise before",
            "Type git commit -am with a note, where the a also stages the files you changed. Then type git pull --no-rebase",
          ],
        },
      ],
    },
    {
      slug: "ask-first",
      title: "Let others read your work before the merge",
      summary: "Push a branch, so a teammate can check it first",
      blocks: [
        {
          kind: "read",
          title: "A pull request shows what a branch would change",
          body: "In most teams you don't push straight to `main`. You push a branch, and a teammate reads it before the merge. On GitHub that happens in a pull request: a page that shows what your branch would change, where others can comment. It isn't a Git command. When people agree, somebody presses the merge button there.\n\nThe server doesn't know a new branch yet, so your first push says where it goes: `git push -u origin` and the name of the branch. The `-u` makes Git remember that. After that, a plain `git push` is enough.\n\nIn the code, Git answers with `[new branch]`. So `summer-hours` is on the server now, and `main` there didn't change.",
          setup: BRANCH,
          code: {
            lang: "git",
            run: true,
            src: "git push -u origin summer-hours",
          },
        },
        {
          kind: "write",
          title: "Push a branch for Budi to read",
          prompt:
            "Your page about jobs is done, in a commit on the branch `jobs`. Put that branch on the server, so Budi can read it. `main` on the server has to stay the way it is",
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
              say: "The page is on `main` of the server already, before anybody could read it",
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
            "The server doesn't know this branch yet, so a plain git push doesn't say enough",
            "Type git push and read the command Git suggests. The reading step has the same one for another branch",
            "Type git push -u origin jobs",
          ],
        },
        {
          kind: "write",
          title: "Change a branch that's being read",
          prompt:
            "Budi read your branch `summer-hours`, and asks what the hours on Sunday are. Add a line about Sunday to hours.txt, and make sure he sees it on the same branch on the server",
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
              say: "On the server, your branch still has no line about Sunday",
              ok: (repo) =>
                /\bsun/i.test(
                  repo.server.at("summer-hours")?.files["hours.txt"] ?? ""
                ),
            },
            {
              say: "Your summer hours are gone from hours.txt, but you only had to add a line",
              ok: (repo) =>
                /7 to 7/.test(
                  repo.server.at("summer-hours")?.files["hours.txt"] ?? ""
                ),
            },
            {
              say: "The line is on `main` of the server now, but Budi hasn't agreed yet",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.at("origin/main")?.id,
            },
          ],
          hints: [
            "A pull request shows the branch the way it is on the server. So what has to get to the server?",
            "You don't need a new branch. One more commit on the same branch is enough, and Git already knows where that branch goes",
            "Add the line to hours.txt, commit it on summer-hours, and type git push",
          ],
        },
        {
          kind: "write",
          title: "Clean up after the merge",
          prompt:
            "Budi agreed. The server merged `summer-hours` into `main` and deleted the branch there. Now clean up on your laptop: be on `main`, with the same commits as the server, and without the branch `summer-hours`",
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
              say: "The merge isn't on the server anymore. Press Start over",
              ok: (repo) =>
                repo.server.has("main", repo.start.server.at("main")?.id),
            },
            {
              say: "You're not on `main`",
              ok: (repo) => repo.branch === "main",
            },
            {
              say: "Your `main` doesn't have the same commits as `main` on the server",
              ok: (repo) =>
                repo.at("main")?.id === repo.start.server.at("main")?.id,
            },
            {
              say: "You still have the branch `summer-hours`",
              ok: (repo) => !repo.branches.includes("summer-hours"),
            },
          ],
          hints: [
            "The merge happened on the server. Does your own main have it already?",
            "Switch to main first and get the new commits. After that main has all your work, and Git lets you delete the branch",
            "Type git switch main, then git pull, and then git branch -d summer-hours",
          ],
        },
        {
          kind: "quiz",
          title: "Why Git doesn't see the merge",
          question:
            "Your branch `jobs` had two commits. Budi merged it on the site with the button `Squash and merge`. You pulled, and now Git refuses to delete the branch. Why?",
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
            "Some of your work isn't on `main`, so it has to be merged again",
            "`main` has one new commit with your work, and Git looks for your own two",
            "The branch still exists on the server, so Git keeps yours too",
          ],
          answer: 1,
          why: "A squash puts the work of all your commits in one new commit. So your lines are on `main`, but your own two commits aren't, and those are what `git branch -d` checks. Many teams merge this way. First check that your work is on `main`. Then you can delete the branch with `git branch -D jobs`, which doesn't check",
        },
      ],
    },
    {
      slug: "undo-for-everybody",
      title: "Undo a commit with revert or reset",
      summary: "Choose the right way, depending on who else has the commit",
      blocks: [
        {
          kind: "read",
          title: "A reset removes a commit, a revert adds one",
          body: "There are two ways to undo a commit. `git reset --hard HEAD~1` moves your branch one commit back: `HEAD` is the commit you're on, and `~1` means one before that. Your files go back too, so changes you didn't commit are lost. Check `git status` first, and only do this while nobody else has the commit.\n\nIf others have it, use `git revert` with its short name. That adds a new commit with the opposite change. The mistake stays in the log, and everybody gets the undo with their next pull.\n\nIn the drawing, jar 2 is the mistake. In the code, commit `064e889` halved all the prices, and Git answers with the new commit that undoes it.",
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
          title: "Undo a commit that Budi already has",
          prompt:
            "Budi put everything at half price, and that was a bad idea. The commit is on the server, and he made another one after it with the address. Undo only the half prices, for everybody. The address has to stay",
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
              say: "The menu in your newest commit doesn't have the old prices yet: tea 5, coffee 8, juice 6 and water 2",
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
              say: "Commits that Budi has are gone from your `main`. Press Start over",
              ok: (repo) => repo.has("main", repo.start.at()?.id),
            },
            {
              say: "The undo is on your laptop, but not on the server yet",
              ok: (repo) =>
                (repo.server.at("main")?.files["menu.txt"] ?? "")
                  .split("\n")
                  .map((l) => l.trim())
                  .filter(Boolean)
                  .sort()
                  .join() === "coffee 8,juice 6,tea 5,water 2",
            },
            {
              say: "Budi can't pull anymore, because the server no longer has all the commits he has",
              ok: (repo) => repo.next.worked,
            },
          ],
          hints: [
            "Budi has this commit too. Which of the two ways to undo it reaches him with a pull?",
            "It isn't the newest commit. Look up its short name in the log, and write that after the command",
            "Type git revert with the short name of Everything half price, and then git push",
          ],
        },
        {
          kind: "sort",
          title: "Revert or reset",
          question:
            "Each of these has to be undone. Which way is the right one?",
          groups: ["Revert", "Reset"],
          items: [
            {
              text: "A wrong price went live yesterday, and three people have pulled since",
              group: 0,
              why: "Those three have the commit already. A new commit on top reaches them with their next pull",
            },
            {
              text: "A minute ago you committed an experiment that didn't work, only on your laptop",
              group: 1,
              why: "Nobody else has this commit, so it can disappear without causing anybody trouble",
            },
            {
              text: "Three commits of yours on the server's `main` broke the menu, but nobody has complained yet",
              group: 0,
              why: "Others may have pulled them without saying so. On a branch you share, act as if everybody has the commits",
            },
            {
              text: "A commit from last month broke the search, and there are forty good commits after it",
              group: 0,
              why: "Going back to before it would remove the forty good ones too. The opposite of one commit leaves them alone",
            },
            {
              text: "You merged `main` into your branch by accident, and you haven't pushed the merge commit",
              group: 1,
              why: "The merge commit is only in your own copy, and nothing comes after it",
            },
          ],
          hint: "Could somebody else have this commit? And are there commits after it that have to stay?",
        },
        {
          kind: "write",
          title: "Remove two commits nobody else has",
          prompt:
            "You tried something in your last two commits, and you don't want to keep it. You haven't pushed them, so nobody else has them. Get your `main` and your folder back to where the server is, without the two commits in the log",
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
              say: "The log of `main` still has your two commits",
              ok: (repo) => !repo.has("main", repo.start.at()?.id),
            },
            {
              say: "`main` isn't on the same commit as the server",
              ok: (repo) => repo.at("main")?.id === repo.server.at("main")?.id,
            },
            {
              say: "`main` is right, but your folder still has the files from the two commits",
              ok: (repo) => repo.clean,
            },
            {
              say: "Something changed on the server, but it had to stay the way it was",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.at("origin/main")?.id,
            },
          ],
          hints: [
            "Only you have these commits, so this time they may really disappear",
            "How many commits back is the server? You can count them, or use the name for where the server is",
            "Type git reset --hard HEAD~2, or git reset --hard origin/main",
          ],
        },
        {
          kind: "quiz",
          title: "What a hard reset does to your changes",
          question:
            "You've been changing the menu for two hours, without a commit. Then you see that your last commit was wrong, and you type `git reset --hard HEAD~1`. What happens to those two hours of work?",
          options: [
            "It stays in your folder, because a reset only changes commits",
            "Git asks first, because the work would be lost",
            "It's gone, and there's no copy to get back",
          ],
          answer: 2,
          why: "`--hard` writes the older files over yours, and it doesn't ask. The two hours were never in a commit, so Git has no copy. The commit you removed can still be found, and a later lesson shows how. Without `--hard`, a reset also removes the commit from your branch, but it leaves the files in your folder alone",
        },
      ],
    },
    {
      slug: "fix-the-last-one",
      title: "Replace your last commit",
      summary: "Add what you forgot, as long as nobody else has the commit",
      blocks: [
        {
          kind: "read",
          title:
            "git commit --amend puts a new commit in place of the last one",
          body: "You made a commit, and then you see that a file is missing. You can still replace that commit. Stage the file, and type `git commit --amend`. Git makes a new commit with everything from the last one, plus what you staged. `--no-edit` keeps the note.\n\nIt looks like the old commit changed, but a commit never changes. The new one has a name of its own, and your branch points to it now. The old one is left without a branch. So only do this while nobody else has the old commit.\n\nIn the code, map.txt was missing. The drawing shows the result: the new commit is on `main`, and the old one with the same note is dashed.",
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
          title: "Add a forgotten file to your last commit",
          prompt:
            "You just committed jobs.txt, the page about jobs. You forgot pages.txt, the list of pages, and without it nobody finds the new page. Get both files in one commit, right after the commit `Add the opening hours`. You haven't pushed anything yet",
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
              say: "The two files are in two different commits now, and they should be in one. Press Start over",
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
              say: "The commit without pages.txt is on the server now, so others may have it. Press Start over",
              ok: (repo) =>
                repo.server.at("main")?.id ===
                  repo.start.server.at("main")?.id ||
                repo.server.at("main")?.id === repo.at()?.id,
            },
          ],
          hints: [
            "Nobody else has your last commit yet. So you can replace it, and you don't need a second one",
            "The forgotten file has to be in the staging area first, like for any commit",
            "Type git add pages.txt, and then git commit --amend --no-edit",
          ],
        },
        {
          kind: "write",
          title: "Move a commit to its own branch",
          prompt:
            "You committed a page about the terrace, and then you see that you're on `main`. The commit should be on a new branch called `terrace`, and `main` should be back where the server is. Nobody else has the commit yet",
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
              say: "The branch `terrace` doesn't have your commit about the terrace. Press Start over",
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
              say: "`main` is right, but terrace.txt is still in your folder while you're on `main`. It's safe on the branch `terrace`",
              ok: (repo) =>
                repo.clean &&
                (repo.branch !== "main" || !("terrace.txt" in repo.folder)),
            },
          ],
          hints: [
            "A branch is only a name that points to a commit. Which name doesn't exist yet, and which one points to the wrong commit?",
            "First make the new branch where you are now, so a name still leads to the commit. After that, move main back",
            "Type git branch terrace. Then, while you're on main, type git reset --hard HEAD~1",
          ],
        },
        {
          kind: "quiz",
          title: "Why the push is refused after an amend",
          question:
            "You pushed a commit on `summer-hours`. After that you amended it, and now you push again. Git refuses. Why?",
          setup: `${AMENDED}`,
          see: ["graph", "server"],
          options: [
            "The server has the old commit, and yours is a different one now",
            "Somebody else pushed to that branch in the meantime",
            "A commit can't be pushed anymore after you amend it",
          ],
          answer: 0,
          why: "The amend made a new commit, so your branch no longer has the one on the server. To the server that looks like two people who both made a commit after the same one, and it won't drop the old one by itself. Git suggests a pull, but that would join the old version with the new one. The lesson about force push shows what to do instead",
        },
      ],
    },
    {
      slug: "move-your-line",
      title: "Move your commits with a rebase",
      summary:
        "Put your branch after the newest commit of main, in one straight line",
      blocks: [
        {
          kind: "read",
          title: "A rebase copies your commits to a new place",
          body: "While you worked on a branch, `main` got new commits. A merge joins the two with a merge commit. A rebase makes a copy of each of your commits instead, and puts the copies after the newest commit of `main`. So the log is one straight line, as if you had started your branch today.\n\nThe copies are new commits. Your branch points to them, and the old ones are left without a name. So only rebase commits nobody else has. If you get stuck halfway, `git rebase --abort` puts everything back.\n\nIn the drawing with the jars, A and B are your commits, and A' and B' are the copies. The list of commits shows the result for `cakes`: the old commits are dashed.",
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
          title: "Rebase your branch onto main",
          prompt:
            "You started your branch `cakes` before `main` got the new opening hours. Put your two commits after the newest commit of `main`, in one straight line without a merge commit. `main` itself has to stay where it is",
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
              say: "There's a merge commit on `cakes`, but the log should be a straight line",
              ok: (repo) =>
                repo.log("cakes").every((c) => c.parents.length < 2),
            },
            {
              say: "Some of your work on the page about cakes is missing",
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
            "Which branch has to move, and are you on it? The name after the command is where it goes",
            "In the drawing, the two commits of cakes should end up above the newest commit of main",
            "You're on cakes already. Type git rebase main",
          ],
        },
        {
          kind: "write",
          title: "Solve a conflict during a rebase",
          prompt:
            "Rebase your branch `prices` onto `main`. Both changed the price of tea, so Git stops with a conflict. Tea has to cost 7, and the new hours of `main` stay. This time the part under HEAD is from `main`, because Git puts your commit on top of it. The log has to be one straight line",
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
              say: "`prices` isn't after the newest commit of `main` yet",
              ok: (repo) =>
                repo.busy || repo.has("prices", repo.start.at("main")?.id),
            },
            {
              say: "There are still marker lines in the menu, with <<<<<<<, ======= or >>>>>>>",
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
              say: "The menu in the commit on `prices` isn't the same as the one in your folder",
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
              say: "The log should be a straight line: your one commit, right after the newest one of `main`",
              ok: (repo) =>
                repo.at("prices")?.parents.join() === repo.start.at("main")?.id,
            },
            {
              say: "`main` moved, and it had to stay. Press Start over",
              ok: (repo) => repo.at("main")?.id === repo.start.at("main")?.id,
            },
          ],
          hints: [
            "The rebase makes your commit again, and here it changes the same line as main. You solve the conflict in the file the same way as in a merge",
            "Fix menu.txt under Files and stage it. Then git status tells you how to go on, and this time that isn't git commit",
            "Type git rebase main and fix the menu. Then type git add menu.txt and git rebase --continue",
          ],
        },
        {
          kind: "quiz",
          title: "When a teammate has the old commits",
          question:
            "You and Budi both work on the branch `cakes`, and both of you have its commits. You rebase the branch, and replace the one on the server with yours. Then Budi types `git pull --no-rebase`. What does he get?",
          options: [
            "Nothing new, because Git sees that it's the same work",
            "The new commits, in place of his old ones",
            "The new commits next to his old ones, so all the work is in there twice",
          ],
          answer: 2,
          why: "For Git the copies are different commits, even when the lines in them are the same. So the pull merges your copies with Budi's old commits, and the log has everything twice. That can also cause strange conflicts. So don't rebase commits that others have. If you really have to, tell them first",
        },
      ],
    },
    {
      slug: "push-over",
      title: "Push without removing the work of others",
      summary: "What a force push does, and how to check first",
      blocks: [
        {
          kind: "read",
          title: "A force push replaces the branch on the server",
          body: "After an amend or a rebase, the server refuses a normal push, because it has a commit that your branch no longer has. `git push --force` replaces the branch on the server with yours anyway. If somebody else pushed to it in the meantime, their commits are gone from the server too.\n\n`git push --force-with-lease` checks that first. It only goes on when the server is still where your last fetch saw it. Always use this one, and only on a branch where nobody else works.\n\nIn the code, Budi pushed to `summer-hours` after your last fetch. So Git answers with `rejected` and `stale info`, which means that what you know about the server is old. Nothing on the server changed.",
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
          title: "Replace a commit on your own branch",
          prompt:
            "You amended a commit on `summer-hours` that was already on the server. Nobody else works on this branch, so you may replace it there. Get the new version on the server, with the push that checks first",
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
            "The reading step has two pushes that replace the branch. Take the one that checks where the server is",
            "Type git push --force-with-lease",
          ],
        },
        {
          kind: "write",
          title: "Push when somebody else used your branch",
          prompt:
            "You amended your commit on `summer-hours`, so the café is open until 8 and not until 7. You think nobody else uses this branch, but somebody does. Type `git push --force-with-lease` and read the answer. Then get your new hours on the server, and keep everything the other person did there",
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
              say: "Budi's commit is gone from the server. Press Start over",
              ok: (repo) =>
                repo.server.has(
                  "summer-hours",
                  repo.start.server.at("summer-hours")?.id
                ),
            },
            {
              say: "On the server, the summer hours still end at 7",
              ok: (repo) =>
                /^open 7 to 8\s*$/m.test(
                  repo.server.at("summer-hours")?.files["hours.txt"] ?? ""
                ),
            },
            {
              say: "hours.txt on the server should have your new hours and Budi's line about Sunday, each of them once, and nothing else",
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
            "stale info means that the server moved after your last fetch. So fetch now, and look in the drawing whose commit is there",
            "The easiest way is to put your branch where origin/summer-hours is, and then make your small change again after that. A normal push is enough then",
            "Type git fetch and git reset --hard origin/summer-hours. Change hours.txt, and then type git commit -am with a note, and git push",
          ],
        },
        {
          kind: "quiz",
          title: "What a force push removes",
          question:
            "Budi pushed a page about jobs to `main`. A minute later your own push is refused, so you type `git push --force`. Where is Budi's page now?",
          options: [
            "On the server next to your work, because a push only adds commits",
            "Not on the server anymore, only on Budi's laptop",
            "Nowhere, because it's gone from Budi's laptop too",
          ],
          answer: 1,
          why: "A force push only changes the server, so Budi still has his commit and can bring it back. Tell him right away. If he types `git pull --rebase`, Git thinks the commit was removed on purpose, and drops it from his branch too. Your push was refused because the server had a commit you didn't have, so that was the moment to pull first",
        },
        {
          kind: "write",
          title: "Bring back a commit that was removed",
          prompt:
            "This morning Sari pushed to `main` with `--force`, and now Budi's commit with the address is gone from the server. You pulled yesterday, so your copy still has it. Make sure the server has the work of both, and don't remove anything yourself",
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
              say: "The address still isn't on the server. If it's gone from your own `main` too, press Start over",
              ok: (repo) =>
                "address.txt" in (repo.server.at("main")?.files ?? {}),
            },
            {
              say: "Now Sari's page is gone from the server. Press Start over",
              ok: (repo) => "jobs.txt" in (repo.server.at("main")?.files ?? {}),
            },
            {
              say: "Sari or Budi can't pull anymore, because the server no longer has all the commits they have. Press Start over",
              ok: (repo) => repo.next.worked,
            },
          ],
          hints: [
            "Your main has the address, and the server has Sari's page. Both commits come after the same one, and you've joined commits like that before",
            "Join them in your own copy first, and keep both commits as they are. After that a normal push is enough",
            "Type git pull --no-rebase, and then git push",
          ],
        },
        {
          kind: "essay",
          title: "Answer a colleague who always uses --force",
          question:
            "A colleague tells you: when Git refuses my push, I just add --force. It always works. What do you tell them, and what should they do instead?",
          points: [
            "A refused push means the server has commits their branch doesn't have, mostly somebody else's, and a force push throws those off the server",
            "Get the others' commits first, join them with their own, and then push normally",
          ],
          sample:
            "It works in the sense that Git stops refusing. But Git refused for a reason: the server has commits that you don't have, most likely from somebody else. With --force your version replaces the one on the server, and that person's commits aren't there anymore. Get their work first with git pull and join it with yours. Then a normal push goes through. A push like that is only fine on a branch where nobody else works, after an amend or a rebase. And even then use --force-with-lease, because that one checks if the server is still where you last saw it.",
        },
      ],
    },
    {
      slug: "hard-to-lose",
      title: "Find lost commits with the reflog",
      summary: "Get back a deleted branch, or go back after a wrong reset",
      blocks: [
        {
          kind: "read",
          title: "The reflog lists every commit you've been on",
          body: "When you delete a branch, or a reset goes too far, the commits aren't deleted right away. Git keeps them for about a month. No branch leads to them, so `git log` doesn't show them.\n\n`git reflog` lists every commit you've been on in this copy, the newest first. Each line starts with the short name of a commit and ends with what you did there. With that name you can make the branch again: `git branch catering`, and the name behind it.\n\nIn the first drawing, the open book is the reflog. In the code, the line with `commit: Add a page about catering` is the lost one, `992e12f`. Changes you never committed aren't in the reflog.",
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
          title: "Bring back a deleted branch",
          prompt:
            "You cleaned up your branches and deleted `catering` by accident, with two days of work in it. Bring the branch back, with everything that was in it",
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
              say: "The branch `catering` is there, but it points to the wrong commit",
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
            "The commits still exist, and in the drawing they're dashed. You need the short name of the newest one",
            "In the reflog, find the line where you finished the page about catering. It starts with the name of that commit",
            "Type git reflog, and then git branch catering with the short name of Finish the page about catering",
          ],
        },
        {
          kind: "write",
          title: "Go back after a reset that went too far",
          prompt:
            "Your last commit put one price for everything in the menu, and you wanted to remove only that one. But your reset removed three commits. The other two, with the address and the page about jobs, were good. Get `main` back to where it has those two, but not the bad one",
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
              say: "`main` doesn't have the address and the page about jobs yet",
              ok: (repo) =>
                "address.txt" in (repo.at("main")?.files ?? {}) &&
                "jobs.txt" in (repo.at("main")?.files ?? {}),
            },
            {
              say: "The commit with one price for everything is back too",
              ok: (repo) =>
                !/everything/.test(repo.at("main")?.files["menu.txt"] ?? ""),
            },
            {
              say: "`main` is right, but the files in your folder are different",
              ok: (repo) => repo.clean,
            },
            {
              say: "The server's `main` changed, and it had to stay. Press Start over",
              ok: (repo) =>
                repo.server.at("main")?.id === repo.start.server.at("main")?.id,
            },
          ],
          hints: [
            "The reflog has every commit you've been on, including the last good one from before the bad one",
            "Which line says that you committed the page about jobs? main has to be there, and git reset takes a short name too",
            "Type git reset --hard with the short name in front of Add a page about jobs",
          ],
        },
        {
          kind: "quiz",
          title: "Find the line from before the rebase",
          question:
            "You rebased `cakes`, and something went wrong. You want the branch back the way it was right before the rebase. Names like `HEAD@{4}` in the reflog work as the name of a commit too. Which one do you go back to?",
          setup: `${CAKES}
git rebase main`,
          code: { lang: "git", run: true, src: "git reflog" },
          options: ["To HEAD@{0}", "To HEAD@{3}", "To HEAD@{4}"],
          answer: 2,
          why: "The newest line is at the top. `HEAD@{3}` says `rebase (start)`, and there you're already on the commit of `main`. The line below it, `HEAD@{4}`, is from right before: you had just switched to `cakes`, and it still had your old commits. `git reset --hard HEAD@{4}` puts the branch back there. `HEAD@{0}` is where you are now, after the rebase",
        },
        {
          kind: "sort",
          title: "When the reflog can help",
          question:
            "In each of these cases something is gone. Can the reflog on your laptop help you get it back?",
          groups: ["It can help", "It can't"],
          items: [
            {
              text: "You amended a commit, and you want the old version back",
              group: 0,
              why: "The old commit still exists, only without a branch. The line from before the amend has its name",
            },
            {
              text: "You typed `git reset --hard` and lost an hour of changes you never committed",
              group: 1,
              why: "The list only has commits, and these changes were never in one",
            },
            {
              text: "Your laptop was stolen with commits you never pushed, and you cloned the project on a new one",
              group: 1,
              why: "A clone gets the commits from the server, and starts its own list. What was only on the old laptop is on neither",
            },
            {
              text: "A rebase went wrong, because you kept the wrong lines in every conflict",
              group: 0,
              why: "A rebase makes copies, so your commits from before it still exist",
            },
            {
              text: "You made a commit while you weren't on any branch, and then switched to `main`",
              group: 0,
              why: "You were on that commit for a moment, so there's a line with its name",
            },
          ],
          hint: "Was it ever in a commit, and was that in this copy of the project?",
        },
      ],
    },
    {
      slug: "checkpoint-intermediate",
      title: "Undo the wrong prices",
      summary: "Fix the site while your teammate has the same commits",
      checkpoint: true,
      blocks: [
        {
          kind: "read",
          title: "What went wrong last night",
          body: "Last night Budi pushed three commits to `main`: new prices, the terrace and the address. The prices are wrong. This morning tea costs 50 on the site, and customers walk away. The owner wants the old prices back right now.\n\nBudi is on a train. He has one more commit on his laptop that he hasn't pushed yet. You have everything that's on the server.\n\nIn this checkpoint you undo the wrong prices without breaking Budi's copy. After that you prepare a new price that he can read first, and bring back a branch you deleted by accident. At the end you explain to the owner what you did.",
        },
        {
          kind: "write",
          title: "Get the old prices back on the server",
          prompt:
            "Undo only the commit with the new prices, on the server too. The terrace and the address have to stay. Budi will pull on the train while he still has a commit of his own, and after that he should have the old prices too",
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
              say: "Commits that Budi has are gone from the server. When he pulls and pushes, the wrong prices come back",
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
            "Budi has these commits too, and there are two good ones after the wrong one",
            "Make a commit that does the opposite of the wrong one, and send it to the server",
            "Type git revert with the short name of New prices for the summer, and then git push",
          ],
        },
        {
          kind: "write",
          title: "Prepare a new price for Budi to read",
          prompt:
            "One price should go up after all: tea has to cost 6. This time Budi reads the change before customers see it. Put it in a commit on a new branch called `prices`, get that branch on the server, and leave `main` the way it is",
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
              say: "The new price is on `main` of the server already, before Budi could read it. Press Start over",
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
              say: "Something else changed too, but only the price of tea had to",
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
              say: "Your own `main` has the new price too, but it should be where the server is",
              ok: (repo) => repo.at("main")?.id === repo.start.at("main")?.id,
            },
          ],
          hints: [
            "What has to come first, the branch or the commit?",
            "The first push of a new branch has to say where the branch goes",
            "Type git switch -c prices, change the menu and commit. Then type git push -u origin prices",
          ],
        },
        {
          kind: "write",
          title: "Bring back the branch you deleted",
          prompt:
            "In the hurry you deleted the branch `music`, with the program for tonight in it. Bring it back. Then put it after the newest commit of `main`, in one straight line, so Budi can read it easily. `main` itself has to stay where it is",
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
              say: "`music` doesn't have the newest commit of `main` yet",
              ok: (repo) => repo.has("music", repo.start.at("main")?.id),
            },
            {
              say: "There's a merge commit on `music`, but the log should be a straight line",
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
            "First find the lost commit, then make the branch there again, and move it after that",
            "The reflog has the short name of the commit with the program. To move the branch, you have to be on it",
            "Type git reflog, and git branch music with that name. Then type git switch music and git rebase main",
          ],
        },
        {
          kind: "essay",
          title: "Explain why the wrong commit is still there",
          question:
            "The owner sees the log and asks: why is the commit with the wrong prices still there? Couldn't you just remove it from the server? Explain what you did and why.",
          points: [
            "A revert made a new commit that undoes the wrong prices, so the site has the old prices and the history stays",
            "Removing the commit from the server would break it for Budi, who has it on his laptop: his history wouldn't fit, or the wrong prices would come back with his next push",
          ],
          sample:
            "I made a new commit that does exactly the opposite of the wrong one, so the site has the old prices again. The wrong commit is still in the log, but it has no effect anymore. I could have removed it from the server, but Budi already has it on his laptop, and he made more commits after it. Then his copy wouldn't match the server, and with his next push the wrong prices could be back. This way he only has to pull, and he gets the fix. And in a month we can still see what happened.",
        },
      ],
    },
  ],
})
