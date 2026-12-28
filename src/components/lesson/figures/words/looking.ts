// The words in the drawings of How LLMs work Advanced. The texts on the blocks are what
// the tiny model reads, so they stay in English.
const en = {
  cabinet: {
    captions: [
      "Every word has a drawer. The label is its key, and it says what kind of word it is",
      "The word “hat” writes a query, the yellow note. It asks: is there a color?",
      "The query is compared with every key. Only the key of “red” is a color, so that one fits",
      "The drawer of “red” opens. Its contents are the value, and “hat” takes that over, so now the hat is red",
    ],
    actions: ["Write the query", "Compare it with the keys", "Take the value"],
    alt: [
      "Three drawers on the wall. The first label has a dash, the second a palette with paint, and the third a hat. The blocks the, red and hat stand on the bench below them",
      "A yellow note with a palette and a question mark hangs above the block hat",
      "The note hangs at the drawer of red, which has a check mark. The other two have a cross",
      "The drawer of red is open. A red drop flew from it to the block hat, and a small hat above that block is red now",
    ],
  },
  cover: {
    captions: [
      "The mole, the model, practices on a text that's complete. It has to guess which word comes after “hat”",
      "Without a mask it can look at the next word, “is”. It's always right, but it doesn't learn anything",
      "The mask covers all words after “hat”. Now the model can only use “the”, “red” and “hat” to guess",
      "For the next guess, “is” isn't covered anymore. Only the last word is",
    ],
    actions: ["Guess without a mask", "Add the mask", "Go to the next word"],
    alt: [
      "Five blocks with the, red, hat, is and red. The block hat is lit up. The mole stands next to them",
      "A dotted red line goes from hat to the next block, is, which has a red cross. The mole is happy and says 100%",
      "Purple cloths lie over the last two blocks. Green lines go from hat back to the and red. The mole has to think",
      "The block is has no cloth anymore and is lit up. Only the last block is covered. Green lines go back to the first three",
    ],
  },
  bag: {
    captions: [
      "Two texts with the same three words in another order: dog bites man, and man bites dog",
      "Attention adds the words up. That's like putting them in a bag, so the order is lost and both bags are the same",
      "Now every word first gets the number of its place: 0, 1 or 2",
      "The words in the bags are the same, but the numbers aren't. In one bag “dog” has a 0, in the other a 2, so the sums are different",
    ],
    actions: ["Add the words up", "Number the places", "Add them up again"],
    alt: [
      "Two rows of blocks above two empty bags. One row says dog bites man, the other man bites dog",
      "The blocks lie in the bags, both in the same way. An equals sign is between them",
      "The blocks are back in their rows, and each has a round number: 0, 1 and 2",
      "The blocks lie in the bags with their numbers. In one bag dog has a 0, in the other a 2. A sign between them says they're different",
    ],
  },
  stations: {
    captions: [
      "This sheet is the row of numbers of the word “cup”. It's going to pass two blocks, and each block has two parts",
      "The magnifying glass is attention. It looks at the sheets of other words, and adds the blue note",
      "The cogs are the small network. It only uses the sheet of “cup” itself, and adds the yellow note",
      "In block 2, attention looks at the other words again. It can use the first two notes now",
      "Nothing was replaced. The sheet still says “cup”, and each of the four parts has added one note",
    ],
    actions: [
      "Use attention",
      "Use the small network",
      "Go to the next block",
      "Use the small network",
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
      "The question is complete, so all six pieces of it are there. The press stands for the blocks of the model",
      "All six go through at once. Their keys and values are kept on the shelf",
      "The first word of the answer comes out: “it”. Until now you were waiting for this one",
      "For the second word, only “it” goes in. What the model needs from the earlier pieces comes from the shelf",
      "Every next word works the same way: one goes in and one comes out. So the model can't write them all at once",
    ],
    actions: [
      "Read the question",
      "Write the first word",
      "Write the next word",
      "Write the next word",
    ],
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
      "Tiap kata punya laci. Labelnya adalah key, dan menyebut itu kata jenis apa",
      "Kata “hat” menulis query, yaitu catatan kuning. Isinya bertanya: ada warna tidak?",
      "Query itu dibandingkan dengan semua key. Cuma key milik “red” yang berupa warna, jadi itu yang cocok",
      "Laci milik “red” terbuka. Isinya adalah value, dan “hat” mengambilnya, jadi sekarang topinya merah",
    ],
    actions: ["Tulis query-nya", "Bandingkan dengan key", "Ambil value-nya"],
    alt: [
      "Tiga laci di dinding. Label pertama bergambar garis, yang kedua palet cat, dan yang ketiga topi. Balok “the”, “red”, dan “hat” berdiri di meja di bawahnya",
      "Catatan kuning dengan palet cat dan tanda tanya menggantung di atas balok hat",
      "Catatannya ada di laci milik red, yang dapat centang. Dua laci lain dapat silang",
      "Laci milik red terbuka. Tetes merah melompat dari sana ke balok hat, dan topi kecil di atas balok itu sekarang merah",
    ],
  },
  cover: {
    captions: [
      "Tikus tanah, yaitu modelnya, berlatih dengan teks yang sudah lengkap. Yang harus ditebak: kata apa yang datang setelah “hat”",
      "Tanpa mask, kata berikutnya, “is”, bisa dilihat. Tebakannya selalu benar, tapi modelnya tidak belajar apa-apa",
      "Mask menutup semua kata setelah “hat”. Sekarang model cuma bisa memakai “the”, “red”, dan “hat” untuk menebak",
      "Untuk tebakan berikutnya, “is” sudah tidak tertutup. Yang tertutup cuma kata terakhir",
    ],
    actions: ["Tebak tanpa mask", "Pasang mask", "Lanjut ke kata berikutnya"],
    alt: [
      "Lima balok bertuliskan “the”, “red”, “hat”, “is”, dan “red”. Balok hat menyala. Tikus tanah berdiri di sebelahnya",
      "Garis merah putus-putus dari “hat” ke balok berikutnya, “is”, yang diberi silang merah. Tikus tanah senang dan bilang 100%",
      "Kain ungu menutupi dua balok terakhir. Garis hijau dari “hat” ke belakang, ke “the” dan “red”. Tikus tanah harus berpikir",
      "Balok “is” sudah tidak tertutup dan menyala. Cuma balok terakhir yang tertutup. Garis hijau ke belakang, ke tiga balok pertama",
    ],
  },
  bag: {
    captions: [
      "Dua teks dengan tiga kata yang sama tapi urutannya beda: anjing menggigit orang, dan orang menggigit anjing",
      "Attention menjumlahkan kata-katanya. Itu seperti memasukkannya ke karung, jadi urutannya hilang dan isi kedua karung sama",
      "Sekarang tiap kata dapat nomor tempatnya dulu: 0, 1, atau 2",
      "Kata di kedua karung sama, tapi nomornya tidak. Di satu karung “dog” bernomor 0, di karung lain 2, jadi jumlahnya beda",
    ],
    actions: ["Jumlahkan katanya", "Beri nomor tempat", "Jumlahkan lagi"],
    alt: [
      "Dua baris balok di atas dua karung kosong. Baris yang satu bertuliskan dog bites man, yang lain man bites dog",
      "Baloknya ada di dalam karung, letaknya sama di keduanya. Di antaranya ada tanda sama dengan",
      "Baloknya kembali ke barisnya, dan masing-masing punya nomor bundar: 0, 1, dan 2",
      "Baloknya ada di dalam karung beserta nomornya. Di karung yang satu dog bernomor 0, di yang lain 2. Tanda di antaranya bilang keduanya berbeda",
    ],
  },
  stations: {
    captions: [
      "Lembar ini adalah baris angka milik kata “cup”. Lembarnya akan melewati dua blok, dan tiap blok punya dua bagian",
      "Kaca pembesar adalah attention. Lembar kata-kata lain dilihat, lalu catatan biru ditambahkan",
      "Roda gigi adalah jaringan kecil. Yang dipakai cuma lembar “cup” sendiri, lalu catatan kuning ditambahkan",
      "Di blok 2, attention melihat kata-kata lain lagi. Sekarang dua catatan pertama bisa ikut dipakai",
      "Tidak ada yang diganti. Tulisan di lembarnya masih “cup”, dan keempat bagian masing-masing menambahkan satu catatan",
    ],
    actions: [
      "Pakai attention",
      "Pakai jaringan kecil",
      "Lanjut ke blok berikutnya",
      "Pakai jaringan kecil",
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
      "Pertanyaannya sudah lengkap, jadi keenam potongannya sudah ada. Mesin cetaknya mewakili blok-blok model",
      "Keenamnya masuk sekaligus. Key dan value-nya disimpan di rak",
      "Kata pertama jawabannya keluar: “it”. Sampai tadi, inilah yang kamu tunggu",
      "Untuk kata kedua, cuma “it” yang masuk. Yang dibutuhkan dari potongan sebelumnya diambil dari rak",
      "Setiap kata berikutnya sama: satu masuk dan satu keluar. Jadi model tidak bisa menulis semuanya sekaligus",
    ],
    actions: [
      "Baca pertanyaannya",
      "Tulis kata pertama",
      "Tulis kata berikutnya",
      "Tulis kata berikutnya",
    ],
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
