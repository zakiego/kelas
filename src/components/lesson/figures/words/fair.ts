// The words in the drawings of System design Basic. They load with the lessons that use
// them.
const en = {
  booth: {
    book: "The big book",
    captions: [
      "Ana took a photo. It's on her phone and nowhere else, so Budi sees nothing",
      "She hands a copy to the clerk at the booth. That's sending it to the server",
      "The clerk has it put in the big book. Now it stays, also when the clerk goes home",
      "Budi asks, and the clerk gets it from the book. From now on anybody can",
    ],
    actions: ["Send it", "Write it down", "Let Budi ask"],
    alt: [
      "Two rabbits in front of a booth. Ana's phone has a photo of a Ferris wheel, Budi's phone a question mark. In the booth are a penguin, and a turtle with a big book",
      "A copy of the photo is on the counter in front of the penguin",
      "The photo is on a page of the big book",
      "The photo is still in the book, and now on Budi's phone too",
    ],
  },
  line: {
    rate: [
      "Each minute: 100 come, 100 helped",
      "Each minute: 110 come, 100 helped",
      "Each minute: 110 come, 100 helped",
      "Each minute: 110 come, 100 helped",
    ],
    each: "One rabbit is 50 people",
    count: [
      "Nobody waits",
      "After 10 minutes: 100 wait",
      "After 30 minutes: 300 wait",
      "The last ones leave",
    ],
    captions: [
      "Every minute 100 visitors come, and the clerk helps 100. That just fits",
      "Now 110 come. After ten minutes 100 people are in line. One rabbit stands for 50 of them",
      "She works as hard as before, but the line never gets shorter. After half an hour it's 300",
      "At the end of the line they give up. She helped everybody she could, and still people leave",
    ],
    actions: ["Ten more a minute", "Wait 20 minutes", "Wait a bit more"],
    alt: [
      "A penguin at a window helps one rabbit. Nobody is behind it",
      "Two rabbits stand in line",
      "Six rabbits stand in line, and the penguin is sweating",
      "The last two rabbits turn around and walk away",
    ],
  },
  "one-book": {
    signs: [
      "One window",
      "Four windows",
      "All wait for one turtle",
      "One slip each",
    ],
    captions: [
      "One window is open, and the line is long. So let's open more",
      "Now there are four clerks. Every visitor brings four questions for the big book",
      "All four clerks stand at the back, in line for the same turtle. The visitors wait just as long",
      "What helps is asking less: one slip instead of four. Now the turtle keeps up, and so do the windows",
    ],
    actions: ["Open three more", "Look at the back", "Ask her less"],
    alt: [
      "One of four windows is open, with eight rabbits in line. The penguin stands at the back, by a turtle with a big book",
      "All four windows are open with a penguin at each, holding four slips. Two rabbits stand at every window",
      "The windows are empty. All four penguins stand in line behind each other at the turtle, who is sweating",
      "Each penguin has only one slip. Three are at their window, one is at the turtle, and half of the rabbits have left happily",
    ],
  },
  board: {
    show: "Magic",
    captions: [
      "Everybody asks the same thing, and the clerk walks to the big book for each of them",
      "She writes the answer on a board. That's a cache: a copy, close by",
      "Now everybody reads it right away, and the book gets some rest",
      "The show moves to 9:00. The book knows, but the board still says 8:00",
      "Only a new copy puts it right. How long a board may be wrong is up to you",
    ],
    actions: ["Hang up a board", "Read it", "Move the show", "Write it again"],
    alt: [
      "Three rabbits with question marks. The penguin is away from the counter, on the way to the book, which says magic 8:00",
      "The penguin is outside, with a board that says magic 8:00",
      "The three rabbits look happy, and the board has a check mark",
      "The book says 9:00 in red, and the board still 8:00, with a cross",
      "The penguin is at the board, which says 9:00 too now, with a check mark",
    ],
  },
  "two-books": {
    main: "The big book",
    second: "Its copy",
    box: "Last night's backup",
    captions: [
      "A second book copies every change right away. In a box on the hill is a copy from last night",
      "Somebody tears out the wrong page. All orders are gone",
      "The copy does what it always does: the same. A moment later the page is gone there too",
      "The box didn't copy that. Ana and Budi are back, but Siti ordered today, so she's not in it",
    ],
    actions: ["Tear out a page", "Look at the copy", "Open the box"],
    alt: [
      "Two open books next to each other, both with a page that says Ana, Budi and Siti. A closed box stands on a hill",
      "The page of the first book lies on the ground. The second book still has it",
      "The page of the second book lies on the ground too",
      "The box is open. In the first book is a page that says Ana and Budi, without Siti",
    ],
  },
}

