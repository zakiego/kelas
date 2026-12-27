import type { LessonTexts } from "@/lessons/all"

export const jwt: LessonTexts["paths"]["jwt"] = {
  title: "Cara kerja JWT",
  summary:
    "Bagaimana situs mengingat kamu sudah login, dan kenapa tidak bisa dipalsukan",
  lang: "Pemula",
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
          body: "JWT terdiri dari tiga bagian yang disambung titik, seperti surat resmi: ada amplop, isi surat, dan segel. Header menjelaskan cara menyegelnya, payload berisi siapa kamu, dan signature adalah segelnya.",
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
          body: "Payload ditulis dalam base64. Itu seperti menulis catatan dengan sandi yang kuncinya dipegang semua orang. `atob` mengubahnya kembali jadi teks, jadi siapa pun yang memegang token bisa membacanya.",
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
          why: "base64 bukan gembok. Sekali panggil atob, isinya terbaca",
        },
      ],
    },
    signature: {
      title: "Segelnya",
      summary: "Kenapa tidak ada yang bisa memalsukan token",
      blocks: [
        {
          title: "Segel yang cuma bisa dibuat server",
          body: "Server meng-hash header dan payload bersama sebuah secret, yaitu kunci rahasia yang cuma dia yang tahu. Itulah segelnya: siapa pun bisa membaca suratnya, tapi cuma server yang punya capnya, dan perubahan apa pun di surat merusak segelnya.",
        },
        { title: "Rusak segelnya" },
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
          body: "Saat token kembali, server menyegel ulang header dan payload dengan secret miliknya, lalu membandingkan. Seperti penjaga yang mencocokkan gelangmu dengan gelang asli: polanya sama, kamu boleh masuk. Setelah itu dia mengecek `exp`, yaitu kapan gelangnya berhenti berlaku.",
          code: '{ "name": "Ana", "exp": 1767225600 }\n// exp itu waktu dalam detik. Lewat dari itu, token ditolak',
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
          why: "Signature yang berbeda artinya token itu sudah diubah atau dipalsukan",
        },
        {
          title: "Masih berlaku?",
          prompt:
            "Tulis isi `check`. Dia mengembalikan `ok` selama token masih berlaku, dan `expired` kalau waktunya sudah lewat",
          cases: ["token-nya habis satu detik lagi"],
          hints: [
            "exp itu saat gelangnya berhenti berlaku, dan now itu saat ini",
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
          why: "Kalau user punya secret-nya, mereka bisa menyegel token palsu sendiri",
        },
      ],
    },
  },
}
