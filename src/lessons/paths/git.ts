import { definePath } from "../types"
import { intermediate } from "./git-intermediate"

// The project of the whole path is the site of a small café, in plain text files. So
// nobody needs to know any code, and a price is easy to look for.

const OPEN = `mkdir cafe
cd cafe
git init`
const MENU = `echo "tea 5" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 6" >> menu.txt`
const HOURS = `echo "open 8 to 5" > hours.txt`
// The café with a menu and its hours, in two commits.
const CAFE = `${OPEN}
${MENU}
git add .
git commit -m "Add the menu"
${HOURS}
git add .
git commit -m "Add the opening hours"`
const CAKES = `echo "carrot cake 4" > cakes.txt
echo "apple pie 5" >> cakes.txt`

// A branch with cakes, and nothing new on main.
const WITH_CAKES = `${CAFE}
git switch -c cakes
${CAKES}
git add .
git commit -m "Add a page about cakes"`

// Tea costs 6 on main and 7 on the branch.
const TWO_PRICES = `${CAFE}
git switch -c prices
echo "tea 7" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 6" >> menu.txt
git commit -am "Tea costs 7"
git switch main
echo "tea 6" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 6" >> menu.txt
git commit -am "Tea costs 6"`

// The checkpoint, one step after the other.
const FRIDAY = `${OPEN}
${MENU}
git add .
git commit -m "Add the menu"
echo "monday to friday 7 to 6" > hours.txt
echo "saturday 9 to 2" >> hours.txt
git add .
git commit -m "Add the opening hours"
git switch -c catering
echo "We cook for your party. Prices" > catering.txt
git add .
git commit -m "Start a page about catering"
git switch main
git switch -c summer
echo "tea 5" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 7" >> menu.txt
echo "iced tea 6" >> menu.txt
echo "call Budi about the ice" > notes.txt`
const SUMMER_SAVED = `${FRIDAY}
git add menu.txt
git commit -m "Add the summer drinks"
git switch main
echo "tea 5" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 5" >> menu.txt
git commit -am "Juice is cheaper this week"`
const SUMMER_LIVE = `${SUMMER_SAVED}
git merge summer
echo "tea 5" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 5" >> menu.txt
echo "iced tea 6" >> menu.txt
git add menu.txt
git commit -m "Merge the summer drinks"
echo "closed" > hours.txt
git commit -am "Change the hours"
echo "Terrace is open" > terrace.txt
git add terrace.txt
git commit -m "Add the terrace"`

