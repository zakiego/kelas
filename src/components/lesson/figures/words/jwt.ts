// The words in the JWT drawings. They load with the lessons that use them.
const en = {
  token: {
    captions: [
      "A token looks like one long string",
      "Two dots split it into three parts",
      "Decoded, it's a letter that anyone can read, with a seal",
      "Budi puts his own name in it. But the seal was made for the old note, so the server says no",
    ],
    actions: ["Split at the dots", "Read it", "Change Ana to Budi"],
    alt: [
      "Ana holds up a paper with a long row of letters and numbers. Budi stands across from her",
      "The paper is cut into three strips: header, payload and signature. There is a red dot at the end of the first two",
      'The strips are one letter now. The heading says {"alg":"HS256","typ":"JWT"}, the note says {"name":"Ana","admin":false}, and the signature is a wax seal. Budi reads it and says hi to Ana',
      "Budi glued his name over Ana's with a pencil in his hand. The seal is still the same, and a not equal sign stands between the note and the seal",
    ],
    hi: "Hi, Ana!",
  },
  check: {
    captions: [
      "Ana brings her token. Only the server has the secret, its own stamp",
      "It seals the same header and payload again",
      "The same seal, and exp is still ahead. Come in",
      "Budi changed the name. Sealed again, it gives another seal, so he stays out",
      "Later, Ana's seal is still fine, but exp has passed. She has to log in again",
    ],
    actions: [
      "Seal it again",
      "Compare",
      "Try a changed one",
      "Come back later",
    ],
    alt: [
      "Ana holds up her letter with a wax seal in front of a castle called server. The gate is shut. The gatekeeper holds a stamp called secret, and there is an empty spot on the wall",
      "An arrow goes from the text in the letter to the wall, where a new seal hangs now",
      "An equals sign stands between the two seals. The clock says 10 minutes left, with a check mark, and the gate is open",
      "Budi holds up the letter with his name glued over Ana's. The new seal on the wall has another pattern, there is a not equal sign, and the gate is shut",
      "It is evening. Ana's seal and the new one are equal again, but the clock says 10 minutes late, with a cross. The gate stays shut",
    ],
    left: "10 min left",
    late: "10 min late",
  },
}

const id: typeof en = {
  token: {
    captions: [
      "Token kelihatannya cuma satu string panjang",
      "Dua titik membaginya jadi tiga bagian",
      "Kalau di-decode, isinya surat bersegel yang bisa dibaca siapa pun",
      "Budi mengganti namanya. Tapi segelnya dibuat untuk isi yang lama, jadi server menolak",
    ],
    actions: ["Pecah di titiknya", "Baca isinya", "Ganti Ana jadi Budi"],
    alt: [
      "Ana mengangkat kertas berisi deretan panjang huruf dan angka. Budi berdiri di seberangnya",
      "Kertasnya terpotong jadi tiga: header, payload, dan signature. Ada titik merah di ujung dua potongan pertama",
      'Ketiga potongan itu sekarang jadi satu surat. Kopnya bertuliskan {"alg":"HS256","typ":"JWT"}, isinya {"name":"Ana","admin":false}, dan signature-nya berupa segel lilin. Budi membacanya dan menyapa Ana',
      "Budi menempelkan namanya di atas nama Ana, dengan pensil di tangannya. Segelnya masih sama, dan ada tanda tidak sama dengan di antara isi surat dan segel",
    ],
    hi: "Halo, Ana!",
  },
  check: {
    captions: [
      "Ana membawa token-nya. Cuma server yang punya secret, yaitu capnya",
      "Server menyegel ulang header dan payload yang sama",
      "Segelnya sama, dan exp belum lewat. Silakan masuk",
      "Budi mengganti namanya. Setelah disegel ulang, segelnya beda, jadi dia ditolak",
      "Nanti segel Ana masih cocok, tapi exp sudah lewat. Dia harus login lagi",
    ],
    actions: ["Segel ulang", "Bandingkan", "Coba yang diubah", "Kembali nanti"],
    alt: [
      "Ana mengangkat suratnya yang bersegel lilin di depan kastel bernama server. Gerbangnya tertutup. Penjaga memegang cap bernama secret, dan ada tempat kosong di dinding",
      "Panah dari tulisan di surat menuju dinding, dan di situ sekarang ada segel baru",
      "Ada tanda sama dengan di antara kedua segel. Jam menunjukkan sisa 10 menit dengan tanda centang, dan gerbangnya terbuka",
      "Budi mengangkat surat dengan namanya menempel di atas nama Ana. Pola segel baru di dinding berbeda, ada tanda tidak sama dengan, dan gerbangnya tertutup",
      "Hari sudah sore. Segel Ana dan segel yang baru sama lagi, tapi jam menunjukkan lewat 10 menit dengan tanda silang. Gerbangnya tetap tertutup",
    ],
    left: "sisa 10 menit",
    late: "lewat 10 menit",
  },
}

export const words = { en, id }
