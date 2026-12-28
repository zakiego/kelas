// The words in the drawings of How LLMs work Advanced. The texts on the blocks are what
// the tiny model reads, so they stay in English.
const en = {
  cabinet: {
    captions: [
      "Every word has a drawer, with a label that says what kind of word it is",
      "The hat writes down what it's looking for: is there a color?",
      "That gets held against every label. Only the drawer of red fits",
      "Now that drawer opens, and what's inside goes home with the hat",
    ],
    actions: ["Let the hat ask", "Match the labels", "Take what's inside"],
    alt: [
      "Three drawers on the wall. The first label has a dash, the second a palette with paint, and the third a hat. The blocks the, red and hat stand on the bench below them",
      "A yellow note with a palette and a question mark hangs above the block hat",
      "The note hangs at the drawer of red, which has a check mark. The other two have a cross",
      "The drawer of red is open. A red drop flew from it to the block hat, and a small hat above that block is red now",
    ],
  },
  cover: {
    captions: [
      "The printer practices on a finished text. What comes after hat?",
      "It just looks at the next block. Always right, and nothing learned",
      "So everything after hat gets covered. It may only look back",
      "For the next word, the cover moves up by one",
    ],
    actions: ["Let it peek", "Cover the rest", "Go to the next word"],
    alt: [
      "Five blocks with the, red, hat, is and red. The block hat is lit up. The printer stands next to them",
      "A dotted red line goes from hat to the next block, is, which has a red cross. The printer is happy and says 100%",
      "Purple cloths lie over the last two blocks. Green lines go from hat back to the and red. The printer has to think",
      "The block is has no cloth anymore and is lit up. Only the last block is covered. Green lines go back to the first three",
    ],
  },
  bag: {
    captions: [
      "Two texts with the same three words. Only one of them is news",
      "Attention adds everything up, as if the words go into a bag. Now nobody can tell them apart",
      "So first every word gets the number of its seat",
      "The bags have the same words in them, and still they're different",
    ],
    actions: ["Into the bags", "Number the seats", "Into the bags again"],
    alt: [
      "Two rows of blocks above two empty bags. One row says dog bites man, the other man bites dog",
      "The blocks lie in the bags, both in the same way. An equals sign is between them",
      "The blocks are back in their rows, and each has a round number: 0, 1 and 2",
      "The blocks lie in the bags with their numbers. In one bag dog has a 0, in the other a 2. A sign between them says they're different",
    ],
  },
  stations: {
    captions: [
      "Here's the sheet of one word. It's about to go through two blocks",
      "At the first station it looks at the sheets of other words, and adds a note",
      "At the second it thinks by itself, and adds a note",
      "The next block does the same again, and now it can use the first two notes",
      "Nothing got erased. What the word was is still there, with four notes on top",
    ],
    actions: [
      "Look around",
      "Think it over",
      "Go to the next block",
      "Think it over",
    ],
    alt: [
      "Two dashed frames, block 1 and block 2, each with a magnifying glass and a pair of cogs. A sheet that says cup waits in front",
      "The sheet is under the first magnifying glass, next to the sheets of hat and red, and has a blue note",
      "The sheet is under the first cogs and has a blue and a yellow note",
      "The sheet is under the second magnifying glass, next to two other sheets, and has three notes",
      "The sheet is under the last cogs. It still says cup, and has four notes",
    ],
    block: (n: number) => `Block ${n}`,
  },
  "press-line": {
    captions: [
      "Your question is there already, all six pieces of it",
      "So they go through the press at once. What it worked out about them is kept",
      "The first new word comes out. That's what you were waiting for",
      "For the second one, only the first new word goes in. The rest comes from the shelf",
      "And so on, one by one. No word can start before the one in front is done",
    ],
    actions: ["Read it", "Write a word", "Write another", "And another"],
    alt: [
      "Six blocks with the, cup, is, what, color and a question mark stand in front of a press. The shelf behind it is empty",
      "The six blocks are on the shelf behind the press, which is lit up. A sign says 6 at once",
      "A green block with it came out of the press. The sign says 1 out",
      "The block it went back in and is on the shelf now, and a second green block, is, came out. An arrow goes from the shelf to the press",
      "A third green block says blue, and there are eight blocks on the shelf. The sign still says 1 in, 1 out",
    ],
    kept: "Kept",
    goes: ["6 at once", "1 out", "1 in, 1 out", "1 in, 1 out"],
  },
}

