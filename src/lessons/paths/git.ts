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
  summary: "Save your work, undo mistakes and work together without fear",
  levels: [
    {
      id: "basic",
      goal: "save your work and undo a mistake without fear",
      lessons: [
        {
          slug: "save-points",
          title: "Save points",
          summary: "A commit keeps a copy of your whole project",
          blocks: [
            {
              kind: "read",
              title: "A jar for every version",
              body: "You know the folder with menu-new.txt and menu-final-2.txt. Git keeps old versions without the mess. Picture your project as a little town on a table. A commit puts a copy of the whole town in a jar. It takes two commands: `git add .` takes everything along, the dot means all of it. `git commit -m` makes the jar, with your note between quotes.",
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
              title: "Your first commit",
              prompt:
                "This is a terminal: type what comes after the `$` and press Enter. Save the opening hours of your café in a commit, with a note of your own about what's new",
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
                "It takes two lines: one that says which files to take along, and one that makes the commit",
                "The step before this one shows both. The note goes between quotes",
                "First git add with a dot, then git commit with -m and your note",
              ],
            },
            {
              kind: "quiz",
              title: "What's in the jar",
              question:
                "Your first commit has menu.txt and hours.txt. You change only menu.txt and commit again. What's in the second commit?",
              options: [
                "Only the lines that changed",
                "Only menu.txt",
                "Both files, with hours.txt as it was",
              ],
              answer: 2,
              why: "A commit has every file, also the ones you didn't touch. Git shows you what changed by comparing two commits. That's why you can take the whole project back out of any of them",
            },
            {
              kind: "write",
              title: "Tea costs 6 now",
              prompt:
                "Tea costs 6 from now on. Change that in the menu, and save it as a new commit. To change a file, open it under Files and press Edit",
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
                  say: "Coffee or juice is gone from the menu, and only tea had to change",
                  ok: (repo) =>
                    /^coffee 8 *$/m.test(repo.at()?.files["menu.txt"] ?? "") &&
                    /^juice 6 *$/m.test(repo.at()?.files["menu.txt"] ?? ""),
                },
              ],
              hints: [
                "A commit only knows what you gave it. After you change a file, the same two lines are needed again",
                "Open menu.txt under Files, change the number and save the file. Then look at the first step of this lesson",
                "When the file says tea 6: git add with a dot, then git commit with -m and a note",
              ],
            },
            {
              kind: "quiz",
              title: "Three hours of work",
              question:
                "You make a commit at noon and go on writing until three. Then you delete the file by accident. What can Git give you back?",
              options: [
                "The file as it was at noon",
                "The file as it was at three, because Git saves while you type",
                "Nothing, deleted is deleted",
              ],
              answer: 0,
              why: "Git only keeps what you commit, and it never does that by itself. So make small commits, every time something works. It's the cheapest insurance there is",
            },
            {
              kind: "read",
              title: "On your own computer",
              body: "In here Git knows you already. On your own computer it asks who you are before the first commit, because your name goes on every one. Tell it once. The third line calls your first branch `main`, like in these lessons, because some versions still say master. Then `git init` starts Git in a folder, once per project.",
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
          title: "Choose what goes in",
          summary: "The staging area is a tray for the next commit",
          blocks: [
            {
              kind: "read",
              title: "The tray",
              body: "You fixed a price, and you're halfway through a page about cakes. The price should be saved, the page isn't ready. So there's a tray in between, with your last commit on it. `git add` with a name puts the new version of that file there, and a commit saves the tray. Git calls it the staging area. `git status` says what's new on it.",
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
              title: "Only the price",
              prompt:
                "Coffee costs 9 now, and that's in the menu already. The page in cakes.txt is only half done. Make a commit with the price, and leave the cakes out of it",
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
                  say: "The cakes are in your commit too",
                  ok: (repo) => !("cakes.txt" in (repo.at()?.files ?? {})),
                },
                {
                  say: "The page about cakes is gone from your folder. Press Start over and try again",
                  ok: (repo) => "cakes.txt" in repo.folder,
                },
              ],
              hints: [
                "A commit takes what's on the tray. What should be on it, and what not?",
                "The dot after git add means everything. You can write the name of one file there",
                "git add menu.txt, and then the commit as before",
              ],
            },
            {
              kind: "write",
              title: "One too many",
              prompt:
                "You were too quick: with `git add .` the half page about cakes is on the tray too. Take it off without losing it, and then save only the price",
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
                  say: "The cakes are in your commit too",
                  ok: (repo) => !("cakes.txt" in (repo.at()?.files ?? {})),
                },
              ],
              hints: [
                "You don't have to remember how. Ask Git what's on the tray, and read the whole answer",
                "git status has a line that ends with to unstage. Put the name of the file in it",
                "git restore --staged cakes.txt takes it off. The menu is still on the tray, so the commit comes right after",
              ],
            },
            {
              kind: "quiz",
              title: "Changed once more",
              question:
                "You put the menu on the tray, and after that you change the price once more. Files that have the same letter are the same. Which price does the next commit get?",
              setup: `${CAFE}
echo "tea 6" > menu.txt
git add menu.txt
echo "tea 7" > menu.txt`,
              see: ["files"],
              options: [
                "The last one, because that's what's in the folder",
                "The one from when you typed `git add`",
                "Both, one after the other",
              ],
              answer: 1,
              why: "`git add` puts a copy on the tray, the way the file is at that moment. What you change later isn't on it until you add it again. `git status` then lists the same file twice",
            },
            {
              kind: "sort",
              title: "One commit or two",
              question:
                "You're adding the opening hours to the site. Which changes go in that commit?",
              groups: ["Along with it", "On its own"],
              items: [
                {
                  text: "The hours were in the footer too, and there they were still the old ones",
                  group: 0,
                  why: "It's the same change in two places. With one of them missing, the site says two different things",
                },
                {
                  text: "You see that juice has been spelled wrong for months, and fix it",
                  group: 1,
                  why: "It has nothing to do with the hours. If you ever undo the hours, the spelling should stay fixed",
                },
                {
                  text: "You mistyped a number in the new hours and correct it",
                  group: 0,
                  why: "Nobody has seen the wrong number yet. It's part of getting the hours right",
                },
                {
                  text: "You tidy up the names of all the photos while you're in there",
                  group: 1,
                  why: "Whoever looks for the hours later has to read past thirty photos",
                },
                {
                  text: "The hours need a new line in the list of pages, or nobody finds them",
                  group: 0,
                  why: "Without that line the hours aren't really on the site",
                },
              ],
              hint: "If you had to undo the hours tomorrow, should this change go away too?",
            },
          ],
        },
        {
          slug: "what-changed",
          title: "What changed",
          summary: "Three commands that only look and never touch",
          blocks: [
            {
              kind: "read",
              title: "Look before you save",
              body: "Not sure where you are? Three commands tell you, and they never change anything. `git status`: which files changed, and what's on the tray. `git diff`: which lines. A minus went away, a plus is new, so a changed line shows up as both. `git log`: the commits that led to where you are, newest first. With `--oneline` each one is a line.",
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
              title: "The cat on the keyboard",
              prompt:
                "You changed one price. While you got a coffee, the cat walked over the keyboard. Find out what changed, and commit only what you did yourself: juice costs 7 now",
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
                  say: "The cat's work got into a commit. Press Start over and leave it out",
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
                "First find out which files changed, and then which lines in them. You know a command for both",
                "git diff shows every changed line. Which file has nonsense in it?",
                "Put only menu.txt on the tray, and commit",
              ],
            },
            {
              kind: "quiz",
              title: "Read the minus",
              question: "What happened to the menu since the last commit?",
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
              why: "Git doesn't have a sign for a changed line. It takes the old one out with a minus and puts the new one in with a plus. Juice only has a minus, so it's gone. Tea has no sign, so it's the same",
            },
            {
              kind: "quiz",
              title: "Nothing to see",
              question:
                "You change the price of tea and type `git add .`. Then `git diff` prints nothing at all. Where's your change?",
              setup: `${CAFE}
echo "tea 6" > menu.txt
git add .`,
              see: ["files"],
              options: [
                "It's gone, so type it again",
                "In a commit already",
                "On the tray",
              ],
              answer: 2,
              why: "`git diff` compares your folder with the tray, and those two are the same now. `git diff --staged` compares the tray with the last commit. That's the one to read right before you commit",
            },
            {
              kind: "quiz",
              title: "Ten weeks later",
              question:
                "In May someone asks why coffee got more expensive in March. You look in the log. Which note helps you most?",
              options: [
                "New prices for March",
                "Change coffee 8 to coffee 9 in menu.txt",
                "Coffee costs 9, beans got more expensive",
                "Fix the price of coffee",
              ],
              answer: 2,
              why: "Git can always show you which lines changed, and in which file. Why you did it is the one thing only you know. That's what the note is for",
            },
          ],
        },
        {
          slug: "take-back",
          title: "Take it back",
          summary: "Undo what isn't saved yet, and know what that costs",
          blocks: [
            {
              kind: "read",
              title: "Back to the last save",
              body: "You tried something, and now the menu is a mess. `git restore menu.txt` puts the file back the way it was when you last staged or committed it. Know the price: what you typed since then is gone, and Git can't bring it back, because it never had it. So read `git diff` first. That's what you're about to lose.",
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
              title: "One mess, one good change",
              prompt:
                "You changed two files. The new opening hours are good and you want to keep working on them. The menu is a mess. Get the menu from the last commit back, and nothing else",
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
                  say: "Your commits changed, and here only the file had to. Press Start over",
                  ok: (repo) => repo.at()?.id === repo.start.at()?.id,
                },
                {
                  say: "The menu on the tray is still the messy one",
                  ok: (repo) =>
                    repo.staged["menu.txt"] === repo.folder["menu.txt"],
                },
              ],
              hints: [
                "You don't have to type the old menu again. The last commit still has it",
                "The command from the first step takes the name of a file. What would a dot do here?",
                "Type git restore menu.txt",
              ],
            },
            {
              kind: "write",
              title: "Where are the hours",
              prompt:
                "You cleaned up your folder and threw away hours.txt by accident. Get it back",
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
                "For Git a deleted file is a change like any other, and you know how to take back a change",
                "Type git restore hours.txt",
              ],
            },
            {
              kind: "sort",
              title: "Can Git bring it back",
              question: "Something is missing. Can Git still bring it back?",
              groups: ["Git has it", "Gone for good"],
              items: [
                {
                  text: "You committed the menu yesterday, and today you deleted the file",
                  group: 0,
                  why: "Yesterday's commit has the whole file",
                },
                {
                  text: "You added two pages to the committed menu, never staged them, and typed `git restore .`",
                  group: 1,
                  why: "Git put the old files over your text, and it never had a copy of what you wrote",
                },
                {
                  text: "You made a new file, never told Git about it, and deleted it in your folder",
                  group: 1,
                  why: "A file that was never added is a file Git doesn't know",
                },
                {
                  text: "You deleted hours.txt and committed that too",
                  group: 0,
                  why: "The newest commit doesn't have the file, but the one before it still does",
                },
                {
                  text: "Ten lines you changed after your commit of noon, before you restored that file",
                  group: 1,
                  why: "The version of noon is there, but those ten lines were never staged or committed",
                },
              ],
              hint: "Did Git ever get a copy of exactly this?",
            },
            {
              kind: "write",
              title: "It's on the tray already",
              prompt:
                "This time you typed `git add .` before you saw it: every price in the menu is wrong. Nothing of it may stay. Get the menu back to the last commit, in your folder and on the tray",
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
                  say: "The wrong menu is still on the tray, so the next commit would take it along",
                  ok: (repo) =>
                    repo.staged["menu.txt"] ===
                    repo.start.at()?.files["menu.txt"],
                },
                {
                  say: "The tray is right again, but the menu in your folder isn't",
                  ok: (repo) =>
                    repo.folder["menu.txt"] ===
                    repo.start.at()?.files["menu.txt"],
                },
                {
                  say: "Your commits changed, and here nothing had to be saved or removed. Press Start over",
                  ok: (repo) => repo.at()?.id === repo.start.at()?.id,
                },
              ],
              hints: [
                "git restore takes the version on the tray. Which one is on the tray now?",
                "Two places are wrong, so go from left to right in the drawing: first the tray, then the folder. git status tells you how to do both",
                "git restore --staged menu.txt first. After that, the same without --staged",
              ],
            },
          ],
        },
        {
          slug: "old-version",
          title: "Get an old version back",
          summary: "Take one file out of any commit",
          blocks: [
            {
              kind: "read",
              title: "Every jar is still there",
              body: "The mistake can be older than your last commit. Every commit has a short name in `git log --oneline`, and every commit has all the files. So name the commit and the file: `git show` prints that version, and `git restore --source` puts it in your folder. Then commit it, as something new. Everything in between stays in the history.",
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
              title: "The cakes are back on the menu",
              prompt:
                "A while ago somebody took the page about cakes off the site. Customers want it back, the way it was. Find the last commit that still had cakes.txt, and make a new commit where it's back",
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
                  say: "cakes.txt isn't in your folder yet, or it's not the way it was",
                  ok: (repo) =>
                    (repo.folder["cakes.txt"] ?? "").trim() ===
                    "carrot cake 4\napple pie 5",
                },
                {
                  say: "The cakes are in your folder, but not in a commit yet",
                  ok: (repo) => "cakes.txt" in (repo.at()?.files ?? {}),
                },
                {
                  say: "The opening hours went back in time too, and they had to stay",
                  ok: (repo) =>
                    /9 to 6/.test(repo.at()?.files["hours.txt"] ?? ""),
                },
                {
                  say: "Older commits are gone from your branch. Press Start over and leave them where they are",
                  ok: (repo) => repo.has("HEAD", repo.start.at()?.id),
                },
              ],
              hints: [
                "Read the notes in the log. After which commit were the cakes gone, and which one came before that?",
                "Use the short name of the commit that added the cakes, together with the command from the first step",
                "git restore --source, then that short name, then cakes.txt. After that, add and commit it",
              ],
            },
            {
              kind: "quiz",
              title: "What about the rest",
              question:
                "On Thursday you take the menu from Monday out of the history and commit it. What happened to the commits of Tuesday and Wednesday?",
              options: [
                "They're still there, with Thursday's on top",
                "They're gone, because you went back to Monday",
                "They're still there, but their menu is Monday's now",
              ],
              answer: 0,
              why: "A commit never changes. You made a new one that happens to have an old menu in it. If Monday's menu was a mistake too, Wednesday's is still there to take back",
            },
            {
              kind: "write",
              title: "One price for everything",
              prompt:
                "Since one of the last commits, the menu has a single price for everything. Find out which commit did that. The menu should be the one from right before it again, and the rest of the site has to stay the way it is now. Save it when it's right",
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
                  say: "That's not the menu from right before it. It had the new prices of this year, for tea, coffee and juice",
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
                "git show with the name of a commit and menu.txt tells you what the menu was then. The commit where it went wrong already has the bad one, so which do you need?",
                "In the log, the one right below it is the one before it",
                "git restore --source with the short name of New prices for this year, then menu.txt. Then commit",
              ],
            },
          ],
        },
        {
          slug: "keep-secrets-out",
          title: "Keep secrets out",
          summary: "What was in a commit once stays in the history",
          blocks: [
            {
              kind: "read",
              title: "The key in the old jar",
              body: "You committed a file with the code of the safe in it. You saw it, deleted the file, and committed again. Safe? No. The newest jar doesn't have it, but the one before it does. And whoever gets your project gets all the jars. So a code that was shared is a code somebody knows. Replace it first. Cleaning up comes after that.",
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
              title: "Only ten minutes",
              question:
                "By accident you put a key for payments on a public site for code. After ten minutes you see it, and remove it with a new commit. Nobody wrote to you about it. Can you go on using that key?",
              options: [
                "Yes, in ten minutes nobody finds one line in all that code",
                "Yes, as long as the log shows that nobody copied it",
                "No, somebody may have it by now, and the old commit still shows it",
                "Yes, if you make the project private now",
              ],
              answer: 2,
              why: "Programs read all new public code, day and night, and find a key within minutes. They don't write to you, and no log tells you who looked. Making it private only stops the next one. So ask for a new key and switch the old one off",
            },
            {
              kind: "read",
              title: "A list of what stays home",
              body: "Better not to commit it at all. In a file called `.gitignore` you list what Git shouldn't see, one a line. A folder ends with a slash, and `*.log` means every file that ends in .log. This only works for files Git doesn't know yet. If one is in a commit already, `git rm --cached` makes Git let go of it, and your file stays.",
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
              title: "Everything but the key",
              prompt:
                "`key.txt` opens the till, and your program needs it in this folder. Commit everything else that's new. And make sure that `git add .` never takes the key along, also not next week",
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
                  say: "The key is gone from your folder, and your program needs it. Press Start over",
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
                  say: "Next week somebody types `git add .`, and then the key is in a commit after all",
                  ok: (repo) =>
                    !("key.txt" in (repo.next.in("cafe").at()?.files ?? {})),
                },
                {
                  say: "Your list of what to leave out isn't in a commit, so nobody else has it",
                  ok: (repo) => ".gitignore" in (repo.at()?.files ?? {}),
                },
              ],
              hints: [
                "You can leave the key out by hand every time. But what if you forget it once?",
                "Write the name of the key's file in .gitignore first. echo with > makes a file, or use touch and then Edit",
                'echo "key.txt" > .gitignore, and after that everything can go on the tray with a dot',
              ],
            },
            {
              kind: "write",
              title: "It's in there already",
              prompt:
                "`settings.txt` has the code of the printer in it, and Git has been keeping it for a while. The printer has a new code now. From now on Git should leave this file alone, and it has to stay in your folder. Make that commit",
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
                  say: "Next week somebody types `git add .`, and then the file is in a commit again",
                  ok: (repo) =>
                    !(
                      "settings.txt" in (repo.next.in("cafe").at()?.files ?? {})
                    ),
                },
                {
                  say: "Your list of what to leave out isn't in a commit, so nobody else has it",
                  ok: (repo) => ".gitignore" in (repo.at()?.files ?? {}),
                },
                {
                  say: "Another file is gone from your commit too, and only settings.txt had to go",
                  ok: (repo) =>
                    "menu.txt" in (repo.at()?.files ?? {}) &&
                    "hours.txt" in (repo.at()?.files ?? {}),
                },
              ],
              hints: [
                "Two things have to happen: Git has to let go of the file, and it shouldn't take it up again",
                "For the first there's a form of git rm that leaves your file alone. For the second you made a list in the step before",
                "Put settings.txt in .gitignore, then git rm --cached settings.txt, then stage the list and commit",
              ],
            },
            {
              kind: "essay",
              title: "It's gone, isn't it",
              question:
                "A friend writes: my email password got into our shared project by accident. But I deleted it in the next commit, so it's fine. What do you tell your friend, and what should happen now?",
              points: [
                "The older commit still has the password, and everyone who has the project can read it there",
                "The password has to be replaced, and that comes before any cleaning up",
              ],
              sample:
                "It isn't fine. Deleting it made a new commit without the password, but the commit before it still has it, and everyone with a copy of the project can look in there. Change the password of your email right now, because somebody may already have it. When the old one doesn't work anymore, it hardly matters that it's in the history. After that, put the file in .gitignore so it doesn't happen again.",
            },
          ],
        },
        {
          slug: "branch",
          title: "A line of its own",
          summary: "A branch is a name on a commit",
          blocks: [
            {
              kind: "read",
              title: "A label on a jar",
              body: "Customers see what's on `main`. You want to try cakes, and `main` has to stay right in the meantime. So make a branch. It's not a copy of your folder, but a name on a commit, like a label on a jar. `git switch -c` makes one and goes there. From then on that label moves along with your commits, and the others stay.",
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
              title: "Try something new",
              prompt:
                "The page about cakes is in your folder. Save it on a new branch called `cakes`, so `main` stays exactly the way it is",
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
                  say: "`main` moved, and it had to stay where it was",
                  ok: (repo) =>
                    repo.at("main")?.id === repo.start.at("main")?.id,
                },
                {
                  say: "The page isn't in a commit on `cakes` yet",
                  ok: (repo) => "cakes.txt" in (repo.at("cakes")?.files ?? {}),
                },
              ],
              hints: [
                "A commit goes on the branch you're on. So what comes first, the branch or the commit?",
                "In the drawing, the dark name is the branch you're on. Make sure it's the right one before you commit",
                "git switch -c cakes, and then add and commit as always",
              ],
            },
            {
              kind: "quiz",
              title: "Where are my cakes",
              question:
                "You type `git switch main`, and cakes.txt is gone from your folder. What happened?",
              setup: `${WITH_CAKES}
git switch main`,
              see: ["graph", "files"],
              options: [
                "Git deleted it, so you have to write it again",
                "It's in the commit of `cakes`, and comes back when you go there",
                "It moved to another folder, one for every branch",
              ],
              answer: 1,
              why: "There's one folder, and Git fills it with the files of the commit you're on. `main` never had the page. Type `git switch cakes` and it's back. That's only safe because it's in a commit",
            },
            {
              kind: "write",
              title: "Quickly something else",
              prompt:
                "You're working on the cakes when somebody calls: tea costs 6 now, and that can't wait. Save the new price on `main`, without a crumb of cake in it",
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
                  say: "Coffee or juice is gone from the menu on `main`, and only tea had to change",
                  ok: (repo) =>
                    (repo.at("main")?.files["menu.txt"] ?? "")
                      .split("\n")
                      .map((l) => l.trim())
                      .filter(Boolean)
                      .sort()
                      .join() === "coffee 8,juice 6,tea 6",
                },
                {
                  say: "There's cake on `main` now",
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
                "Go to main first. Then change the menu under Files, and save it like always",
                "git switch main, change tea to 6, then git add . and git commit",
              ],
            },
            {
              kind: "quiz",
              title: "Git says no",
              question:
                "You changed the menu on `prices` and want to go to `main`, but Git refuses. What is it protecting?",
              setup: `${TWO_PRICES}
git switch prices
echo "tea 7" > menu.txt
echo "coffee 9" >> menu.txt`,
              code: { lang: "git", run: true, src: "git switch main" },
              options: [
                "Your change, because it's only in your folder and nowhere else",
                "`main`, because nobody may change the menu there",
                "`prices`, because that branch has to be merged first",
              ],
              answer: 0,
              why: "Git would have to put the menu of `main` over the one you're working on, and nobody has a copy of that. So don't look for a way to force it. Make a commit on your own branch first, that's the safe place for half a job. Then go, and come back to it later",
            },
          ],
        },
        {
          slug: "merge",
          title: "Bring it back",
          summary: "A merge joins two lines of work",
          blocks: [
            {
              kind: "read",
              title: "Two lines become one",
              body: "The cakes are done. Go to the branch that should get them, and merge. If `main` stood still in the meantime, its name only has to move forward. If `main` got new commits too, Git makes one more that joins them: a merge commit, with a line to the last commit of each branch. The branch you merged doesn't change.",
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
              title: "The cakes are done",
              prompt:
                "The page about cakes is finished. Bring it to `main`, so it's on the site",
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
                  say: "The page is on `main`, but the branch `cakes` isn't joined with it yet",
                  ok: (repo) => repo.has("main", repo.start.at("cakes")?.id),
                },
              ],
              hints: [
                "A merge changes the branch you're on. Which one is that now?",
                "First go to the branch that has to get the cakes",
                "git switch main, then git merge cakes",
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
                    "The page isn't in a commit on `cakes` yet, so there's nothing to come back for",
                },
                {
                  text: "git merge cakes",
                  needs: [3],
                  early:
                    "`git merge` changes the branch you're on. To bring the page to `main`, you have to be on `main` first, and the commit has to be on `cakes`",
                },
                {
                  text: "git branch -d cakes",
                  needs: [4],
                  early:
                    "`main` doesn't have the commit of `cakes` yet. Removing the branch now would make that commit hard to find",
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
              title: "Both went on",
              prompt:
                "While you worked on the cakes, somebody changed the hours on `main`. Get both on `main`. After that the name `cakes` isn't needed anymore, so remove the branch. `git branch -d` with its name does that",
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
                "First join, then clean up. The other way around, Git warns you",
                "You're on main already, so the merge can start right away",
                "git merge cakes, and then git branch -d cakes",
              ],
            },
            {
              kind: "quiz",
              title: "Not fully merged",
              question:
                "You want to remove a branch and Git won't do it. What is it trying to tell you?",
              setup: `${WITH_CAKES}
git switch main`,
              code: { lang: "git", run: true, src: "git branch -d cakes" },
              options: [
                "The branch is broken and needs to be repaired",
                "`main` doesn't have the cakes, so they'd be hard to find again",
                "You have to be on the branch to remove it",
              ],
              answer: 1,
              why: "Removing a branch only removes a name. But when no other name leads to its commits, they're hard to find again. Git looks if the branch you're on has them, and stops when it doesn't. After a merge `main` has them too, and `-d` just works",
            },
          ],
        },
        {
          slug: "conflict",
          title: "Both changed it",
          summary: "In a conflict Git asks you to decide",
          blocks: [
            {
              kind: "read",
              title: "Git asks you",
              body: "On `main` tea costs 6 now, and on the branch it costs 7. Only a person knows which is right, so Git stops halfway and asks. That's a conflict. Nothing is broken, and no commit is lost. The file has both versions, between marker lines. Make it right, then `git add` says it's solved and `git commit` finishes. Or `git merge --abort` takes you back.",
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
              title: "Whose line is it",
              question:
                "This time you're on `prices`, and merged `main` into it. Which price for coffee was on `main`?",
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
              why: "Above the line with ======= is the branch you're on, and Git calls that HEAD. Below it is the one you're bringing in, with its name at the end. So what's on top isn't always `main`. The lines outside the markers, tea and juice, are fine already",
            },
            {
              kind: "write",
              title: "You decide",
              prompt:
                "Merge `prices` into `main`. You asked the owner: tea costs 7, and coffee and juice stay the same. Clean up the menu and finish the merge",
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
                  say: "`prices` isn't joined with `main` yet",
                  ok: (repo) =>
                    repo.busy || repo.has("main", repo.start.at("prices")?.id),
                },
                {
                  say: "A commit is gone from `main`. Press Start over and join the two",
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
                  say: "The menu is right in your folder, but not in a commit on `main`. Tell Git that you're done with the file, and commit",
                  ok: (repo) =>
                    !repo.busy &&
                    repo.at("main")?.files["menu.txt"] ===
                      repo.folder["menu.txt"],
                },
              ],
              hints: [
                "After the merge stops, the file is yours to fix. What should be in it when a customer reads it?",
                "Open menu.txt under Files. Keep the right line for tea, and remove the other one and the three marker lines",
                "When the file looks like a normal menu: git add menu.txt says it's solved, and git commit with a note finishes the merge",
              ],
            },
            {
              kind: "write",
              title: "Not now",
              prompt:
                "You're in the middle of a merge with a conflict, and there's a line of customers at the door. Go back to how everything was before the merge. You'll do it tonight",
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
                "You don't have to repair the file by hand. Git remembers how it was",
                "git status tells you what you can do from here. Read all the lines between the brackets",
                "Type git merge --abort",
              ],
            },
            {
              kind: "quiz",
              title: "Done in a hurry",
              question:
                "Somebody has a conflict, doesn't open the file, and types `git add .` and `git commit`. Git accepts it. What do customers see?",
              options: [
                "The old menu, because the conflict isn't solved",
                "The menu of the branch that was merged, because it's newer",
                "A menu with both prices and the marker lines in it",
              ],
              answer: 2,
              why: "`git add` tells Git that you solved it, and Git believes you. It doesn't look in the file. So look for the markers before you add, and read what you're about to commit with `git diff --staged`",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "The two features",
          summary: "One has to go live today, the other isn't done",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Friday at the café",
              body: "It's Friday afternoon. The summer drinks have to be on the site today. They're on the branch `summer`. The page about catering is on the branch `catering`, and it stops in the middle of a sentence, so it has to wait. And `main` is what customers see. The owner is on the phone every ten minutes.",
            },
            {
              kind: "write",
              title: "Save the drinks",
              prompt:
                "You're on `summer`. The menu with the summer drinks is done, and it isn't saved yet. There's also a note to yourself in the folder, and that's nobody's business. Commit what's needed",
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
                  say: "Something changed on `main` or `catering`, and that's not for now. Press Start over",
                  ok: (repo) =>
                    repo.at("main")?.id === repo.start.at("main")?.id &&
                    repo.at("catering")?.id === repo.start.at("catering")?.id,
                },
              ],
              hints: [
                "Not everything in the folder has to go along",
                "Put one file on the tray, and look at what's on it before you commit",
                "git add menu.txt, then commit",
              ],
            },
            {
              kind: "write",
              title: "Put it on the site",
              prompt:
                "Get the summer drinks on `main`. Somebody changed the price of juice there in the meantime. The owner says on the phone: juice costs 5, iced tea 6, and the rest stays. Catering still has to wait",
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
                  say: "A commit is gone from `main`. Press Start over and join the two",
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
                  say: "The half page about catering or your own note is on the site. Press Start over",
                  ok: (repo) =>
                    !("catering.txt" in (repo.at("main")?.files ?? {})) &&
                    !("notes.txt" in (repo.at("main")?.files ?? {})),
                },
              ],
              hints: [
                "Which branch has to change, and are you on it?",
                "Both sides changed the line about juice, so Git asks you. Make the file look like the owner's menu",
                "git merge summer, fix menu.txt under Files, git add menu.txt, git commit",
              ],
            },
            {
              kind: "write",
              title: "We're not closed",
              prompt:
                "The phone again: the site says the café is closed! Somebody changed the hours a few commits ago. Bring back the ones from before that, and leave everything else the way it is. It has to be on `main`",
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
                  say: "Those aren't the hours from before. Take the file out of the last commit that had it right",
                  ok: (repo) =>
                    repo.at("main")?.files["hours.txt"] ===
                    repo.start.log()[3]?.files["hours.txt"],
                },
                {
                  say: "Something else changed on `main` too. The terrace, the drinks and the rest had to stay. Press Start over",
                  ok: (repo) =>
                    Object.keys(repo.at("main")?.files ?? {}).join() ===
                      Object.keys(repo.start.at("main")?.files ?? {}).join() &&
                    repo.at("main")?.files["menu.txt"] ===
                      repo.start.at("main")?.files["menu.txt"],
                },
                {
                  say: "Commits are gone from `main`. Press Start over and leave them where they are",
                  ok: (repo) => repo.has("main", repo.start.at("main")?.id),
                },
              ],
              hints: [
                "The hours are in an older commit. Which one was the last with the right ones?",
                "The note says which commit changed them. You need the one right below it in the log",
                "git restore --source with that short name and hours.txt, then commit",
              ],
            },
            {
              kind: "essay",
              title: "Where's my catering page",
              question:
                "The owner opens your laptop, looks in the folder and says: the page about catering is gone! You worked on that for two days! Explain where it is, why it isn't on the site, and what happens when it's done.",
              points: [
                "The page is safe in a commit on its own branch, and it only shows up in the folder when you switch to that branch",
                "It isn't on the site because the site is main, and catering wasn't merged into it",
                "When it's done, the branch gets merged into main",
              ],
              sample:
                "Nothing is gone. I'm working on main now, and that's what customers see. The catering page is saved in a commit on a branch of its own, called catering. When I switch to that branch, the file is back in the folder. I kept it apart because it isn't finished, and half a sentence shouldn't be on the site. When it's done, I merge that branch into main, and then it's on the site too.",
            },
          ],
        },
      ],
    },
    intermediate,
  ],
})
