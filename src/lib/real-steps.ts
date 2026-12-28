import { english } from "@/lessons"

// The steps a lesson really has, out of what a browser says is done. Any address a lesson
// has or had is fine, and one that never was a lesson has none.
export function realSteps(key: string, steps: number[]) {
  const count = english.findLesson(key)?.lesson.steps ?? 0
  return steps.filter((n) => n < count)
}
