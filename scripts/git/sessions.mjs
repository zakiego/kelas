// Things people do with Git, right and wrong, to compare with the real one. The sessions
// of the lessons come on top of these.

const start = `mkdir cafe
cd cafe
git init
echo "tea 5" > menu.txt
echo "coffee 8" >> menu.txt
git add menu.txt
git commit -m "Add the menu"
`
const two = `${start}echo "juice 6" >> menu.txt
git commit -am "Add juice"
echo "open 8 to 5" > hours.txt
git add .
git commit -m "Add the hours"
`
// A second line of work, and main went on too.
const split = `${start}git switch -c cakes
echo "cake 4" > cakes.txt
git add cakes.txt
git commit -m "Add cakes"
echo "pie 5" >> cakes.txt
git commit -am "Add pie"
git switch main
echo "open 8 to 5" > hours.txt
git add hours.txt
git commit -m "Add the hours"
`
// Both sides changed the price of tea.
const clash =
  `${start}git switch -c prices
printf_line=1; true
`.replace(/printf_line.*\n/, "") +
  `echo "tea 6" > menu.txt
echo "coffee 8" >> menu.txt
git commit -am "Raise the price of tea"
git switch main
echo "tea 7" > menu.txt
echo "coffee 8" >> menu.txt
git commit -am "Tea costs 7 now"
`
// You and Budi, with a server in between.
const team = `git init --bare https://git.example/cafe.git
git clone https://git.example/cafe.git cafe
cd cafe
echo "tea 5" > menu.txt
echo "coffee 8" >> menu.txt
git add .
git commit -m "Add the menu"
git push -u origin main
cd ..
git clone https://git.example/cafe.git budi
cd budi
git config user.name Budi
git config user.email budi@kelas.example
`
const budiPushed = `${team}echo "juice 6" >> menu.txt
git commit -am "Add juice"
git push
cd ../cafe
`
const bothWent = `${budiPushed}echo "open 8 to 5" > hours.txt
git add .
git commit -m "Add the hours"
`

