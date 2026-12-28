// The words in the drawing of Go Basic.
const en = {
  "two-hands": {
    captions: [
      "Someone wants to know where Budi's crate is, and sends a pelican to look. The pelican is the function find",
      "The pelican finds Budi's crate in place 1, because counting starts at 0",
      "Two values come back: the number 1, and a green flag that says the crate was found",
      "Now the question is where Citra's crate is. There's no crate with that name",
      "Two values come back again: the number 0, and a red flag. The flag says there was no Citra, so the 0 means nothing",
      "The red flag is ignored and place 0 is used anyway. But that's Ana's crate, not Citra's",
    ],
    actions: [
      "Look for Budi",
      "Bring the answer",
      "Look for Citra",
      "Bring the answer",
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
      "Seseorang ingin tahu di mana peti Budi, dan menyuruh seekor pelikan mencarinya. Pelikan ini adalah function find",
      "Pelikan menemukan peti Budi di tempat nomor 1, karena hitungannya mulai dari 0",
      "Yang kembali ada dua nilai: angka 1, dan bendera hijau yang artinya petinya ketemu",
      "Sekarang yang dicari peti Citra. Tidak ada peti dengan nama itu",
      "Yang kembali lagi-lagi dua nilai: angka 0, dan bendera merah. Bendera itu artinya Citra tidak ketemu, jadi angka 0-nya tidak ada artinya",
      "Bendera merahnya diabaikan, dan tempat 0 tetap dipakai. Padahal itu peti Ana, bukan Citra",
    ],
    actions: [
      "Cari Budi",
      "Bawa jawabannya",
      "Cari Citra",
      "Bawa jawabannya",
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
