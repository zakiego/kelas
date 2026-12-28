import type { LessonTexts } from "@/lessons/all"

export const jwt: LessonTexts["paths"]["jwt"] = {
  title: "Cara kerja JWT",
  summary:
    "Bagaimana situs mengingat kamu sudah login, dan kenapa tidak bisa dipalsukan",
  levels: {
    basic: {
      goal: "membaca token, mengeceknya, dan menjelaskan kenapa token tidak bisa dipalsukan",
      needs: "JavaScript Dasar, dan apa itu hash",
    },
  },
  lessons: {
    what: {
      title: "Apa itu token",
      summary: "Bukti bahwa kamu sudah login",
      blocks: [
        {
          title: "Gelang konser untuk web",
          body: "Di konser, kamu menunjukkan tiket sekali lalu dapat gelang. Setelah itu penjaga cukup melirik gelangmu. JWT itu gelangnya: kamu login sekali, situs memberimu token, dan browser menunjukkannya di setiap request.",
        },
        {
          title: "Cek pemahamanmu",
          question: "Kapan situs memberimu token?",
          options: [
            "Sebelum kamu login",
            "Setelah kamu login",
            "Tiap kali kamu membuka halaman",
          ],
          why: "Kamu membuktikan siapa dirimu sekali, setelah itu token yang mewakili password-mu",
        },
        {
          title: "Kenapa repot-repot",
          question: "Token membuatmu tidak perlu melakukan apa?",
          options: [
            "Mengetik password di tiap halaman",
            "Membuat akun",
            "Memuat gambar",
          ],
          why: "Seperti gelang konser, token menunjukkan kamu sudah boleh masuk",
        },
      ],
    },
    parts: {
      title: "Tiga bagian",
      summary: "Header, payload, signature",
      blocks: [
        {
          title: "Pecah di titiknya",
          body: "JWT terdiri dari tiga bagian yang disambung titik, seperti surat resmi: ada kop, isi surat, dan segel. Header menjelaskan cara menyegelnya, payload berisi siapa kamu, dan signature adalah segelnya.",
        },
        {
          title: "Cari signature-nya",
          prompt:
            "Cetak signature-nya saja. `split` memotong teks jadi daftar di karakter yang kamu tentukan",
          cases: ["token-nya aa.bb.cc"],
          hints: [
            "Token itu tiga bagian dalam satu teks. Karakter apa yang ada di antaranya?",
            "split memberimu sebuah daftar, dan slot mulai dari 0. Signature itu bagian ketiga",
            'Split token di "." lalu cetak item di slot 2',
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Bagian mana yang berisi siapa kamu?",
          options: ["Header", "Signature", "Payload"],
          why: "Payload itu isi suratnya: namamu dan keterangan lain",
        },
      ],
    },
    payload: {
      title: "Baca payload",
      summary: "Siapa pun bisa membacanya",
      blocks: [
        {
          title: "Di-encode, bukan disembunyikan",
          body: "Payload ditulis dalam base64url. Itu seperti menulis catatan dengan sandi yang kuncinya dipegang semua orang. `atob` mengubah yang sederhana seperti ini kembali jadi teks, jadi siapa pun yang memegang token bisa membacanya.",
        },
        {
          title: "Baca siapa orangnya",
          prompt: "Cetak payload token ini sebagai teks yang bisa dibaca orang",
          cases: ["yang login Budi"],
          hints: [
            "Dua langkah: ambil bagian yang tepat dari token, lalu ubah jadi teks yang bisa dibaca",
            "Kamu sudah memecah token di pelajaran sebelumnya. Payload itu bagian tengah",
            "Ambil slot 1 dari token yang sudah di-split, lalu berikan ke atob",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Bolehkah kamu menaruh password di payload?",
          options: [
            "Boleh, payload-nya terenkripsi",
            "Jangan, siapa pun yang punya token bisa membacanya",
            "Boleh kalau password-nya pendek",
          ],
          why: "base64url bukan gembok. Satu baris kode sudah bisa membacanya",
        },
      ],
    },
    signature: {
      title: "Segelnya",
      summary: "Kenapa tidak ada yang bisa memalsukan token",
      blocks: [
        {
          title: "Segel yang cuma bisa dibuat server",
          body: "Server meng-hash header dan payload bersama sebuah secret, yaitu kunci rahasia yang cuma dia yang tahu. Itulah segelnya: siapa pun bisa membaca suratnya, tapi cuma server yang punya capnya, dan kalau suratnya diubah sedikit saja, segelnya tidak cocok lagi.",
        },
        { title: "Ubah suratnya" },
        {
          title: "Akal-akalan Ana",
          question:
            "Ana mengganti admin false jadi admin true di payload token-nya, lalu mengirimnya kembali dengan signature yang lama. Kenapa server tidak menerimanya sebagai admin, dan kenapa dia tidak bisa membetulkan signature-nya sendiri?",
          sample:
            "Signature itu hash dari header, payload yang asli, dan sebuah secret. Begitu payload-nya diganti, signature lama tidak cocok lagi, jadi server tahu token itu sudah diubah dan menolaknya. Dia tidak bisa membuat signature baru yang cocok, karena untuk itu dibutuhkan secret dan cuma server yang tahu.",
        },
      ],
    },
    check: {
      title: "Memeriksa token",
      summary: "Segel ulang, bandingkan, cek waktunya",
      blocks: [
        {
          title: "Cara server memeriksa",
          body: "Saat token kembali, server menyegel ulang header dan payload dengan secret miliknya. Seperti penjaga gerbang yang memegang satu-satunya cap: dia membuat segel baru dan menaruhnya di sebelah segelmu. Polanya sama, berarti asli. Setelah itu dia mengecek `exp`, yaitu kapan token-nya berhenti berlaku. Di situs sungguhan, semua ini dikerjakan library.",
          code: '{ "name": "Ana", "exp": 1767225600 }\n// exp itu waktu dalam detik. Mulai detik itu, token ditolak',
        },
        {
          title: "Membandingkan",
          question:
            "Server menandatangani ulang sebuah token dan hasilnya signature yang berbeda. Apa yang dia lakukan?",
          options: [
            "Tetap mengizinkanmu masuk",
            "Meminta secret baru",
            "Menolak token itu",
          ],
          why: "Signature yang berbeda artinya token itu sudah diubah atau dipalsukan. Header menyebut cara menyegelnya, tapi server cuma menerima cara yang dia pilih sendiri. Kalau tidak, pemalsu bisa menulis cara yang lebih gampang",
        },
        {
          title: "Masih berlaku?",
          prompt:
            "Tulis isi `check`. Dia mengembalikan `ok` selama token masih berlaku, dan `expired` mulai dari detik yang tertulis di `exp`",
          cases: [
            "token-nya habis satu detik lagi",
            "token-nya habis tepat di detik ini",
          ],
          hints: [
            "exp itu saat token-nya berhenti berlaku, dan now itu saat ini",
            "Selama token masih berlaku, exp ada di depan now atau di belakangnya?",
            'Kalau payload.exp lebih besar dari now, return "ok". Setelah itu, return "expired"',
          ],
        },
        {
          title: "Siapa pemegang secret",
          question: "Siapa yang perlu tahu secret-nya?",
          options: [
            "Cuma server",
            "Semua user",
            "Siapa pun yang membaca token",
          ],
          why: "Kalau user punya secret-nya, mereka bisa menyegel token palsu sendiri. Karena itu secret harus panjang dan acak: dengan satu token saja, secret yang pendek bisa ditebak di rumah",
        },
      ],
    },
    "checkpoint-basic": {
      title: "Gerbang festival",
      summary: "Pindai token dan putuskan siapa yang masuk",
      blocks: [
        {
          title: "Kamu yang jaga gerbang",
          body: "Sebuah festival mengganti gelangnya dengan token di ponsel. Tiap token itu JWT yang berisi siapa pemiliknya, area mana yang boleh dia masuki, dan kapan berakhir. Kamu menulis pemindai di gerbang, dan pasti ada yang coba-coba.",
        },
        {
          title: "Baca tiketnya",
          prompt:
            "Tulis isi `read`. Dia menerima token dan mengembalikan payload-nya sebagai teks yang bisa dibaca orang",
          cases: ["Budi punya tiket untuk panggung"],
          hints: [
            "Dua langkah: ambil bagian yang tepat, lalu buat bisa dibaca",
            "Bagian-bagiannya ada di antara titik, dan slot mulai dari 0. Lalu ada satu function yang mengubah base64url kembali jadi teks",
            "Return atob dari slot 1 token yang di-split di titiknya",
          ],
        },
        {
          title: "Buka atau tidak",
          prompt:
            "Pemindai menyegel ulang token itu dan mendapat `seal`. Tulis isi `gate`: kembalikan `fake` kalau signature di token berbeda, `expired` mulai dari detik di `exp`, dan `come in` untuk sisanya",
          cases: [
            "token palsu yang juga sudah kedaluwarsa",
            "berakhir tepat di detik ini",
            "berakhir satu detik lagi",
          ],
          hints: [
            "Ada tiga jawaban, dan segel dicek paling dulu. Bisakah kamu percaya waktu yang tertulis di token palsu?",
            "Signature itu bagian ketiga dari token",
            'Kalau slot 2 dari token yang di-split !== seal, return "fake". Kalau exp <= now, return "expired". Setelah itu, return "come in"',
          ],
        },
        {
          title: "Dari kemah ke panggung",
          question:
            "Seorang tamu mengganti camp jadi stage di payload tokennya sendiri, dan signature-nya dibiarkan. Apa kata pemindainya?",
          options: ["Palsu", "Silakan masuk, ke panggung", "Kedaluwarsa"],
          why: "Segelnya dibuat dari payload yang lama. Kalau yang sudah diubah disegel ulang, signature-nya jadi beda",
        },
        {
          title: "Nomor kartu",
          question:
            "Panitia mau menaruh nomor kartu bank semua orang di token, supaya bisa dipakai bayar makanan. Katanya token itu disegel, jadi aman. Apa yang kamu katakan ke mereka?",
          sample:
            "Segel cuma menunjukkan kalau ada yang mengubah token. Segel tidak menyembunyikan apa pun, karena payload itu base64url dan siapa pun bisa mengubahnya kembali jadi teks. Jadi siapa pun yang mendapat tokennya bisa membaca nomor kartunya. Simpan nomor itu di server, dan di token cukup nama atau nomor tamunya.",
        },
      ],
    },
  },
}
