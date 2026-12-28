// The words in the JWT drawings. They load with the lessons that use them.
const en = {
  token: {
    captions: [
      "Ana shows her token. It looks like one long text",
      "Two dots split the text into three parts: header, payload and signature",
      "Decoded, the header and the payload are text that anyone can read, also Budi. The signature is the seal under it",
      "Budi puts his own name in the payload. The seal was made for the text with Ana, so it doesn't fit anymore and the server refuses the token",
    ],
    actions: ["Split at the dots", "Read it", "Change Ana to Budi"],
    alt: [
      "Ana holds up a paper with a long row of letters and numbers. Budi stands across from her",
      "The paper is cut into three strips: header, payload and signature. There is a red dot at the end of the first two",
      'The strips are one letter now. The heading says {"alg":"HS256","typ":"JWT"}, the note says {"name":"Ana","admin":false}, and the signature is a wax seal. Budi reads it and says hi to Ana',
      "Budi holds a pencil, and his name is glued over Ana's. The seal is still the same, and a not equal sign stands between the note and the seal",
    ],
    hi: "Hi, Ana!",
  },
  check: {
    captions: [
      "Ana sends her token to the server. Only the server has the secret, drawn here as a stamp",
      "The server takes the header and the payload from the token, and makes the seal again with its secret",
      "Both seals are the same, so nobody changed the token. And the time in exp hasn't come yet, so Ana can come in",
      "Budi changed the name in the token. The server makes the seal again and gets a different one, so it refuses the token",
      "Later the seal on Ana's token still fits, but the time in exp has passed. She has to log in again",
    ],
    actions: [
      "Make the seal again",
      "Compare the seals",
      "Try a changed token",
      "Wait until it expires",
    ],
    alt: [
      "Ana holds up her letter with a wax seal in front of a castle called server. The gate is shut. The gatekeeper holds a stamp called secret, and there is an empty spot on the wall",
      "An arrow goes from the text in the letter to the wall, where a new seal hangs now",
      "An equals sign stands between the two seals. The clock says 10 minutes left, with a check mark, and the gate is open",
      "Budi holds up the letter with his name glued over Ana's. The new seal on the wall has another pattern, there is a not equal sign, and the gate is shut",
      "It is night. Ana's seal and the new one are equal again, but the clock says 10 minutes late, with a cross. The gate stays shut",
    ],
    left: "10 min left",
    late: "10 min late",
  },
}

const id: typeof en = {
  token: {
    captions: [
      "Ana menunjukkan token-nya. Kelihatannya cuma satu teks panjang",
      "Dua titik membagi teks itu jadi tiga bagian: header, payload, dan signature",
      "Setelah di-decode, header dan payload jadi teks yang bisa dibaca siapa pun, termasuk Budi. Signature adalah segel di bawahnya",
      "Budi menulis namanya sendiri di payload. Segelnya dibuat untuk teks dengan nama Ana, jadi tidak cocok lagi dan server menolak token-nya",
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
      "Ana mengirim token-nya ke server. Cuma server yang punya secret, di sini digambar sebagai cap",
      "Server mengambil header dan payload dari token, lalu membuat ulang segelnya dengan secret miliknya",
      "Kedua segelnya sama, jadi token itu tidak diubah. Waktu di exp juga belum tiba, jadi Ana boleh masuk",
      "Budi mengganti nama di token-nya. Server membuat ulang segelnya dan hasilnya berbeda, jadi token itu ditolak",
      "Nanti segel di token Ana masih cocok, tapi waktu di exp sudah lewat. Dia harus login lagi",
    ],
    actions: [
      "Buat ulang segelnya",
      "Bandingkan segelnya",
      "Coba token yang diubah",
      "Tunggu sampai kedaluwarsa",
    ],
    alt: [
      "Ana mengangkat suratnya yang bersegel lilin di depan kastel bernama server. Gerbangnya tertutup. Penjaga memegang cap bernama secret, dan ada tempat kosong di dinding",
      "Panah dari tulisan di surat menuju dinding, dan di situ sekarang ada segel baru",
      "Ada tanda sama dengan di antara kedua segel. Jam menunjukkan sisa 10 menit dengan tanda centang, dan gerbangnya terbuka",
      "Budi mengangkat surat dengan namanya menempel di atas nama Ana. Pola segel baru di dinding berbeda, ada tanda tidak sama dengan, dan gerbangnya tertutup",
      "Hari sudah malam. Segel Ana dan segel yang baru sama lagi, tapi jam menunjukkan lewat 10 menit dengan tanda silang. Gerbangnya tetap tertutup",
    ],
    left: "sisa 10 menit",
    late: "lewat 10 menit",
  },
}

export const words = { en, id }
