// The words in the drawings of System design Basic. They load with the lessons that use
// them.
const en = {
  booth: {
    book: "The big book",
    captions: [
      "Ana took a photo. It's only on her phone, so Budi can't see it",
      "Ana gives a copy to the clerk. Her phone sends the photo to the server",
      "The photo goes in the big book. The server saves it in the database, so it stays there even when the server stops",
      "Budi's phone asks the server, and the server gets the photo from the database. Now everyone who opens the app can see it",
    ],
    actions: [
      "Send it to the server",
      "Save it in the database",
      "Let Budi open the app",
    ],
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
      "Every minute 100 visitors come and the clerk helps 100, so nobody has to wait",
      "Now 110 come, so every minute 10 people stay in line. After 10 minutes that's 100. One rabbit stands for 50 people",
      "The clerk works as hard as she can, but 10 more people join every minute. After 30 minutes 300 are waiting",
      "The people at the end have to wait too long, so they leave without a ticket",
    ],
    actions: [
      "Let 10 more come each minute",
      "Wait 20 minutes",
      "Keep waiting",
    ],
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
      "One window is open, so there's one server. The line is long, so the fair opens more",
      "Now there are four windows. For every visitor, a clerk has to look up four things in the big book",
      "All four clerks wait for the one turtle with the book. The database is the bottleneck, so visitors wait just as long as before",
      "Now each clerk asks one question instead of four. The turtle can keep up, and the line gets shorter",
    ],
    actions: [
      "Open three more windows",
      "Look at the database",
      "Ask fewer questions",
    ],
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
      "Everybody asks what time the magic show is, and for each of them the clerk walks to the big book",
      "She writes the answer on a board outside. The board is the cache: it has a copy of what's in the book",
      "Now everybody reads the time on the board, and nobody has to go to the book for it",
      "The show moves to 9:00. That's changed in the book, but the copy on the board still says 8:00, so it's out of date",
      "The clerk copies the time from the book again, and the board is right. You decide how often a cache does that",
    ],
    actions: [
      "Write it on a board",
      "Let everybody read it",
      "Move the show to 9:00",
      "Copy it again",
    ],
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
      "The second book copies every change of the first one right away. The box on the hill has a backup from last night",
      "Somebody tears out the wrong page. In the database, that means all orders were deleted by mistake",
      "The second book copies that change too, because it copies everything. So now the orders are gone in both",
      "The backup from last night still has Ana and Budi, so they're restored. Siti ordered today, after the backup, so her order is lost",
    ],
    actions: [
      "Tear out the wrong page",
      "Look at the second book",
      "Restore the backup",
    ],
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
      "Ana mengambil foto. Fotonya cuma ada di HP-nya, jadi Budi tidak bisa melihatnya",
      "Ana memberikan salinannya ke petugas. Artinya, HP-nya mengirim foto itu ke server",
      "Fotonya masuk ke buku besar. Artinya, server menyimpannya di database, jadi tetap ada walau servernya berhenti",
      "HP Budi meminta ke server, dan server mengambil fotonya dari database. Sekarang semua yang membuka aplikasinya bisa melihatnya",
    ],
    actions: [
      "Kirim ke server",
      "Simpan di database",
      "Biarkan Budi membuka aplikasi",
    ],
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
      "Setiap menit datang 100 pengunjung dan petugas melayani 100, jadi tidak ada yang menunggu",
      "Sekarang yang datang 110, jadi setiap menit ada 10 orang yang tersisa di antrean. Setelah 10 menit jadi 100. Satu kelinci mewakili 50 orang",
      "Petugas sudah bekerja secepat mungkin, tapi setiap menit bertambah 10 orang. Setelah 30 menit ada 300 yang menunggu",
      "Orang di ujung antrean harus menunggu terlalu lama, jadi mereka pergi tanpa tiket",
    ],
    actions: ["Tambah 10 orang per menit", "Tunggu 20 menit", "Terus menunggu"],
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
      "Satu jendela buka, jadi servernya satu. Antreannya panjang, jadi pasar malam membuka jendela lagi",
      "Sekarang ada empat jendela. Untuk setiap pengunjung, petugas harus mencari empat hal di buku besar",
      "Keempat petugas menunggu satu kura-kura yang memegang buku. Database jadi bottleneck, jadi pengunjung menunggu sama lamanya seperti tadi",
      "Sekarang setiap petugas mengajukan satu pertanyaan, bukan empat. Kura-kuranya sanggup, dan antreannya memendek",
    ],
    actions: [
      "Buka tiga jendela lagi",
      "Lihat databasenya",
      "Kurangi pertanyaannya",
    ],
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
      "Semua orang bertanya jam berapa pertunjukan sulapnya, dan untuk setiap orang petugas berjalan ke buku besar",
      "Dia menulis jawabannya di papan di luar. Papan itu cache-nya: isinya salinan dari yang ada di buku",
      "Sekarang semua orang membaca jamnya di papan, dan tidak perlu lagi melihat ke buku",
      "Pertunjukannya pindah ke 9:00. Di buku sudah diubah, tapi salinan di papan masih 8:00, jadi isinya basi",
      "Petugas menyalin lagi jamnya dari buku, dan papannya benar lagi. Seberapa sering cache melakukan itu, kamu yang menentukan",
    ],
    actions: [
      "Tulis di papan",
      "Biarkan semua membacanya",
      "Pindahkan ke jam 9:00",
      "Salin lagi",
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
      "Buku kedua langsung menyalin setiap perubahan di buku pertama. Kotak di atas bukit berisi backup dari tadi malam",
      "Ada yang menyobek halaman yang salah. Di database, artinya semua pesanan terhapus karena kesalahan",
      "Buku kedua ikut menyalin perubahan itu, karena semuanya disalin. Jadi sekarang pesanannya hilang di keduanya",
      "Backup tadi malam masih punya Ana dan Budi, jadi keduanya bisa dikembalikan. Siti memesan hari ini, setelah backup dibuat, jadi pesanannya hilang",
    ],
    actions: [
      "Sobek halaman yang salah",
      "Lihat buku kedua",
      "Kembalikan dari backup",
    ],
    alt: [
      "Dua buku terbuka bersebelahan, dua-duanya punya halaman berisi Ana, Budi, dan Siti. Sebuah kotak tertutup ada di atas bukit",
      "Halaman buku pertama tergeletak di tanah. Buku kedua masih punya halamannya",
      "Halaman buku kedua juga tergeletak di tanah",
      "Kotaknya terbuka. Di buku pertama ada halaman berisi Ana dan Budi, tanpa Siti",
    ],
  },
}

export const words = { en, id }
