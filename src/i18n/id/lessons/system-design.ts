import type { LessonTexts } from "@/lessons/all"
import { basic } from "./system-design-basic"

export const systemDesign: LessonTexts["paths"]["system-design"] = {
  title: "Desain sistem",
  summary:
    "Gambar sebuah aplikasi, datangkan orang banyak, dan lihat apa yang menyerah",
  levels: {
    basic: {
      goal: "menggambar aplikasi kecil, memperkirakan seramai apa nantinya, dan menyebutkan apa yang rusak duluan",
      needs: "Cara kerja web Dasar, SQL Dasar, dan Hash table Dasar",
    },
  },
  lessons: { ...basic },
}
