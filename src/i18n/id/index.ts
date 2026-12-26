import type { LessonTexts } from "@/lessons"
import { auth } from "./lessons/auth"
import { go } from "./lessons/go"
import { hashTables } from "./lessons/hash-tables"
import { hashing } from "./lessons/hashing"
import { javascript } from "./lessons/javascript"
import { jwt } from "./lessons/jwt"
import { typescript } from "./lessons/typescript"
import { uiSdk } from "./lessons/ui-sdk"

export { ui } from "./ui"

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
