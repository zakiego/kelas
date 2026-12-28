// The words in the drawings of React Intermediate.
const en = {
  cord: {
    a: "family",
    b: "work",
    hello: "Hello?",
    captions: [
      "The phone is on family, so its plug is in that socket",
      "It switches to work without a cleanup. A second plug goes in, and the first one is still there. Both rooms talk",
      "Once more, with a cleanup. First React pulls out the old plug",
      "Only then the new one goes in. One room, one cord",
    ],
    actions: ["Switch to work", "Do it properly", "Plug in the new one"],
    alt: [
      "A phone that says family. Its cord goes to a socket on the wall called family, and the lamp above it is on. The socket called work is empty",
      "The phone says work. A cord goes to each of the two sockets, both lamps are on and both say hello",
      "The cord lies on the floor with its plug. Both lamps are off",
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
    captions: [
      "The duck has a message for the bear at the end",
      "By hand it goes through everybody. The cat and the rabbit don't need it, and they still have to pass it on",
      "On the radio it goes straight to the bear, who listens. The others can do their own thing",
    ],
    actions: ["Pass it on", "Use the radio"],
    alt: [
      "A duck holds a letter. Next to it sit a cat, a rabbit and a bear",
      "The letter went from hand to hand and the bear has it. The cat and the rabbit look annoyed",
      "A radio on a shelf sends out waves. The bear wears headphones, and all three look happy",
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
      "Sekali lagi, sekarang dengan pembersihan. Pertama React mencabut colokan yang lama",
      "Baru setelah itu yang baru masuk. Satu ruangan, satu kabel",
    ],
    actions: ["Pindah ke kerja", "Lakukan dengan benar", "Colok yang baru"],
    alt: [
      "Telepon bertuliskan keluarga. Kabelnya menuju stopkontak bernama keluarga di dinding, dan lampunya menyala. Stopkontak kerja kosong",
      "Teleponnya bertuliskan kerja. Ada kabel ke kedua stopkontak, kedua lampunya menyala dan dua-duanya bilang halo",
      "Kabelnya tergeletak di lantai bersama colokannya. Kedua lampu mati",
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
    captions: [
      "Bebeknya punya pesan untuk beruang yang duduk di ujung",
      "Kalau diantar, pesannya lewat semua orang. Kucing dan kelinci tidak membutuhkannya, tapi tetap harus mengoper",
      "Lewat radio, pesannya langsung sampai ke beruang yang mendengarkan. Yang lain bisa melakukan urusannya sendiri",
    ],
    actions: ["Oper pesannya", "Pakai radio"],
    alt: [
      "Seekor bebek memegang surat. Di sebelahnya duduk kucing, kelinci dan beruang",
      "Suratnya berpindah dari tangan ke tangan dan sekarang ada di beruang. Kucing dan kelincinya terlihat kesal",
      "Radio di rak memancarkan gelombang. Beruangnya memakai headphone, dan ketiganya terlihat senang",
    ],
  },
}

export const words = { en, id }