export const SESSIONS = {
  "status from nothing": `mkdir cafe
cd cafe
git status
git init
git status
git log
echo "tea 5" > menu.txt
git status
git status -s
git status -sb
git add menu.txt
git status
git status -s
git diff --staged
echo "coffee 8" >> menu.txt
git status
git status -s
git diff
git commit -m "Add the menu"
git status
git log
git log --oneline
git commit -am "Add coffee"
git status
git log --oneline
git log -1
git commit -m "Nothing"
git show
git reflog`,
  "names that don't exist": `${start}git add nope.txt
git restore nope.txt
git switch nope
git checkout nope
git log nope
git show nope
git diff nope
git branch -d nope
git merge nope
git reset nope
git comit -m "x"
git stauts
git revert nope
git cherry-pick nope
git tag -d nope
git rm nope.txt`,
  "nothing given": `${start}git add
git restore
git switch
git rm
git branch
git tag
git stash list
git stash pop
git remote
git remote -v
git push
git clean
git reflog
git diff
git merge --abort
git merge --continue
git rebase --abort
git cherry-pick --abort
git revert --continue`,
  "add some of it": `${start}echo "cake 4" > cakes.txt
echo "milk" > shopping.txt
mkdir pics
echo "x" > pics/tea.txt
echo "y" > pics/cake.txt
git status
git add cakes.txt pics
git status
git status -s
git commit -m "Add cakes"
git add *.txt
git status -s
git restore --staged shopping.txt
git status -s
git add -A
git commit -m "Add the rest"
git log --stat
git show --stat HEAD~1
git show --name-only HEAD~1
git show --name-status`,
  "message in parts": `${start}echo "a" > a.txt
git add a.txt
git commit -m "Title" -m "Why it changed" -m "More"
git log
git log --oneline
echo "b" >> a.txt
git commit -a
git commit -am ""
git commit -am "  Spaces around  "
git log -2`,
  "delete and rename": `${two}rm hours.txt
git status
git status -s
git diff
git add hours.txt
git status
git commit -m "Remove the hours"
git show
git mv menu.txt prices.txt
git status
git status -s
git diff --staged
git commit -m "Rename the menu"
git log --stat -1
echo "tea 5" > new.txt
echo "coffee 8" >> new.txt
echo "juice 6" >> new.txt
echo "water 1" >> new.txt
git rm prices.txt
git add new.txt
git status
git diff --staged
git diff --staged --stat
git commit -m "Move it again"
git show --stat`,
  "rm that refuses": `${two}echo "x" >> menu.txt
git rm menu.txt
git add menu.txt
git rm menu.txt
echo "y" >> menu.txt
git rm menu.txt hours.txt
git rm --cached menu.txt
git rm --cached -f menu.txt
git status
git rm -f hours.txt
git status -s
mkdir d
echo 1 > d/a
echo 2 > d/b
git add d
git commit -m "d"
git rm d
git rm -r d
git status`,
  "ignored files": `${start}echo "secret.txt" > .gitignore
echo "logs/" >> .gitignore
echo "*.tmp" >> .gitignore
echo "!keep.tmp" >> .gitignore
echo "/top.md" >> .gitignore
echo "key" > secret.txt
mkdir logs
echo "x" > logs/a.log
echo "x" > a.tmp
echo "x" > keep.tmp
echo "x" > top.md
mkdir sub
echo "x" > sub/top.md
git status
git add secret.txt
git add .
git status -s
git commit -m "Ignore some files"
git add -f secret.txt
git status -s
git commit -m "Oops"
git rm --cached secret.txt
git status
git commit -m "Stop tracking the secret"
git status
git log --oneline -- secret.txt
git show HEAD~1:secret.txt`,
  "take back": `${two}echo "oops" >> menu.txt
git status
git restore menu.txt
git status
cat menu.txt
echo "oops" >> menu.txt
git add menu.txt
git restore menu.txt
cat menu.txt
git restore --staged menu.txt
git status -s
git restore .
git status
git restore --source=HEAD~2 menu.txt
git status
git restore --source HEAD~1 hours.txt
git status -s
git restore --staged --worktree menu.txt hours.txt
git status
git checkout HEAD~2 -- menu.txt
git status
git checkout HEAD -- menu.txt
git status
rm menu.txt
git checkout menu.txt
git checkout -- menu.txt
git status`,
  amend: `${two}git commit --amend -m "Add opening hours"
git log --oneline
echo "sunday closed" >> hours.txt
git add hours.txt
git commit --amend --no-edit
git log -1
git reflog
git commit --amend
git log --oneline
git show HEAD@{1}
git reset --hard HEAD~2
git commit --amend -m "Start"
git reflog`,
  "reset three ways": `${two}git reset --soft HEAD~1
git status
git commit -m "Add the hours again"
git reset HEAD~1
git status
git add .
git commit -m "Once more"
git reset --hard HEAD~1
git status
git log --oneline
git reflog
git reset --hard HEAD@{1}
git log --oneline
echo "x" >> menu.txt
echo "x" >> hours.txt
git add menu.txt
git reset menu.txt
git reset
git reset HEAD menu.txt
git reset --hard
git status
git reset --mixed HEAD~2
git status
git reset --hard ORIG_HEAD
git log --oneline
git reset --soft HEAD~1 menu.txt`,
  branches: `${two}git branch
git branch cakes
git branch
git branch cakes
git branch -v
git switch cakes
git switch cakes
git branch
git switch -c drinks
git branch --show-current
git switch main
git switch -
git switch -
git branch old HEAD~2
git log --oneline
git log --oneline --all
git branch -d main
git branch -d old
git branch -D cakes
git branch -m drinks beer
git branch -m main
git branch -m trunk
git branch
git switch beer
git branch "bad name"
git switch -c -x
git branch a..b
git switch -c main
git switch main
git branch --merged
git branch --no-merged
git reflog`,
  "delete a branch with work": `${split}git branch -d cakes
git branch -D cakes
git branch
git reflog
git branch cakes HEAD@{2}
git log --oneline cakes`,
  "switch with changes": `${split}echo "water 1" >> menu.txt
git switch cakes
git status -s
git switch main
git restore menu.txt
echo "mine" > cakes.txt
git switch cakes
rm cakes.txt
echo "x" >> hours.txt
git switch cakes
git add hours.txt
git switch cakes
git status`,
  "loose commit": `${two}git switch HEAD~1
git switch --detach HEAD~1
git status
git branch
git log --oneline
echo "x" > x.txt
git add x.txt
git commit -m "Try something"
git status
echo "y" > x.txt
git commit -am "Try more"
git switch main
git switch --detach HEAD@{1}
git switch -c saved
git log --oneline --all --graph
git checkout HEAD~1
git checkout HEAD~1
git checkout -
git checkout main
git checkout main
git reflog`,
  "merge that moves on": `${start}git switch -c cakes
echo "cake 4" > cakes.txt
git add cakes.txt
git commit -m "Add cakes"
git switch main
git merge cakes
git log --oneline
git merge cakes
git branch -d cakes
git reflog`,
  "merge no-ff": `${start}git switch -c cakes
echo "cake 4" > cakes.txt
git add cakes.txt
git commit -m "Add cakes"
git switch main
git merge --no-ff cakes
git log --oneline --graph
git log
git show
git merge --ff-only cakes`,
  "merge two lines": `${split}git log --oneline --all --graph
git log --graph --all
git merge --ff-only cakes
git merge cakes
git log --oneline --graph
git log --graph
git log
git status
git log --oneline main..cakes
git log --oneline HEAD~1..HEAD
git log --oneline --merges
git log --oneline --no-merges
git log --oneline --first-parent
git diff HEAD~1
git diff HEAD~1 HEAD --stat
git diff HEAD~1..HEAD --name-only
git diff cakes...main
git reflog`,
  "merge with a message": `${split}git merge cakes -m "Bring in the cakes"
git log -1
git reflog -2`,
  "merge into another": `${split}git switch cakes
git merge main
git log -1
git switch main
git merge cakes`,
  "merge same file": `${start}echo "a" >> menu.txt
echo "b" >> menu.txt
echo "c" >> menu.txt
echo "d" >> menu.txt
git commit -am "Longer"
git switch -c top
echo "tea 6" > menu.txt
echo "coffee 8" >> menu.txt
echo "a" >> menu.txt
echo "b" >> menu.txt
echo "c" >> menu.txt
echo "d" >> menu.txt
git commit -am "Top"
git switch main
echo "e" >> menu.txt
git commit -am "Bottom"
git merge top
cat menu.txt
git status`,
  "merge with changes": `${split}echo "mine" > cakes.txt
git merge cakes
rm cakes.txt
echo "x" >> hours.txt
git merge cakes
git status
git reset --hard HEAD~1
git add hours.txt
git merge cakes
echo "z" >> menu.txt
git add menu.txt
git merge cakes`,
  "conflict solved": `${clash}git log --oneline --graph --all
git merge prices
git status
git status -s
cat menu.txt
git commit -m "Too early"
git merge prices
git switch prices
echo "tea 6" > menu.txt
echo "coffee 8" >> menu.txt
git add menu.txt
git status
git switch prices
git merge prices
git commit
git log --oneline --graph
git log -1
git status
git reflog`,
  "conflict given up": `${clash}echo "note" > note.txt
git merge prices
git merge --abort
git status
cat menu.txt
git merge prices
git reset --hard
git status
git merge prices
git restore menu.txt
git restore --theirs menu.txt
cat menu.txt
git checkout --ours menu.txt
cat menu.txt
git add .
git merge --continue
git log --oneline
git show --stat HEAD^2`,
  "conflict committed as it is": `${clash}git merge prices
git commit -am "Oops"
cat menu.txt
git status`,
  "conflict of all kinds": `${two}git switch -c other
echo "new here" > new.txt
rm hours.txt
echo "tea 9" > menu.txt
git add .
git commit -m "Other side"
git switch main
echo "new there" > new.txt
echo "closed" >> hours.txt
git add .
git commit -m "This side"
git merge other
git status
git status -s
cat new.txt
git rm hours.txt
git add new.txt
git status
git commit -m "Join them"
git log --oneline --graph`,
  "conflict deleted here": `${two}git switch -c other
echo "closed" >> hours.txt
git commit -am "Change the hours"
git switch main
git rm hours.txt
git commit -m "Remove the hours"
git merge other
git status
git add hours.txt
git status
git commit -m "Keep them"`,
  revert: `${two}git revert HEAD
git log
git show
git revert HEAD
git log -1
git revert --no-edit HEAD~3
git status
git log --oneline
echo "x" >> menu.txt
git revert HEAD
git add .
git revert HEAD
git reset --hard
git reflog`,
  "revert that clashes": `${start}echo "tea 6" > menu.txt
echo "coffee 8" >> menu.txt
git commit -am "Raise the price"
echo "tea 7" > menu.txt
echo "coffee 8" >> menu.txt
git commit -am "Raise it again"
git revert HEAD~1
git status
cat menu.txt
git revert --abort
git status
git revert HEAD~1
echo "tea 7" > menu.txt
echo "coffee 9" >> menu.txt
git add menu.txt
git status
git revert --continue
git log
git revert --continue`,
  "revert a merge": `${split}git merge cakes
git revert HEAD
git revert -m 1 HEAD
git log -1
ls
git merge cakes
git revert HEAD
ls`,
  "cherry-pick": `${split}git cherry-pick cakes~1
git log
git show --stat
git log --oneline --all --graph
git cherry-pick cakes
git log --oneline
git reflog -4
git reset --hard HEAD~2
git cherry-pick main..cakes
git log --oneline
git reset --hard HEAD~2
git cherry-pick -x cakes~1
git log -1`,
  "cherry-pick that clashes": `${clash}git cherry-pick prices
git status
cat menu.txt
git cherry-pick --abort
git status
git cherry-pick prices
echo "tea 8" > menu.txt
echo "coffee 8" >> menu.txt
git add menu.txt
git status
git cherry-pick --continue
git log
git reset --hard HEAD~1
git cherry-pick prices
git cherry-pick --skip
git status
git cherry-pick prices
echo "tea 9" > menu.txt
git commit -am "Decide"
git log -1`,
  rebase: `${split}git switch cakes
git rebase main
git log --oneline --graph --all
git log
git reflog
git reflog cakes
git rebase main
git switch main
git merge cakes
git log --oneline --graph
git reset --hard ORIG_HEAD`,
  "rebase behind and dirty": `${split}git rebase cakes~2
git branch late HEAD~1
git switch late
git rebase main
git reflog -3
echo "x" >> menu.txt
git rebase cakes
git add menu.txt
git rebase cakes
echo "x" >> menu.txt
git rebase cakes`,
  "rebase that clashes": `${clash}git switch prices
echo "water 1" > water.txt
git add .
git commit -m "Add water"
git rebase main
git status
git branch
cat menu.txt
git rebase --continue
echo "tea 8" > menu.txt
echo "coffee 8" >> menu.txt
git add menu.txt
git status
git rebase --continue
git log --oneline --graph --all
git reflog
git reset --hard HEAD@{5}
git rebase main
git rebase --abort
git status
git log --oneline
git rebase main
git rebase --skip
git log --oneline
git reflog -6`,
  "rebase onto": `${split}git switch -c toppings cakes~1
echo "cream 1" > cream.txt
git add .
git commit -m "Add cream"
git rebase --onto main cakes~1
git log --oneline --graph --all
git reflog -4`,
  "rebase already there": `${split}git switch cakes
git switch main
git cherry-pick cakes~1
git switch cakes
git rebase main
git log --oneline --graph`,
  stash: `${two}git stash
echo "x" >> menu.txt
echo "new" > new.txt
git stash
git status
git stash list
git stash pop
git status -s
git add menu.txt
echo "y" >> menu.txt
git stash push -m "prices"
git stash list
git stash show
git stash show -p
echo "z" >> hours.txt
git stash -u
git stash list
ls
git log --oneline --all
git stash apply stash@{1}
git stash apply
git reset --hard
git stash pop
git stash list
git stash drop
git stash list
git stash drop`,
  "stash that clashes": `${start}echo "tea 6" > menu.txt
echo "coffee 8" >> menu.txt
git stash
echo "tea 7" > menu.txt
echo "coffee 8" >> menu.txt
git stash pop
git commit -am "Seven"
git stash pop
git status
cat menu.txt
git add menu.txt
git status
git stash drop`,
  "stash on another branch": `${split}echo "sunday closed" >> hours.txt
git stash
git switch cakes
git stash pop
git stash list`,
  tags: `${two}git tag v1
git tag -a v2 -m "Second release" HEAD~1
git tag
git log --oneline
git show v2
git show v1 --stat
git tag v1
git tag -f v1 HEAD~2
git tag -d v1
git tag v1.0
git tag "v*"
git tag -l "v1*"
git switch --detach v2
git status
git switch v2
git switch main
git checkout v1.0
git tag "bad name"`,
  clean: `${start}echo "x" > a.txt
mkdir d
echo "x" > d/b.txt
echo "*.log" > .gitignore
echo "x" > c.log
git clean
git clean -n
git clean -nd
git clean -f
git clean -fd
ls
git status`,
  "clone and push": `${team}git log --oneline
git status
git branch -a
git branch -vv
git remote -v
echo "juice 6" >> menu.txt
git commit -am "Add juice"
git status
git log --oneline
git push
git push
git status
cd ../cafe
git status
git fetch
git status
git log --oneline --all
git diff main origin/main
git log --oneline main..origin/main
git merge origin/main
git status
git reflog
git log --oneline`,
  "clone an empty one": `git init --bare https://git.example/new.git
git clone https://git.example/new.git
cd new
git status
git branch
git push
git push -u origin main
echo "x" > a.txt
git add .
git commit -m "Start"
git status
git push
git status
git log`,
  "push a branch": `${team}git switch -c drinks
echo "water 1" >> menu.txt
git commit -am "Add water"
git push
git push -u origin drinks
git push --set-upstream origin drinks
git status
git switch main
git branch -a
git branch -vv
cd ../cafe
git fetch
git branch -r
git switch drinks
git log --oneline --graph --all
echo "wine 9" >> menu.txt
git commit -am "Add wine"
git push
git switch main
git merge drinks
git push origin main
git push origin --delete drinks
git branch -a
git push origin --delete drinks
git branch -d drinks
cd ../budi
git fetch
git fetch --prune
git status
git branch -a
git branch -vv
git switch drinks
git status
git pull`,
  "rejected push": `${budiPushed}echo "open 8 to 5" > hours.txt
git add .
git commit -m "Add the hours"
git push
git status
git pull
git status
git push
git push --force-with-lease
git log --oneline --graph --all
git pull --no-rebase
git log --oneline --graph --all
git log -1
git push
git status`,
  "pull rebase": `${bothWent}git pull --ff-only
git pull --rebase
git log --oneline --graph --all
git reflog
git push
git status
cd ../budi
git pull
git log --oneline
git reflog`,
  "pull setting": `${bothWent}git config pull.rebase true
git pull
git log --oneline
git config pull.rebase
git config --unset pull.rebase
git config pull.rebase`,
  "pull that clashes": `${budiPushed}echo "milk 3" >> menu.txt
git pull
git commit -am "Add milk"
git pull --no-rebase
git status
cat menu.txt
git merge --abort
git status
git pull --rebase
git status
git rebase --abort
git status
git pull --rebase
echo "tea 5" > menu.txt
echo "coffee 8" >> menu.txt
echo "juice 6" >> menu.txt
echo "milk 3" >> menu.txt
git add menu.txt
git rebase --continue
git push
git reflog`,
  "force push loses work": `${bothWent}git push --force
git log --oneline
cd ../budi
git fetch
git status
git log --oneline --graph --all
git pull
git reflog origin/main`,
  lease: `${bothWent}git fetch
git push --force-with-lease
git push
cd ../budi
git status
git fetch
git status`,
  "amend after push": `${budiPushed}cd ../budi
git commit --amend -m "Add apple juice"
git status
git push
git push --force-with-lease
cd ../cafe
git pull
git log --oneline
cd ../budi
git commit --amend -m "Add orange juice"
git push --force-with-lease
cd ../cafe
git status
git fetch
git status
git pull --ff-only`,
  "pull a name": `${bothWent}git pull origin main --no-rebase
git log --oneline
git pull origin nope
git pull origin
git fetch origin main
git fetch nowhere
git push nowhere
git push origin nope`,
  "remotes by hand": `${start}git remote add origin https://git.example/cafe.git
git remote -v
git remote add origin https://git.example/cafe.git
git push -u origin main
git remote get-url origin
git remote remove origin
git remote
git remote remove origin
git push -u origin main`,
  "tags on the server": `${team}git tag v1
git push
git push origin v1
git push origin v1
git push --tags
cd ../cafe
git fetch
git tag
git tag -f v1 HEAD
echo "x" >> menu.txt
git commit -am "x"
git tag -f v1
git push origin v1
git push --tags`,
  "log with choices": `${split}git merge cakes
git log --oneline -2
git log --oneline -n 2
git log --oneline --reverse
git log --oneline --author=You
git log --oneline --author=Budi
git log --oneline --grep=cakes
git log --oneline -S"pie"
git log --oneline -- cakes.txt
git log --oneline cakes.txt
git log -p -1 cakes
git log --stat --oneline
git log --name-only --oneline -3
git log --oneline main~1
git log --oneline ^cakes main
git show HEAD:menu.txt
git show HEAD:nope.txt
git show main~1 --oneline`,
  "graph with many": `${start}git switch -c a
echo 1 > a.txt
git add .
git commit -m "a1"
git switch -c b main
echo 1 > b.txt
git add .
git commit -m "b1"
git switch -c c main
echo 1 > c.txt
git add .
git commit -m "c1"
git log --oneline --graph --all
git switch main
git merge --no-ff a
git log --oneline --graph --all
git merge b
git log --oneline --graph --all
git switch c
echo 2 > c.txt
git commit -am "c2"
git log --oneline --graph --all
git log --graph --all
git switch main
git merge c
git log --oneline --graph --all`,
  "quotes and lines": `${start}git commit --allow-empty -m 'It works'
git commit --allow-empty -m "It's done"
git log --oneline
cat > menu.txt <<'END'
tea 5

coffee 8
  milk 1
END
git diff
git commit -am "A line between"
git show
git status && git log --oneline
git switch nope || git status -s
git switch nope && git status
git switch nope; git status -s`,
  "code in a function": `${start}cat > shop.js <<'END'
const prices = { tea: 5, coffee: 8 }

function total(cups) {
  let sum = 0
  for (const cup of cups) {
    sum += prices[cup]
  }
  return sum
}

function thanks(name) {
  const line = "Thanks, " + name
  return line
}
END
git add shop.js
git commit -m "Add the shop"
cat > shop.js <<'END'
const prices = { tea: 5, coffee: 8 }

function total(cups) {
  let sum = 0
  for (const cup of cups) {
    sum += prices[cup]
  }
  if (cups.length > 4) sum -= 2
  return sum
}

function thanks(name) {
  const line = "Thank you, " + name
  return line
}

function bye() {
  return "Bye"
}
END
git diff
git diff --stat
git commit -am "Give a discount"
git show`,
  // From a review of Git Basic.
  typos: `${start}${"statsu stauts sttus swich swithc comit commti ad ass brnch branhc merg mereg rset restor resotre pul psuh lgo dif chekout checkuot xyzzy stat st co"
    .split(" ")
    .map((t) => `git ${t}`)
    .join("\n")}`,
  "checkout only brings files": `${two}git checkout HEAD~2 -- hours.txt
git checkout HEAD~1 -- .
git status
git checkout HEAD~2 .
ls
git checkout HEAD -- .
git checkout .
echo "x" >> menu.txt
git checkout .
git restore --source HEAD~2 .
ls`,
  "ignored files give way": `${start}echo "old" > settings.txt
git add .
git commit -m "Add settings"
echo "new" > settings.txt
echo "settings.txt" > .gitignore
git rm --cached settings.txt
git add .gitignore
git commit -m "Let go"
git status
git checkout HEAD~1
cat settings.txt
git switch main
ls
git status`,
  "leave some out": `${start}echo "a" > a.txt
echo "b" > b.txt
echo "c" > c.txt
git add . ":!b.txt"
git status -s
git reset
git add ":!a.txt" ":!c.txt"
git status -s
echo "[ab].txt" > .gitignore
git reset
git status
mkdir log
echo "*.log" > log/.gitignore
echo "x" > log/a.log
echo "x" > b.log
echo "x" > log/keep.txt
git status
git add .
git status -s`,
  "a note without quotes": `${start}echo "x" >> menu.txt
git add .
git commit -m Add the hours
git commit "Add the hours"
git commit -m "Add" the
git switch -c HEAD
git branch HEAD
git switch -c ""
git log -n abc
git log --oneline -n 0
git stage menu.txt
git status`,
}
