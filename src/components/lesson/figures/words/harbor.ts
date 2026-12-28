// The words in the drawing of Go Basic.
const en = {
  "two-hands": {
    captions: [
      "Someone wants Budi's crate, and sends a pelican to look for it",
      "Budi is there, in place 1",
      "Two things come back: a 1, and a green flag that says it worked",
      "Now they ask for Citra, who has no crate here",
      "A 0 comes back, and a red flag. The flag says that the 0 means nothing",
      "Without looking at the flag, they go and read place 0. That's Ana, not Citra",
    ],
    actions: [
      "Look for Budi",
      "Come back",
      "Ask for Citra",
      "Come back",
      "Ignore the flag",
    ],
    alt: [
      "A harbor. Someone in purple says Budi? to a pelican. On a shelf stand two crates: Ana in place 0 and Budi in place 1",
      "The pelican stands at the shelf, and there's a green frame around the crate of Budi",
      "The pelican is back with a crate that says 1 and a green flag with a check mark. A strip of paper says at, ok = 1, true",
      "The person says Citra? and the pelican stands at the shelf again with a question mark above its head. There's no crate with that name",
      "The pelican is back with a crate that says 0 and a red flag with a cross. The strip says at, ok = 0, false",
      "The person looks sad and holds a crate that says Ana. The red flag is still there. The strip says names[0]",
    ],
  },
}

const id: typeof en = {
  "two-hands": {
    captions: [
      "Ada yang mau peti milik Budi, dan menyuruh seekor pelikan mencarinya",
      "Budi ada, di tempat nomor 1",
      "Yang kembali ada dua: angka 1, dan bendera hijau tanda berhasil",
      "Sekarang dia mencari Citra, yang tidak punya peti di sini",
      "Yang kembali angka 0, dan bendera merah. Bendera itu bilang angka 0-nya tidak ada artinya",
      "Tanpa melihat benderanya, dia membaca tempat 0. Isinya Ana, bukan Citra",
    ],
    actions: [
      "Cari Budi",
      "Kembali",
      "Cari Citra",
      "Kembali",
      "Abaikan benderanya",
    ],
    alt: [
      "Sebuah pelabuhan. Seseorang berbaju ungu berkata Budi? kepada seekor pelikan. Di rak ada dua peti: Ana di tempat 0 dan Budi di tempat 1",
      "Pelikannya berdiri di depan rak, dan peti Budi diberi bingkai hijau",
      "Pelikannya kembali membawa peti bertuliskan 1 dan bendera hijau dengan tanda centang. Di secarik kertas tertulis at, ok = 1, true",
      "Orang itu berkata Citra? dan pelikannya berdiri di depan rak lagi dengan tanda tanya di atas kepalanya. Tidak ada peti dengan nama itu",
      "Pelikannya kembali membawa peti bertuliskan 0 dan bendera merah dengan tanda silang. Di kertasnya tertulis at, ok = 0, false",
      "Orang itu kelihatan sedih dan memegang peti bertuliskan Ana. Bendera merahnya masih ada. Di kertasnya tertulis names[0]",
    ],
  },
}

export const words = { en, id }
