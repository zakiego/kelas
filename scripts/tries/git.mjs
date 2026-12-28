// Other right answers to the git steps, and wrong ones beginners write. `say` is the
// number of the check that should tell them. `pnpm check:git` runs all of them in the real
// Git too.

const menu = (...lines) => `cat > menu.txt <<'END'\n${lines.join("\n")}\nEND`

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
}