export const git = definePath({
  slug: "git",
  title: "Git",
  summary:
    "Save versions of your project, undo mistakes and work on it with others",
  levels: [
    {
      id: "basic",
      goal: "save your work, get an old version back and merge two branches",
      lessons: [
        {
          slug: "save-points",
          title: "Save your work with commits",
          summary: "Keep a copy of your whole project that you can go back to",
          blocks: [
            {
              kind: "read",
              title: "A commit saves a version of your project",
              body: "Git is a program that keeps the old versions of your project, so you don't need files like menu-final-2.txt. Each version you save is called a commit. It holds a copy of all your files, the way they were at that moment.\n\nYou make one with two commands. `git add .` says which files to take along, and the dot means everything in this folder. `git commit -m` makes the commit. The `m` stands for message, a short note between quotes that says what's new.\n\nIn the drawing, the little town on the table is your project, and each jar is a commit. The code below saves a menu. Git answers with your note, and with how many files and lines are new.",
              figure: "jars",
              setup: `${OPEN}
${MENU}`,
              code: {
                lang: "git",
                run: true,
                src: `git add .
git commit -m "Add the menu"`,
              },
            },
            {
              kind: "write",
              title: "Make your first commit",
              prompt:
                "This is a terminal, a place to type commands. Type yours after the `$` and press Enter. Your folder has one new file, hours.txt, with the opening hours of your café. Save it in a commit, with a note of your own about what's new",
              lang: "git",
              setup: `${OPEN}
${HOURS}`,
              solution: `git add .
git commit -m "Add the opening hours"`,
              goal: [
                {
                  say: "There's no commit yet",
                  ok: (repo) => repo.log().length > 0,
                },
                {
                  say: "Your commit doesn't have hours.txt in it",
                  ok: (repo) => "hours.txt" in (repo.at()?.files ?? {}),
                },
              ],
              hints: [
                "You need two commands: one that says which files to take along, and one that makes the commit",
                "Both commands are in the code of the reading step. Only the note between the quotes has to be different",
                "Type git add with a dot first, and then git commit with -m and your note between quotes",
              ],
            },
            {
              kind: "quiz",
              title: "Which files are in a commit",
              question:
                "Your first commit has menu.txt and hours.txt. You change only menu.txt and commit again. What's in the second commit?",
              options: [
                "Only the lines that changed",
                "Only menu.txt",
                "Both files, with hours.txt the way it was",
              ],
              answer: 2,
              why: "A commit has all the files, including the ones you didn't change. That's why you can get the whole project back from any single commit. When Git shows you which lines changed, it works that out by comparing two commits",
            },
            {
              kind: "write",
              title: "Change a file and commit it again",
              prompt:
                "Tea costs 6 from now on. Change that in the menu, and save the new menu in a second commit. To change a file, open it under Files and press Edit",
              lang: "git",
              setup: `${OPEN}
${MENU}
git add .
git commit -m "Add the menu"`,
              solution: `cat > menu.txt <<'END'
tea 6
coffee 8
juice 6
END
git add .
git commit -m "Tea costs 6 now"`,
              goal: [
                {
                  say: "The menu in your folder doesn't say `tea 6` yet, with a small t",
                  ok: (repo) =>
                    /^tea 6 *$/m.test(repo.folder["menu.txt"] ?? ""),
                },
                {
                  say: "The new price is in your folder, but not in a commit",
                  ok: (repo) =>
                    /^tea 6 *$/m.test(repo.at()?.files["menu.txt"] ?? ""),
                },
                {
                  say: "Coffee or juice is gone from the menu, but only the price of tea had to change",
                  ok: (repo) =>
                    /^coffee 8 *$/m.test(repo.at()?.files["menu.txt"] ?? "") &&
                    /^juice 6 *$/m.test(repo.at()?.files["menu.txt"] ?? ""),
                },
              ],
              hints: [
                "Changing a file doesn't change the commit you already have. So after the change you have to save again",
                "Open menu.txt under Files, change the number and save the file. After that you need the same two commands as for your first commit",
                "When the file says tea 6, type git add with a dot, and then git commit with -m and a note",
              ],
            },
            {
              kind: "quiz",
              title: "What Git can give you back",
              question:
                "You make a commit at noon and keep writing in the same file until three. Then you delete the file by accident. What can Git give you back?",
              options: [
                "The file as it was at noon",
                "The file as it was at three, because Git saves while you type",
                "Nothing, because the file is deleted",
              ],
              answer: 0,
              why: "Git doesn't save anything by itself, it only keeps what you commit. The last commit is from noon, so the three hours of writing after it are lost. That's why it helps to commit often, for example every time something works",
            },
            {
              kind: "read",
              title: "Set up Git on your own computer",
              body: "In these lessons Git already knows who you are. On your own computer you have to tell it once, because your name and email are written in every commit you make. `git config --global` keeps a setting for all your projects.\n\nThe first two lines of the code set your name and your email. The third one makes sure that the first branch of a new project is called `main`, like in these lessons, because some versions of Git still call it master. What a branch is comes later in this level.\n\n`cd` goes into the folder of your project, and `git init` starts Git there. You do that once for every project.",
              code: {
                lang: "bash",
                src: `git config --global user.name "Ana"
git config --global user.email "ana@kelas.example"
git config --global init.defaultBranch main

cd my-project
git init`,
              },
            },
          ],
        },
        {
          slug: "choose",
          title: "Choose what goes in a commit",
          summary:
            "Use the staging area to commit only the changes that are ready",
          blocks: [
            {
              kind: "read",
              title: "The staging area holds your next commit",
              body: "Often you've changed several things, and only one of them is ready to be saved. For that, Git has the staging area. It's a place between your folder and your commits, and it holds what goes in the next commit. `git add` with a file's name puts the new version of that file there. A commit then saves only what's in the staging area.\n\nIn the drawing, the tray is the staging area. The tree is done, so it goes on the tray. The wall isn't, so it stays on the table.\n\nIn the code, only hours.txt gets added, so now it's staged. `git status` lists it under `Changes to be committed`. jobs.txt is a new file under `Untracked files`: Git doesn't keep it yet.",
              figure: "tray",
              setup: `${CAFE}
echo "open 9 to 5" > hours.txt
echo "We're looking for a cook" > jobs.txt`,
              code: {
                lang: "git",
                run: true,
                src: `git add hours.txt
git status`,
              },
            },
            {
              kind: "write",
              title: "Commit one file and leave the other out",
              prompt:
                "Coffee costs 9 now, and you've already changed that in menu.txt. You've also started a new page, cakes.txt, but it's only half done. Make a commit with the new price, and leave cakes.txt out of it",
              lang: "git",
              setup: `${CAFE}
echo "tea 5" > menu.txt
echo "coffee 9" >> menu.txt
echo "juice 6" >> menu.txt
echo "carrot cake" > cakes.txt`,
              solution: `git add menu.txt
git commit -m "Coffee costs 9 now"`,
              goal: [
                {
                  say: "The new price of coffee isn't in a commit yet",
                  ok: (repo) =>
                    /^coffee 9 *$/m.test(repo.at()?.files["menu.txt"] ?? ""),
                },
                {
                  say: "The page about cakes is in your commit too",
                  ok: (repo) => !("cakes.txt" in (repo.at()?.files ?? {})),
                },
                {
                  say: "The page about cakes is gone from your folder. Press Start over and try again",
                  ok: (repo) => "cakes.txt" in repo.folder,
                },
              ],
              hints: [
                "A commit saves what's in the staging area. Which file should be in there, and which one shouldn't?",
                "The dot after git add means everything. In the same place you can write the name of one file",
                "Type git add menu.txt, and then make the commit like before",
              ],
            },
            {
              kind: "write",
              title: "Take a file out of the staging area",
              prompt:
                "You typed `git add .` too quickly, so the half-finished cakes.txt is in the staging area too. Take it out again without losing the file, and then commit only the new price. Ask Git for the status, and it tells you which command takes a file out",
              lang: "git",
              setup: `${CAFE}
echo "tea 5" > menu.txt
echo "coffee 9" >> menu.txt
echo "juice 6" >> menu.txt
echo "carrot cake" > cakes.txt
git add .`,
              solution: `git restore --staged cakes.txt
git commit -m "Coffee costs 9 now"`,
              goal: [
                {
                  say: "The page about cakes is gone from your folder. Press Start over and try again",
                  ok: (repo) => "cakes.txt" in repo.folder,
                },
                {
                  say: "The new price of coffee isn't in a commit yet",
                  ok: (repo) =>
                    /^coffee 9 *$/m.test(repo.at()?.files["menu.txt"] ?? ""),
                },
                {
                  say: "The page about cakes is in your commit too",
                  ok: (repo) => !("cakes.txt" in (repo.at()?.files ?? {})),
                },
              ],
              hints: [
                "You don't have to know this command by heart. Ask Git what's in the staging area, and read the whole answer",
                "In the answer of git status, one line ends with to unstage, which means taking it out. Use that command with the name of the file",
                "git restore --staged cakes.txt takes the file out. The menu is still in the staging area, so you can commit right after that",
              ],
            },
            {
              kind: "quiz",
              title: "Change a file after git add",
              question:
                "You add the menu with tea at 6, and after that you change the price to 7. In the drawing, the same letter means the same text. Which price goes in the next commit?",
              setup: `${CAFE}
echo "tea 6" > menu.txt
git add menu.txt
echo "tea 7" > menu.txt`,
              see: ["files"],
              options: [
                "7, because that's what the file in your folder says",
                "6, because that's what it was when you typed `git add`",
                "Both, because Git keeps every change",
              ],
              answer: 1,
              why: "`git add` puts a copy of the file in the staging area, the way it is at that moment. That copy says 6. The 7 is only in your folder, until you use `git add` again. In between, `git status` lists menu.txt twice: once as staged, and once as changed after that",
            },
            {
              kind: "sort",
              title: "Which changes belong together",
              question:
                "You're making a commit that adds a page with the new opening hours. Which of these changes belong in it too?",
              groups: ["Same commit", "Another commit"],
              items: [
                {
                  text: "The bottom of every page still has the old hours, and you update them",
                  group: 0,
                  why: "These are the same hours in a second place. Without this change, the site would show two different times",
                },
                {
                  text: "You notice that juice has been spelled wrong for months, and you fix it",
                  group: 1,
                  why: "The spelling has nothing to do with the hours. If you undo the hours one day, the spelling should stay fixed",
                },
                {
                  text: "You mistyped a number in the new hours, and you correct it",
                  group: 0,
                  why: "You haven't saved the wrong number yet, so correcting it is part of adding the hours",
                },
                {
                  text: "You rename all thirty photos, so their names are easier to read",
                  group: 1,
                  why: "The photos have nothing to do with the hours. Whoever looks up the hours later would have to read past thirty new names",
                },
                {
                  text: "You add the new page to the list of pages, so visitors can find it",
                  group: 0,
                  why: "Without that line nobody finds the page, so the hours aren't really on the site yet",
                },
              ],
              hint: "If you had to undo the new hours tomorrow, should this change go away with them?",
            },
          ],
        },
        {
          slug: "what-changed",
          title: "See what changed",
          summary: "Three commands that show your changes and never touch them",
          blocks: [
            {
              kind: "read",
              title: "Check your changes with status, diff and log",
              body: "Before you commit, look at what's going in. Three commands show you, and none of them changes anything.\n\n`git status` lists the files that changed, and which of them are staged. `git diff` shows the lines. A minus means that a line was taken out, a plus that it came in. So an edited line shows up twice: the old one with a minus, the new one with a plus. `git log` lists the commits, newest first. With `--oneline`, each takes one line.\n\nIn the code, the café now opens at 9 and no longer at 8, so the diff has one minus and one plus. The lines above them say which file it is. In the log, every commit starts with its short name, like `104cf75`.",
              setup: `${CAFE}
echo "open 9 to 5" > hours.txt`,
              code: {
                lang: "git",
                run: true,
                src: `git diff
git log --oneline`,
              },
            },
            {
              kind: "write",
              title: "Commit only what you changed yourself",
              prompt:
                "You changed one price in the menu: juice costs 7 now. While you were getting a coffee, the cat walked over the keyboard, and it changed something too. Find out what changed, and commit only your own change",
              lang: "git",
              setup: `${CAFE}
echo "Jalan Melati 12" > address.txt
git add .
git commit -m "Add the address"
echo "tea 5" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 7" >> menu.txt
echo "open 8 to 5jjjjjj" > hours.txt`,
              solution: `git diff
git add menu.txt
git commit -m "Juice costs 7 now"`,
              goal: [
                {
                  say: "The new price of juice isn't in a commit yet",
                  ok: (repo) =>
                    /^juice 7 *$/m.test(repo.at()?.files["menu.txt"] ?? ""),
                },
                {
                  say: "What the cat typed got into a commit. Press Start over and leave it out",
                  ok: (repo) =>
                    repo
                      .log()
                      .every(
                        (c) =>
                          c.files["hours.txt"] ===
                            repo.start.at()?.files["hours.txt"] ||
                          repo.start.has("HEAD", c.id)
                      ),
                },
              ],
              hints: [
                "First find out which files changed, and then which lines in them. You've seen a command for each",
                "git diff shows every changed line. In which file is the change something you didn't write?",
                "Add only menu.txt to the staging area, and then commit",
              ],
            },
            {
              kind: "quiz",
              title: "Read the minus and plus signs",
              question:
                "This is what `git diff` prints. What happened to the menu since the last commit?",
              setup: `${CAFE}
echo "tea 5" > menu.txt
echo "coffee 9" >> menu.txt`,
              code: { lang: "git", run: true, src: "git diff" },
              options: [
                "Coffee got more expensive, and juice is gone",
                "Coffee and juice are gone, and there's a second coffee",
                "Coffee got cheaper, and juice is new",
              ],
              answer: 0,
              why: "Git has no sign for a line that was edited. It shows the old line, `coffee 8`, with a minus and the new one, `coffee 9`, with a plus. So coffee went from 8 to 9. Juice only has a minus, so it's gone. Tea has no sign, so it didn't change",
            },
            {
              kind: "quiz",
              title: "When git diff prints nothing",
              question:
                "You change the price of tea and type `git add .`. Then you type `git diff`, and it prints nothing. Where's your change?",
              setup: `${CAFE}
echo "tea 6" > menu.txt
git add .`,
              see: ["files"],
              options: [
                "It's gone, so you have to type it again",
                "Already in a commit",
                "In the staging area",
              ],
              answer: 2,
              why: "`git diff` compares your folder with the staging area. After `git add .` those two are the same, so there's nothing to show. `git diff --staged` compares the staging area with the last commit. Use that one right before you commit, to see what's going in",
            },
            {
              kind: "quiz",
              title: "Choose the most useful note",
              question:
                "In May someone asks why coffee got more expensive in March. You look for the answer in the log. Which note helps you most?",
              options: [
                "New prices for March",
                "Change coffee 8 to coffee 9 in menu.txt",
                "Coffee costs 9, beans got more expensive",
                "Fix the price of coffee",
              ],
              answer: 2,
              why: "The commit itself already shows which lines changed, and in which file. What it can't show is why you did it. This is the only note that gives the reason: the beans got more expensive. The others only say that something changed",
            },
          ],
        },
        {
          slug: "take-back",
          title: "Undo changes you haven't committed",
          summary: "Put a file back the way it was, and know what you lose",
          blocks: [
            {
              kind: "read",
              title: "git restore undoes the changes in a file",
              body: "You tried something in menu.txt, and now you want the old version back. `git restore menu.txt` does that. It takes the version from the staging area and writes it over the file in your folder. If you haven't staged the file since your last commit, that's the version from that commit.\n\nWhat you typed in the file since then is gone. Git can't bring it back, because it never had a copy of it. So look at `git diff` first, because it shows the lines you're about to lose.\n\nIn the code, `cat` prints what's in a file. Before the restore, the menu only says `hmmm`. After it, the three prices are back.",
              setup: `${CAFE}
echo "hmmm" > menu.txt`,
              code: {
                lang: "git",
                run: true,
                src: `cat menu.txt
git restore menu.txt
cat menu.txt`,
              },
            },
            {
              kind: "write",
              title: "Undo one file and keep the other",
              prompt:
                "You changed two files. The new opening hours in hours.txt are good, and you want to keep working on them. The prices in menu.txt are a mess. Get the menu from the last commit back, and change nothing else",
              lang: "git",
              setup: `${CAFE}
echo "tea" > menu.txt
echo "tea 55" >> menu.txt
echo "???" >> menu.txt
echo "open 9 to 6" > hours.txt`,
              solution: "git restore menu.txt",
              goal: [
                {
                  say: "Your new opening hours are gone. Press Start over and try again",
                  ok: (repo) => /9 to 6/.test(repo.folder["hours.txt"] ?? ""),
                },
                {
                  say: "The menu in your folder isn't the one from the last commit yet",
                  ok: (repo) =>
                    repo.folder["menu.txt"] ===
                    repo.start.at()?.files["menu.txt"],
                },
                {
                  say: "Your commits changed, but only the file in your folder had to. Press Start over",
                  ok: (repo) => repo.at()?.id === repo.start.at()?.id,
                },
                {
                  say: "The menu in the staging area is still the messy one",
                  ok: (repo) =>
                    repo.staged["menu.txt"] === repo.folder["menu.txt"],
                },
              ],
              hints: [
                "You don't have to type the old menu again, because the last commit still has it",
                "The command from the reading step takes the name of a file. A dot would mean every file, so what would happen to the hours?",
                "Type git restore menu.txt",
              ],
            },
            {
              kind: "write",
              title: "Get a deleted file back",
              prompt:
                "You cleaned up your folder and deleted hours.txt by accident. Get it back the way it was in the last commit",
              lang: "git",
              setup: `${CAFE}
rm hours.txt`,
              solution: "git restore hours.txt",
              goal: [
                {
                  say: "hours.txt isn't in your folder yet, or it isn't the same as in the last commit",
                  ok: (repo) =>
                    repo.folder["hours.txt"] ===
                    repo.start.at()?.files["hours.txt"],
                },
              ],
              hints: [
                "Is the file gone from the last commit too, or only from your folder?",
                "For Git, deleting a file is a change like any other. You undid a change in the last exercise",
                "Type git restore hours.txt",
              ],
            },
            {
              kind: "sort",
              title: "Which work can Git bring back",
              question:
                "In each of these cases something is missing from your folder. Can Git still bring it back?",
              groups: ["Git still has it", "Gone for good"],
              items: [
                {
                  text: "You committed the menu yesterday, and today you deleted the file",
                  group: 0,
                  why: "Yesterday's commit still has the whole file",
                },
                {
                  text: "You wrote two new lines in the menu, never staged them, and typed `git restore .`",
                  group: 1,
                  why: "The old file was written over your two lines, and they were never copied anywhere else",
                },
                {
                  text: "You made a new file, never added it, and deleted it from your folder",
                  group: 1,
                  why: "Without `git add` or a commit, no copy of this file was ever made",
                },
                {
                  text: "You deleted hours.txt, and then you committed that too",
                  group: 0,
                  why: "The newest commit doesn't have the file, but the commit before it does",
                },
                {
                  text: "The ten lines you wrote after your commit at noon, before you typed `git restore menu.txt`",
                  group: 1,
                  why: "The commit has the menu as it was at noon. The ten lines came later, and they were never staged or committed",
                },
              ],
              hint: "Was exactly this text ever staged or committed?",
            },
            {
              kind: "write",
              title: "Undo a change that's already staged",
              prompt:
                "You typed `git add .`, and only then you saw that every price in the menu is wrong. Get the menu from the last commit back, in the staging area and in your folder",
              lang: "git",
              setup: `${CAFE}
echo "tea 50" > menu.txt
echo "coffee 80" >> menu.txt
echo "juice 60" >> menu.txt
git add .`,
              solution: `git restore --staged menu.txt
git restore menu.txt`,
              goal: [
                {
                  say: "The wrong menu is still in the staging area, so it would go in the next commit",
                  ok: (repo) =>
                    repo.staged["menu.txt"] ===
                    repo.start.at()?.files["menu.txt"],
                },
                {
                  say: "The staging area is right again, but the menu in your folder isn't",
                  ok: (repo) =>
                    repo.folder["menu.txt"] ===
                    repo.start.at()?.files["menu.txt"],
                },
                {
                  say: "Your commits changed, but this wrong menu didn't have to be in any commit. Press Start over",
                  ok: (repo) => repo.at()?.id === repo.start.at()?.id,
                },
              ],
              hints: [
                "git restore copies the version from the staging area to your folder. Which version is in the staging area now?",
                "The menu is wrong in two places, so fix the staging area first and then your folder. git status tells you the command for each",
                "Type git restore --staged menu.txt first. After that, type the same without --staged",
              ],
            },
          ],
        },
        {
          slug: "old-version",
          title: "Get an old version of a file back",
          summary:
            "Take one file out of an older commit and keep the rest as it is",
          blocks: [
            {
              kind: "read",
              title: "Every commit still has all its files",
              body: "Sometimes you only see a mistake after you've committed it. Then you need the file from an older commit. Each line of `git log --oneline` starts with the short name of a commit, and with that name you can get any file out of it.\n\n`git show` prints the file as it was in that commit. You write the commit's name, a colon and the file. `git restore --source` puts that version in your folder. Then you commit it like any other change, so the commits in between stay in the history, which is the list of all commits.\n\nIn the code, the newest commit made the menu too short. `104cf75` is the commit before it, so the old menu comes from there.",
              setup: `${CAFE}
echo "tea 9" > menu.txt
git commit -am "Try a shorter menu"`,
              code: {
                lang: "git",
                run: true,
                src: `git log --oneline
git show 104cf75:menu.txt
git restore --source 104cf75 menu.txt`,
              },
            },
            {
              kind: "write",
              title: "Bring back a deleted page",
              prompt:
                "A while ago somebody deleted the page about cakes, cakes.txt, and committed that. Customers want the page back, the way it was. Find the last commit that still had the file, and make a new commit that has it again",
              lang: "git",
              setup: `${CAFE}
${CAKES}
git add .
git commit -m "Add a page about cakes"
git rm cakes.txt
git commit -m "No more cakes"
echo "open 9 to 6" > hours.txt
git commit -am "Open an hour longer"`,
              solution: `git log --oneline
git restore --source HEAD~2 cakes.txt
git add cakes.txt
git commit -m "Bring back the cakes"`,
              goal: [
                {
                  say: "cakes.txt isn't in your folder yet, or it doesn't say the same as before",
                  ok: (repo) =>
                    (repo.folder["cakes.txt"] ?? "").trim() ===
                    "carrot cake 4\napple pie 5",
                },
                {
                  say: "The page about cakes is in your folder, but not in a commit yet",
                  ok: (repo) => "cakes.txt" in (repo.at()?.files ?? {}),
                },
                {
                  say: "The opening hours went back to an older version too, and they had to stay",
                  ok: (repo) =>
                    /9 to 6/.test(repo.at()?.files["hours.txt"] ?? ""),
                },
                {
                  say: "Older commits are gone from your branch. Press Start over and leave them where they are",
                  ok: (repo) => repo.has("HEAD", repo.start.at()?.id),
                },
              ],
              hints: [
                "Read the notes in the log. Which commit deleted the cakes, and which commits came before that one?",
                "You need the short name of the commit that added the cakes, and the command from the reading step that puts an old version in your folder",
                "Type git restore --source, then that short name, then cakes.txt. After that, add the file and commit",
              ],
            },
            {
              kind: "quiz",
              title: "What happens to the commits in between",
              question:
                "On Thursday you take the menu out of Monday's commit, and save it in a new commit. What happened to the commits of Tuesday and Wednesday?",
              options: [
                "They're still there, and Thursday's commit comes after them",
                "They're gone, because you went back to Monday",
                "They're still there, but they have Monday's menu now",
              ],
              answer: 0,
              why: "You didn't change any old commit. You added a new one on Thursday, and the menu in it happens to be the one from Monday. So if Monday's menu turns out to be wrong too, you can still take the one from Wednesday",
            },
            {
              kind: "write",
              title: "Find the commit that broke the menu",
              prompt:
                "One of the last commits put a single price for everything in the menu. Find out which commit that was. Bring back the menu from right before it, leave the other files the way they are now, and commit the result",
              lang: "git",
              setup: `${CAFE}
echo "tea 6" > menu.txt
echo "coffee 9" >> menu.txt
echo "juice 7" >> menu.txt
git commit -am "New prices for this year"
echo "everything 20" > menu.txt
git commit -am "Make the menu simpler"
echo "Jalan Melati 12" > address.txt
git add .
git commit -m "Add the address"
echo "open 7 to 5" > hours.txt
git commit -am "Open an hour earlier"`,
              solution: `git log --oneline
git restore --source HEAD~3 menu.txt
git commit -am "Back to a price for every drink"`,
              goal: [
                {
                  say: "The menu still has one price for everything",
                  ok: (repo) =>
                    !/everything/.test(repo.folder["menu.txt"] ?? "every"),
                },
                {
                  say: "That's not the menu from right before that commit. It had this year's new prices for tea, coffee and juice",
                  ok: (repo) =>
                    (repo.folder["menu.txt"] ?? "").trim() ===
                    "tea 6\ncoffee 9\njuice 7",
                },
                {
                  say: "The menu is right in your folder, but not in a commit yet",
                  ok: (repo) =>
                    /juice 7/.test(repo.at()?.files["menu.txt"] ?? ""),
                },
                {
                  say: "The address or the opening hours changed too, and they had to stay",
                  ok: (repo) =>
                    "address.txt" in (repo.at()?.files ?? {}) &&
                    /7 to 5/.test(repo.at()?.files["hours.txt"] ?? ""),
                },
                {
                  say: "Older commits are gone from your branch. Press Start over and leave them where they are",
                  ok: (repo) => repo.has("HEAD", repo.start.at()?.id),
                },
              ],
              hints: [
                "git show with a commit, a colon and menu.txt prints the menu of that moment. The commit that broke it already has the bad menu, so which one do you need?",
                "The log has the newest commit at the top. So the commit from right before another one is on the line below it",
                "Type git restore --source, the short name of New prices for this year, and menu.txt. Then commit",
              ],
            },
          ],
        },
        {
          slug: "keep-secrets-out",
          title: "Keep secrets out of your commits",
          summary:
            "Why deleting a password isn't enough, and how to leave files out",
          blocks: [
            {
              kind: "read",
              title: "A deleted secret is still in the older commits",
              body: "Say you committed a file with the code of a safe in it. You notice it, delete the file, and commit again. The newest commit doesn't have the code, but the one before it still does. Whoever gets your project gets all its commits, so they can read the code there.\n\nSo once a secret was in a commit you shared, treat it as known. Replace it first: a new code, password or key. Then the old one opens nothing anymore. Cleaning up comes after that.\n\nIn the drawing, the key in jar 2 is the secret, and the blue lock is the new code. The code below prints safe.txt from the older commit, and the code of the safe is still in it.",
              figure: "old-key",
              setup: `${CAFE}
echo "the safe opens with 4719" > safe.txt
git add .
git commit -m "Add a note about the safe"
git rm safe.txt
git commit -m "Oops, remove the code"`,
              code: {
                lang: "git",
                run: true,
                src: `git log --oneline
git show 0952342:safe.txt`,
              },
            },
            {
              kind: "quiz",
              title: "A key that was public for ten minutes",
              question:
                "By accident you put a key for payments on a public site for code. After ten minutes you notice it, and remove it with a new commit. Nobody wrote to you about it. Can you keep using that key?",
              options: [
                "Yes, in ten minutes nobody finds one line in all that code",
                "Yes, as long as the log shows that nobody copied it",
                "No, somebody may have it by now, and the old commit still shows it",
                "Yes, if you make the project private now",
              ],
              answer: 2,
              why: "There are programs that read all new public code, day and night, and they can find a key within minutes. They don't write to you, and no log tells you who looked. Making the project private only keeps out people who come later. So ask for a new key, and switch the old one off",
            },
            {
              kind: "read",
              title: ".gitignore lists the files Git should leave out",
              body: "It's safer when a secret never gets in a commit. In a file called `.gitignore` you list what Git should leave out, one name per line. `photos/` with a slash at the end is a whole folder, and `*.log` is every file that ends in .log. After that, `git add .` skips them.\n\nThis only works for files Git doesn't keep yet. If a file is in a commit already, `git rm --cached` with its name takes it out of the next one. The file stays in your folder.\n\nIn the code, `echo` with `>` writes the text `secret.txt` in the file `.gitignore`. So `git status` lists the new file jobs.txt, but not secret.txt.",
              setup: `${CAFE}
echo "wifi: kopi-enak-123" > secret.txt
echo "We're looking for a cook" > jobs.txt`,
              code: {
                lang: "git",
                run: true,
                src: `echo "secret.txt" > .gitignore
git status`,
              },
            },
            {
              kind: "write",
              title: "Commit everything except the key",
              prompt:
                "`key.txt` has the code that opens the till, and your program needs that file in this folder. Commit everything else that's new. Also make sure that `git add .` never takes key.txt along, now or next week",
              lang: "git",
              setup: `${CAFE}
echo "till key: 7731" > key.txt
echo "Jalan Melati 12" > address.txt`,
              solution: `echo "key.txt" > .gitignore
git add .
git commit -m "Add the address and keep the key out"`,
              next: `git add .
git commit --allow-empty -m "Next week"`,
              goal: [
                {
                  say: "The key is gone from your folder, but your program needs it. Press Start over",
                  ok: (repo) => /7731/.test(repo.folder["key.txt"] ?? ""),
                },
                {
                  say: "The key got into a commit, and it stays in the history. Press Start over",
                  ok: (repo) =>
                    repo.branches.every((name) =>
                      repo.log(name).every((c) => !("key.txt" in c.files))
                    ),
                },
                {
                  say: "The address isn't in a commit yet",
                  ok: (repo) => "address.txt" in (repo.at()?.files ?? {}),
                },
                {
                  say: "If somebody types `git add .` next week, the key still gets into a commit",
                  ok: (repo) =>
                    !("key.txt" in (repo.next.in("cafe").at()?.files ?? {})),
                },
                {
                  say: "The list of files to leave out isn't in a commit, so nobody else has it",
                  ok: (repo) => ".gitignore" in (repo.at()?.files ?? {}),
                },
              ],
              hints: [
                "You could leave the key out by hand every time. But if you forget it once, it's in the history. How can Git remember it for you?",
                "First write the name of the key's file in .gitignore. echo with > makes a file, or use touch to make an empty one and then press Edit",
                'Type echo "key.txt" > .gitignore. After that you can add everything with a dot, and commit',
              ],
            },
            {
              kind: "write",
              title: "Take a file out of Git and keep it in your folder",
              prompt:
                "`settings.txt` has the code of the printer in it, and it's already in a commit. The printer has a new code now, and you've changed it in the file. Make a commit that no longer has settings.txt, and make sure `git add .` won't take it along again. The file has to stay in your folder",
              lang: "git",
              setup: `${CAFE}
echo "print with code 2468" > settings.txt
git add .
git commit -m "Add settings"
echo "print with code 9753" > settings.txt`,
              solution: `echo "settings.txt" > .gitignore
git rm --cached settings.txt
git add .gitignore
git commit -m "Stop keeping the settings"`,
              next: `git add .
git commit --allow-empty -m "Next week"`,
              goal: [
                {
                  say: "settings.txt is gone from your folder, or the new code isn't in it. Press Start over",
                  ok: (repo) => /9753/.test(repo.folder["settings.txt"] ?? ""),
                },
                {
                  say: "The new code got into a commit, and it stays in the history. Press Start over",
                  ok: (repo) =>
                    repo
                      .log()
                      .every(
                        (c) => !/9753/.test(c.files["settings.txt"] ?? "")
                      ),
                },
                {
                  say: "The newest commit still has settings.txt",
                  ok: (repo) =>
                    !(
                      "settings.txt" in
                      (repo.at()?.files ?? { "settings.txt": "" })
                    ),
                },
                {
                  say: "If somebody types `git add .` next week, the file gets into a commit again",
                  ok: (repo) =>
                    !(
                      "settings.txt" in (repo.next.in("cafe").at()?.files ?? {})
                    ),
                },
                {
                  say: "The list of files to leave out isn't in a commit, so nobody else has it",
                  ok: (repo) => ".gitignore" in (repo.at()?.files ?? {}),
                },
                {
                  say: "Another file is gone from your commit too, but only settings.txt had to go",
                  ok: (repo) =>
                    "menu.txt" in (repo.at()?.files ?? {}) &&
                    "hours.txt" in (repo.at()?.files ?? {}),
                },
              ],
              hints: [
                "Two things have to happen: the file has to leave the next commit, and Git shouldn't pick it up again later",
                "The reading step about .gitignore has a form of git rm that leaves the file in your folder. For the second part you made a list in the last exercise",
                "Write settings.txt in .gitignore, type git rm --cached settings.txt, add .gitignore to the staging area, and commit",
              ],
            },
            {
              kind: "essay",
              title: "Answer a friend about a password",
              question:
                "A friend writes: my email password got into our shared project by accident. But I deleted it in the next commit, so it's fine. What do you tell your friend, and what should happen now?",
              points: [
                "The older commit still has the password, and everyone who has the project can read it there",
                "The password has to be replaced, and that comes before any cleaning up",
              ],
              sample:
                "It isn't fine yet. When you deleted it, you made a new commit without the password, but the commit before it still has it. Everyone with a copy of the project can read it there. Change the password of your email right now, because somebody may already have it. When the old one doesn't work anymore, it hardly matters that it's still in the history. After that, put the file in .gitignore, so it doesn't happen again.",
            },
          ],
        },
        {
          slug: "branch",
          title: "Work on a branch",
          summary: "Try something new while main stays the way it is",
          blocks: [
            {
              kind: "read",
              title: "A branch is a name that points to a commit",
              body: "Customers see what's on `main`, the first branch of the project. You want to work on a page about cakes, but a page that's only half done shouldn't be on the site. So you make a branch of your own. A branch isn't a copy of your folder. It's only a name that points to a commit.\n\n`git switch -c cakes` makes the branch `cakes` and goes to it. The `c` stands for create. When you commit now, `cakes` moves to the new commit, and `main` stays where it was. `git branch` lists the branches, with a star in front of the one you're on.\n\nIn the drawing, each jar is a commit and each branch is a label on a jar. The dark label is the branch you're on.",
              figure: "labels",
              setup: CAFE,
              code: {
                lang: "git",
                run: true,
                src: `git switch -c cakes
git branch`,
              },
            },
            {
              kind: "write",
              title: "Commit on a new branch",
              prompt:
                "The page about cakes is in your folder, in cakes.txt. Commit it on a new branch called `cakes`. The branch `main` has to stay exactly the way it is",
              lang: "git",
              setup: `${CAFE}
${CAKES}`,
              solution: `git switch -c cakes
git add .
git commit -m "Add a page about cakes"`,
              goal: [
                {
                  say: "There's no branch called `cakes` yet",
                  ok: (repo) => repo.branches.includes("cakes"),
                },
                {
                  say: "There's a new commit on `main`, and `main` had to stay the way it was",
                  ok: (repo) =>
                    repo.at("main")?.id === repo.start.at("main")?.id,
                },
                {
                  say: "The page isn't in a commit on `cakes` yet",
                  ok: (repo) => "cakes.txt" in (repo.at("cakes")?.files ?? {}),
                },
              ],
              hints: [
                "A commit goes on the branch you're on. So what has to come first, the branch or the commit?",
                "In the drawing, the dark name is the branch you're on. Make sure it's the right one before you commit",
                "Type git switch -c cakes, and then add and commit like before",
              ],
            },
            {
              kind: "quiz",
              title: "Why the file isn't in your folder",
              question:
                "You committed cakes.txt on the branch `cakes`. Now you type `git switch main`, and the file is gone from your folder. What happened?",
              setup: `${WITH_CAKES}
git switch main`,
              see: ["graph", "files"],
              options: [
                "Git deleted it, so you have to write it again",
                "It's in the commit on `cakes`, and comes back when you switch to that branch",
                "It moved to another folder, because every branch has its own",
              ],
              answer: 1,
              why: "There's only one folder. When you switch, Git changes the files in it to the ones from the last commit of that branch. The last commit of `main` doesn't have cakes.txt. Type `git switch cakes`, and the file is back. That works because you committed it first",
            },
            {
              kind: "write",
              title: "Change something on main in between",
              prompt:
                "You're working on `cakes` when somebody calls: tea costs 6 now, and that has to be on the site right away. Commit the new price on `main`. The page about cakes isn't finished, so it shouldn't end up there, and the branch `cakes` stays the way it is",
              lang: "git",
              setup: WITH_CAKES,
              solution: `git switch main
cat > menu.txt <<'END'
tea 6
coffee 8
juice 6
END
git commit -am "Tea costs 6 now"`,
              goal: [
                {
                  say: "On `main`, tea doesn't cost 6 yet",
                  ok: (repo) =>
                    /^tea 6 *$/m.test(repo.at("main")?.files["menu.txt"] ?? ""),
                },
                {
                  say: "Coffee or juice is gone from the menu on `main`, but only the price of tea had to change",
                  ok: (repo) =>
                    (repo.at("main")?.files["menu.txt"] ?? "")
                      .split("\n")
                      .map((l) => l.trim())
                      .filter(Boolean)
                      .sort()
                      .join() === "coffee 8,juice 6,tea 6",
                },
                {
                  say: "The page about cakes is on `main` now",
                  ok: (repo) =>
                    !("cakes.txt" in (repo.at("main")?.files ?? {})),
                },
                {
                  say: "The branch `cakes` changed, and it had to stay the way it was. Press Start over",
                  ok: (repo) =>
                    repo.at("cakes")?.id === repo.start.at("cakes")?.id,
                },
              ],
              hints: [
                "Which branch are you on now, and which one should get the price?",
                "Switch to main first. Then change the menu under Files, and commit it like before",
                "Type git switch main and change tea to 6. Then type git add . and git commit with -m and a note",
              ],
            },
            {
              kind: "quiz",
              title: "Why Git doesn't let you switch",
              question:
                "You're on the branch `prices`, and you changed the menu without committing it. Now you want to switch to `main`, but Git refuses. What is it protecting?",
              setup: `${TWO_PRICES}
git switch prices
echo "tea 7" > menu.txt
echo "coffee 9" >> menu.txt`,
              code: { lang: "git", run: true, src: "git switch main" },
              options: [
                "Your change, because it's only in your folder",
                "`main`, because nobody may change the menu there",
                "`prices`, because that branch has to be merged first",
              ],
              answer: 0,
              why: "`main` has another version of the menu. To switch, Git would have to write that version over yours, and there's no copy of yours anywhere. So make a commit on `prices` first, even when the work is only half done. Then you can switch, and go on with it later",
            },
          ],
        },
        {
          slug: "merge",
          title: "Merge a branch",
          summary: "Bring the finished work of one branch to another",
          blocks: [
            {
              kind: "read",
              title: "A merge brings the work of one branch to another",
              body: "The page about cakes is finished, and it should be on `main`. That's what a merge is for. First switch to the branch that should get the work. Then type `git merge` with the name of the branch it comes from.\n\nWhat Git does depends on `main`. If `main` got no new commits since you made the branch, Git only moves the name `main` forward, to the last commit of `cakes`. If `main` did get new commits, Git makes one extra commit that joins the two, called a merge commit.\n\nThe drawing shows the second case, because `main` got new opening hours in the meantime. The commit at the top is the merge commit. It has a line to the last commit of each branch. The branch `cakes` doesn't change.",
              setup: `${WITH_CAKES}
git switch main
echo "open 9 to 5" > hours.txt
git commit -am "Open an hour later"
git merge cakes`,
              see: ["graph"],
              code: {
                lang: "bash",
                src: "git switch main\ngit merge cakes",
              },
            },
            {
              kind: "write",
              title: "Put the finished page on main",
              prompt:
                "The page about cakes is finished, and it's in a commit on the branch `cakes`. Merge that branch, so `main` has the page too",
              lang: "git",
              setup: WITH_CAKES,
              solution: `git switch main
git merge cakes`,
              goal: [
                {
                  say: "`main` doesn't have the page about cakes yet",
                  ok: (repo) => "cakes.txt" in (repo.at("main")?.files ?? {}),
                },
                {
                  say: "The page is on `main`, but the branch `cakes` isn't merged into it yet",
                  ok: (repo) => repo.has("main", repo.start.at("cakes")?.id),
                },
              ],
              hints: [
                "A merge changes the branch you're on. Which branch is that now?",
                "First switch to the branch that should get the page",
                "Type git switch main, and then git merge cakes",
              ],
            },
            {
              kind: "order",
              title: "From a new branch to main",
              prompt:
                "You're on `main`, and `cakes.txt` is new in your folder. Put the commands in order: save the page on its own branch, bring it to `main`, and remove the branch",
              pieces: [
                { text: "git switch -c cakes", needs: [] },
                { text: "git add cakes.txt", needs: [] },
                {
                  text: 'git commit -m "Add cakes"',
                  needs: [0, 1],
                  early:
                    "A commit saves what's staged, on the branch you're on. Here the file wasn't staged yet, or you were still on `main`",
                },
                {
                  text: "git switch main",
                  needs: [2],
                  early:
                    "The page isn't in a commit on `cakes` yet, so there's nothing to bring to `main`",
                },
                {
                  text: "git merge cakes",
                  needs: [3],
                  early:
                    "`git merge cakes` brings the commits of `cakes` to the branch you're on. Here `cakes` has no commit with the page yet, or you're not on `main`",
                },
                {
                  text: "git branch -d cakes",
                  needs: [4],
                  early:
                    "Git refuses. `-d` only deletes a branch that exists, that you're not on, and whose commits are already on the branch you're on",
                },
              ],
              start: [4, 2, 5, 1, 3, 0],
              hint: "Ask this for every command: which branch are you on when it runs, and which branch does it change?",
              why: "`git merge cakes` brings the commits of `cakes` to the branch you're on, so you switch to `main` before it. `cakes` itself doesn't change. The first two commands can go either way, because Git takes staged files along to a new branch",
              run: {
                lang: "git",
                setup: `${CAFE}
${CAKES}`,
              },
            },
            {
              kind: "write",
              title: "Merge a branch and delete it",
              prompt:
                "While you worked on the page about cakes, somebody changed the hours on `main`. Make sure `main` has both the page and the new hours. After that you don't need the branch `cakes` anymore, so delete it. `git branch -d` with its name does that",
              lang: "git",
              setup: `${WITH_CAKES}
git switch main
echo "open 9 to 5" > hours.txt
git commit -am "Open an hour later"`,
              solution: `git merge cakes
git branch -d cakes`,
              goal: [
                {
                  say: "`main` doesn't have the page about cakes yet",
                  ok: (repo) => "cakes.txt" in (repo.at("main")?.files ?? {}),
                },
                {
                  say: "The new hours are gone from `main`",
                  ok: (repo) =>
                    /9 to 5/.test(repo.at("main")?.files["hours.txt"] ?? ""),
                },
                {
                  say: "The branch `cakes` is still there",
                  ok: (repo) => !repo.branches.includes("cakes"),
                },
              ],
              hints: [
                "Merge first and delete after that. If you do it the other way around, Git refuses",
                "You're on main already, so you can merge right away",
                "Type git merge cakes, and then git branch -d cakes",
              ],
            },
            {
              kind: "quiz",
              title: "Why Git doesn't delete the branch",
              question:
                "You're on `main` and want to delete the branch `cakes`, but Git refuses. What's the reason?",
              setup: `${WITH_CAKES}
git switch main`,
              code: { lang: "git", run: true, src: "git branch -d cakes" },
              options: [
                "The branch is broken and needs to be repaired",
                "`main` doesn't have the commit of `cakes`, so it would be hard to find again",
                "You have to be on a branch to delete it",
              ],
              answer: 1,
              why: "Deleting a branch only deletes a name. But if no other name leads to its commits, they're hard to find again. So `git branch -d` first checks if the branch you're on has those commits too. After a merge `main` has them, and then the branch can go",
            },
          ],
        },
        {
          slug: "conflict",
          title: "Solve a merge conflict",
          summary:
            "Decide which version is right when two branches changed the same line",
          blocks: [
            {
              kind: "read",
              title: "A conflict is a line that both branches changed",
              body: "On `main` tea now costs 6, and on `prices` it costs 7. Git can't know which price is right, so the merge stops halfway and you decide. That's called a conflict. Nothing is broken, and no commit is lost.\n\nIn the file, Git writes both versions between three marker lines. In the code, `tea 6` is from `main`, the branch you're on, and `tea 7` is from `prices`. You remove the markers and leave the right line. Then `git add` tells Git that the file is solved, and `git commit` finishes the merge. `git merge --abort` goes back to before the merge.\n\nIn the drawing, both branches changed the roof. What only one of them changed, Git puts together itself.",
              figure: "two-roofs",
              setup: TWO_PRICES,
              code: {
                lang: "git",
                run: true,
                src: `git merge prices
cat menu.txt`,
              },
            },
            {
              kind: "quiz",
              title: "Read the marker lines",
              question:
                "This time you're on `prices`, and you merged `main` into it. That gave a conflict in the menu. What does coffee cost on `main`?",
              setup: `${CAFE}
git switch -c prices
echo "tea 5" > menu.txt
echo "coffee 11" >> menu.txt
echo "juice 6" >> menu.txt
git commit -am "Coffee costs 11"
git switch main
echo "tea 5" > menu.txt
echo "coffee 9" >> menu.txt
echo "juice 6" >> menu.txt
git commit -am "Coffee costs 9"
git switch prices
git merge main`,
              code: { lang: "git", run: true, src: "cat menu.txt" },
              options: ["9", "11", "8, like in the first commit"],
              answer: 0,
              why: "Above `=======` is the version of the branch you're on. Git calls that `HEAD`, and here it's `prices` with 11. Below it is the version of the branch you're merging, and its name is on the last marker line: `main`, with 9. Tea and juice are outside the markers, so there's nothing to decide about them",
            },
            {
              kind: "write",
              title: "Solve a conflict in the menu",
              prompt:
                "Merge `prices` into `main`. That gives a conflict, so you asked the owner: tea costs 7, and coffee and juice keep their price. Make the menu say that, and finish the merge",
              lang: "git",
              setup: TWO_PRICES,
              solution: `git merge prices
cat > menu.txt <<'END'
tea 7
coffee 8
juice 6
END
git add menu.txt
git commit -m "Merge the new prices"`,
              goal: [
                {
                  say: "`prices` isn't merged into `main` yet",
                  ok: (repo) =>
                    repo.busy || repo.has("main", repo.start.at("prices")?.id),
                },
                {
                  say: "A commit is gone from `main`. Press Start over and merge the two branches",
                  ok: (repo) => repo.has("main", repo.start.at("main")?.id),
                },
                {
                  say: "There are still marker lines in the menu, with <<<<<<<, ======= or >>>>>>>",
                  ok: (repo) =>
                    !/^(?:<<<<<<<|=======|>>>>>>>)/m.test(
                      repo.folder["menu.txt"] ?? ""
                    ),
                },
                {
                  say: "The menu isn't what the owner said: tea 7, coffee 8 and juice 6, each of them once",
                  ok: (repo) =>
                    (repo.folder["menu.txt"] ?? "")
                      .split("\n")
                      .map((l) => l.trim())
                      .filter(Boolean)
                      .sort()
                      .join() === "coffee 8,juice 6,tea 7",
                },
                {
                  say: "The menu is right in your folder, but it isn't in a commit on `main` yet, so the merge isn't finished",
                  ok: (repo) =>
                    !repo.busy &&
                    repo.at("main")?.files["menu.txt"] ===
                      repo.folder["menu.txt"],
                },
              ],
              hints: [
                "When the merge stops, you have to fix the file yourself. What should a customer read in the menu?",
                "Open menu.txt under Files. Keep the right line for tea, and remove the other one and the three marker lines",
                "When the file looks like a normal menu, type git add menu.txt, and then git commit with -m and a note",
              ],
            },
            {
              kind: "write",
              title: "Stop a merge halfway",
              prompt:
                "You're in the middle of a merge with a conflict, but there are customers waiting and you have no time for it now. Get everything back to how it was before the merge, so you can start again tonight",
              lang: "git",
              setup: `${TWO_PRICES}
git merge prices`,
              solution: "git merge --abort",
              goal: [
                {
                  say: "Git is still in the middle of the merge",
                  ok: (repo) => !repo.busy,
                },
                {
                  say: "There's a new commit on `main`, and you wanted to go back to before the merge. Press Start over",
                  ok: (repo) =>
                    repo.at("main")?.id === repo.start.at("main")?.id,
                },
                {
                  say: "The menu isn't the one from before the merge",
                  ok: (repo) =>
                    repo.folder["menu.txt"] ===
                    repo.start.at()?.files["menu.txt"],
                },
              ],
              hints: [
                "You don't have to repair the file by hand. Git still knows how everything was before the merge",
                "git status tells you what you can do now. Read the lines between brackets",
                "Type git merge --abort",
              ],
            },
            {
              kind: "quiz",
              title: "Commit a conflict without opening the file",
              question:
                "Somebody gets a conflict in the menu. They don't open the file, and type `git add .` and then `git commit`. Git accepts it. What do customers see on the site?",
              options: [
                "The old menu, because the conflict isn't solved",
                "The menu of the branch that was merged, because it's newer",
                "A menu with both prices, and the marker lines around them",
              ],
              answer: 2,
              why: "With `git add` you tell Git that the conflict is solved, and Git doesn't check the text of the file. So it commits the file the way it is, with the markers. Remove them before you add the file, and look at `git diff --staged` before you commit",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "Put the summer drinks on the site",
          summary:
            "One change has to go live today, and another one has to wait",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "What has to be done today",
              body: "You take care of the site of a café. Customers see what's on `main`. It's Friday afternoon, and the owner wants the new summer drinks on the site today. You've written them on the branch `summer`, but they're not in a commit yet.\n\nThere's also a branch called `catering`. The page on it stops in the middle of a sentence, so it can't go on the site yet.\n\nIn this checkpoint you commit the drinks, put them on `main`, and fix something that somebody else broke on the site. At the end you explain to the owner where the catering page is.",
            },
            {
              kind: "write",
              title: "Commit the summer drinks",
              prompt:
                "You're on the branch `summer`. The menu with the summer drinks is done, but it isn't in a commit yet. The folder also has notes.txt, a note to yourself that nobody else should see. Commit only what has to go on the site",
              lang: "git",
              setup: FRIDAY,
              solution: `git status
git add menu.txt
git commit -m "Add the summer drinks"`,
              goal: [
                {
                  say: "The iced tea isn't in a commit on `summer` yet",
                  ok: (repo) =>
                    /iced tea 6/.test(
                      repo.at("summer")?.files["menu.txt"] ?? ""
                    ),
                },
                {
                  say: "The menu in your commit isn't the one that was in the folder. Press Start over",
                  ok: (repo) =>
                    repo.at("summer")?.files["menu.txt"] ===
                    repo.start.folder["menu.txt"],
                },
                {
                  say: "Your own note got into a commit too. Press Start over",
                  ok: (repo) =>
                    repo.log("summer").every((c) => !("notes.txt" in c.files)),
                },
                {
                  say: "Something changed on `main` or `catering`, and those had to stay the way they were. Press Start over",
                  ok: (repo) =>
                    repo.at("main")?.id === repo.start.at("main")?.id &&
                    repo.at("catering")?.id === repo.start.at("catering")?.id,
                },
              ],
              hints: [
                "Not everything in the folder should be in the commit",
                "Add one file to the staging area, and look at what's in there before you commit",
                "git add menu.txt, then commit",
              ],
            },
            {
              kind: "write",
              title: "Merge the drinks into main",
              prompt:
                "Get the summer drinks on `main`. In the meantime somebody changed the price of juice there. The owner tells you on the phone what's right: juice costs 5, iced tea costs 6, and the other prices stay. The page about catering still has to wait",
              lang: "git",
              setup: SUMMER_SAVED,
              solution: `git merge summer
cat > menu.txt <<'END'
tea 5
coffee 8
juice 5
iced tea 6
END
git add menu.txt
git commit -m "Merge the summer drinks"`,
              goal: [
                {
                  say: "`main` doesn't have the summer drinks yet",
                  ok: (repo) =>
                    (repo.busy && repo.branch === "main") ||
                    /iced tea/.test(repo.at("main")?.files["menu.txt"] ?? ""),
                },
                {
                  say: "A commit is gone from `main`. Press Start over and merge the two branches",
                  ok: (repo) => repo.has("main", repo.start.at("main")?.id),
                },
                {
                  say: "Customers would see marker lines in the menu, with <<<<<<<, ======= or >>>>>>>",
                  ok: (repo) =>
                    !/^(?:<<<<<<<|=======|>>>>>>>)/m.test(
                      repo.folder["menu.txt"] ?? ""
                    ),
                },
                {
                  say: "The menu isn't what the owner said: tea 5, coffee 8, juice 5 and iced tea 6, each of them once",
                  ok: (repo) =>
                    (repo.folder["menu.txt"] ?? "")
                      .split("\n")
                      .map((l) => l.trim())
                      .filter(Boolean)
                      .sort()
                      .join() === "coffee 8,iced tea 6,juice 5,tea 5",
                },
                {
                  say: "The menu is right, but it isn't in a commit on `main` yet",
                  ok: (repo) =>
                    !repo.busy &&
                    repo.at("main")?.files["menu.txt"] ===
                      repo.folder["menu.txt"],
                },
                {
                  say: "The half-finished page about catering or your own note is on the site. Press Start over",
                  ok: (repo) =>
                    !("catering.txt" in (repo.at("main")?.files ?? {})) &&
                    !("notes.txt" in (repo.at("main")?.files ?? {})),
                },
              ],
              hints: [
                "Which branch has to change, and are you on it?",
                "Both branches changed the line about juice, so there's a conflict. Make the file look like the menu the owner told you",
                "Type git merge summer, fix menu.txt under Files, and then type git add menu.txt and git commit",
              ],
            },
            {
              kind: "write",
              title: "Get the right opening hours back",
              prompt:
                "The owner calls again: the site says the café is closed. A few commits ago somebody changed hours.txt. Bring back the hours from before that change, leave everything else on `main` the way it is, and commit it there",
              lang: "git",
              setup: SUMMER_LIVE,
              solution: `git log --oneline
git restore --source HEAD~2 hours.txt
git commit -am "Bring back the opening hours"`,
              goal: [
                {
                  say: "`main` still says that the café is closed",
                  ok: (repo) =>
                    !/closed/.test(
                      repo.at("main")?.files["hours.txt"] ?? "closed"
                    ),
                },
                {
                  say: "Those aren't the hours from before the change",
                  ok: (repo) =>
                    repo.at("main")?.files["hours.txt"] ===
                    repo.start.log()[3]?.files["hours.txt"],
                },
                {
                  say: "Something else changed on `main` too. The terrace, the drinks and the other files had to stay. Press Start over",
                  ok: (repo) =>
                    Object.keys(repo.at("main")?.files ?? {}).join() ===
                      Object.keys(repo.start.at("main")?.files ?? {}).join() &&
                    repo.at("main")?.files["menu.txt"] ===
                      repo.start.at("main")?.files["menu.txt"],
                },
                {
                  say: "Commits are gone from `main`, and they had to stay. Press Start over",
                  ok: (repo) => repo.has("main", repo.start.at("main")?.id),
                },
              ],
              hints: [
                "The right hours are in an older commit. Which one was the last that still had them?",
                "The notes in the log tell you which commit changed the hours. You need the commit right before that one",
                "Type git restore --source, that short name and hours.txt, and then commit",
              ],
            },
            {
              kind: "essay",
              title: "Explain where the catering page is",
              question:
                "The owner opens the folder on your laptop and says: the page about catering is gone, and you worked on it for two days! Explain where the page is, why it isn't on the site, and what happens when it's done.",
              points: [
                "The page is safe in a commit on its own branch, and it only shows up in the folder when you switch to that branch",
                "It isn't on the site because the site is main, and catering wasn't merged into it",
                "When it's done, the branch gets merged into main",
              ],
              sample:
                "Nothing is gone. The page is saved in a commit on a branch of its own, called catering. Right now I'm working on main, so the folder shows the files of main. When I switch to the branch catering, the page is back in the folder. Customers see what's on main, and I kept the page away from there because it stops in the middle of a sentence. When it's done, I merge that branch into main, and then it's on the site too.",
            },
          ],
        },
      ],
    },
    intermediate,
  ],
})
