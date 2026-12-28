import type { LessonTexts } from "@/lessons/all"
import { goAdvanced } from "./go-advanced"
import { goBasic } from "./go-basic"
import { goIntermediate } from "./go-intermediate"

export const go: LessonTexts["paths"]["go"] = {
  title: "Belajar Go",
  summary:
    "Belajar menulis program dengan Go, dari mencetak satu baris sampai web server kecil yang menangani banyak request sekaligus",
  levels: {
    basic: {
      goal: "menulis program Go kecil dengan loop, keputusan, dan function buatanmu",
      needs: "JavaScript Dasar",
    },
    intermediate: {
      goal: "memodelkan data nyata dengan type buatanmu di Go, dan mengembalikan error yang menjelaskan apa yang salah",
      needs: "Go Dasar",
    },
    advanced: {
      goal: "menulis program Go yang mengerjakan beberapa hal sekaligus, menghentikan pekerjaan yang sudah tidak dibutuhkan, dan punya test",
      needs: "Go Menengah",
    },
  },
  lessons: { ...goBasic, ...goIntermediate, ...goAdvanced },
}
