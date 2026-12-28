import type { LessonTexts } from "@/lessons/all"
import { goBasic } from "./go-basic"
import { goIntermediate } from "./go-intermediate"

export const go: LessonTexts["paths"]["go"] = {
  title: "Belajar Go",
  summary: "Dari program pertamamu sampai type dan package buatanmu sendiri",
  levels: {
    basic: {
      goal: "menulis program Go kecil dengan loop, keputusan, dan function buatanmu",
      needs: "JavaScript Dasar",
    },
    intermediate: {
      goal: "memodelkan data sungguhan di Go, dan bilang dengan jelas apa yang salah kalau tidak cocok",
      needs: "Go Dasar",
    },
  },
  lessons: { ...goBasic, ...goIntermediate },
}
