import type { LessonTexts } from "@/lessons/all"
import { htmlBasic } from "./html-basic"

export const html: LessonTexts["paths"]["html"] = {
  title: "HTML dan CSS",
  summary: "Buat halaman yang bisa dipakai semua orang, di layar mana pun",
  levels: {
    basic: {
      goal: "membuat halaman yang enak dibaca di HP dan dengan screen reader",
    },
  },
  lessons: { ...htmlBasic },
}
