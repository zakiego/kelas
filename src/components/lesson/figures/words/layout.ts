// The words in the drawings of HTML and CSS Intermediate.
const en = {
  "two-notes": {
    captions: [
      "One note for all kites: p, blue. So all three are blue",
      "A second note is only about the kite with .sale on it. That's more exact, so that one gets red paper",
      "Later somebody hangs up the first note again. It comes last, and still the red one stays red",
    ],
    actions: ["Hang up .sale", "Hang up p again"],
    alt: [
      "Three blue kites hang from a pole. On a board next to them is a note: p with a blue dot. The kite in the middle has a tag that says .sale",
      "Below it is a second note: .sale with a red dot. The kite in the middle is red now, the others are blue",
      "Below that is a third note: p with a blue dot again. Nothing changed: the kite in the middle is still red",
    ],
  },
  string: {
    captions: [
      "Three kites on one string: 1, 2, 3. Ana looks, Budi follows the string with his ear",
      "CSS lets them fly somewhere else. The string didn't change",
      "Which one is first? Budi's string says 1. Ana sees 2 on the left",
    ],
    actions: ["Move the kites", "Ask for the first"],
    one: "1",
    two: "2",
    alt: [
      "Three kites fly next to each other, numbered 1, 2 and 3 from left to right. One string runs from Budi's hand to kite 1, then to 2, then to 3. Ana stands on the other side and looks",
      "The kites changed places: from left to right it's 2, 3, 1 now. The string still goes from 1 to 2 to 3, so it crosses the sky",
      "Kite 1, on the right, lights up. Budi says 1. Ana points at the one on the left and says 2, surprised",
    ],
  },
  sign: {
    captions: [
      "The board was sawn for one short word. It fits exactly",
      "Then a kite with a long name comes. The board stays as high as it was, and the words run off it",
      "This board grows with its words. At least as high as before, and higher when it has to be",
    ],
    actions: ["Write the long name", "Let the board grow"],
    short: "Fish",
    long: ["The Great", "Dragon of the", "Southern", "Sea"],
    alt: [
      "A small board on two poles says Fish. Pak Tarno stands next to it, happy",
      "The board says The Great, and the rest of the name hangs below it in the air, in red. Pak Tarno looks sad",
      "The board is four lines high now, and the whole name is on it: The Great Dragon of the Southern Sea. Pak Tarno is happy",
    ],
  },
}

const id: typeof en = {
  "two-notes": {
    captions: [
      "Satu catatan untuk semua layangan: p, biru. Jadi ketiganya biru",
      "Catatan kedua cuma soal layangan yang punya .sale. Itu lebih spesifik, jadi yang itu dapat kertas merah",
      "Belakangan ada yang memasang catatan pertama lagi. Dia yang terakhir, dan yang merah tetap merah",
    ],
    actions: ["Pasang .sale", "Pasang p lagi"],
    alt: [
      "Tiga layangan biru tergantung di sebuah batang. Di papan sebelahnya ada catatan: p dengan titik biru. Layangan yang di tengah punya label .sale",
      "Di bawahnya ada catatan kedua: .sale dengan titik merah. Layangan yang di tengah sekarang merah, yang lain biru",
      "Di bawahnya lagi ada catatan ketiga: p dengan titik biru lagi. Tidak ada yang berubah: layangan yang di tengah tetap merah",
    ],
  },
  string: {
    captions: [
      "Tiga layangan di satu benang: 1, 2, 3. Ana melihat, Budi mengikuti benangnya dengan telinga",
      "CSS membuat mereka terbang di tempat lain. Benangnya tidak berubah",
      "Mana yang pertama? Benang Budi bilang 1. Ana melihat 2 di paling kiri",
    ],
    actions: ["Pindahkan layangannya", "Tanya yang pertama"],
    one: "1",
    two: "2",
    alt: [
      "Tiga layangan terbang berjajar, bernomor 1, 2, dan 3 dari kiri ke kanan. Satu benang terulur dari tangan Budi ke layangan 1, lalu ke 2, lalu ke 3. Ana berdiri di sisi lain dan melihat",
      "Layangannya bertukar tempat: dari kiri ke kanan sekarang 2, 3, 1. Benangnya tetap dari 1 ke 2 ke 3, jadi dia melintang di langit",
      "Layangan 1, di kanan, menyala. Budi bilang 1. Ana menunjuk yang di kiri dan bilang 2, kaget",
    ],
  },
  sign: {
    captions: [
      "Papannya digergaji untuk satu kata pendek. Pas sekali",
      "Lalu datang layangan dengan nama panjang. Tinggi papannya tetap, dan kata-katanya keluar dari papan",
      "Papan ini tumbuh mengikuti kata-katanya. Paling tidak setinggi tadi, dan lebih tinggi kalau perlu",
    ],
    actions: ["Tulis nama panjangnya", "Biarkan papannya tumbuh"],
    short: "Ikan",
    long: ["Naga Agung", "Penguasa", "Laut", "Selatan"],
    alt: [
      "Papan kecil di atas dua tiang bertuliskan Ikan. Pak Tarno berdiri di sebelahnya, senang",
      "Papannya bertuliskan Naga Agung, dan sisa namanya menggantung di udara di bawahnya, berwarna merah. Pak Tarno kelihatan sedih",
      "Papannya sekarang setinggi empat baris, dan seluruh namanya ada di situ: Naga Agung Penguasa Laut Selatan. Pak Tarno senang",
    ],
  },
}

export const words = { en, id }
