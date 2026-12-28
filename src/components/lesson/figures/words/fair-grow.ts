// The words in the drawings of System design Intermediate. They load with the lessons
// that use them.
const en = {
  notebooks: {
    closed: "closed",
    captions: [
      "Budi tells the first clerk who he is. She writes it down, in her own notebook",
      "Next time he gets her colleague. She has never heard of him, so he starts all over",
      "Now they write it in one book that both can read. Their own notebooks are gone",
      "The second clerk looks him up. And it's fine that the first window is closed",
    ],
    actions: ["Go to the other window", "Share one book", "Try again"],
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
      "She takes an order and cooks it herself. Everybody else waits until that's done",
      "Now she hangs a slip on the line and helps the next one. A cook takes it from there",
      "In front it's quick, so nobody sees it. But slips come in faster than one cook can do",
      "The line only gets shorter with more cooks, or when it's quieter. The work was never gone",
    ],
    actions: ["Hang up a line", "Open for an hour", "Add two cooks"],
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
      "A worker reads slip 7 and takes 20 from Budi. She only has to cross it off",
      "Right then the power goes. The slip still hangs there, and nobody can see how far she got",
      "So another worker takes it, which is the safe thing to do. And Budi has paid 40",
      "The same moment, now with a list. Slip 7 is on it, so the second worker takes nothing and crosses it off",
    ],
    actions: ["Turn off the power", "Send the next one", "Do it with a list"],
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
      "Whoever takes a token may drive. The bowl holds three, and every 5 seconds a new one drops in",
      "Three friends come together, and all three can go. A short rush is fine",
      "The fourth gets a no. Right away, and with a time to come back",
      "Five seconds later there's a token, and he can go. However many come, no more get in than drop in",
    ],
    actions: ["Let them in", "Ask for one more", "Wait 5 seconds"],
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
      "Changes go into the main book, and the copy follows. For now both say the same",
      "She changes her name to Anita, and looks in the copy right away. It still says Ana",
      "A second later the copy has it too. Nothing was broken, she was only quick",
      "The same moment again, but now she looks in the main book. There it's always up to date",
    ],
    actions: ["Change the name", "Wait a second", "Or do it this way"],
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
      "The clerks read from the board, and the turtle has little to do",
      "Every ten minutes it's wiped, so nothing gets too old. Now it's empty for a moment",
      "All of them need the same thing at the same moment. The turtle gets the same question four times",
      "One goes, and the others wait for that one answer. The turtle gets one question",
      "It's back on the board, for all of them at once",
    ],
    actions: [
      "Wipe the board",
      "See what they do",
      "Send only one",
      "Write it down",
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
      "Budi memberi tahu petugas pertama siapa dia. Petugasnya mencatat, di buku catatannya sendiri",
      "Lain kali dia dilayani rekannya. Yang ini belum pernah mendengar namanya, jadi dia mulai dari awal lagi",
      "Sekarang dicatat di satu buku yang bisa dibaca dua-duanya. Buku catatan sendiri tidak ada lagi",
      "Petugas kedua mencari namanya di sana. Dan tidak apa-apa kalau jendela pertama tutup",
    ],
    actions: ["Pergi ke jendela lain", "Pakai satu buku", "Coba lagi"],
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
      "Dia menerima pesanan dan memasaknya sendiri. Semua yang lain menunggu sampai selesai",
      "Sekarang dia menggantung kertasnya di tali dan melayani orang berikutnya. Juru masak yang melanjutkan",
      "Di depan tetap cepat, jadi tidak ada yang melihatnya. Tapi kertasnya datang lebih cepat dari yang sanggup dikerjakan satu juru masak",
      "Talinya cuma berkurang kalau juru masaknya ditambah, atau kalau lebih sepi. Kerjanya tidak pernah hilang",
    ],
    actions: ["Pasang tali", "Buka selama satu jam", "Tambah dua juru masak"],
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
      "Seorang worker membaca kertas 7 dan mengambil 20 dari Budi. Tinggal mencoret kertasnya",
      "Tepat saat itu listrik mati. Kertasnya masih tergantung, dan tidak ada yang bisa melihat sudah sampai mana dia",
      "Jadi worker lain mengambilnya, dan itu memang cara yang aman. Budi jadi membayar 40",
      "Saat yang sama, sekarang dengan daftar. Kertas 7 ada di sana, jadi worker kedua tidak mengambil apa-apa dan mencoretnya",
    ],
    actions: ["Matikan listriknya", "Kirim yang berikutnya", "Pakai daftar"],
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
      "Yang mengambil koin boleh main. Mangkuknya muat tiga, dan tiap 5 detik jatuh satu yang baru",
      "Tiga teman datang bareng, dan ketiganya boleh masuk. Ramai sebentar tidak apa-apa",
      "Yang keempat ditolak. Saat itu juga, dan dengan waktu untuk kembali",
      "Lima detik kemudian ada koin, dan dia boleh masuk. Berapa pun yang datang, yang masuk tidak lebih dari yang jatuh",
    ],
    actions: ["Izinkan masuk", "Minta satu lagi", "Tunggu 5 detik"],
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
      "Perubahan masuk ke buku utama, dan salinannya menyusul. Sekarang isinya masih sama",
      "Dia mengganti namanya jadi Anita, dan langsung melihat di salinan. Di sana masih Ana",
      "Sedetik kemudian salinannya juga sudah berubah. Tidak ada yang rusak, dia cuma terlalu cepat",
      "Saat yang sama sekali lagi, tapi sekarang dia melihat di buku utama. Di sana selalu yang terbaru",
    ],
    actions: ["Ganti namanya", "Tunggu sedetik", "Atau begini caranya"],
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
      "Para petugas membaca dari papan, dan kura-kuranya santai",
      "Tiap sepuluh menit papannya dihapus, supaya isinya tidak terlalu lama. Sekarang kosong sebentar",
      "Semuanya butuh hal yang sama di saat yang sama. Kura-kuranya dapat pertanyaan yang sama empat kali",
      "Satu yang pergi, dan yang lain menunggu satu jawaban itu. Kura-kuranya dapat satu pertanyaan",
      "Isinya sudah ada di papan lagi, untuk mereka semua sekaligus",
    ],
    actions: [
      "Hapus papannya",
      "Lihat apa yang terjadi",
      "Kirim satu saja",
      "Tulis jawabannya",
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
