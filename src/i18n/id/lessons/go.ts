import type { LessonTexts } from "@/lessons/all"

export const go: LessonTexts["paths"]["go"] = {
  title: "Belajar Go",
  summary: "Dari program pertamamu sampai loop, selangkah demi selangkah",
  lang: "Go",
  lessons: {
    hello: {
      title: "Halo, Go",
      summary: "Tulis dan baca program Go pertamamu",
      blocks: [
        {
          title: "Semua program mulai dari main",
          body: "Program Go jalan mulai dari `func main` di dalam `package main`. `fmt.Println` mencetak satu baris.",
        },
        {
          title: "Tebak output-nya",
          question: "Apa yang dicetak kode ini?",
          options: ["Go 1 true", "Go1true", '"Go" 1 true'],
          why: "Println menaruh spasi di antara nilai dan pindah baris di akhir",
        },
        {
          title: "Cetak dua nilai",
          prompt: "Cetak kata `Score` dan angka 7 dalam satu baris",
          hints: [
            "Go mencetak dengan function dari package fmt",
            "Function yang sama bisa mencetak lebih dari satu nilai. Pisahkan dengan koma",
            "Panggil fmt.Println dengan katanya dalam kutip ganda, koma, lalu angkanya",
          ],
        },
      ],
    },
    variables: {
      title: "Variabel",
      summary: "Buat variabel dengan var dan :=",
      blocks: [
        {
          title: "Dua cara mendeklarasikan",
          body: "Variabel itu kotak berlabel. `var` membuat kotak dengan type tertentu. Di dalam function, `:=` membuat kotak baru dan menebak type-nya sekaligus. Tanda `=` biasa cuma mengganti isi kotak yang sudah ada.",
          code: 'var age int = 30\nname := "Gopher" // string\nage = 31          // ganti isi saja',
        },
        {
          title: "Buat dua variabel",
          prompt:
            "Baris terakhir butuh dua variabel. Buat keduanya: city isinya Jakarta dan year isinya 2026",
          cases: ["setahun sudah lewat"],
          hints: [
            "Kedua variabel itu belum ada, jadi = biasa belum cukup",
            "Langkah bacaan membuat kotak baru dengan dua cara. Dua-duanya bisa dipakai di sini",
            "Tulis tiap nama, lalu :=, lalu nilainya. Yang teks cuma city",
          ],
        },
        {
          title: "Nilai nol",
          question: "Berapa isi n di sini?",
          options: ["0", "nil", "undefined"],
          why: "Tiap type punya nilai nol (zero value). Untuk int, nilainya 0",
        },
        {
          title: "Di luar function",
          question: "Baris mana yang gagal kalau ditulis di level package?",
          options: ["var x = 1", "x := 1", "const x = 1"],
          why: ":= cuma bisa dipakai di dalam function",
        },
      ],
    },
    loops: {
      title: "Loop",
      summary: "Satu keyword, tiga jenis loop",
      blocks: [
        {
          title: "Go cuma punya for",
          body: "`for` bisa jadi loop klasik tiga bagian, jadi while loop, dan bisa menelusuri slice (daftar di Go) dengan `range`.",
          code: 'for i := 0; i < 3; i++ {\n\tfmt.Println(i)\n}\n\nn := 1\nfor n < 100 { // while loop\n\tn *= 2\n}\n\nfor i, v := range []string{"a", "b"} {\n\tfmt.Println(i, v)\n}',
        },
        {
          title: "Tebak output-nya",
          question: "Apa yang dicetak kode ini?",
          options: ["012", "123", "0123"],
          why: "Mulai dari 0 dan berhenti sebelum 3. Print tidak menambah baris baru",
        },
        {
          title: "Jumlahkan isi slice",
          prompt:
            "Tambahkan semua angka di `nums` ke `total`, berapa pun banyaknya",
          cases: ["isi nums 10 dan 1"],
          hints: [
            "Kamu perlu mendatangi tiap angka sekali dan membuat total bertambah",
            "range memberimu dua hal setiap putaran: posisi dan nilainya. Mana yang mau kamu jumlahkan?",
            "Loop dengan for _, n := range nums, dan tambahkan n ke total di dalam kurung kurawal",
          ],
        },
      ],
    },
  },
}
