import type { LessonTexts } from "@/lessons/all"
import { advanced } from "./system-design-advanced"
import { basic } from "./system-design-basic"
import { intermediate } from "./system-design-intermediate"

export const systemDesign: LessonTexts["paths"]["system-design"] = {
  title: "Desain sistem",
  summary:
    "Tentukan bagian apa saja yang dibutuhkan sebuah aplikasi, berapa orang yang sanggup dilayani, dan apa yang terjadi kalau ada yang rusak",
  levels: {
    basic: {
      goal: "memilih bagian-bagian untuk aplikasi kecil, memperkirakan jumlah request per detiknya, dan menyebutkan bagian mana yang penuh duluan",
      needs: "Cara kerja web Dasar, SQL Dasar, dan Hash table Dasar",
    },
    intermediate: {
      goal: "mengubah desain dengan satu server jadi desain dengan banyak server, dan menentukan apa yang boleh telat, basi, atau ditolak",
      needs: "Desain sistem Dasar dan JavaScript Menengah",
    },
    advanced: {
      goal: "menyebutkan untung dan rugi setiap pilihan desain, dan menemukan penyebab sebuah gangguan dari log-nya",
      needs: "Desain sistem Menengah",
    },
  },
  lessons: { ...basic, ...intermediate, ...advanced },
}
