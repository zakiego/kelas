// The words in the drawings of React Intermediate.
const en = {
  cord: {
    a: "family",
    b: "work",
    hello: "Hello?",
    captions: [
      "The phone is your component, and each socket is a chat room. The effect connected it to family, so its plug is in that socket",
      "The room changes to work, but there's no cleanup. A second plug goes in and the first one stays, so the component is now connected to both rooms",
      "We start over, now with a cleanup function. When the room changes, React runs the cleanup first, and that pulls the old plug out",
      "After that, React runs the effect again for work. Now there's one connection, to the right room",
    ],
    actions: [
      "Switch to work",
      "Try it with a cleanup",
      "Run the effect again",
    ],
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
      "Someone typed te and then tea, so the page asked the server twice. Each snail brings one answer back, and both are still on their way",
      "The answer for tea arrives first. The page shows it, and that's right, because tea is in the field",
      "Then the answer for te arrives and replaces it. The field still says tea, so the page now shows the wrong results",
      "Now with a cleanup, which is the duck with the flag. The answer for te is out of date, so it's ignored and the results for tea stay",
    ],
    actions: ["Wait for an answer", "Wait for the other one", "Add a cleanup"],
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
      "The duck is a component at the top, and the letter is a value. Only budi, a component far below, needs it",
      "With props, the value goes through every component on the way. Ana doesn't use it, but she still has to take it and pass it on",
      "Zul doesn't use the value either, and he has to pass it on too",
      "Now the value is with budi. Two components had to handle a prop they never use",
      "With context, the duck sends the value once, like a radio station. Budi reads it directly, and ana and zul have nothing to pass on",
    ],
    actions: [
      "Pass it to ana",
      "Pass it to zul",
      "Pass it to budi",
      "Use context instead",
    ],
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
      "Telepon ini component-mu, dan setiap stopkontak adalah satu ruang chat. Effect-nya menyambungkan ke keluarga, jadi colokannya ada di sana",
      "Ruangannya berubah ke kerja, tapi tidak ada pembersihan. Colokan kedua masuk dan yang pertama tetap terpasang, jadi component-nya sekarang tersambung ke dua ruangan",
      "Kita ulang dari awal, sekarang dengan function pembersihan. Waktu ruangannya berubah, React menjalankan pembersihan dulu, dan colokan yang lama dicabut",
      "Setelah itu React menjalankan effect-nya lagi untuk kerja. Sekarang cuma ada satu koneksi, ke ruangan yang benar",
    ],
    actions: [
      "Pindah ke kerja",
      "Coba dengan pembersihan",
      "Jalankan effect-nya lagi",
    ],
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
      "Seseorang mengetik te lalu tea, jadi halamannya bertanya dua kali ke server. Setiap siput membawa satu jawaban, dan keduanya masih di jalan",
      "Jawaban untuk tea sampai duluan. Halamannya menampilkan jawaban itu, dan itu benar, karena di kolomnya tertulis tea",
      "Lalu jawaban untuk te sampai dan menggantikannya. Di kolomnya masih tertulis tea, jadi sekarang hasil yang tampil salah",
      "Sekarang dengan pembersihan, yaitu bebek dengan bendera. Jawaban untuk te sudah ketinggalan, jadi diabaikan dan hasil untuk tea tetap tampil",
    ],
    actions: [
      "Tunggu satu jawaban",
      "Tunggu yang satunya",
      "Tambahkan pembersihan",
    ],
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
      "Bebek ini component paling atas, dan suratnya adalah sebuah nilai. Yang membutuhkannya cuma budi, component jauh di bawah",
      "Dengan props, nilainya lewat setiap component di tengah. Ana tidak memakainya, tapi tetap harus menerima dan mengopernya",
      "Zul juga tidak memakai nilainya, dan juga harus mengopernya",
      "Sekarang nilainya sampai ke budi. Ada dua component yang harus mengurus prop yang tidak pernah mereka pakai",
      "Dengan context, bebeknya mengirim nilainya satu kali, seperti stasiun radio. Budi langsung membacanya, dan ana dan zul tidak perlu mengoper apa-apa",
    ],
    actions: [
      "Oper ke ana",
      "Oper ke zul",
      "Oper ke budi",
      "Pakai context saja",
    ],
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
