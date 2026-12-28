import { GitStep } from "@/components/lesson/git-step"
import { RepoFigure } from "@/components/lesson/repo-view"
import { gradeGit, transcript } from "./grade-git"

// Everything the app needs for steps with Git. It comes with the file of a path that has
// them (scripts/lessons/build.ts), so other pages don't download it.
export const gitKit = {
  grade: gradeGit,
  // What Git says to every command of an order step.
  transcript,
  GitStep,
  RepoFigure,
}
