import type { LessonTexts } from "@/lessons/all"

export const hashing: LessonTexts["paths"]["hashing"] = {
  title: "Cara kerja hashing",
  summary: "Dari apa itu hash sampai membuat sendiri",
  levels: {
    basic: {
      goal: "menjelaskan apa yang dibuktikan sebuah hash, dan apa yang tidak pernah dia beri tahu",
    },
    intermediate: {
      goal: "membuat hash kecil dan menjelaskan kenapa hash itu lemah",
      needs: "Loop dan function di JavaScript",
    },
  },
  lessons: {
    what: {
      title: "Apa itu hash",
      summary: "Sidik jari untuk teks apa pun",
      blocks: [
        {
          title: "Sidik jari untuk teks",
          body: "Hash itu sidik jari untuk teks. Sidik jari siapa pun muat di kartu kecil yang sama, dan setiap hash di sini panjangnya 64 karakter, entah yang kamu hash cuma `hi` atau satu buku penuh. Jenis hash ada banyak. Yang ini namanya SHA-256, dan dipakai di mana-mana.",
        },
        { title: "Buat sebuah hash" },
        {
          title: "Cek pemahamanmu",
          question:
            "Kamu hash kata hi dan satu buku penuh. Hash mana yang lebih panjang?",
          options: ["Sama panjang", "Punya bukunya", "Punya katanya"],
          why: "Hash SHA-256 selalu 64 karakter, apa pun yang masuk",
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
            "Hash-nya rusak",
            "Salah satunya di-zip",
            "Isi filenya sama",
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
          options: ["Beda satu karakter", "Beda total", "Sama"],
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
          body: "Hash itu seperti blender. Buah jadi jus itu gampang, jus balik jadi buah itu mustahil. Makanya situs menyimpan hash dari password-mu, bukan password-nya. Saat kamu login, situs meng-hash yang kamu ketik lalu mengecek apakah keduanya cocok. Untuk password dipakai hash khusus yang lambat dan dicampur sesuatu yang acak, jadi menebaknya makan waktu jauh lebih lama.",
        },
        {
          title: "Bantu teman",
          question:
            "Situs toko milik temanmu menyimpan password semua pelanggan sebagai teks biasa. Apa yang seharusnya disimpan, kenapa itu lebih aman kalau database-nya dicuri, dan bagaimana orang tetap bisa login?",
          sample:
            "Simpan hash dari tiap password, dibuat dengan hash lambat khusus password, dan jangan pernah password-nya. Kalau database-nya dicuri, pencuri cuma dapat hash, dan hash tidak bisa dikembalikan jadi password. Saat pelanggan login, situs meng-hash yang dia ketik lalu membandingkannya dengan hash yang tersimpan. Kalau cocok, berarti password-nya benar.",
        },
        {
          title: "Balik ke teks",
          question:
            "Seseorang mencuri hash 2cf24dba… Bisakah dia membaca teks aslinya?",
          options: [
            "Bisa, itu cuma di-encode",
            "Bisa, pakai secret key",
            "Tidak langsung, cuma bisa menebak",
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
          body: "Hash table menyimpan data di kotak bernomor yang disebut bucket, seperti deretan loker. Data dicari lewat namanya, yang disebut key, dan key itu juga yang menentukan lokernya: jumlahkan huruf-hurufnya, bagi dengan jumlah kotak, lalu ambil sisanya, yang di kode ditulis `%`. Hash sekecil ini cuma untuk mencari, bukan untuk rahasia.",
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
    "checkpoint-basic": {
      title: "Aplikasi bank",
      summary: "Apakah yang kamu download itu asli?",
      blocks: [
        {
          title: "Tiga tempat download",
          body: "Sebuah bank menaruh aplikasinya di tiga situs download, karena satu situs terlalu lambat. Di halamannya sendiri, bank menampilkan hash dari aplikasi yang asli. Kamu mengunduh dari salah satu situs itu. Apakah ada yang mengubahnya di tengah jalan?",
        },
        { title: "Ubah sedikit aplikasinya" },
        {
          title: "Situs yang tidak kamu kenal",
          question:
            "Situs download-nya mencurigakan, tapi hash file-mu sama dengan yang ada di halaman bank. Apa yang kamu tahu sekarang?",
          options: [
            "Belum tahu apa-apa, karena situsnya mencurigakan",
            "Itu file milik bank, tidak ada yang mengubahnya",
            "Ukurannya sama dengan file bank, cuma itu",
          ],
          why: "Tidak penting siapa yang mengantar file-nya. Hash yang sama berarti file yang sama",
        },
        {
          title: "Cuma beda sedikit",
          question:
            "Hash file yang diunduh temanmu tidak cocok. Katanya: lihat saja seberapa beda kedua hash itu, nanti ketahuan seberapa banyak yang diubah dan apakah masih aman. Kenapa cara itu tidak bisa, dan file-nya harus diapakan?",
          sample:
            "Mengubah satu karakter saja sudah menghasilkan hash yang beda total, jadi dua hash tidak pernah menunjukkan perubahannya kecil atau besar. Yang bisa dipastikan cuma satu: itu bukan file buatan bank. Hapus saja, lalu unduh lagi dari tempat lain.",
        },
        {
          title: "Forum yang baik hati",
          question:
            "Bank itu juga punya forum. Kamu klik Lupa password, dan forumnya mengirim password yang kamu buat tahun lalu lewat email. Apa artinya itu soal cara forum menyimpan password, dan kenapa itu kabar buruk kalau database-nya dicuri?",
          sample:
            "Kalau mereka bisa mengirim password lamaku, berarti password itu masih mereka simpan, karena hash tidak bisa dikembalikan jadi password. Jadi forum menyimpan password aslinya. Orang yang mencuri database-nya bisa membaca semuanya dan login sebagai siapa pun, di sini dan di situs lain yang password-nya sama.",
        },
      ],
    },
    "checkpoint-intermediate": {
      title: "Loker paket",
      summary: "Perbaiki hash yang menyamakan act dan cat",
      blocks: [
        {
          title: "Sederet loker",
          body: "Sebuah tempat ambil paket menaruh tiap paket di loker bernomor. Nama di paket yang menentukan lokernya, jadi tidak ada yang perlu mencatat. Semua lancar sampai act dan cat sama-sama memesan sesuatu, dan kedua paketnya berebut satu loker.",
        },
        {
          title: "Pilih loker",
          prompt:
            "Tulis isi `locker`. Jumlahkan angka dari huruf-hurufnya, lalu kembalikan nomor loker dari 0 sampai satu kurang dari `count`",
          cases: ["namanya siti", "ada 100 loker"],
          hints: [
            "Ada dua langkah: satu angka untuk seluruh nama, lalu buat angka itu muat di deretan loker",
            "Lewati hurufnya satu per satu dan biarkan sum bertambah. Berapa sisanya kalau dibagi jumlah loker?",
            "Mulai sum dari 0, tambahkan ch.charCodeAt(0) untuk tiap huruf, lalu return sum % count",
          ],
        },
        {
          title: "Urutan ikut dihitung",
          prompt:
            "Huruf act dan cat sama, jadi jumlahnya juga sama. Buat letaknya ikut dihitung: huruf pertama satu kali, huruf kedua dua kali, huruf ketiga tiga kali. Tulis isi loop-nya",
          cases: [
            "namanya ab dan ba",
            "ada huruf yang muncul lagi, seperti di anna",
          ],
          hints: [
            "Di tiap huruf ada dua hal yang berubah, bukan satu",
            "Satu huruf dihitung sebesar angkanya kali letaknya. Dan place juga harus benar untuk huruf berikutnya",
            "Tambahkan ch.charCodeAt(0) * place ke sum, lalu tambah place dengan 1",
          ],
        },
        {
          title: "Masih bisa bentrok?",
          question:
            "Hash yang baru bisa membedakan act dan cat. Ada 8 loker dan 20 paket. Bisakah dua paket masih menuju loker yang sama?",
          options: [
            "Tidak, semua namanya beda",
            "Cuma kalau ada dua orang yang namanya sama",
            "Bisa, itu pasti terjadi",
          ],
          why: "8 loker tidak cukup untuk 20 paket kalau satu loker satu paket. Hash yang lebih baik cuma menyebar paketnya, bukan menambah tempat",
        },
        {
          title: "Cukup untuk password?",
          question:
            "Pemiliknya bangga dengan hash barunya dan mau memakainya untuk password di situs: yang disimpan nomor lokernya, bukan password-nya. Kenapa itu ide buruk, padahal hash tidak bisa dibalik?",
          sample:
            "Dengan 8 loker, cuma ada 8 kemungkinan angka. Jadi kira-kira satu dari delapan password yang salah menghasilkan angka yang sama dan bisa masuk. Untuk mencari loker itu tidak masalah, karena dua nama boleh berbagi. Untuk password kamu butuh hash yang panjang sekali, supaya dua password yang beda tidak pernah cocok.",
        },
      ],
    },
  },
}
