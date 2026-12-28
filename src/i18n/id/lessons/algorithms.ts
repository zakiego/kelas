import type { LessonTexts } from "@/lessons/all"
import { advanced } from "./algorithms-advanced"
import { basic } from "./algorithms-basic"
import { intermediate } from "./algorithms-intermediate"

export const algorithms: LessonTexts["paths"]["algorithms"] = {
  title: "Algoritma dan Big O",
  summary:
    "Lihat kenapa kode jadi lambat, dan jaga tetap cepat walau datanya bertambah",
  levels: {
    basic: {
      goal: "menjelaskan bagaimana kode melambat waktu datanya bertambah, dan memperbaiki bagian yang lambat",
      needs: "JavaScript Dasar",
    },
    intermediate: {
      goal: "memilih stack, queue, Map, tree, atau graph untuk sebuah masalah, dan mencari di dalamnya dengan sedikit langkah",
      needs: "Algoritma Dasar",
    },
    advanced: {
      goal: "memilih algoritma yang cocok untuk masalah baru, dan menjelaskan biayanya",
      needs: "Algoritma Menengah",
    },
  },
  lessons: { ...basic, ...intermediate, ...advanced },
}
