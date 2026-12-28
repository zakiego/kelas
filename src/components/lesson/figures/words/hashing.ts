// The words in the hashing drawings. They load with the lessons that use them.
const en = {
  fingerprint: {
    captions: [
      "Three texts: a short note, a sentence and a whole book. Each has an empty card of the same size for its hash",
      "The note says hi, which is 2 characters. The fingerprint on its card is the hash, with 64 characters",
      "The sentence has 24 characters. Its hash is a different one, but it has 64 characters too",
      "The book has 500,000 characters, and its hash still has 64. The length of the text makes no difference",
    ],
    actions: ["Hash hi", "Hash the sentence", "Hash the book"],
    alt: [
      "A tiny note that says hi, a page with a sentence and a huge book stand behind three empty cards of the same size",
      "The tiny note presses its finger on the first card and leaves a fingerprint",
      "The page leaves its own fingerprint on the second card, just as big",
      "The huge book leaves its own fingerprint on the third card, still just as big",
    ],
    book: ["a book", "500,000", "characters"],
    size: "64 characters",
  },
  same: {
    captions: [
      "The recipe is the text cat. Its letters c, a and t are the ingredients, and the oven is the hash function",
      "The first cake is done. The pattern on top is the hash of cat, and it starts with 77af778b",
      "The same letters go in again, and the second cake has exactly the same pattern",
      "The third time gives the same pattern too. The same text always gives the same hash",
    ],
    actions: ["Bake cat", "Bake it again", "Bake it once more"],
    alt: [
      "A recipe that says cat stands next to three jars, c, a and t, and an oven. Three plates are empty",
      "The letters go into the oven and a cake comes out. The pattern on top is the hash of cat",
      "A second cake comes out with exactly the same pattern",
      "A third cake comes out, the same as the other two",
    ],
  },
  change: {
    captions: (moved: number) => [
      "Both notes say hello, so the fingerprints under them, their hashes, are the same",
      "On the second note, the last letter is now a p. The text is new, so it needs a new hash",
      `Only one letter changed, but ${moved} of the 64 characters in the hash are different`,
    ],
    actions: ["Change o to p", "Hash it again"],
    alt: [
      "Two notes look exactly alike, and so do their fingerprints",
      "The second note now says hellp, and its card is empty",
      "The second note leaves a fingerprint that looks nothing like the first",
    ],
  },
  oneWay: {
    captions: [
      "The five pieces of fruit are the letters of the text hello",
      "The blender is the hash function. Out comes the smoothie, which is the hash of hello. This direction is easy",
      "The other way doesn't work. You can't get the fruit back from the smoothie, or the text from the hash",
    ],
    actions: ["Blend it", "Try to go back"],
    alt: [
      "Five pieces of fruit with the letters of hello lie in a bowl next to a blender and an empty glass",
      "The fruit went through the blender and the glass is full of smoothie. The hash of hello is on it",
      "An arrow from the glass back to the bowl is crossed out. There's only a question mark in the bowl",
    ],
  },
  letters: {
    captions: [
      "The cinema has 26 seats, one for every letter from a to z. The number on a seat is the char code of its letter",
      "c sits in seat 99, so the char code of c is 99",
      "a is the first letter, so it sits in the first seat, number 97",
      "t sits in seat 116. Now the whole word cat is written as numbers: 99, 97 and 116",
    ],
    actions: ["Seat c", "Seat a", "Seat t"],
    alt: [
      "The letters c, a and t stand in front of rows of cinema seats, numbered from 97 to 122",
      "c sits in seat 99, the third seat",
      "a sits in seat 97, the very first seat",
      "t sits in seat 116, further back",
    ],
  },
  buckets: {
    captions: (word: string, sum: number, rounds: number, box: number) => [
      `The envelope is the key ${word}. Which of the 5 boxes does it go in?`,
      "First, look up the char code of each letter",
      `Together they make ${sum}. So the envelope hops ${sum} times along the boxes, starting at box 0`,
      `After box 4 it starts again at box 0. That's ${rounds} full rounds of 5 hops, and ${box} hops are left over`,
      `Those last ${box} hops end at box ${box}, so ${word} goes in box ${box}`,
    ],
    actions: (nextWord?: string) => [
      "Show the char codes",
      "Add them up",
      "Start hopping",
      "Put it in the box",
      ...(nextWord ? [`Try ${nextWord}`] : []),
    ],
    alt: (
      word: string,
      sum: number,
      rounds: number,
      box: number,
      numbers: string
    ) => [
      `An envelope named ${word} stands on the first of five boxes, numbered 0 to 4`,
      `The letters show their numbers: ${numbers}`,
      `The numbers are added up to ${sum}`,
      `The envelope hops around all five boxes ${rounds} times, then ${box} more hops from box 0 to box ${box}. ${sum} % 5 = ${box}`,
      `The envelope named ${word} is in box ${box}`,
    ],
    hops: (n: number) => `${n} hops`,
    rounds: (n: number, boxes: number) => `${n} rounds × ${boxes} hops`,
  },
}

