import { git } from "@/lib/git-steps"
import type { OnRepo } from "@/lessons/types"

// The project a step is about, in a level that has Git.
export function GivenRepo({ repo }: { repo?: OnRepo }) {
  const RepoFigure = repo?.view && git()?.RepoFigure
  return RepoFigure ? <RepoFigure view={repo.view} see={repo.see} /> : null
}
