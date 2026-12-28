import type { LessonTexts } from "@/lessons/all"
import { goAdvanced } from "./go-advanced"
import { goBasic } from "./go-basic"
import { goIntermediate } from "./go-intermediate"

export const go: LessonTexts["paths"]["go"] = {
  title: "Belajar Go",
  summary:
    "Dari program pertamamu sampai web server kecil yang mengerjakan banyak hal sekaligus",
  levels: {
    basic: {
      goal: "menulis program Go kecil dengan loop, keputusan, dan function buatanmu",
      needs: "JavaScript Dasar",
    },
    intermediate: {
      goal: "memodelkan data sungguhan di Go, dan bilang dengan jelas apa yang salah kalau tidak cocok",
      needs: "Go Dasar",
    },
    advanced: {
      goal: "menulis Go yang mengerjakan banyak hal sekaligus, berhenti saat harus berhenti, dan membuktikannya dengan test",
      needs: "Go Menengah",
    },
  },
  lessons: { ...goBasic, ...goIntermediate, ...goAdvanced },
}
