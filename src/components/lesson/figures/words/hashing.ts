// The words in the hashing drawings. They load with the lessons that use them.
const en = {
  fingerprint: {
    captions: [
      "Three texts, from tiny to huge. Each card is the same size",
      "hi has 2 characters, and its hash has 64",
      "A sentence with 24 characters: also 64",
      "A whole book with 500,000 characters: still 64",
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
      "The recipe is cat, and the ingredients are its letters",
      "The first cake, with its hash on top",
      "The same recipe again gives the same cake",
      "And again. It never comes out different",
    ],
    actions: ["Bake cat", "Bake it again", "One more time"],
    alt: [
      "A recipe that says cat stands next to three jars, c, a and t, and an oven. Three plates are empty",
      "The letters go into the oven and a cake comes out. The pattern on top is the hash of cat",
      "A second cake comes out with exactly the same pattern",
      "A third cake comes out, the same as the other two",
    ],
  },
  change: {
    captions: (moved: number) => [
      "Two notes that both say hello, with the same hash",
      "Now one letter is different: hello and hellp",
      `One letter changed, and ${moved} of 64 characters in the hash are different`,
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
      "The letters of hello are the fruit",
      "Text to hash is easy, like fruit to smoothie",
      "Hash back to text: no blender can do that",
    ],
    actions: ["Blend it", "Now go back"],
    alt: [
      "Five pieces of fruit with the letters of hello lie in a bowl next to a blender and an empty glass",
      "The fruit went through the blender and the glass is full of smoothie. The hash of hello is on it",
      "An arrow from the glass back to the bowl is crossed out. There's only a question mark in the bowl",
    ],
  },
  letters: {
    captions: [
      "26 seats, one for every letter from a to z",
      "c always sits in seat 99",
      "a sits in seat 97",
      "t sits in seat 116",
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
      `Which box does ${word} go in?`,
      "Each letter is a number",
      `${word} adds up to ${sum}, so it takes ${sum} hops along the boxes`,
      `After box 4 it starts again at 0. That's ${rounds} full rounds, with ${box} hops left over`,
      `The leftover hops end at box ${box}, so ${word} goes in there`,
    ],
    actions: (nextWord?: string) => [
      "Look at the letters",
      "Add them up",
      "Start hopping",
      "Drop it in",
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
      "Tiga teks, dari yang mungil sampai yang raksasa. Kartunya sama besar",
      "hi cuma 2 karakter, dan hash-nya 64",
      "Satu kalimat dengan 24 karakter: 64 juga",
      "Satu buku dengan 500.000 karakter: tetap 64",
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
      "Resepnya cat, dan bahannya huruf-hurufnya",
      "Kue pertama, dengan hash-nya di atas",
      "Resep yang sama lagi, kuenya sama juga",
      "Sekali lagi. Hasilnya tidak pernah beda",
    ],
    actions: ["Panggang cat", "Panggang lagi", "Sekali lagi"],
    alt: [
      "Resep bertuliskan cat berdiri di samping tiga stoples, c, a, dan t, dan sebuah oven. Tiga piring masih kosong",
      "Huruf-hurufnya masuk oven dan keluar jadi kue. Pola di atasnya adalah hash dari cat",
      "Kue kedua keluar dengan pola yang persis sama",
      "Kue ketiga keluar, sama dengan dua kue lainnya",
    ],
  },
  change: {
    captions: (moved) => [
      "Dua kertas sama-sama bertuliskan hello, hash-nya sama",
      "Sekarang satu hurufnya beda: hello dan hellp",
      `Satu huruf diganti, ${moved} dari 64 karakter di hash-nya jadi beda`,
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
      "Huruf-huruf hello itu buahnya",
      "Teks jadi hash itu gampang, seperti buah jadi jus",
      "Hash balik jadi teks: tidak ada blender yang bisa",
    ],
    actions: ["Blender", "Sekarang balikkan"],
    alt: [
      "Lima buah dengan huruf-huruf hello ada di mangkuk, di samping blender dan gelas kosong",
      "Buahnya sudah diblender dan gelasnya penuh jus. Hash dari hello ada di gelas itu",
      "Panah dari gelas kembali ke mangkuk dicoret. Di mangkuk cuma ada tanda tanya",
    ],
  },
  letters: {
    captions: [
      "26 kursi, satu untuk tiap huruf dari a sampai z",
      "c selalu duduk di kursi 99",
      "a duduk di kursi 97",
      "t duduk di kursi 116",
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
      `${word} masuk kotak mana?`,
      "Tiap huruf itu angka",
      `Angka huruf-hurufnya dijumlahkan jadi ${sum}, jadi ${word} melompat ${sum} kali di atas kotak`,
      `Setelah kotak 4 balik lagi ke 0. Jadi ${rounds} putaran penuh, sisa ${box} lompatan`,
      `Sisa lompatannya berhenti di kotak ${box}, jadi ${word} masuk ke situ`,
    ],
    actions: (nextWord) => [
      "Lihat hurufnya",
      "Jumlahkan",
      "Mulai melompat",
      "Masukkan",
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