const id: typeof en = {
  booth: {
    book: "Buku besar",
    captions: [
      "Ana mengambil foto. Fotonya cuma ada di HP-nya, jadi Budi tidak melihat apa-apa",
      "Dia menyerahkan salinannya ke petugas loket. Itulah mengirimnya ke server",
      "Petugas memasukkannya ke buku besar. Sekarang fotonya tetap ada, walau petugasnya pulang",
      "Budi bertanya, dan petugas mengambilnya dari buku. Mulai sekarang siapa pun bisa",
    ],
    actions: ["Kirim", "Catat", "Biarkan Budi bertanya"],
    alt: [
      "Dua kelinci di depan loket. Di HP Ana ada foto bianglala, di HP Budi tanda tanya. Di dalam loket ada pinguin, dan kura-kura dengan buku besar",
      "Salinan fotonya ada di meja, di depan pinguin",
      "Fotonya ada di halaman buku besar",
      "Fotonya masih ada di buku, dan sekarang juga di HP Budi",
    ],
  },
  line: {
    rate: [
      "Per menit: 100 datang, 100 dilayani",
      "Per menit: 110 datang, 100 dilayani",
      "Per menit: 110 datang, 100 dilayani",
      "Per menit: 110 datang, 100 dilayani",
    ],
    each: "Satu kelinci itu 50 orang",
    count: [
      "Tidak ada yang menunggu",
      "Setelah 10 menit: 100 orang",
      "Setelah 30 menit: 300 orang",
      "Yang terakhir pergi",
    ],
    captions: [
      "Tiap menit datang 100 pengunjung, dan petugas melayani 100. Pas sekali",
      "Sekarang yang datang 110. Setelah sepuluh menit ada 100 orang di antrean. Satu kelinci mewakili 50 orang",
      "Dia bekerja sekeras tadi, tapi antreannya tidak pernah memendek. Setelah setengah jam jadi 300",
      "Yang di ujung antrean menyerah. Dia sudah melayani sebanyak yang dia bisa, dan orang tetap pergi",
    ],
    actions: ["Tambah sepuluh per menit", "Tunggu 20 menit", "Tunggu lagi"],
    alt: [
      "Pinguin di jendela loket melayani satu kelinci. Tidak ada orang di belakangnya",
      "Dua kelinci mengantre",
      "Enam kelinci mengantre, dan pinguinnya berkeringat",
      "Dua kelinci terakhir berbalik dan pergi",
    ],
  },
  "one-book": {
    signs: [
      "Satu jendela",
      "Empat jendela",
      "Semua menunggu satu kura-kura",
      "Satu kertas saja",
    ],
    captions: [
      "Cuma satu jendela yang buka, dan antreannya panjang. Jadi ayo buka lagi",
      "Sekarang petugasnya empat. Tiap pengunjung membawa empat pertanyaan untuk buku besar",
      "Keempat petugas berdiri di belakang, mengantre untuk kura-kura yang sama. Pengunjung menunggu sama lamanya",
      "Yang membantu itu bertanya lebih sedikit: satu kertas, bukan empat. Sekarang kura-kuranya sanggup, dan jendelanya juga",
    ],
    actions: ["Buka tiga lagi", "Lihat ke belakang", "Kurangi pertanyaannya"],
    alt: [
      "Satu dari empat jendela buka, dengan delapan kelinci mengantre. Pinguinnya berdiri di belakang, dekat kura-kura dengan buku besar",
      "Keempat jendela buka, masing-masing dengan pinguin yang memegang empat kertas. Di tiap jendela berdiri dua kelinci",
      "Jendelanya kosong. Keempat pinguin mengantre berurutan di depan kura-kura yang berkeringat",
      "Tiap pinguin cuma memegang satu kertas. Tiga ada di jendelanya, satu di depan kura-kura, dan separuh kelinci sudah pergi dengan senang",
    ],
  },
  board: {
    show: "Sulap",
    captions: [
      "Semua orang bertanya hal yang sama, dan petugas berjalan ke buku besar untuk setiap orang",
      "Dia menulis jawabannya di papan. Itulah cache: salinan, di tempat yang dekat",
      "Sekarang semua orang langsung membacanya, dan bukunya bisa istirahat",
      "Pertunjukannya pindah ke 9:00. Bukunya tahu, tapi papannya tetap bilang 8:00",
      "Cuma salinan baru yang membetulkannya. Berapa lama papannya boleh salah, itu pilihanmu",
    ],
    actions: [
      "Pasang papan",
      "Baca papannya",
      "Pindahkan jamnya",
      "Tulis ulang",
    ],
    alt: [
      "Tiga kelinci dengan tanda tanya. Pinguin meninggalkan mejanya menuju buku, yang bertuliskan sulap 8:00",
      "Pinguin ada di luar, dengan papan bertuliskan sulap 8:00",
      "Ketiga kelinci kelihatan senang, dan papannya punya tanda centang",
      "Bukunya bertuliskan 9:00 dengan warna merah, dan papannya masih 8:00, dengan tanda silang",
      "Pinguin ada di dekat papannya, yang sekarang juga bertuliskan 9:00, dengan tanda centang",
    ],
  },
  "two-books": {
    main: "Buku besar",
    second: "Salinannya",
    box: "Backup tadi malam",
    captions: [
      "Buku kedua langsung menyalin tiap perubahan. Di kotak di atas bukit ada salinan dari tadi malam",
      "Ada yang menyobek halaman yang salah. Semua pesanan hilang",
      "Salinannya melakukan yang biasa dia lakukan: ikut. Sesaat kemudian halamannya di sana juga hilang",
      "Kotaknya tidak ikut menyalin itu. Ana dan Budi kembali, tapi Siti baru memesan hari ini, jadi dia tidak ada",
    ],
    actions: ["Sobek satu halaman", "Lihat salinannya", "Buka kotaknya"],
    alt: [
      "Dua buku terbuka bersebelahan, dua-duanya punya halaman berisi Ana, Budi, dan Siti. Sebuah kotak tertutup ada di atas bukit",
      "Halaman buku pertama tergeletak di tanah. Buku kedua masih punya halamannya",
      "Halaman buku kedua juga tergeletak di tanah",
      "Kotaknya terbuka. Di buku pertama ada halaman berisi Ana dan Budi, tanpa Siti",
    ],
  },
}

export const words = { en, id }
