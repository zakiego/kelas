// Every command real Git has, so a real one is never called a typo, and a typo gets the
// command Git would name.
const ALL =
  "add am annotate apply archive backfill bisect blame branch bugreport bundle cat-file check-attr check-ignore check-mailmap check-ref-format checkout checkout--worker checkout-index cherry cherry-pick clean clone column commit commit-graph commit-tree config count-objects credential credential-cache credential-cache--daemon credential-osxkeychain credential-store daemon describe diagnose diff diff-files diff-index diff-pairs diff-tree difftool difftool--helper fast-export fast-import fetch fetch-pack filter-branch fmt-merge-msg for-each-ref for-each-repo format-patch fsck fsck-objects fsmonitor--daemon gc get-tar-commit-id grep hash-object help history hook http-backend http-fetch http-push imap-send index-pack init init-db interpret-trailers last-modified log ls-files ls-remote ls-tree mailinfo mailsplit maintenance merge merge-base merge-file merge-index merge-octopus merge-one-file merge-ours merge-recursive merge-recursive-ours merge-recursive-theirs merge-resolve merge-subtree merge-tree mergetool mktag mktree multi-pack-index mv name-rev notes p4 pack-objects pack-redundant pack-refs patch-id pickaxe prune prune-packed pull push quiltimport range-diff read-tree rebase receive-pack reflog refs remote remote-ext remote-fd remote-ftp remote-ftps remote-http remote-https repack replace replay repo request-pull rerere reset restore rev-list rev-parse revert rm send-email send-pack shell shortlog show show-branch show-index show-ref sparse-checkout stage stash status stripspace submodule submodule--helper subtree switch symbolic-ref tag unpack-file unpack-objects update-index update-ref update-server-info upload-archive upload-pack var verify-commit verify-pack verify-tag version web--browse whatchanged worktree write-tree gui lfs".split(
    " "
  )
// The ones `git help` starts with.
const COMMON = new Set(
  "clone init add mv restore rm bisect diff grep log show status backfill branch commit merge rebase reset switch tag fetch pull push".split(
    " "
  )
)
export const isReal = (name: string) => ALL.includes(name)

// How far a typed word is from a command: two letters that changed places cost nothing,
// a forgotten one 1, a wrong one 2 and one too many 3.
function off(typed: string, name: string) {
  const [n, m] = [typed.length, name.length]
  let before: number[] = []
  let above = Array.from({ length: m + 1 }, (_, j) => j)
  for (let i = 1; i <= n; i++) {
    const row = [i * 3]
    for (let j = 1; j <= m; j++) {
      const same = typed[i - 1] === name[j - 1]
      row[j] = above[j - 1] + (same ? 0 : 2)
      if (
        i > 1 &&
        j > 1 &&
        !same &&
        typed[i - 2] === name[j - 1] &&
        typed[i - 1] === name[j - 2]
      )
        row[j] = Math.min(row[j], before[j - 2])
      row[j] = Math.min(row[j], above[j] + 3, row[j - 1] + 1)
    }
    before = above
    above = row
  }
  return above[m]
}

// The commands Git says are most like a word it doesn't know.
export function closeTo(typed: string) {
  if (typed.length > 40) return []
  const all = ALL.filter((name) => name !== "gui" && name !== "lfs")
    .map((name) => ({
      name,
      far:
        COMMON.has(name) && name.startsWith(typed) ? 0 : off(typed, name) + 1,
    }))
    .sort((a, b) => a.far - b.far || (a.name < b.name ? -1 : 1))
  const best = all.find((c) => c.far)!.far
  return best < 7 ? all.filter((c) => c.far <= best).map((c) => c.name) : []
}
