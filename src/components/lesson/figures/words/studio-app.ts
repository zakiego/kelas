// The words in the drawings of React Intermediate.
const en = {
  cord: {
    a: "family",
    b: "work",
    hello: "Hello?",
    captions: [
      "The phone is on family, so its plug is in that socket",
      "It switches to work without a cleanup. A second plug goes in, and the first one is still there. Both rooms talk",
      "Once more, with a cleanup. First the old plug comes out",
      "Only then the new one goes in. One room, one cord",
    ],
    actions: ["Switch to work", "Do it properly", "Plug in the new one"],
    alt: [
      "A phone that says family. Its cord goes to a socket on the wall called family, and the lamp above it is on. The socket called work is empty",
      "The phone says work. A cord goes to each of the two sockets, both lamps are on and both say hello",
      "A paw pulls the plug out of the first socket. Both lamps are off",
      "One cord goes from the phone to the socket called work, and only that lamp is on",
    ],
  },
  late: {
    found: "results for",
    captions: [
      "Somebody typed te and then tea. Two snails are on their way back with an answer",
      "The one for tea is here first. The page shows its answer, and that's right",
      "Then the one for te arrives. It takes its place, and now the list doesn't fit the field",
      "With a cleanup, the duck stands at the door. The answer for te isn't wanted anymore, so it doesn't get in",
    ],
    actions: ["Wait", "Wait longer", "Put someone at the door"],
    alt: [
      "A painting of a page with tea in the search field and nothing under it. Two snails come closer, one with a sign that says tea and behind it one with te",
      "The snail with tea is at the page, which now says results for tea in green. The other one is still far away",
      "The snail with te is at the page. The field still says tea, and the page says results for te in red",
      "The duck holds a red flag in front of the page. The snail with te looks sad and stays outside, and the page says results for tea",
    ],
  },
  radio: {
    mine: "For me!",
    notMine: "Not mine",
    captions: [
      "The duck has a letter for budi, at the end",
      "By hand it goes through everybody. Ana doesn't need it, and still she has to pass it on",
      "So does zul",
      "And then budi has it",
      "On the radio it goes straight to budi, who listens. The others don't have to do a thing",
    ],
    actions: ["Hand it over", "Pass it on", "Pass it on", "Use the radio"],
    alt: [
      "A duck holds a letter that says budi. Next to it sit three animals with name tags: ana the cat, zul the rabbit and budi the bear",
      "The cat holds the letter, looks annoyed and says not mine",
      "The rabbit holds the letter, looks annoyed and says not mine",
      "The bear holds the letter, smiles and says for me",
      "The duck speaks into a microphone, and a radio on a shelf sends out waves. The bear wears headphones and says for me. The cat and the rabbit smile with empty paws",
    ],
  },
}

const id: typeof en = {
  cord: {
    a: "keluarga",
    b: "kerja",
    hello: "Halo?",
    captions: [
      "Teleponnya ada di ruangan keluarga, jadi colokannya terpasang di sana",
      "Dia pindah ke kerja tanpa pembersihan. Colokan kedua masuk, dan yang pertama masih terpasang. Dua ruangan bicara sekaligus",
      "Sekali lagi, sekarang dengan pembersihan. Pertama colokan yang lama dicabut",
      "Baru setelah itu yang baru masuk. Satu ruangan, satu kabel",
    ],
    actions: ["Pindah ke kerja", "Lakukan dengan benar", "Colok yang baru"],
    alt: [
      "Telepon bertuliskan keluarga. Kabelnya menuju stopkontak bernama keluarga di dinding, dan lampunya menyala. Stopkontak kerja kosong",
      "Teleponnya bertuliskan kerja. Ada kabel ke kedua stopkontak, kedua lampunya menyala dan dua-duanya bilang halo",
      "Sebuah tangan mencabut colokan dari stopkontak pertama. Kedua lampu mati",
      "Satu kabel menuju stopkontak kerja, dan cuma lampu itu yang menyala",
    ],
  },
  late: {
    found: "hasil untuk",
    captions: [
      "Ada yang mengetik te lalu tea. Dua siput sedang kembali membawa jawaban",
      "Yang membawa tea sampai duluan. Halamannya menampilkan jawabannya, dan itu benar",
      "Lalu yang membawa te datang. Dia menggantikannya, dan sekarang daftarnya tidak cocok dengan kolomnya",
      "Dengan pembersihan, bebeknya berdiri di pintu. Jawaban untuk te sudah tidak ditunggu, jadi dia tidak boleh masuk",
    ],
    actions: ["Tunggu", "Tunggu lebih lama", "Taruh penjaga di pintu"],
    alt: [
      "Lukisan sebuah halaman dengan tea di kolom pencarian dan tidak ada apa-apa di bawahnya. Dua siput mendekat, yang satu membawa papan tea dan di belakangnya yang membawa te",
      "Siput dengan tea sudah di halaman, yang sekarang bertuliskan hasil untuk tea dengan warna hijau. Yang satunya masih jauh",
      "Siput dengan te sudah di halaman. Kolomnya masih tea, dan halamannya bertuliskan hasil untuk te dengan warna merah",
      "Bebeknya memegang bendera merah di depan halaman. Siput dengan te terlihat sedih dan tetap di luar, dan halamannya bertuliskan hasil untuk tea",
    ],
  },
  radio: {
    mine: "Untukku!",
    notMine: "Bukan aku",
    captions: [
      "Bebeknya punya surat untuk budi, yang duduk di ujung",
      "Kalau diantar, suratnya lewat semua orang. Ana tidak membutuhkannya, tapi tetap harus mengoper",
      "Zul juga begitu",
      "Baru setelah itu sampai ke budi",
      "Lewat radio, pesannya langsung sampai ke budi yang mendengarkan. Yang lain tidak perlu melakukan apa-apa",
    ],
    actions: ["Serahkan", "Oper", "Oper", "Pakai radio"],
    alt: [
      "Seekor bebek memegang surat bertuliskan budi. Di sebelahnya duduk tiga hewan dengan tanda nama: ana si kucing, zul si kelinci dan budi si beruang",
      "Kucingnya memegang surat itu, terlihat kesal dan bilang bukan aku",
      "Kelincinya memegang surat itu, terlihat kesal dan bilang bukan aku",
      "Beruangnya memegang surat itu, tersenyum dan bilang untukku",
      "Bebeknya bicara ke mikrofon, dan radio di rak memancarkan gelombang. Beruangnya memakai headphone dan bilang untukku. Kucing dan kelincinya tersenyum tanpa memegang apa-apa",
    ],
  },
}

export const words = { en, id }
