// Makes up a session: commands nobody would think of typing in this order. The same
// number always gives the same one.
export function madeUp(seed) {
  let at = seed * 7919 + 17
  const random = (n) => {
    at = (at * 1103515245 + 12345) & 0x7fffffff
    return (at >> 8) % n
  }
  const one = (list) => list[random(list.length)]
  const files = ["menu.txt", "cakes.txt", "hours.txt"]
  const branches = ["main", "cakes", "prices"]
  const lines = [
    "tea 5",
    "tea 6",
    "coffee 8",
    "juice 6",
    "open 8 to 5",
    "pie 3",
  ]
  const revs = [...branches, "HEAD~1", "HEAD", "HEAD~2", "origin/main"]
  let n = 0
  const change = () => {
    const file = one(files)
    return one([
      `echo "${one(lines)}" >> ${file}`,
      `echo "${one(lines)}" >> ${file}`,
      `cat > ${file} <<'END'\n${one(lines)}\n${one(lines)}\n${one(lines)}\nEND`,
      `rm ${file}`,
    ])
  }
  const save = () => [change(), "git add .", `git commit -m "Change ${++n}"`]
  const moves = [
    save,
    save,
    save,
    () => [change()],
    () => [`git add ${one(files)}`],
    () => [`git commit -am "Change ${++n}"`],
    () => [`git switch ${one(branches)}`],
    () => [`git switch ${one(branches)}`],
    () => [`git switch -c ${one(branches)}`],
    () => [`git merge ${one(branches)}`],
    () => [`git merge ${one(branches)}`],
    () => [
      "git add .",
      "git status",
      one(["git commit --no-edit", "git merge --continue"]),
    ],
    () => [
      one([
        "git merge --abort",
        "git rebase --abort",
        "git cherry-pick --abort",
      ]),
    ],
    () => [`git rebase ${one(branches)}`],
    () => [
      "git add .",
      one([
        "git rebase --continue",
        "git cherry-pick --continue",
        "git rebase --skip",
      ]),
    ],
    () => [`git cherry-pick ${one(revs)}`],
    () => [`git revert --no-edit ${one(["HEAD", "HEAD~1", "main"])}`],
    () => [
      `git reset ${one(["--hard", "--soft", "--mixed", ""])} ${one(revs)}`,
    ],
    () => [`git restore ${one(["", "--staged"])} ${one([...files, "."])}`],
    () => [
      one([
        "git stash",
        "git stash -u",
        "git stash pop",
        "git stash apply",
        "git stash list",
      ]),
    ],
    () => [`git branch ${one(["-d", "-D", "", "-f"])} ${one(branches)}`],
    () => ["git commit --amend --no-edit"],
    () => [
      one([
        "git push",
        "git push -u origin main",
        "git push --force",
        "git push --force-with-lease",
      ]),
    ],
    () => [
      one([
        "git pull",
        "git pull --rebase",
        "git pull --no-rebase",
        "git pull --ff-only",
        "git fetch",
      ]),
    ],
    () => [one(["cd ../cafe", "cd ../budi"])],
    () => [
      one([
        "git log --oneline --graph --all",
        "git log",
        "git diff",
        "git diff --staged",
        "git reflog",
        "git branch -vv",
        "git log --graph",
        "git show --stat",
      ]),
    ],
  ]
  const out = [
    "git init --bare https://git.example/cafe.git",
    "git clone https://git.example/cafe.git cafe",
    "cd cafe",
    'echo "tea 5" > menu.txt',
    "git add .",
    'git commit -m "Start"',
    "git push -u origin main",
    "cd ..",
    "git clone https://git.example/cafe.git budi",
    "cd budi",
    "git config user.name Budi",
  ]
  while (out.length < 75) out.push(...one(moves)(), "git status")
  return out.map((l) => l.replace(/  +/g, " ")).join("\n")
}