const id: typeof en = {
  cabinet: {
    captions: [
      "Tiap kata punya laci, dengan label yang memberi tahu itu kata macam apa",
      "Si topi menulis apa yang dia cari: ada warna tidak?",
      "Catatan itu dicocokkan dengan semua label. Cuma laci milik red yang cocok",
      "Sekarang laci itu terbuka, dan isinya dibawa pulang si topi",
    ],
    actions: ["Biarkan topi bertanya", "Cocokkan labelnya", "Ambil isinya"],
    alt: [
      "Tiga laci di dinding. Label pertama bergambar garis, yang kedua palet cat, dan yang ketiga topi. Balok “the”, “red”, dan “hat” berdiri di meja di bawahnya",
      "Catatan kuning dengan palet cat dan tanda tanya menggantung di atas balok hat",
      "Catatannya ada di laci milik red, yang dapat centang. Dua laci lain dapat silang",
      "Laci milik red terbuka. Tetes merah melompat dari sana ke balok hat, dan topi kecil di atas balok itu sekarang merah",
    ],
  },
  cover: {
    captions: [
      "Si pencetak berlatih dengan teks yang sudah jadi. Setelah hat apa?",
      "Dia tinggal melihat balok berikutnya. Selalu benar, dan tidak belajar apa-apa",
      "Jadi semua yang setelah hat ditutup. Dia cuma boleh melihat ke belakang",
      "Untuk kata berikutnya, penutupnya mundur satu",
    ],
    actions: [
      "Biarkan mengintip",
      "Tutup sisanya",
      "Lanjut ke kata berikutnya",
    ],
    alt: [
      "Lima balok bertuliskan “the”, “red”, “hat”, “is”, dan “red”. Balok hat menyala. Si pencetak berdiri di sebelahnya",
      "Garis merah putus-putus dari “hat” ke balok berikutnya, “is”, yang diberi silang merah. Si pencetak senang dan bilang 100%",
      "Kain ungu menutupi dua balok terakhir. Garis hijau dari “hat” ke belakang, ke “the” dan “red”. Si pencetak harus berpikir",
      "Balok “is” sudah tidak tertutup dan menyala. Cuma balok terakhir yang tertutup. Garis hijau ke belakang, ke tiga balok pertama",
    ],
  },
  bag: {
    captions: [
      "Dua teks dengan tiga kata yang sama: anjing menggigit orang, dan orang menggigit anjing",
      "Attention menjumlahkan semuanya, seperti memasukkan kata-katanya ke karung. Sekarang tidak ada yang bisa membedakannya",
      "Jadi tiap kata dapat nomor kursinya dulu",
      "Isi kedua karungnya kata-kata yang sama, tapi tetap saja berbeda",
    ],
    actions: ["Masukkan ke karung", "Beri nomor kursi", "Masukkan lagi"],
    alt: [
      "Dua baris balok di atas dua karung kosong. Baris yang satu bertuliskan dog bites man, yang lain man bites dog",
      "Baloknya ada di dalam karung, letaknya sama di keduanya. Di antaranya ada tanda sama dengan",
      "Baloknya kembali ke barisnya, dan masing-masing punya nomor bundar: 0, 1, dan 2",
      "Baloknya ada di dalam karung beserta nomornya. Di karung yang satu dog bernomor 0, di yang lain 2. Tanda di antaranya bilang keduanya berbeda",
    ],
  },
  stations: {
    captions: [
      "Ini lembar milik satu kata. Sebentar lagi dia melewati dua blok",
      "Di pos pertama dia melihat lembar kata-kata lain, lalu menambah catatan",
      "Di pos kedua dia berpikir sendiri, lalu menambah catatan",
      "Blok berikutnya melakukan hal yang sama lagi, dan sekarang dia bisa memakai dua catatan pertama",
      "Tidak ada yang dihapus. Kata aslinya masih ada, dengan empat catatan di atasnya",
    ],
    actions: [
      "Lihat sekeliling",
      "Pikirkan",
      "Lanjut ke blok berikutnya",
      "Pikirkan",
    ],
    alt: [
      "Dua bingkai putus-putus, blok 1 dan blok 2, masing-masing berisi kaca pembesar dan sepasang roda gigi. Lembar bertuliskan cup menunggu di depannya",
      "Lembarnya ada di bawah kaca pembesar pertama, di sebelah lembar milik hat dan red, dan punya catatan biru",
      "Lembarnya ada di bawah roda gigi pertama dan punya catatan biru dan kuning",
      "Lembarnya ada di bawah kaca pembesar kedua, di sebelah dua lembar lain, dan punya tiga catatan",
      "Lembarnya ada di bawah roda gigi terakhir. Tulisannya masih cup, dan ada empat catatan",
    ],
    block: (n: number) => `Blok ${n}`,
  },
  "press-line": {
    captions: [
      "Pertanyaanmu sudah ada semua, keenam potongannya",
      "Jadi semuanya melewati mesin cetak sekaligus. Yang dihitung soal mereka disimpan",
      "Kata baru pertama keluar. Itulah yang kamu tunggu tadi",
      "Untuk yang kedua, cuma kata baru pertama yang masuk. Sisanya diambil dari rak",
      "Begitu seterusnya, satu demi satu. Tidak ada kata yang bisa mulai sebelum yang di depannya selesai",
    ],
    actions: ["Baca", "Tulis satu kata", "Tulis satu lagi", "Satu lagi"],
    alt: [
      "Enam balok bertuliskan “the”, “cup”, “is”, “what”, “color”, dan tanda tanya berdiri di depan mesin cetak. Rak di belakangnya kosong",
      "Keenam balok ada di rak di belakang mesin cetak, yang sedang menyala. Sebuah papan bertuliskan 6 sekaligus",
      "Balok hijau bertuliskan “it” keluar dari mesin cetak. Papannya bertuliskan 1 keluar",
      "Balok “it” masuk lagi dan sekarang ada di rak, dan balok hijau kedua, “is”, keluar. Sebuah panah dari rak ke mesin cetak",
      "Balok hijau ketiga bertuliskan blue, dan di rak ada delapan balok. Papannya masih bertuliskan 1 masuk, 1 keluar",
    ],
    kept: "Disimpan",
    goes: ["6 sekaligus", "1 keluar", "1 masuk, 1 keluar", "1 masuk, 1 keluar"],
  },
}

export const words = { en, id }
