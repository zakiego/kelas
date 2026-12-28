// The words in the drawings of System design Intermediate. They load with the lessons
// that use them.
const en = {
  notebooks: {
    closed: "closed",
    captions: [
      "Budi logs in at the first server. The clerk writes his name in her own notebook, which is that server's memory",
      "His next request goes to the second server. That clerk's notebook doesn't have his name, so he has to log in again",
      "Now logins are kept in one big book that both clerks can read, like a shared database",
      "The second server finds Budi in the shared book. He doesn't have to log in again, even though the first server is closed",
    ],
    actions: [
      "Send the next request",
      "Share one big book",
      "Close the first server",
    ],
    alt: [
      "Two windows with a penguin each. Budi stands at the left one, and the notebook there says Budi. The notebook at the right window has a question mark",
      "Budi stands at the right window with a question mark over his head, and looks sad",
      "Between the windows stands a big book that says Budi",
      "The left window is shut. Budi stands at the right one and is happy, and an arrow goes from there to the big book",
    ],
  },
  "slips-line": {
    signs: [
      "She cooks, they wait",
      "Hang it up, next one",
      "One cook, six slips",
      "Three cooks, two slips",
    ],
    captions: [
      "Without a queue, the clerk takes an order and cooks it herself. The next visitors wait until she's done",
      "Now she writes the order on a slip, hangs it on the line, and helps the next visitor. A cook takes the slip and does the work",
      "The visitors are still helped quickly, so they don't notice. But slips come in faster than one cook can work, so the queue grows",
      "With three cooks the queue gets shorter. So with more workers, more jobs get done in the same time",
    ],
    actions: ["Use a queue", "Stay open for an hour", "Add two cooks"],
    alt: [
      "A sweating penguin stands at a stove, away from the window. Three sad rabbits wait in line",
      "The penguin is at the window, with one slip on the line behind it. A second penguin with a cook's hat stands under it. The rabbits are happy",
      "Six slips hang on the line, and the one cook is sweating. The rabbits don't notice",
      "Three cooks stand under the line, with two slips left",
    ],
  },
  "slip-twice": {
    slip: "slip 7",
    done: "Done",
    signs: [
      "She takes 20",
      "Then it goes dark",
      "Another one takes 20 too",
      "Same moment, with a list",
    ],
    captions: [
      "A worker takes slip 7 and charges Budi 20. After that she still has to tell the queue that the job is done",
      "The power goes out before she can do that. The slip still hangs on the line, so the queue thinks the job isn't done",
      "Another worker takes the same slip and charges Budi 20 again. Now he has paid 40",
      "The same moment again, but now there's a list of finished jobs. Slip 7 is on it, so the second worker charges nothing",
    ],
    actions: [
      "Turn off the power",
      "Send another worker",
      "Do it again with a list",
    ],
    alt: [
      "A penguin with a cook's hat next to a slip that says slip 7, Budi 20. An arrow goes from Budi to a jar with one coin, 20. He's happy",
      "It's dark. The slip still hangs on the line",
      "Another penguin is there. The jar has two coins, 40, in red, and Budi is sad",
      "On the wall hangs a list that says done, slip 7, with a check mark. The slip is crossed out, the jar has one coin, 20, and Budi is happy",
    ],
  },
  tokens: {
    back: "in 5 seconds",
    signs: [
      "Three tokens in the bowl",
      "Three go in at once",
      "The bowl is empty",
      "One drops in, one more goes",
    ],
    captions: [
      "The bowl is the token bucket. It holds 3 tokens, and every 5 seconds a new one drops in. A rabbit needs a token to ride",
      "Three rabbits come at once and take a token each. The bowl was full, so a short rush is no problem",
      "The fourth rabbit is refused right away, because the bowl is empty. The sign says when to come back",
      "After 5 seconds a new token drops in, and the fourth rabbit can go. However many come, in the long run it's one every 5 seconds",
    ],
    actions: ["Let three in", "Let a fourth one try", "Wait 5 seconds"],
    alt: [
      "Four rabbits in line at a bowl with three tokens. Next to it are four empty bumper cars",
      "Three rabbits sit in a bumper car. The bowl is empty, and one rabbit is left",
      "The fourth rabbit looks sad, with a sign that says in 5 seconds. A token hangs above the bowl",
      "The fourth rabbit sits in a car too, and the bowl is empty again",
    ],
  },
  behind: {
    main: "The main book",
    copy: "A copy",
    signs: [
      "Both say Ana",
      "Now she's Anita, and looks",
      "A second later",
      "Same moment, main book",
    ],
    captions: [
      "Every change goes to the main database first, and then to the copy. Now both have the name Ana",
      "Ana changes her name to Anita, and the next page reads from the copy. The change isn't there yet, so she sees her old name",
      "A second later the copy has the new name too. So the change was saved, she only looked too early",
      "The same moment again, but now her page reads from the main database. That one always has her latest change",
    ],
    actions: ["Change the name", "Wait a second", "Read from the main one"],
    alt: [
      "Two books. Both say Ana, and an arrow goes from the main one to the copy",
      "The main book says Anita, the copy still Ana. Between them is a clock. The rabbit looks in the copy and is sad",
      "Both books say Anita, and the rabbit is happy",
      "The copy still says Ana. The rabbit looks in the main book, that says Anita, and is happy",
    ],
  },
  wiped: {
    show: "Magic",
    signs: [
      "Everybody reads the board",
      "The board is wiped",
      "All four go and ask",
      "Same moment, only one goes",
      "And everybody reads it",
    ],
    captions: [
      "All four clerks read the answer from the board, which is the cache. The turtle, the database, has little to do",
      "After some time the cache throws its copy away, so the answer doesn't get too old. Now the board is empty",
      "All four need the answer at the same moment, so the database gets the same question four times. That's a cache stampede",
      "Now only one clerk asks, and the other three wait for that answer. The database gets one question",
      "The answer is on the board again, and everybody can read it",
    ],
    actions: [
      "Empty the cache",
      "Let everybody ask",
      "Let only one ask",
      "Save the answer",
    ],
    alt: [
      "Four happy penguins next to a board that says magic 9:00. The turtle sits at the big book",
      "The board is empty",
      "All four penguins stand in line at the turtle, each with a question mark. The turtle is sweating",
      "One penguin with a question mark is at the turtle. The other three wait at the empty board",
      "One penguin has written magic 9:00 on the board again, and all four are happy",
    ],
  },
}

