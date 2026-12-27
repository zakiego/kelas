import type { LessonTexts } from "@/lessons/all"

export const hashing: LessonTexts["paths"]["hashing"] = {
  title: "Cara kerja hashing",
  summary: "Dari apa itu hash sampai membuat sendiri, tanpa perlu pengalaman",
  lang: "Pemula",
  lessons: {
    what: {
      title: "Apa itu hash",
      summary: "Sidik jari untuk teks apa pun",
      blocks: [
        {
          title: "Sidik jari untuk teks",
          body: "Hash itu sidik jari untuk teks. Sidik jari siapa pun muat di kartu kecil yang sama, dan setiap hash panjangnya 64 karakter, entah yang kamu hash cuma `hi` atau satu buku penuh.",
        },
        { title: "Buat sebuah hash" },
        {
          title: "Cek pemahamanmu",
          question:
            "Kamu hash kata hi dan satu buku penuh. Hash mana yang lebih panjang?",
          options: ["Sama panjang", "Punya bukunya", "Punya katanya"],
          why: "Hash selalu 64 karakter, apa pun yang masuk",
        },
      ],
    },
    same: {
      title: "Masuk sama, keluar sama",
      summary: "Hash tidak pernah berubah pikiran",
      blocks: [
        {
          title: "Jawabannya selalu sama",
          body: "Hash bekerja seperti resep: bahan yang sama selalu menghasilkan kue yang sama. Hash `cat` sejuta kali pun hasilnya tetap sama, dan begitulah komputer mengecek apakah dua hal cocok.",
        },
        { title: "Coba" },
        {
          title: "Cek pemahamanmu",
          question: "Dua file punya hash yang sama. Kemungkinan besar kenapa?",
          options: [
            "Isi filenya sama",
            "Salah satunya di-zip",
            "Hash-nya rusak",
          ],
          why: "Kecocokan karena kebetulan itu begitu kecil kemungkinannya sampai tidak pernah terjadi di dunia nyata",
        },
      ],
    },
    change: {
      title: "Ubah sedikit, hash baru",
      summary: "Satu huruf mengubah hampir semuanya",
      blocks: [
        {
          title: "Tidak ada bocoran",
          body: "Anak kembar pun sidik jarinya beda. `hello` dan `hellp` mirip seperti anak kembar, tapi ganti satu huruf itu saja dan hash-nya baru sama sekali. Jadi hash tidak pernah memberi tahu seberapa mirip dua teks.",
        },
        { title: "Coba" },
        {
          title: "Cek pemahamanmu",
          question: "hello dan hellp cuma beda satu huruf. Hash keduanya…",
          options: ["Beda total", "Beda satu karakter", "Sama"],
          why: "Perubahan sekecil apa pun mengacak seluruh hash",
        },
      ],
    },
    "one-way": {
      title: "Cuma satu arah",
      summary: "Kenapa situs menyimpan hash password",
      blocks: [
        {
          title: "Tidak ada jalan balik",
          body: "Hash itu seperti blender. Buah jadi jus itu gampang, jus balik jadi buah itu mustahil. Makanya situs menyimpan hash dari password-mu, bukan password-nya. Saat kamu login, situs meng-hash yang kamu ketik lalu mengecek apakah keduanya cocok.",
        },
        {
          title: "Bantu teman",
          question:
            "Situs toko milik temanmu menyimpan password semua pelanggan sebagai teks biasa. Apa yang seharusnya disimpan, kenapa itu lebih aman kalau database-nya dicuri, dan bagaimana orang tetap bisa login?",
          sample:
            "Simpan hash dari tiap password, jangan pernah password-nya. Kalau database-nya dicuri, pencuri cuma dapat hash, dan hash tidak bisa dikembalikan jadi password. Saat pelanggan login, situs meng-hash yang dia ketik lalu membandingkannya dengan hash yang tersimpan. Password yang sama selalu menghasilkan hash yang sama, jadi kalau cocok berarti password-nya benar.",
        },
        {
          title: "Balik ke teks",
          question:
            "Seseorang mencuri hash 2cf24dba… Bisakah dia membaca teks aslinya?",
          options: [
            "Tidak langsung, cuma bisa menebak",
            "Bisa, pakai secret key",
            "Bisa, itu cuma di-encode",
          ],
          why: "Dia cuma bisa meng-hash tebakan sampai ada yang cocok. Password yang panjang membuat cara itu terlalu lama",
        },
      ],
    },
    letters: {
      title: "Huruf itu angka",
      summary: "Bagian pertama dari hash yang bisa kamu buat",
      blocks: [
        {
          title: "Tiap huruf punya angka",
          body: "Komputer menyimpan tiap huruf sebagai angka, namanya char code. Mirip kursi bioskop: tiap huruf selalu duduk di kursi yang sama. `a` di kursi 97, `b` di 98, `c` di 99.",
        },
        {
          title: "Hitung maju",
          question: "Kalau a itu 97, d itu berapa?",
          options: ["100", "98", "4"],
          why: "a 97, b 98, c 99, d 100",
        },
        {
          title: "Jumlahkan dua huruf",
          prompt: "Cetak satu angka: jumlah dari angka milik kedua huruf ini",
          cases: ["hurufnya o dan k"],
          hints: [
            "a + b akan menyambungnya jadi teks hi. Yang kamu mau angkanya",
            "Langkah bacaan menanyakan angka ke sebuah huruf. Tanyakan ke keduanya, lalu jumlahkan",
            "charCodeAt(0) dari a ditambah charCodeAt(0) dari b, di dalam console.log",
          ],
        },
      ],
    },
    build: {
      title: "Buat hash mini",
      summary: "Dua langkah kecil, dan tiap key menemukan kotaknya",
      blocks: [
        {
          title: "Kotak untuk datamu",
          body: "Hash table menyimpan data di kotak bernomor yang disebut bucket, seperti deretan loker. Data dicari lewat namanya, yang disebut key, dan key itu juga yang menentukan lokernya: jumlahkan huruf-hurufnya, bagi dengan jumlah kotak, lalu ambil sisanya.",
        },
        {
          title: "Langkah 1: jumlahkan hurufnya",
          prompt:
            "`ch` berisi satu huruf dari key setiap putaran. Tulis baris yang menambahkan angkanya ke `sum`",
          cases: ["key-nya dog"],
          hints: [
            "sum harus bertambah di tiap huruf, sebesar angka milik huruf itu",
            "Kamu sudah mengambil angka sebuah huruf di pelajaran sebelumnya. sum yang baru itu sum lama ditambah angka itu",
            "Masukkan sum ditambah ch.charCodeAt(0) kembali ke sum",
          ],
        },
        {
          title: "Langkah 2: buat supaya muat",
          prompt:
            "Jumlahnya terlalu besar untuk `size` kotak. Kembalikan nomor kotak tiap key, selalu dari 0 sampai satu kurang dari `size`",
          cases: ["kotaknya ada 8", "key-nya dog"],
          hints: [
            "Bayangkan jam dinding: setelah angka terakhir, jarumnya balik ke awal. Nomor kotaknya harus berputar seperti itu",
            "Bagi sum dengan size dan lihat sisanya. Sisa itu tidak pernah sebesar size",
            "JavaScript punya tanda untuk sisa pembagian: %. Return sisa pembagian sum dengan size",
          ],
        },
      ],
    },
  },
}
