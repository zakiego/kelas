import type { LessonTexts } from "@/lessons/all"
import { basic } from "./system-design-basic"
import { intermediate } from "./system-design-intermediate"

export const systemDesign: LessonTexts["paths"]["system-design"] = {
  title: "Desain sistem",
  summary:
    "Gambar sebuah aplikasi, datangkan orang banyak, dan lihat apa yang menyerah",
  levels: {
    basic: {
      goal: "menggambar aplikasi kecil, memperkirakan seramai apa nantinya, dan menyebutkan apa yang rusak duluan",
      needs: "Cara kerja web Dasar, SQL Dasar, dan Hash table Dasar",
    },
    intermediate: {
      goal: "membawa sebuah desain dari satu server ke banyak, dan menyebutkan apa yang boleh telat, lama, atau ditolak",
      needs: "Desain sistem Dasar dan JavaScript Menengah",
    },
  },
  lessons: { ...basic, ...intermediate },
}
