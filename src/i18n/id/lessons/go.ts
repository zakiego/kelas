import type { LessonTexts } from "@/lessons/all"
import { goBasic } from "./go-basic"

export const go: LessonTexts["paths"]["go"] = {
  title: "Belajar Go",
  summary: "Dari program pertamamu sampai function yang bilang kalau dia gagal",
  levels: {
    basic: {
      goal: "menulis program Go kecil dengan loop, keputusan, dan function buatanmu",
      needs: "JavaScript Dasar",
    },
  },
  lessons: goBasic,
}
