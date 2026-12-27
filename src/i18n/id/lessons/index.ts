import type { LessonTexts } from "@/lessons/all"
import { auth } from "./auth"
import { go } from "./go"
import { hashTables } from "./hash-tables"
import { hashing } from "./hashing"
import { javascript } from "./javascript"
import { jwt } from "./jwt"
import { typescript } from "./typescript"
import { uiSdk } from "./ui-sdk"

export const lessons: LessonTexts = {
  roadmap: {
    title: "Web developer",
    summary: "Dari baris JavaScript pertamamu sampai cara login tetap aman",
    stages: [
      "Tulis kode",
      "Tambahkan type",
      "Bangun UI",
      "Cara web menyimpan data",
    ],
  },
  paths: {
    javascript,
    typescript,
    "ui-sdk": uiSdk,
    hashing,
    "hash-tables": hashTables,
    jwt,
    auth,
    go,
  },
}
