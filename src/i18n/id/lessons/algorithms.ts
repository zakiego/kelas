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
      goal: "menyelesaikan masalah dengan memilih bentuk yang pas untuk datanya",
      needs: "Algoritma Dasar",
    },
    advanced: {
      goal: "melihat kapan masalah baru sebenarnya masalah yang sudah kamu kenal, dan menyebutkan biaya tiap cara",
      needs: "Algoritma Menengah",
    },
  },
  lessons: { ...basic, ...intermediate, ...advanced },
}
