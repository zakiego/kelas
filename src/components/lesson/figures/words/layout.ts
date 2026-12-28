// The words in the drawings of HTML and CSS Intermediate.
const en = {
  "two-notes": {
    captions: [
      "There's one rule on the board: p gets blue. All three kites are p elements, so all three are blue",
      "The second rule is for .sale. The kite in the middle has that class, and a class is more specific than a tag, so it turns red",
      "The rule for p is added again, below the others. The kite in the middle stays red, because the order only counts when two selectors are equally specific",
    ],
    actions: ["Add the rule for .sale", "Add the rule for p again"],
    alt: [
      "Three blue kites hang from a pole. On a board next to them is a note: p with a blue dot. The kite in the middle has a tag that says .sale",
      "Below it is a second note: .sale with a red dot. The kite in the middle is red now, the others are blue",
      "Below that is a third note: p with a blue dot again. Nothing changed: the kite in the middle is still red",
    ],
  },
  string: {
    captions: [
      "Three kites on one string, and the string goes to 1, then 2, then 3. That's the order in the HTML. On the screen they're in the same order, so Ana and Budi agree",
      "CSS moved the kites, so from left to right Ana now sees 2, 3, 1. The string still goes to 1, then 2, then 3, because the HTML didn't change",
      "Which kite comes first? Budi's screen reader follows the string and says 1. Ana looks at the screen and says 2",
    ],
    actions: ["Move the kites with CSS", "Ask which one is first"],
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
      "This board has a fixed height, enough for one line. The short name Fish fits",
      "A longer name needs four lines, but the board stays as high as it was. Three of the lines come out at the bottom",
      "This board has a least height instead of a fixed one. It gets higher when the name needs more lines, so the whole name fits",
    ],
    actions: ["Write a longer name", "Use a least height"],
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
      "Ada satu aturan di papan: p jadi biru. Ketiga layangan adalah elemen p, jadi ketiganya biru",
      "Aturan kedua untuk .sale. Layangan yang di tengah punya class itu, dan class lebih spesifik daripada tag, jadi warnanya berubah merah",
      "Aturan untuk p ditambahkan lagi, di bawah yang lain. Layangan yang di tengah tetap merah, karena urutan cuma berlaku kalau dua selector sama spesifiknya",
    ],
    actions: ["Tambah aturan untuk .sale", "Tambah lagi aturan untuk p"],
    alt: [
      "Tiga layangan biru tergantung di sebuah batang. Di papan sebelahnya ada catatan: p dengan titik biru. Layangan yang di tengah punya label .sale",
      "Di bawahnya ada catatan kedua: .sale dengan titik merah. Layangan yang di tengah sekarang merah, yang lain biru",
      "Di bawahnya lagi ada catatan ketiga: p dengan titik biru lagi. Tidak ada yang berubah: layangan yang di tengah tetap merah",
    ],
  },
  string: {
    captions: [
      "Tiga layangan di satu benang, dan benangnya menuju 1, lalu 2, lalu 3. Itu urutan di HTML. Di layar urutannya sama, jadi Ana dan Budi sepakat",
      "CSS memindahkan layangannya, jadi dari kiri ke kanan Ana sekarang melihat 2, 3, 1. Benangnya tetap menuju 1, lalu 2, lalu 3, karena HTML-nya tidak berubah",
      "Layangan mana yang pertama? Screen reader Budi mengikuti benangnya dan bilang 1. Ana melihat layarnya dan bilang 2",
    ],
    actions: ["Pindahkan layangannya dengan CSS", "Tanya mana yang pertama"],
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
      "Tinggi papan ini tetap, cukup untuk satu baris. Nama yang pendek, Ikan, muat di situ",
      "Nama yang lebih panjang butuh empat baris, tapi tinggi papannya tidak berubah. Tiga barisnya keluar di bawah",
      "Papan ini punya tinggi minimal, bukan tinggi yang tetap. Papannya bertambah tinggi kalau namanya butuh lebih banyak baris, jadi seluruh namanya muat",
    ],
    actions: ["Tulis nama yang lebih panjang", "Pakai tinggi minimal"],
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