const id: typeof en = {
  fingerprint: {
    captions: [
      "Ada tiga teks: catatan pendek, satu kalimat, dan satu buku penuh. Masing-masing punya kartu kosong yang sama besar untuk hash-nya",
      "Catatannya bertuliskan hi, cuma 2 karakter. Sidik jari di kartunya itu hash-nya, 64 karakter",
      "Kalimatnya 24 karakter. Hash-nya beda, tapi panjangnya juga 64 karakter",
      "Bukunya 500.000 karakter, dan hash-nya tetap 64. Panjang teksnya tidak berpengaruh",
    ],
    actions: ["Hash hi", "Hash kalimatnya", "Hash bukunya"],
    alt: [
      "Kertas mungil bertuliskan hi, selembar halaman berisi satu kalimat, dan buku raksasa berdiri di belakang tiga kartu kosong yang sama besar",
      "Kertas mungil menempelkan jarinya di kartu pertama dan meninggalkan sidik jari",
      "Halaman itu meninggalkan sidik jarinya sendiri di kartu kedua, sama besarnya",
      "Buku raksasa meninggalkan sidik jarinya sendiri di kartu ketiga, tetap sama besarnya",
    ],
    book: ["satu buku", "500.000", "karakter"],
    size: "64 karakter",
  },
  same: {
    captions: [
      "Resepnya adalah teks cat. Huruf c, a, dan t itu bahannya, dan ovennya itu hash function",
      "Kue pertama jadi. Pola di atasnya itu hash dari cat, diawali 77af778b",
      "Huruf yang sama dimasukkan lagi, dan pola di kue kedua persis sama",
      "Yang ketiga polanya juga sama. Teks yang sama selalu memberi hash yang sama",
    ],
    actions: ["Panggang cat", "Panggang lagi", "Panggang sekali lagi"],
    alt: [
      "Resep bertuliskan cat berdiri di samping tiga stoples, c, a, dan t, dan sebuah oven. Tiga piring masih kosong",
      "Huruf-hurufnya masuk oven dan keluar jadi kue. Pola di atasnya adalah hash dari cat",
      "Kue kedua keluar dengan pola yang persis sama",
      "Kue ketiga keluar, sama dengan dua kue lainnya",
    ],
  },
  change: {
    captions: (moved) => [
      "Kedua kertas bertuliskan hello, jadi sidik jari di bawahnya, yaitu hash-nya, juga sama",
      "Di kertas kedua, huruf terakhirnya sekarang p. Teksnya baru, jadi butuh hash baru",
      `Cuma satu huruf yang diganti, tapi ${moved} dari 64 karakter di hash-nya jadi beda`,
    ],
    actions: ["Ganti o jadi p", "Hash lagi"],
    alt: [
      "Dua kertas terlihat persis sama, begitu juga sidik jarinya",
      "Kertas kedua sekarang bertuliskan hellp, dan kartunya kosong",
      "Kertas kedua meninggalkan sidik jari yang sama sekali tidak mirip dengan yang pertama",
    ],
  },
  oneWay: {
    captions: [
      "Kelima buah itu huruf-huruf dari teks hello",
      "Blendernya itu hash function. Hasilnya jus, yaitu hash dari hello. Ke arah ini gampang",
      "Arah sebaliknya tidak bisa. Jus tidak bisa jadi buah lagi, dan hash tidak bisa jadi teks lagi",
    ],
    actions: ["Blender", "Coba kembalikan"],
    alt: [
      "Lima buah dengan huruf-huruf hello ada di mangkuk, di samping blender dan gelas kosong",
      "Buahnya sudah diblender dan gelasnya penuh jus. Hash dari hello ada di gelas itu",
      "Panah dari gelas kembali ke mangkuk dicoret. Di mangkuk cuma ada tanda tanya",
    ],
  },
  letters: {
    captions: [
      "Bioskop ini punya 26 kursi, satu untuk tiap huruf dari a sampai z. Nomor di kursinya itu char code dari hurufnya",
      "c duduk di kursi 99, jadi char code dari c itu 99",
      "a itu huruf pertama, jadi duduk di kursi pertama, nomor 97",
      "t duduk di kursi 116. Sekarang seluruh kata cat sudah jadi angka: 99, 97, dan 116",
    ],
    actions: ["Dudukkan c", "Dudukkan a", "Dudukkan t"],
    alt: [
      "Huruf c, a, dan t berdiri di depan deretan kursi bioskop bernomor 97 sampai 122",
      "c duduk di kursi 99, kursi ketiga",
      "a duduk di kursi 97, kursi paling pertama",
      "t duduk di kursi 116, lebih ke belakang",
    ],
  },
  buckets: {
    captions: (word, sum, rounds, box) => [
      `Surat ini adalah key ${word}. Dari 5 kotak itu, dia masuk ke kotak mana?`,
      "Pertama, lihat char code dari tiap huruf",
      `Kalau dijumlahkan hasilnya ${sum}. Jadi suratnya melompat ${sum} kali di atas kotak, mulai dari kotak 0`,
      `Setelah kotak 4, dia mulai lagi dari kotak 0. Jadi ada ${rounds} putaran penuh berisi 5 lompatan, dan sisanya ${box} lompatan`,
      `${box} lompatan terakhir itu berhenti di kotak ${box}, jadi ${word} masuk ke kotak ${box}`,
    ],
    actions: (nextWord) => [
      "Lihat char code-nya",
      "Jumlahkan",
      "Mulai melompat",
      "Masukkan ke kotak",
      ...(nextWord ? [`Coba ${nextWord}`] : []),
    ],
    alt: (word, sum, rounds, box, numbers) => [
      `Surat bernama ${word} berdiri di atas kotak pertama dari lima kotak, bernomor 0 sampai 4`,
      `Huruf-hurufnya menunjukkan angkanya: ${numbers}`,
      `Angka-angkanya dijumlahkan jadi ${sum}`,
      `Surat itu melompati kelima kotak ${rounds} putaran, lalu ${box} lompatan lagi dari kotak 0 ke kotak ${box}. ${sum} % 5 = ${box}`,
      `Surat bernama ${word} ada di kotak ${box}`,
    ],
    hops: (n) => `${n} lompatan`,
    rounds: (n, boxes) => `${n} putaran × ${boxes} lompatan`,
  },
}

export const words = { en, id }
