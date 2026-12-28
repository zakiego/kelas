import type { LessonTexts } from "@/lessons/all"
import { comments } from "../comments"
import { algorithms } from "./algorithms"
import { auth } from "./auth"
import { dockerAndDeploys } from "./docker-and-deploys"
import { git } from "./git"
import { go } from "./go"
import { hashTables } from "./hash-tables"
import { hashing } from "./hashing"
import { html } from "./html"
import { howLlmsWork } from "./how-llms-work"
import { howTheWebWorks } from "./how-the-web-works"
import { javascript } from "./javascript"
import { jwt } from "./jwt"
import { logInWithAnotherSite } from "./log-in-with-another-site"
import { machineLearning } from "./machine-learning"
import { passkeys } from "./passkeys"
import { buildAnApi } from "./build-an-api"
import { passwords } from "./passwords"
import { python } from "./python"
import { react } from "./react"
import { sql } from "./sql"
import { systemDesign } from "./system-design"
import { testing } from "./testing"
import { typescript } from "./typescript"
import { uiSdk } from "./ui-sdk"
import { webAttacks } from "./web-attacks"

export const lessons: LessonTexts = {
  comments,
  tracks: {
    web: {
      title: "Web developer",
      summary: "Dari baris JavaScript pertamamu sampai cara login tetap aman",
      stages: [
        "Tulis kode",
        "Buat halaman web",
        "Tulis program sungguhan",
        "Tambahkan type",
        "Bicara dengan server",
        "Bangun UI",
        "Cara web menyimpan data",
        "Buat orang bisa login",
        "Siap dirilis",
        "Belajar lebih dalam",
      ],
    },
    cs: {
      title: "Ilmu komputer",
      summary: "Kenapa ada kode yang tetap cepat walau datanya bertambah",
      stages: [
        "Tulis kode",
        "Hitung kerjanya",
        "Ubah apa pun jadi angka",
        "Temukan dengan cepat",
        "Selesaikan masalah yang lebih besar",
      ],
    },
    security: {
      title: "Keamanan",
      summary: "Bagaimana login dibobol, dan cara membuat yang tahan",
      stages: [
        "Tulis kode",
        "Bahan dasarnya",
        "Buktikan siapa kamu",
        "Bobol, lalu perbaiki",
        "Login dengan risiko lebih kecil",
      ],
    },
    backend: {
      title: "Backend",
      summary: "Bangun bagian yang tidak pernah dilihat pengguna",
      stages: [
        "Tulis kode",
        "Jawab request",
        "Simpan data",
        "Cari data dengan cepat",
        "Buat orang bisa login",
        "Siap dirilis",
        "Pelajari bahasa untuk server",
        "Bertumbuh",
      ],
    },
    ai: {
      title: "AI dan machine learning",
      summary:
        "Dari baris kode pertamamu sampai model yang belajar dari contoh",
      stages: [
        "Tulis kode",
        "Pakai dengan paham",
        "Belajar dari contoh",
        "Python untuk data",
        "Percaya angkanya",
        "Tambah JavaScript",
        "Tulis program sungguhan",
        "Bangun dengan LLM",
        "Lihat isinya",
      ],
    },
  },
  paths: {
    javascript,
    python,
    git,
    html,
    sql,
    "how-the-web-works": howTheWebWorks,
    "build-an-api": buildAnApi,
    typescript,
    react,
    "ui-sdk": uiSdk,
    testing,
    "docker-and-deploys": dockerAndDeploys,
    hashing,
    "hash-tables": hashTables,
    algorithms,
    passwords,
    jwt,
    auth,
    "web-attacks": webAttacks,
    "log-in-with-another-site": logInWithAnotherSite,
    passkeys,
    "system-design": systemDesign,
    go,
    "how-llms-work": howLlmsWork,
    "machine-learning": machineLearning,
  },
}
