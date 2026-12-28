import type { LessonTexts } from "@/lessons/all"
import { htmlBasic } from "./html-basic"
import { htmlIntermediate } from "./html-intermediate"

export const html: LessonTexts["paths"]["html"] = {
  title: "HTML dan CSS",
  summary:
    "Buat dan atur tampilan halaman yang juga bisa dipakai di HP, dengan keyboard, dan dengan screen reader",
  levels: {
    basic: {
      goal: "membuat halaman yang enak dibaca di HP dan dengan screen reader",
    },
    intermediate: {
      goal: "menyusun halaman sungguhan di lebar mana pun, untuk siapa pun yang membukanya",
      needs: "HTML dan CSS Dasar",
    },
  },
  lessons: { ...htmlBasic, ...htmlIntermediate },
}
