import type { LessonTexts } from "@/lessons/all"

export const jwt: LessonTexts["paths"]["jwt"] = {
  title: "Cara kerja JWT",
  summary:
    "Bagaimana situs tahu kamu sudah login, dan kenapa itu tidak bisa dipalsukan",
  levels: {
    basic: {
      goal: "membaca token, mengeceknya, dan menjelaskan kenapa token tidak bisa dipalsukan",
      needs: "JavaScript Dasar, dan apa itu hash",
    },
  },
  lessons: {
    what: {
      title: "Apa itu token",
      summary: "Lihat bagaimana situs tahu kamu sudah login",
      blocks: [
        {
          title: "Token menunjukkan bahwa kamu sudah login",
          body: "Setiap halaman yang kamu buka adalah request dari browser ke server situsnya. Server tidak tahu sendiri siapa yang mengirimnya. Jadi setelah kamu login, browser-mu harus menunjukkan di setiap request bahwa itu kamu.\n\nUntuk itulah ada token. Kamu login sekali dengan password, lalu server memberi browser-mu token, yaitu teks yang berisi siapa kamu. Setelah itu browser mengirim token itu di setiap request, dan server mengeceknya.\n\nJWT (JSON Web Token) adalah jenis token yang banyak dipakai. Cara kerjanya seperti gelang konser. Kamu menunjukkan tiket sekali lalu dapat gelang, dan setelah itu penjaga cukup melihat gelangmu.",
        },
        {
          title: "Kapan kamu mendapat token",
          question: "Kapan situs memberimu token?",
          options: [
            "Sebelum kamu login",
            "Setelah kamu login",
            "Tiap kali kamu membuka halaman",
          ],
          why: "Situsnya harus tahu dulu siapa kamu, dan kamu menunjukkannya dengan password. Setelah itu token yang menunjukkannya, jadi kamu tidak perlu token baru untuk setiap halaman",
        },
        {
          title: "Gunanya token untukmu",
          question: "Kalau tidak ada token, apa yang harus terus kamu lakukan?",
          options: [
            "Mengetik password di setiap halaman",
            "Membuat akun baru",
            "Memuat setiap gambar dua kali",
          ],
          why: "Tanpa token, setiap request harus menunjukkan dengan cara lain bahwa itu kamu, jadi kamu mengetik password berulang kali. Akunmu dan gambarnya tidak ada hubungannya dengan ini",
        },
      ],
    },
    parts: {
      title: "Tiga bagian JWT",
      summary: "Header, payload, dan signature, dan gunanya masing-masing",
      blocks: [
        {
          title: "Dua titik membagi JWT jadi tiga bagian",
          body: "JWT kelihatannya satu teks panjang, tapi isinya tiga bagian dengan titik di antaranya: `header.payload.signature`. Header menjelaskan cara menyegel token-nya. Payload berisi keterangan tentang kamu, misalnya namamu. Signature adalah segelnya, dan dari situ server bisa tahu apakah token-nya diubah orang.\n\nDi gambar ini token-nya jadi surat. Kop di atas adalah header, isi suratnya adalah payload, dan segel lilinnya adalah signature. Siapa pun bisa membaca suratnya, tapi segelnya cuma cocok dengan isi yang dulu disegel.\n\nKotak di bawah gambar berisi satu token utuh. Cari kedua titiknya.",
        },
        {
          title: "Cetak signature sebuah token",
          prompt:
            "Cetak signature dari `token` saja. `split` memotong teks di karakter yang kamu tentukan, dan mengembalikan potongannya sebagai daftar. Misalnya, teks a-b yang dipotong di tanda - jadi daftar berisi a dan b",
          cases: ["token-nya aa.bb.cc"],
          hints: [
            "Token itu berisi tiga bagian dalam satu teks. Karakter apa yang ada di antaranya?",
            "split memberimu sebuah daftar, dan slot di daftar mulai dari 0. Signature itu bagian ketiga",
            'Split token di "." lalu cetak item di slot 2',
          ],
        },
        {
          title: "Di mana namamu ditulis",
          question: "Di bagian token yang mana server membaca siapa kamu?",
          options: ["Header", "Signature", "Payload"],
          why: "Payload berisi keterangan tentang kamu, misalnya namamu dan apakah kamu admin. Header cuma menjelaskan cara menyegelnya, dan signature adalah segelnya",
        },
      ],
    },
    payload: {
      title: "Baca payload",
      summary:
        "Mengubah payload kembali jadi teks, seperti yang bisa dilakukan siapa pun",
      blocks: [
        {
          title: "Payload bisa dibaca siapa pun",
          body: "Payload di JWT ditulis dalam base64url. Itu cara menulis teks apa pun dengan huruf, angka, `-`, dan `_` saja, supaya muat di alamat atau header. Menulisnya seperti itu namanya encoding.\n\nEncoding bukan enkripsi. Tidak ada kuncinya, dan semua orang tahu cara mengembalikannya. Jadi siapa pun yang memegang token bisa membaca isinya.\n\nJavaScript punya `atob`, yang mengubah base64 kembali jadi teks. Function ini bisa dipakai untuk payload sederhana seperti di kode ini. Komentarnya menunjukkan hasilnya: namanya Ana, dan `admin` nilainya false, jadi dia bukan admin.",
        },
        {
          title: "Baca payload sebuah token",
          prompt:
            "Cetak payload dari `token` sebagai teks yang bisa dibaca orang",
          cases: ["yang login Budi"],
          hints: [
            "Ada dua hal yang harus dilakukan: ambil bagian yang tepat dari token, lalu ubah jadi teks yang bisa dibaca",
            "Kamu sudah memecah token di pelajaran sebelumnya. Payload itu bagian tengah",
            "Ambil slot 1 dari token yang sudah di-split, lalu berikan ke atob",
          ],
        },
        {
          title: "Bolehkah password ditaruh di payload?",
          question:
            "Rekan setimmu mau menaruh password pengguna di payload. Apakah itu ide yang bagus?",
          options: [
            "Ya, karena payload-nya terenkripsi",
            "Tidak, karena siapa pun yang punya token bisa membacanya",
            "Cuma kalau password-nya pendek",
          ],
          why: "base64url cuma menulis teksnya dengan cara lain, dan tidak melindunginya. Kamu baru saja membaca payload dengan satu baris kode, dan siapa pun yang mendapat token-nya bisa melakukan hal yang sama. Panjang password-nya tidak berpengaruh",
        },
      ],
    },
    signature: {
      title: "Cara kerja signature",
      summary: "Lihat kenapa token yang diubah selalu ketahuan server",
      blocks: [
        {
          title: "Cuma server yang bisa membuat signature",
          body: "Untuk membuat signature, server meng-hash tiga hal sekaligus: header, payload, dan secret. Secret adalah teks acak yang panjang, dan cuma server yang tahu.\n\nWaktu token-nya dikirim kembali, server menghitung signature-nya lagi dan membandingkannya dengan yang ada di token. Kalau ada yang mengubah satu huruf saja di payload, keduanya jadi beda. Kamu bisa mencobanya di gambar. Setiap sidik jari di situ adalah hash dari kertas di sebelahnya, tanpa secret. Lalu tanpa secret, tidak ada yang bisa menghitung signature baru yang cocok.\n\nBayangkan surat dengan segel lilin. Siapa pun bisa membaca suratnya, tapi cuma server yang punya cap untuk segelnya. Signature tidak menyembunyikan payload. Gunanya cuma menunjukkan apakah token-nya diubah.",
        },
        { title: "Ubah teksnya dan lihat hash-nya" },
        {
          title: "Kenapa Ana tidak bisa menjadikan dirinya admin",
          question:
            "Di payload token-nya sendiri, Ana mengganti admin dari false jadi true. Lalu dia mengirim token itu dengan signature yang lama. Kenapa server tidak menerimanya sebagai admin? Lalu kenapa dia tidak bisa membuat sendiri signature yang benar?",
          sample:
            "Signature itu hash dari header, payload yang asli, dan sebuah secret. Begitu payload-nya diganti, signature lama tidak cocok lagi, jadi server tahu token itu sudah diubah dan menolaknya. Dia tidak bisa membuat signature baru yang cocok, karena untuk itu dibutuhkan secret dan cuma server yang tahu.",
        },
      ],
    },
    check: {
      title: "Cara server mengecek token",
      summary: "Bandingkan signature-nya, lalu lihat waktunya",
      blocks: [
        {
          title: "Server menghitung ulang signature-nya",
          body: "Waktu token datang, server mengambil header dan payload-nya, lalu menghitung ulang signature dengan secret miliknya. Kalau hasilnya sama dengan signature di token, berarti token itu tidak diubah. Kalau beda, token-nya ditolak.\n\nSetelah itu server melihat `exp` di payload, yaitu kapan token-nya berhenti berlaku. `exp` dihitung dalam detik sejak awal tahun 1970. Yang ada di kode ini adalah detik pertama tahun 2026, menurut UTC. Mulai detik itu, token-nya ditolak.\n\nDi gambar ini, penjaga gerbangnya adalah server dan capnya adalah secret. Dia membuat segel baru dan membandingkannya dengan segel di surat. Di situs sungguhan, semua ini dikerjakan library.",
          code: '{ "name": "Ana", "exp": 1767225600 }\n// exp itu waktu dalam detik. Mulai detik itu, token ditolak',
        },
        {
          title: "Kalau signature-nya berbeda",
          question:
            "Server menghitung ulang signature sebuah token dan hasilnya berbeda. Apa yang dilakukan server?",
          options: [
            "Tetap mengizinkanmu masuk",
            "Meminta secret baru",
            "Menolak token itu",
          ],
          why: "Signature yang berbeda berarti token itu diubah, atau dibuat tanpa secret. Header menyebut cara menyegelnya, tapi server cuma menerima cara yang dipilihnya sendiri. Kalau tidak, pemalsu bisa menulis cara yang lebih lemah di header",
        },
        {
          title: "Cek apakah token sudah kedaluwarsa",
          prompt:
            "Tulis isi `check`. `payload.exp` adalah detik saat token-nya berhenti berlaku, dan `now` adalah detik sekarang. Kembalikan `ok` selama token masih berlaku, dan `expired` mulai dari detik di `exp`",
          cases: [
            "token-nya habis satu detik lagi",
            "token-nya habis tepat di detik ini",
          ],
          hints: [
            "exp itu saat token-nya berhenti berlaku, dan now itu saat ini. Bandingkan keduanya",
            "Selama token masih berlaku, exp itu angka yang lebih besar atau yang lebih kecil?",
            'Kalau payload.exp lebih besar dari now, return "ok". Setelah itu, return "expired"',
          ],
        },
        {
          title: "Siapa yang tahu secret-nya",
          question:
            "Siapa yang boleh tahu secret yang dipakai untuk membuat signature?",
          options: [
            "Cuma server",
            "Semua pengguna",
            "Siapa pun yang membaca token",
          ],
          why: "Dengan secret itu, pengguna bisa membuat signature yang sah untuk payload apa pun, termasuk yang bilang dia admin. Secret juga harus panjang dan acak. Orang yang punya satu token saja bisa mencoba banyak secret di komputernya sendiri sampai signature-nya cocok, dan secret yang pendek ketemu dengan cara itu",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Pemindai di gerbang festival",
      summary: "Baca token tamu dan putuskan apakah dia boleh masuk",
      blocks: [
        {
          title: "Token sebagai pengganti gelang",
          body: "Sebuah festival tidak lagi memakai gelang. Sebagai gantinya, setiap tamu mendapat token di HP dan menunjukkannya di gerbang. Token itu JWT, dan payload-nya berisi siapa tamunya, area mana yang boleh dia masuki, dan kapan token-nya berakhir.\n\nGerbangnya belum punya program pemindai, jadi token asli dan token palsu tidak bisa dibedakan. Pasti ada tamu yang mencoba masuk dengan token lama, atau dengan token yang dia ubah sendiri.\n\nKamu menulis program untuk pemindainya. Mula-mula program itu membaca payload, lalu memutuskan siapa yang boleh masuk. Setelah itu, panitia punya ide baru untuk token-nya dan mau tahu pendapatmu.",
        },
        {
          title: "Baca token seorang tamu",
          prompt:
            "Tulis isi `read`. Function ini menerima token, dan mengembalikan payload-nya sebagai teks yang bisa dibaca orang",
          cases: ["Budi punya token untuk panggung"],
          hints: [
            "Ada dua hal yang harus dilakukan: ambil bagian yang tepat dari token, lalu buat supaya bisa dibaca",
            "Di antara bagiannya ada titik, dan slot di daftar mulai dari 0. Ada satu function yang mengubah base64url kembali jadi teks",
            "Return atob dari slot 1 token yang di-split di titiknya",
          ],
        },
        {
          title: "Putuskan siapa yang boleh masuk",
          prompt:
            "Pemindainya sudah menghitung ulang signature token itu, dan hasilnya ada di `seal`. Tulis isi `gate`. Kembalikan `fake` kalau signature di token berbeda, juga kalau token itu sudah kedaluwarsa. Kembalikan `expired` mulai dari detik di `exp`. Untuk token yang lain, kembalikan `come in`",
          cases: [
            "token palsu yang juga sudah kedaluwarsa",
            "berakhir tepat di detik ini",
            "berakhir satu detik lagi",
          ],
          hints: [
            "Ada tiga jawaban, dan signature dicek paling dulu. Bisakah kamu percaya waktu yang tertulis di token yang sudah diubah orang?",
            "Signature itu bagian ketiga dari token. !== artinya tidak sama",
            'Kalau slot 2 dari token yang di-split !== seal, return "fake". Kalau exp <= now, return "expired". Setelah itu, return "come in"',
          ],
        },
        {
          title: "Tamu yang mengubah token-nya sendiri",
          question:
            "Seorang tamu mengganti `camp` jadi `stage` di payload token-nya sendiri, dan signature-nya dibiarkan. Apa kata pemindainya?",
          options: ["Palsu", "Silakan masuk, ke panggung", "Kedaluwarsa"],
          why: "Signature yang lama dibuat dari payload dengan `camp`. Waktu pemindainya menghitung signature untuk payload dengan `stage`, hasilnya berbeda. Pemindainya berhenti di situ, dan tidak lagi melihat area atau waktunya",
        },
        {
          title: "Nomor kartu di dalam token",
          question:
            "Panitia mau menaruh nomor kartu bank setiap tamu di token, supaya bisa dipakai membayar makanan. Katanya token itu disegel, jadi aman. Apa yang kamu katakan ke mereka?",
          sample:
            "Segel cuma menunjukkan apakah ada yang mengubah token. Segel tidak menyembunyikan apa pun, karena payload itu base64url dan siapa pun bisa mengubahnya kembali jadi teks. Jadi siapa pun yang mendapat token-nya bisa membaca nomor kartunya. Simpan nomor itu di server, dan di token cukup nama atau nomor tamunya.",
        },
      ],
    },
  },
}