const id: typeof en = {
  notebooks: {
    closed: "tutup",
    captions: [
      "Budi login di server pertama. Petugasnya menulis nama Budi di buku catatannya sendiri, yaitu memori server itu",
      "Request berikutnya masuk ke server kedua. Di buku catatan petugas itu tidak ada nama Budi, jadi dia harus login lagi",
      "Sekarang login disimpan di satu buku besar yang bisa dibaca kedua petugas, seperti database bersama",
      "Server kedua menemukan nama Budi di buku bersama. Dia tidak perlu login lagi, walau server pertama tutup",
    ],
    actions: [
      "Kirim request berikutnya",
      "Pakai buku besar bersama",
      "Tutup server pertama",
    ],
    alt: [
      "Dua jendela dengan masing-masing satu pinguin. Budi berdiri di yang kiri, dan buku catatan di sana bertuliskan Budi. Buku catatan di jendela kanan bertanda tanya",
      "Budi berdiri di jendela kanan dengan tanda tanya di atas kepalanya, dan kelihatan sedih",
      "Di antara kedua jendela berdiri buku besar bertuliskan Budi",
      "Jendela kiri tertutup. Budi berdiri di jendela kanan dan senang, dan ada panah dari sana ke buku besar",
    ],
  },
  "slips-line": {
    signs: [
      "Dia memasak, mereka menunggu",
      "Gantung, lalu berikutnya",
      "Satu juru masak, enam kertas",
      "Tiga juru masak, dua kertas",
    ],
    captions: [
      "Tanpa queue, petugas menerima pesanan dan memasaknya sendiri. Pengunjung berikutnya menunggu sampai selesai",
      "Sekarang petugas menulis pesanannya di kertas, menggantungnya di tali, lalu melayani pengunjung berikutnya. Juru masak mengambil kertasnya dan mengerjakannya",
      "Pengunjung tetap cepat dilayani, jadi mereka tidak sadar. Tapi kertasnya masuk lebih cepat dari kerja satu juru masak, jadi queue-nya memanjang",
      "Dengan tiga juru masak, queue-nya memendek. Jadi kalau worker-nya lebih banyak, tugas yang selesai dalam waktu yang sama juga lebih banyak",
    ],
    actions: ["Pakai queue", "Buka selama satu jam", "Tambah dua juru masak"],
    alt: [
      "Pinguin yang berkeringat berdiri di depan kompor, jauh dari jendela. Tiga kelinci yang sedih mengantre",
      "Pinguinnya ada di jendela, dengan satu kertas di tali di belakangnya. Pinguin kedua dengan topi juru masak berdiri di bawahnya. Kelincinya senang",
      "Enam kertas tergantung di tali, dan satu-satunya juru masak berkeringat. Kelincinya tidak menyadarinya",
      "Tiga juru masak berdiri di bawah tali, dan tinggal dua kertas",
    ],
  },
  "slip-twice": {
    slip: "kertas 7",
    done: "Selesai",
    signs: [
      "Dia mengambil 20",
      "Lalu gelap",
      "Yang lain ikut ambil 20",
      "Saat yang sama, pakai daftar",
    ],
    captions: [
      "Seorang worker mengambil kertas 7 dan menagih Budi 20. Setelah itu dia masih harus memberi tahu queue kalau tugasnya selesai",
      "Listriknya mati sebelum dia sempat melakukannya. Kertasnya masih tergantung di tali, jadi queue mengira tugasnya belum selesai",
      "Worker lain mengambil kertas yang sama dan menagih Budi 20 lagi. Sekarang dia sudah membayar 40",
      "Saat yang sama lagi, tapi sekarang ada daftar tugas yang selesai. Kertas 7 ada di situ, jadi worker kedua tidak menagih apa-apa",
    ],
    actions: ["Matikan listriknya", "Kirim worker lain", "Ulang dengan daftar"],
    alt: [
      "Pinguin bertopi juru masak di sebelah kertas bertuliskan kertas 7, Budi 20. Ada panah dari Budi ke toples berisi satu koin, 20. Dia senang",
      "Gelap. Kertasnya masih tergantung di tali",
      "Pinguin lain ada di sana. Toplesnya berisi dua koin, 40, berwarna merah, dan Budi sedih",
      "Di dinding tergantung daftar bertuliskan selesai, kertas 7, dengan tanda centang. Kertasnya dicoret, toplesnya berisi satu koin, 20, dan Budi senang",
    ],
  },
  tokens: {
    back: "5 detik lagi",
    signs: [
      "Tiga koin di mangkuk",
      "Tiga masuk sekaligus",
      "Mangkuknya kosong",
      "Jatuh satu, masuk satu lagi",
    ],
    captions: [
      "Mangkuknya adalah token bucket. Muatnya 3 koin, dan setiap 5 detik jatuh satu koin baru. Kelinci butuh satu koin untuk main",
      "Tiga kelinci datang sekaligus dan masing-masing mengambil satu koin. Mangkuknya tadi penuh, jadi ramai sebentar tidak masalah",
      "Kelinci keempat langsung ditolak, karena mangkuknya kosong. Papannya memberi tahu kapan dia bisa kembali",
      "Setelah 5 detik jatuh satu koin baru, dan kelinci keempat boleh masuk. Berapa pun yang datang, dalam jangka panjang satu setiap 5 detik",
    ],
    actions: [
      "Izinkan tiga masuk",
      "Biarkan yang keempat mencoba",
      "Tunggu 5 detik",
    ],
    alt: [
      "Empat kelinci mengantre di depan mangkuk berisi tiga koin. Di sebelahnya ada empat mobil bom-bom car yang kosong",
      "Tiga kelinci duduk di mobilnya. Mangkuknya kosong, dan tersisa satu kelinci",
      "Kelinci keempat kelihatan sedih, dengan papan bertuliskan 5 detik lagi. Ada koin menggantung di atas mangkuk",
      "Kelinci keempat juga duduk di mobil, dan mangkuknya kosong lagi",
    ],
  },
  behind: {
    main: "Buku utama",
    copy: "Salinan",
    signs: [
      "Dua-duanya bilang Ana",
      "Jadi Anita, dan langsung dilihat",
      "Sedetik kemudian",
      "Saat yang sama, buku utama",
    ],
    captions: [
      "Setiap perubahan masuk ke database utama dulu, lalu ke salinannya. Sekarang di keduanya namanya Ana",
      "Ana mengganti namanya jadi Anita, dan halaman berikutnya membaca dari salinan. Perubahannya belum sampai di situ, jadi dia melihat nama lamanya",
      "Sedetik kemudian salinannya juga sudah berisi nama baru. Jadi perubahannya tersimpan, dia cuma melihatnya terlalu cepat",
      "Saat yang sama lagi, tapi sekarang halamannya membaca dari database utama. Di situ perubahan terbarunya selalu ada",
    ],
    actions: ["Ganti namanya", "Tunggu sedetik", "Baca dari yang utama"],
    alt: [
      "Dua buku. Dua-duanya bertuliskan Ana, dan ada panah dari yang utama ke salinannya",
      "Buku utama bertuliskan Anita, salinannya masih Ana. Di antaranya ada jam. Kelincinya melihat ke salinan dan sedih",
      "Kedua buku bertuliskan Anita, dan kelincinya senang",
      "Salinannya masih bertuliskan Ana. Kelincinya melihat ke buku utama, yang bertuliskan Anita, dan senang",
    ],
  },
  wiped: {
    show: "Sulap",
    signs: [
      "Semua membaca papannya",
      "Papannya dihapus",
      "Keempatnya pergi bertanya",
      "Saat yang sama, cuma satu",
      "Dan semua membacanya",
    ],
    captions: [
      "Keempat petugas membaca jawabannya di papan, yaitu cache-nya. Kura-kuranya, yaitu database, hampir tidak ada kerjaan",
      "Setelah beberapa waktu cache membuang salinannya, supaya jawabannya tidak terlalu lama. Sekarang papannya kosong",
      "Keempatnya butuh jawabannya di saat yang sama, jadi database dapat pertanyaan yang sama empat kali. Itu cache stampede",
      "Sekarang cuma satu petugas yang bertanya, dan tiga yang lain menunggu jawaban itu. Database dapat satu pertanyaan",
      "Jawabannya sudah ada di papan lagi, dan semua bisa membacanya",
    ],
    actions: [
      "Kosongkan cache-nya",
      "Biarkan semua bertanya",
      "Biarkan satu bertanya",
      "Simpan jawabannya",
    ],
    alt: [
      "Empat pinguin yang senang di sebelah papan bertuliskan sulap 9:00. Kura-kuranya duduk di dekat buku besar",
      "Papannya kosong",
      "Keempat pinguin mengantre di depan kura-kura, masing-masing dengan tanda tanya. Kura-kuranya berkeringat",
      "Satu pinguin dengan tanda tanya ada di depan kura-kura. Tiga yang lain menunggu di dekat papan yang kosong",
      "Satu pinguin sudah menulis sulap 9:00 lagi di papan, dan keempatnya senang",
    ],
  },
}

export const words = { en, id }
