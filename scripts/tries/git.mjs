// Other right answers to the git steps, and wrong ones beginners write. `say` is the
// number of the check that should tell them. `pnpm check:git` runs all of them in the real
// Git too.

const menu = (...lines) => `cat > menu.txt <<'END'\n${lines.join("\n")}\nEND`
const GOOD = ["tea 7", "coffee 8", "juice 6", "water 2"]

export default {
  "git/save-points step 2": {
    right: [
      `git add hours.txt\ngit commit -m "first"`,
      `git status\ngit add -A\ngit status\ngit commit -m 'Jam buka'`,
      `git add *.txt && git commit -m "Hours"`,
      `git add .\ngit commit\ngit commit -m "Hours"`,
    ],
    wrong: [
      { src: "git add .", say: 0 },
      { src: `git commit -m "Hours"`, say: 0 },
      { src: `git commit -am "Hours"`, say: 0 },
      { src: `git commit --allow-empty -m "Hours"`, say: 1 },
    ],
  },
  "git/save-points step 4": {
    right: [
      `${menu("tea 6", "coffee 8", "juice 6")}\ngit commit -am "Tea"`,
      `${menu("coffee 8", "juice 6", "tea 6")}\ngit add menu.txt\ngit commit -m "Tea"`,
      `echo "tea 6" > menu.txt\necho "coffee 8" >> menu.txt\necho "juice 6" >> menu.txt\ngit add -A\ngit commit -m "Tea"`,
    ],
    wrong: [
      { src: `git add .\ngit commit -m "Tea costs 6"`, say: 0 },
      { src: menu("tea 6", "coffee 8", "juice 6"), say: 1 },
      {
        src: `${menu("tea 6", "coffee 8", "juice 6")}\ngit commit -m "Tea"`,
        say: 1,
      },
      { src: `echo "tea 6" > menu.txt\ngit commit -am "Tea"`, say: 2 },
    ],
  },
  "git/choose step 2": {
    right: [
      `git commit -am "Coffee"`,
      `git add .\ngit restore --staged cakes.txt\ngit commit -m "Coffee"`,
      `git add .\ngit reset cakes.txt\ngit commit -m "Coffee"`,
    ],
    wrong: [
      { src: `git add .\ngit commit -m "Coffee"`, say: 1 },
      { src: `git add cakes.txt\ngit commit -m "Coffee"`, say: 0 },
      {
        src: `rm cakes.txt\ngit add .\ngit commit -m "Coffee"`,
        say: 2,
      },
    ],
  },
  "git/choose step 3": {
    right: [
      `git reset cakes.txt\ngit commit -m "Coffee"`,
      `git rm --cached cakes.txt\ngit commit -m "Coffee"`,
      `git reset\ngit add menu.txt\ngit commit -m "Coffee"`,
    ],
    wrong: [
      { src: `git commit -m "Coffee"`, say: 2 },
      { src: "git restore --staged cakes.txt", say: 1 },
      { src: `git rm -f cakes.txt\ngit commit -m "Coffee"`, say: 0 },
      { src: "git reset --hard", say: 0 },
    ],
  },
  "git/what-changed step 2": {
    right: [
      `git add menu.txt && git commit -m "Juice"`,
      `git restore hours.txt\ngit commit -am "Juice"`,
      `git add .\ngit restore --staged hours.txt\ngit commit -m "Juice"`,
    ],
    wrong: [
      { src: `git commit -am "Juice"`, say: 1 },
      { src: `git add .\ngit commit -m "Juice"`, say: 1 },
      {
        src: `git commit -am "Juice"\necho "open 8 to 5" > hours.txt\ngit commit -am "Fix"`,
        say: 1,
      },
      { src: `git add hours.txt\ngit commit -m "Hours"`, say: 0 },
    ],
  },
  "git/take-back step 2": {
    right: [
      "git checkout -- menu.txt",
      "git restore --staged --worktree menu.txt",
      "git checkout HEAD menu.txt",
      menu("tea 5", "coffee 8", "juice 6"),
    ],
    wrong: [
      { src: "git restore .", say: 0 },
      { src: "git reset --hard", say: 0 },
      { src: "git restore --staged menu.txt", say: 1 },
      { src: "rm menu.txt", say: 1 },
      { src: "git restore menu.txt\ngit reset --soft HEAD~1", say: 2 },
    ],
  },
  "git/take-back step 3": {
    right: [
      "git restore .",
      "git checkout hours.txt",
      `echo "open 8 to 5" > hours.txt`,
      "git reset --hard",
    ],
    wrong: [
      { src: "touch hours.txt", say: 0 },
      { src: `git commit -am "Where is it"`, say: 0 },
      { src: "git restore --staged hours.txt", say: 0 },
    ],
  },
  "git/take-back step 5": {
    right: [
      "git restore --staged --worktree menu.txt",
      "git reset --hard",
      "git checkout HEAD -- menu.txt",
      "git reset\ngit checkout menu.txt",
    ],
    wrong: [
      { src: "git restore menu.txt", say: 0 },
      { src: "git restore --staged menu.txt", say: 1 },
      {
        src: `git commit -m "Oops"\ngit restore --source HEAD~1 menu.txt\ngit commit -am "Back"`,
        say: 2,
      },
    ],
  },
  "git/old-version step 2": {
    right: [
      `git checkout HEAD~2 -- cakes.txt\ngit commit -m "Cakes"`,
      `git show HEAD~2:cakes.txt > cakes.txt\ngit add .\ngit commit -m "Cakes"`,
      `git revert --no-edit HEAD~1`,
    ],
    wrong: [
      { src: `git restore cakes.txt`, say: 0 },
      { src: `git restore --source HEAD~2 cakes.txt`, say: 1 },
      {
        src: `git restore --source HEAD~2 .\ngit add .\ngit commit -m "Cakes"`,
        say: 2,
      },
      { src: "git reset --hard HEAD~2", say: 2 },
      { src: "git restore --source HEAD~1 cakes.txt", say: 0 },
    ],
  },
  "git/old-version step 4": {
    right: [
      `git checkout HEAD~3 -- menu.txt\ngit commit -m "Menu"`,
      `git revert --no-edit HEAD~2`,
      `${menu("tea 6", "coffee 9", "juice 7")}\ngit commit -am "Menu"`,
    ],
    wrong: [
      {
        src: `git restore --source HEAD~4 menu.txt\ngit commit -am "Menu"`,
        say: 1,
      },
      { src: "git restore --source HEAD~2 menu.txt", say: 0 },
      { src: "git restore --source HEAD~3 menu.txt", say: 2 },
      { src: "git reset --hard HEAD~3", say: 3 },
      { src: `echo "tea 6" > menu.txt\ngit commit -am "Menu"`, say: 1 },
    ],
  },
  "git/keep-secrets-out step 4": {
    right: [
      `echo "key.txt" >> .gitignore\ngit add -A\ngit commit -m "Address"`,
      `touch .gitignore\ncat > .gitignore <<'END'\n# the till\nkey*\nEND\ngit add .gitignore address.txt\ngit commit -m "Address"`,
      `git add address.txt\ngit commit -m "Address"\necho "/key.txt" > .gitignore\ngit add .\ngit commit -m "Ignore the key"`,
    ],
    wrong: [
      { src: `git add .\ngit commit -m "Address"`, say: 1 },
      { src: `git add address.txt\ngit commit -m "Address"`, say: 3 },
      { src: `rm key.txt\ngit add .\ngit commit -m "Address"`, say: 0 },
      {
        src: `git add .\ngit commit -m "Address"\necho "key.txt" > .gitignore\ngit rm --cached key.txt\ngit add .\ngit commit -m "Oops"`,
        say: 1,
      },
      {
        src: `echo "key.txt" > .gitignore\ngit add address.txt\ngit commit -m "Address"`,
        say: 4,
      },
      {
        src: `git switch -c x\ngit add key.txt\ngit commit -m "Key"\ngit switch main\necho "key.txt" > .gitignore\ngit add .\ngit commit -m "Address"`,
        say: 0,
      },
      {
        src: `git switch -c x\ngit add key.txt\ngit commit -m "Key"\ngit switch main\ngit show x:key.txt > key.txt\necho "key.txt" > .gitignore\ngit add .\ngit commit -m "Address"`,
        say: 1,
      },
    ],
  },
  "git/keep-secrets-out step 5": {
    right: [
      `git rm --cached settings.txt\necho "settings.txt" > .gitignore\ngit add .\ngit commit -m "Stop"`,
      `echo "settings.txt" >> .gitignore\ngit rm --cached settings.txt\ngit commit -m "Stop"\ngit add .gitignore\ngit commit -m "Ignore"`,
    ],
    wrong: [
      {
        src: `echo "settings.txt" > .gitignore\ngit add .\ngit commit -m "Ignore"`,
        say: 1,
      },
      {
        src: `echo "settings.txt" > .gitignore\ngit add .gitignore\ngit commit -m "Ignore"`,
        say: 2,
      },
      {
        src: `git rm --cached settings.txt\ngit commit -m "Stop"`,
        say: 3,
      },
      { src: `git rm -f settings.txt\ngit commit -m "Stop"`, say: 0 },
      {
        src: `git rm --cached settings.txt\necho "settings.txt" > .gitignore\ngit commit -m "Stop"`,
        say: 4,
      },
      {
        src: `echo "*" > .gitignore\ngit rm -r --cached .\ngit add -f .gitignore\ngit commit -m "Stop"`,
        say: 5,
      },
    ],
  },
  "git/branch step 2": {
    right: [
      `git branch cakes\ngit switch cakes\ngit add .\ngit commit -m "Cakes"`,
      `git checkout -b cakes\ngit add cakes.txt\ngit commit -m "Cakes"`,
      `git add .\ngit switch -c cakes\ngit commit -m "Cakes"\ngit switch main`,
    ],
    wrong: [
      { src: `git add .\ngit commit -m "Cakes"\ngit switch -c cakes`, say: 1 },
      { src: `git branch cakes\ngit add .\ngit commit -m "Cakes"`, say: 1 },
      { src: "git switch -c cakes\ngit add .", say: 2 },
      { src: `git switch -c cake\ngit add .\ngit commit -m "Cakes"`, say: 0 },
    ],
  },
  "git/branch step 4": {
    right: [
      `git checkout main\n${menu("tea 6", "coffee 8", "juice 6")}\ngit add .\ngit commit -m "Tea"\ngit switch cakes`,
      `${menu("tea 6", "coffee 8", "juice 6")}\ngit switch main\ngit commit -am "Tea"`,
    ],
    wrong: [
      {
        src: `${menu("tea 6", "coffee 8", "juice 6")}\ngit commit -am "Tea"`,
        say: 0,
      },
      {
        src: `${menu("tea 6", "coffee 8", "juice 6")}\ngit commit -am "Tea"\ngit switch main\ngit merge cakes`,
        say: 2,
      },
      {
        src: `git switch main\n${menu("tea 6", "coffee 8", "juice 6")}`,
        say: 0,
      },
      {
        src: `git switch main\necho "tea 6" > menu.txt\ngit commit -am "Tea"`,
        say: 1,
      },
      {
        src: `${menu("tea 6", "coffee 8", "juice 6")}\ngit commit -am "Tea"\ngit switch main\n${menu("tea 6", "coffee 8", "juice 6")}\ngit commit -am "Tea"`,
        say: 3,
      },
    ],
  },
  "git/merge step 2": {
    right: [
      "git checkout main && git merge cakes",
      "git switch main\ngit merge --no-ff cakes",
      "git switch main\ngit rebase cakes",
    ],
    wrong: [
      { src: "git merge main", say: 0 },
      { src: "git switch main", say: 0 },
      {
        src: `git switch main\ngit checkout cakes -- cakes.txt\ngit commit -m "Cakes"`,
        say: 1,
      },
    ],
  },
  "git/merge step 4": {
    right: [
      `git merge cakes -m "Cakes and hours"\ngit branch --delete cakes`,
      "git switch cakes\ngit merge main\ngit switch main\ngit merge cakes\ngit branch -d cakes",
      "git switch cakes\ngit rebase main\ngit switch main\ngit merge cakes\ngit branch -d cakes",
      "git cherry-pick cakes\ngit branch -D cakes",
    ],
    wrong: [
      { src: "git branch -d cakes", say: 0 },
      { src: "git branch -D cakes", say: 0 },
      { src: "git merge cakes", say: 2 },
      { src: "git reset --hard cakes\ngit branch -d cakes", say: 1 },
    ],
  },
  "git/conflict step 3": {
    right: [
      `git merge prices\n${menu("tea 7", "coffee 8", "juice 6")}\ngit commit -am "Merge"`,
      `git merge prices\ngit checkout --theirs menu.txt\ngit add .\ngit commit -m "Merge"`,
      `git merge prices\ngit restore --theirs menu.txt\ngit add menu.txt\ngit merge --continue`,
    ],
    wrong: [
      { src: "git reset --hard prices", say: 1 },
      {
        src: `git merge prices\ngit add .\ngit commit -m "Merge"\n${menu("tea 7", "coffee 8", "juice 6")}`,
        say: 4,
      },
      { src: "git merge prices", say: 2 },
      {
        src: `git merge prices\ngit add .\ngit commit -m "Merge"`,
        say: 2,
      },
      { src: "git merge prices\ngit merge --abort", say: 0 },
      {
        src: `git merge prices\n${menu("tea 6", "tea 7", "coffee 8", "juice 6")}\ngit commit -am "Merge"`,
        say: 3,
      },
      {
        src: `git merge prices\n${menu("tea 7", "coffee 8", "juice 6")}`,
        say: 4,
      },
      {
        src: `git merge prices\ngit checkout --ours menu.txt\ngit commit -am "Merge"`,
        say: 3,
      },
    ],
  },
  "git/conflict step 4": {
    right: ["git status\ngit merge --abort", "git reset --hard"],
    wrong: [
      { src: "git status", say: 0 },
      { src: `git commit -am "Later"`, say: 1 },
      { src: "git restore --ours menu.txt", say: 0 },
      { src: "git switch prices", say: 0 },
    ],
  },
  "git/checkpoint-basic step 2": {
    right: [
      `git commit -am "Summer"`,
      `git add .\ngit restore --staged notes.txt\ngit commit -m "Summer"`,
      `echo "notes.txt" > .gitignore\ngit add .\ngit commit -m "Summer"`,
    ],
    wrong: [
      { src: `echo "iced tea 6" > menu.txt\ngit commit -am "Summer"`, say: 1 },
      { src: `git add .\ngit commit -m "Summer"`, say: 2 },
      { src: "git add menu.txt", say: 0 },
      {
        src: `git add menu.txt\ngit switch main\ngit commit -m "Summer"`,
        say: 0,
      },
      {
        src: `git add menu.txt\ngit commit -m "Summer"\ngit switch main\ngit merge summer`,
        say: 3,
      },
    ],
  },
  "git/checkpoint-basic step 3": {
    right: [
      `git merge summer\n${menu("tea 5", "coffee 8", "juice 5", "iced tea 6")}\ngit commit -am "Summer"`,
      `git switch summer\ngit merge main\n${menu("tea 5", "coffee 8", "juice 5", "iced tea 6")}\ngit commit -am "Join"\ngit switch main\ngit merge summer`,
    ],
    wrong: [
      {
        src: `git reset --hard summer\n${menu("tea 5", "coffee 8", "juice 5", "iced tea 6")}\ngit commit -am "Summer"`,
        say: 1,
      },
      {
        src: `git merge summer\n${menu("tea 5", "coffee 8", "juice 5", "iced tea 6")}\ngit add .\ngit commit -m "Summer"`,
        say: 5,
      },
      { src: "git merge summer", say: 2 },
      {
        src: `git merge summer\ngit checkout --theirs menu.txt\ngit commit -am "Summer"`,
        say: 3,
      },
      {
        src: `git merge summer\n${menu("tea 5", "coffee 8", "juice 5", "iced tea 6")}`,
        say: 4,
      },
      {
        src: `git merge catering\ngit merge summer\n${menu("tea 5", "coffee 8", "juice 5", "iced tea 6")}\ngit commit -am "Summer"`,
        say: 5,
      },
      { src: "git switch summer\ngit merge main", say: 0 },
    ],
  },
  "git/checkpoint-basic step 4": {
    right: [
      `git checkout HEAD~2 -- hours.txt\ngit commit -m "Hours"`,
      "git revert --no-edit HEAD~1",
      `git show HEAD~2:hours.txt > hours.txt\ngit commit -am "Hours"`,
      `git checkout HEAD~2 -- .\ngit commit -m "Hours"`,
    ],
    wrong: [
      { src: "git reset --hard HEAD~2", say: 2 },
      { src: "git restore --source HEAD~2 hours.txt", say: 0 },
      {
        src: `git restore --source HEAD~1 hours.txt\ngit commit -am "Hours"`,
        say: 0,
      },
      {
        src: `git restore --source HEAD~2 .\ngit commit -am "Hours"`,
        say: 2,
      },
      { src: `echo "open 8 to 5" > hours.txt\ngit commit -am "Hours"`, say: 1 },
      {
        src: `echo "saturday 9 to 2" >> hours.txt\ngit commit -am "Hours"`,
        say: 0,
      },
      {
        src: `git restore --source HEAD~2 hours.txt\ngit add .\ngit commit -m "Hours"\ngit merge catering`,
        say: 2,
      },
    ],
  },
  "git/another-copy step 2": {
    right: ["git push origin main", "git status\ngit push -u origin main"],
    wrong: [
      { src: "git fetch", say: 0 },
      { src: `git commit --allow-empty -m "Push"`, say: 0 },
      { src: `git commit --amend -m "Later"\ngit push`, say: 1 },
      { src: "git reset --hard HEAD~1\ngit push", say: 0 },
    ],
  },
  "git/look-then-join step 2": {
    right: [
      "git fetch\ngit merge origin/main\ngit push",
      "git pull --rebase\ngit push",
      "git fetch\ngit rebase origin/main\ngit push",
    ],
    wrong: [
      { src: "git push", say: 0 },
      { src: "git push --force", say: 1 },
      { src: "git pull --no-rebase", say: 0 },
      { src: "git pull\ngit push", say: 0 },
    ],
  },
  "git/undo-for-everybody step 4": {
    right: [
      "git reset --hard origin/main",
      "git fetch\ngit reset --hard origin/main",
      "git reset HEAD~2\ngit restore .",
    ],
    wrong: [
      { src: "git reset --hard HEAD~1", say: 1 },
      { src: "git reset HEAD~2", say: 2 },
      { src: "git reset --soft HEAD~2", say: 2 },
      { src: "git revert HEAD HEAD~1", say: 0 },
      { src: "git push", say: 0 },
    ],
  },
  "git/hard-to-lose step 2": {
    right: [
      "git switch -c catering HEAD@{2}",
      "git checkout HEAD@{2}\ngit switch -c catering",
      "git reflog\ngit checkout -b catering HEAD@{2}\ngit switch main",
    ],
    wrong: [
      { src: "git branch catering", say: 1 },
      { src: "git branch catering HEAD@{3}", say: 1 },
      { src: "git switch catering", say: 0 },
      { src: "git reset --hard HEAD@{2}\ngit branch catering", say: 2 },
      {
        src: "git branch catering HEAD@{2}\ngit push origin catering:main",
        say: 3,
      },
    ],
  },
  "git/hard-to-lose step 3": {
    right: [
      "git merge HEAD@{2}",
      "git reset --hard HEAD@{1}\ngit reset --hard HEAD~1",
      "git reset --hard ORIG_HEAD~1",
    ],
    wrong: [
      { src: "git reset --hard HEAD@{1}", say: 1 },
      { src: "git reset --hard HEAD@{3}", say: 0 },
      { src: "git reset --soft HEAD@{2}", say: 2 },
      { src: "git branch back HEAD@{2}", say: 0 },
      {
        src: "git reset --hard HEAD@{1}\ngit push\ngit reset --hard HEAD~1",
        say: 3,
      },
    ],
  },
  "git/another-copy step 5": {
    right: [
      "git pull",
      "git fetch origin\ngit log origin/main\ngit pull --ff-only",
      "git fetch\ngit rebase origin/main",
      "git fetch\ngit reset --hard origin/main",
      "git fetch\ngit merge",
    ],
    wrong: [
      { src: "git status", say: 1 },
      { src: "git fetch", say: 2 },
      { src: "git push", say: 1 },
      { src: "git merge origin/main", say: 1 },
      { src: "git push --force", say: 0 },
    ],
  },
  "git/look-then-join step 4": {
    right: [
      `git add menu.txt\ngit commit -m "Soup"\ngit pull --rebase`,
      `git stash\ngit pull\ngit stash pop\ngit commit -am "Soup"`,
      `git commit -am "Soup"\ngit fetch\ngit merge origin/main`,
    ],
    wrong: [
      { src: "git pull", say: 1 },
      { src: "git restore menu.txt\ngit pull", say: 1 },
      { src: `git commit -am "Soup"`, say: 2 },
      { src: "git stash\ngit pull", say: 1 },
      {
        src: `${menu("tea 6", "coffee 8", "juice 6", "water 2", "soup 9")}\ngit commit -am "Both"`,
        say: 2,
      },
      { src: `git commit -am "Soup"\ngit push --force`, say: 0 },
      {
        src: `git restore menu.txt\ngit pull\n${menu("tea 6", "soup 9")}\ngit commit -am "Soup"`,
        say: 3,
      },
    ],
  },
  "git/ask-first step 2": {
    right: [
      "git push --set-upstream origin jobs",
      "git push origin jobs",
      "git push -u origin HEAD:jobs",
      `echo "Ask for Budi" >> jobs.txt\ngit commit -am "Say who to ask"\ngit push -u origin jobs`,
      `git commit --amend -m "Add jobs"\ngit push -u origin jobs`,
    ],
    wrong: [
      { src: "git push", say: 1 },
      { src: "git push -u", say: 1 },
      { src: "git push -u origin main", say: 1 },
      { src: "git switch main\ngit merge jobs\ngit push", say: 0 },
      { src: "git switch main\ngit push -u origin main:jobs", say: 2 },
    ],
  },
  "git/ask-first step 3": {
    right: [
      `echo "Sunday closed" >> hours.txt\ngit add .\ngit commit -m "Sunday"\ngit push`,
      `echo "Sun closed" >> hours.txt\ngit add .\ngit commit -m "Sunday"\ngit push`,
      `echo "sunday 9 to 3" >> hours.txt\ngit commit -a --amend --no-edit\ngit push --force-with-lease`,
    ],
    wrong: [
      { src: `echo "closes at 5" >> hours.txt`, say: 0 },
      { src: `echo "sunday 9 to 3" >> hours.txt`, say: 1 },
      {
        src: `echo "sunday 9 to 3" >> hours.txt\ngit commit -am "Sunday"`,
        say: 2,
      },
      {
        src: `echo "sunday 9 to 3" > hours.txt\ngit commit -am "Sunday"\ngit push`,
        say: 3,
      },
      {
        src: `echo "sunday 9 to 3" >> hours.txt\ngit commit -am "Sunday"\ngit push\ngit switch main\ngit merge summer-hours\ngit push`,
        say: 4,
      },
      {
        src: `git switch -c sunday\necho "sunday 9 to 3" >> hours.txt\ngit commit -am "Sunday"\ngit push -u origin sunday`,
        say: 1,
      },
    ],
  },
  "git/ask-first step 4": {
    right: [
      "git fetch\ngit switch main\ngit merge origin/main\ngit branch -d summer-hours",
      "git checkout main && git pull && git branch -D summer-hours",
      "git pull\ngit switch main\ngit pull --prune\ngit branch -d summer-hours",
    ],
    wrong: [
      { src: "git branch -d summer-hours", say: 1 },
      { src: "git pull", say: 1 },
      { src: "git switch main\ngit branch -D summer-hours", say: 2 },
      { src: "git switch main\ngit pull", say: 3 },
      {
        src: "git switch main\ngit merge summer-hours\ngit branch -d summer-hours",
        say: 2,
      },
      {
        src: "git switch main\ngit push --force\ngit branch -D summer-hours",
        say: 0,
      },
    ],
  },
  "git/undo-for-everybody step 2": {
    right: [
      "git revert --no-edit HEAD~1\ngit push",
      `git checkout HEAD~2 -- menu.txt\ngit commit -m "Old prices"\ngit push`,
    ],
    wrong: [
      { src: "git revert HEAD\ngit push", say: 0 },
      { src: "git revert HEAD~1", say: 3 },
      {
        src: `${menu("tea 2", "coffee 8", "juice 3", "water 1")}\ngit commit -am "Coffee"\ngit push`,
        say: 0,
      },
      { src: "git reset --hard HEAD~2\ngit push --force", say: 1 },
      {
        src: `git reset --hard HEAD~2\necho "Jalan Melati 12" > address.txt\ngit add .\ngit commit -m "Address"\ngit push --force`,
        say: 2,
      },
      { src: "git revert HEAD~1 HEAD\ngit push", say: 1 },
    ],
  },
  "git/fix-the-last-one step 2": {
    right: [
      `git add pages.txt\ngit commit --amend -m "Add jobs"`,
      `git reset --soft HEAD~1\ngit add .\ngit commit -m "Add jobs"`,
      `git reset HEAD~1\ngit add .\ngit commit -m "Add jobs"`,
      `git add pages.txt\ngit commit -m "Forgot one"\ngit reset HEAD~1\ngit add .\ngit commit --amend --no-edit`,
      "git add pages.txt\ngit commit --amend --no-edit\ngit push",
    ],
    wrong: [
      { src: `git add pages.txt\ngit commit -m "Forgot one"`, say: 2 },
      { src: "git commit --amend --no-edit", say: 0 },
      {
        src: `git reset --hard HEAD~1\ngit add .\ngit commit -m "Pages"`,
        say: 1,
      },
      {
        src: "git add pages.txt\ngit rm hours.txt\ngit commit --amend --no-edit",
        say: 3,
      },
      {
        src: "git push\ngit add pages.txt\ngit commit --amend --no-edit",
        say: 4,
      },
    ],
  },
  "git/fix-the-last-one step 3": {
    right: [
      "git switch -c terrace\ngit switch main\ngit reset --hard origin/main",
      "git switch -c terrace\ngit branch -f main origin/main",
      "git branch -m terrace\ngit switch -c main origin/main",
      "git branch terrace\ngit reset HEAD~1\nrm terrace.txt",
    ],
    wrong: [
      { src: "git switch -c terrace", say: 2 },
      { src: "git reset --hard HEAD~1\ngit switch -c terrace", say: 1 },
      { src: "git revert HEAD", say: 0 },
      { src: "git push", say: 0 },
      {
        src: "git push\ngit branch terrace\ngit reset --hard HEAD~1",
        say: 3,
      },
      { src: "git branch terrace\ngit reset HEAD~1", say: 4 },
      { src: "git branch terrace\ngit reset --soft HEAD~1", say: 4 },
    ],
  },
  "git/move-your-line step 2": {
    right: [
      "git fetch\ngit rebase main",
      "git switch main\ngit switch cakes\ngit rebase main",
    ],
    wrong: [
      { src: "git merge main", say: 2 },
      { src: "git switch main\ngit rebase cakes", say: 0 },
      { src: "git switch main\ngit merge cakes", say: 0 },
      { src: "git reset --hard main", say: 3 },
      { src: "git reset --hard main\ngit cherry-pick cakes@{1}", say: 3 },
      { src: "git rebase main\ngit push origin cakes:main", say: 4 },
    ],
  },
  "git/move-your-line step 3": {
    right: [
      `git rebase main\ngit checkout --theirs menu.txt\ngit add .\ngit rebase --continue`,
      `git reset --hard main\n${menu(...GOOD)}\ngit commit -am "Tea costs 7"`,
      `git rebase main\ngit add .\ngit rebase --continue\n${menu(...GOOD)}\ngit commit -a --amend --no-edit`,
    ],
    wrong: [
      { src: "git rebase main", say: 1 },
      { src: "git rebase main\ngit rebase --abort", say: 0 },
      { src: "git rebase main\ngit rebase --skip", say: 2 },
      {
        src: `git rebase main\ngit checkout --ours menu.txt\ngit add .\ngit rebase --continue`,
        say: 2,
      },
      { src: `git rebase main\n${menu(...GOOD)}\ngit add .`, say: 3 },
      {
        src: `git rebase main\ngit add .\ngit rebase --continue\n${menu(...GOOD)}`,
        say: 4,
      },
      { src: `git reset --hard main\n${menu(...GOOD)}`, say: 4 },
      {
        src: `git rebase main\n${menu(...GOOD)}\necho "open 8 to 5" > hours.txt\ngit add .\ngit rebase --continue`,
        say: 5,
      },
      {
        src: `git merge main\n${menu(...GOOD)}\ngit commit -am "Join"`,
        say: 6,
      },
      {
        src: `git rebase main\n${menu(...GOOD)}\ngit add .\ngit rebase --continue\ngit switch main\ngit merge prices`,
        say: 7,
      },
    ],
  },
  "git/push-over step 2": {
    // --force ends up in the same place, and nothing here can tell. The next step can.
    right: [
      "git push --force",
      "git push --force-with-lease origin summer-hours",
    ],
    wrong: [
      { src: "git push", say: 0 },
      { src: "git pull --no-rebase", say: 0 },
      { src: "git push origin summer-hours:main --force", say: 0 },
    ],
  },
  "git/push-over step 3": {
    right: [
      `git fetch\ngit reset --hard origin/summer-hours\necho "open 7 to 8" > hours.txt\necho "sunday 9 to 3" >> hours.txt\ngit add .\ngit commit -m "Until 8"\ngit push`,
      `git pull --no-rebase\ncat > hours.txt <<'END'\nopen 7 to 8\nsunday 9 to 3\nEND\ngit commit -am "Join"\ngit push`,
      `git pull --rebase\ncat > hours.txt <<'END'\nopen 7 to 8\nsunday 9 to 3\nEND\ngit add .\ngit rebase --continue\ngit push`,
    ],
    wrong: [
      { src: "git push --force", say: 0 },
      { src: "git fetch\ngit push --force-with-lease", say: 0 },
      { src: "git push --force-with-lease", say: 1 },
      { src: "git fetch\ngit reset --hard origin/summer-hours", say: 1 },
      {
        src: `git fetch\ngit reset --hard origin/summer-hours\necho "open 7 to 8" > hours.txt\ngit commit -am "Until 8"\ngit push`,
        say: 2,
      },
      {
        src: `git fetch\ngit reset --hard origin/summer-hours\necho "open 7 to 8" >> hours.txt\ngit commit -am "Until 8"\ngit push`,
        say: 2,
      },
    ],
  },
  "git/push-over step 5": {
    right: [
      "git merge origin/main\ngit push",
      "git pull --no-rebase\ngit push origin main",
      "git merge\ngit push",
    ],
    wrong: [
      { src: "git push", say: 0 },
      { src: "git push --force", say: 1 },
      { src: "git pull --no-rebase", say: 0 },
      // Real Git drops the address here, because the server had it once.
      { src: "git pull --rebase\ngit push", say: 0 },
      { src: "git rebase origin/main\ngit push", say: 2 },
      { src: "git reset --hard origin/main\ngit push", say: 0 },
      {
        src: "git reset --hard origin/main\ngit cherry-pick HEAD@{1}\ngit push",
        say: 2,
      },
    ],
  },
  "git/checkpoint-intermediate step 2": {
    right: [
      "git revert --no-edit HEAD~2\ngit push",
      `git checkout HEAD~3 -- menu.txt\ngit commit -m "Old prices"\ngit push origin main`,
    ],
    wrong: [
      { src: "git revert HEAD~2", say: 0 },
      {
        src: `${menu("tea 5", "coffee 80", "juice 60", "water 20")}\ngit commit -am "Tea"\ngit push`,
        say: 0,
      },
      {
        src: `echo "tea 5" > menu.txt\ngit commit -am "Tea"\ngit push`,
        say: 0,
      },
      { src: "git reset --hard HEAD~3\ngit push --force", say: 1 },
      {
        src: `git reset --hard HEAD~3\necho "Terrace is open" > terrace.txt\necho "Jalan Melati 12" > address.txt\ngit add .\ngit commit -m "Add the pages"\ngit push --force`,
        say: 2,
      },
      { src: "git revert HEAD\ngit push", say: 0 },
    ],
  },
  "git/checkpoint-intermediate step 3": {
    right: [
      `git branch prices\ngit switch prices\n${menu("tea 6", "coffee 8", "juice 6", "water 2")}\ngit add .\ngit commit -m "Tea"\ngit push -u origin prices`,
      `${menu("tea 6", "coffee 8", "juice 6", "water 2")}\ngit checkout -b prices\ngit commit -am "Tea"\ngit push origin prices`,
      `${menu("tea 6", "coffee 8", "juice 6", "water 2")}\ngit commit -am "Tea"\ngit branch prices\ngit reset --hard HEAD~1\ngit push -u origin prices`,
    ],
    wrong: [
      {
        src: `git switch -c prices\n${menu("tea 6", "coffee 8", "juice 6", "water 2")}\ngit commit -am "Tea"`,
        say: 1,
      },
      { src: "git switch -c prices\ngit push -u origin prices", say: 2 },
      {
        src: `${menu("tea 6", "coffee 8", "juice 6", "water 2")}\ngit commit -am "Tea"\ngit push`,
        say: 0,
      },
      {
        src: `${menu("tea 6", "coffee 8", "juice 6", "water 2")}\ngit commit -am "Tea"\ngit switch -c prices\ngit push -u origin prices`,
        say: 4,
      },
      {
        src: `git switch -c prices\necho "tea 6" > menu.txt\ngit commit -am "Tea"\ngit push -u origin prices`,
        say: 3,
      },
      {
        src: `git switch -c prices\n${menu("tea 6", "coffee 8", "juice 6", "water 2")}\ngit rm hours.txt\ngit commit -am "Tea"\ngit push -u origin prices`,
        say: 3,
      },
    ],
  },
  "git/checkpoint-intermediate step 4": {
    right: [
      "git switch -c music HEAD@{2}\ngit rebase main",
      "git switch -c music\ngit cherry-pick HEAD@{3}",
    ],
    wrong: [
      { src: "git branch music", say: 1 },
      { src: "git branch music HEAD@{2}", say: 2 },
      { src: "git switch -c music HEAD@{2}\ngit merge main", say: 3 },
      { src: "git cherry-pick HEAD@{2}\ngit branch music", say: 4 },
      {
        src: "git switch -c music HEAD@{2}\ngit rebase main\ngit push origin music:main",
        say: 5,
      },
    ],
  },
}
