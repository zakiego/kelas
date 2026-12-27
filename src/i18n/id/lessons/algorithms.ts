import type { LessonTexts } from "@/lessons/all"
import { basic } from "./algorithms-basic"

export const algorithms: LessonTexts["paths"]["algorithms"] = {
  title: "Algoritma dan Big O",
  summary:
    "Lihat kenapa kode jadi lambat, dan jaga tetap cepat walau datanya bertambah",
  levels: {
    basic: {
      goal: "menjelaskan bagaimana kode melambat waktu datanya bertambah, dan memperbaiki bagian yang lambat",
      needs: "JavaScript Dasar",
    },
  },
  lessons: basic,
}
