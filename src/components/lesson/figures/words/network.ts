// The words in the drawings of Machine learning Advanced.
const en = {
  fold: {
    captions: [
      "The lamp is on in two of the four rows, and off in the other two. The question is if one straight rope can separate them",
      "A lit lamp is on the wrong side of this rope. However you lay a straight rope, at least one lamp is always wrong",
      "Now the cloth is folded over the middle, and both dark lamps are at the top. This is what the hidden layer does",
      "Now one straight rope separates the lit lamps from the dark ones. That's the work of the last neuron",
    ],
    actions: ["Try a rope", "Fold the cloth", "Try the rope again"],
    alt: [
      "A checkered cloth lies on the ground like a diamond. The lamps on the left and right corners are on, the ones at the top and bottom are off. The robot stands next to it",
      "A straight rope lies across the cloth. The lamp on the left is alone on one side, and the lit one on the right has a red cross",
      "The lower half of the cloth is folded up. The dark lamp from the bottom now stands next to the one at the top",
      "The rope lies across the folded cloth, with the two dark lamps above it and the two lit ones below it, and a check mark",
    ],
  },
  cogs: {
    captions: [
      "Three cogs that turn each other, with 36, 12 and 6 teeth",
      "When the big cog turns once, the middle one turns 3 times, and the small one 3 × 2 = 6 times",
      "With a small turn it's the same. 1/6 of a turn of the big cog gives 1/6 × 6 = 1 turn of the small one",
      "The middle cog is lifted out, so its factor is 0. However far you turn the big cog, the small one doesn't move",
    ],
    actions: [
      "Turn the big cog once",
      "Turn it a little",
      "Lift out the middle cog",
    ],
    alt: [
      "A big, a middle and a small cog next to each other on a wooden board, each with a red mark. The robot stands next to them",
      "The tags at the cogs say 1, 3 and 6, and a card says 1 × 3 × 2 = 6",
      "The tags say 1/6, 1/2 and 1",
      "The middle cog is lifted out. The tags say 1, 0 and 0, and a card says 1 × 0 × 2 = 0",
    ],
    sums: ["1 × 3 × 2 = 6", "1/6 × 3 × 2 = 1", "1 × 0 × 2 = 0"],
  },
  blame: {
    captions: [
      "A 2 goes in. The first robot multiplies it by 3, and the second by 0.5. The result should be 5, where the flag is",
      "The forward pass: 2 × 3 = 6, and 6 × 0.5 = 3. The guess is 3, and that's 2 too low",
      "The backward pass starts with 2 × -2 = -4, the slope of the loss. A 6 went into the second robot, so the slope for its weight is -4 × 6 = -24",
      "Going back past × 0.5 turns the -4 into -2. A 2 went into the first robot, so the slope for its weight is -2 × 2 = -4",
      "Both weights moved against their slope, the second one the most. The same 2 now gives 4.5, much closer to 5",
    ],
    actions: [
      "Send the 2 through",
      "Go back to the second robot",
      "Go back to the first robot",
      "Move the weights and try again",
    ],
    alt: [
      "Two robots stand in a row. A yellow ball with a 2 lies in front of the first. At the end stands a post with a red flag at 5",
      "The ball jumped over both robots. A 6 hangs above the first one, and a 3 at the post, below the flag",
      "An orange note with -4 stands behind the second robot. Its knob is shown from close by, with a big arrow around it, and a card says -4 × 6 = -24",
      "The note is between the robots now and says -2. The first robot's knob has only a small arrow, and a card says -2 × 2 = -4",
      "Both robots are happy. The ball at the post says 4.5, just under the flag",
    ],
  },
  cake: {
    captions: [
      "The robot has to say which of three kinds of mushroom this is. It has one cake to share out over the three plates",
      "The highest score gets the biggest slice. The button gets a chance of 67%, and the others get 24% and 9%",
      "Another mushroom gives other scores, so the cake is cut in another way. Now the trumpet gets 95%",
      "This is a shoe, but there are only plates for mushrooms. The cake always has to be shared out, and here the parasol gets all of it",
    ],
    actions: ["Cut the cake", "Show another mushroom", "Show a shoe"],
    alt: [
      "The robot stands at a table with a round pink cake and a pale mushroom. In front are three plates, with a pale, a red and a yellow mushroom",
      "The cake is cut in three. Under the plates it says 67%, 24% and 9%",
      "A tall yellow mushroom is on the table. The plates say 1%, 4% and 95%",
      "A blue shoe is on the table, and the robot looks shocked. The plates say 0%, 100% and 0%",
    ],
  },
  carts: {
    captions: [
      "On a mild day, the robot guesses that the pink cart sells 4 ice creams. It does, so the guess is right",
      "On a hot day, the robot guesses 8, and that's right too. It learned that people buy more when it's hot",
      "It's just as hot, but now there's a second cart. The robot still guesses 8, and the pink cart sells only 4",
      "The robot was trained again with data from the last weeks. Now it guesses 4 for a day like this, and that's right",
    ],
    actions: [
      "Make it a hot day",
      "Add a second cart",
      "Train the robot again",
    ],
    alt: [
      "A square with a pink ice cream cart and four people in line. The sun is small. A card says guess 4, sold 4",
      "The sun is bigger, the thermometer is high, and eight people are in line. The card says guess 8, sold 8",
      "A blue cart stands on the other side, and half of the people are in line there. The robot looks shocked. The card says guess 8, sold 4",
      "The same two carts and lines. The robot's knob has turned. The card says guess 4, sold 4",
    ],
    guess: "Guess",
    sold: "Sold",
  },
  books: {
    captions: [
      "Two people want a loan. They have the same amount of money, but one lives on the hill side and one on the river side",
      "This is the bank's old book. People from the hill side mostly got a yes, and people from the river side mostly got a no",
      "The robot learned from that book, so it decides like the bank did. The person from the hill side gets a yes, the other one a no",
      "Now the side is covered up, but the answers stay the same. The book still has everyone's bus line, and that shows the side too",
    ],
    actions: ["Open the old book", "Let the robot decide", "Cover up the side"],
    alt: [
      "A hill with houses on the left, a river, and houses on the right. A person stands on each side. They look the same and have three coins each",
      "The robot has an open book. The page with the hill has three check marks and a cross, and the page with the river three crosses and a check mark. Every line has a bus number, low ones on the hill page and high ones on the river page",
      "The person on the hill side has a green check mark, and the one on the river side a red cross. Their coins are still the same",
      "A black strip covers the hill and the river in the book. Both people hold a bus ticket, with a 2 and a 7. The check mark and the cross are the same as before",
    ],
  },
}

const id: typeof en = {
  fold: {
    captions: [
      "Lampunya menyala di dua dari empat baris, dan mati di dua lainnya. Pertanyaannya, bisakah satu tali lurus memisahkannya",
      "Ada lampu menyala di sisi yang salah dari tali ini. Bagaimanapun tali lurusnya ditaruh, selalu ada paling sedikit satu lampu yang salah",
      "Sekarang kainnya dilipat di tengah, dan kedua lampu yang mati ada di atas. Inilah yang dilakukan hidden layer",
      "Sekarang satu tali lurus memisahkan lampu yang menyala dari yang mati. Itulah kerja neuron terakhir",
    ],
    actions: ["Coba satu tali", "Lipat kainnya", "Coba talinya lagi"],
    alt: [
      "Kain kotak-kotak terhampar di tanah seperti belah ketupat. Lampu di sudut kiri dan kanan menyala, yang di atas dan bawah mati. Robotnya berdiri di sebelahnya",
      "Tali lurus melintang di atas kain. Lampu kiri sendirian di satu sisi, dan lampu kanan yang menyala dapat silang merah",
      "Separuh kain bagian bawah terlipat ke atas. Lampu mati dari bawah sekarang berdiri di sebelah yang di atas",
      "Tali melintang di kain yang terlipat, dengan dua lampu mati di atasnya dan dua lampu menyala di bawahnya, dan sebuah centang",
    ],
  },
  cogs: {
    captions: [
      "Tiga roda gigi yang saling memutar, dengan 36, 12, dan 6 gigi",
      "Kalau roda besar berputar sekali, roda tengah berputar 3 kali, dan roda kecil 3 × 2 = 6 kali",
      "Untuk putaran kecil juga sama. 1/6 putaran roda besar menghasilkan 1/6 × 6 = 1 putaran roda kecil",
      "Roda tengah diangkat, jadi kelipatannya 0. Sejauh apa pun roda besar diputar, roda kecil tidak bergerak",
    ],
    actions: ["Putar roda besar sekali", "Putar sedikit", "Angkat roda tengah"],
    alt: [
      "Roda gigi besar, sedang, dan kecil berjajar di papan kayu, masing-masing dengan tanda merah. Robotnya berdiri di sebelahnya",
      "Label di roda-rodanya bertuliskan 1, 3, dan 6, dan sebuah kartu bertuliskan 1 × 3 × 2 = 6",
      "Labelnya bertuliskan 1/6, 1/2, dan 1",
      "Roda yang tengah terangkat. Labelnya bertuliskan 1, 0, dan 0, dan sebuah kartu bertuliskan 1 × 0 × 2 = 0",
    ],
    sums: ["1 × 3 × 2 = 6", "1/6 × 3 × 2 = 1", "1 × 0 × 2 = 0"],
  },
  blame: {
    captions: [
      "Angka 2 masuk. Robot pertama mengalikannya dengan 3, dan yang kedua dengan 0,5. Hasilnya seharusnya 5, di tempat bendera",
      "Forward pass-nya: 2 × 3 = 6, dan 6 × 0,5 = 3. Tebakannya 3, dan itu kurang 2",
      "Backward pass mulai dari 2 × -2 = -4, kemiringan loss-nya. Ke robot kedua masuk angka 6, jadi kemiringan untuk weight-nya -4 × 6 = -24",
      "Setelah mundur melewati × 0,5, angka -4 jadi -2. Ke robot pertama masuk angka 2, jadi kemiringan untuk weight-nya -2 × 2 = -4",
      "Kedua weight bergerak berlawanan dengan kemiringannya, yang kedua paling jauh. Angka 2 yang sama sekarang jadi 4,5, jauh lebih dekat ke 5",
    ],
    actions: [
      "Masukkan angka 2",
      "Mundur ke robot kedua",
      "Mundur ke robot pertama",
      "Geser weight-nya, lalu coba lagi",
    ],
    alt: [
      "Dua robot berdiri berjajar. Bola kuning bertuliskan 2 ada di depan yang pertama. Di ujungnya ada tiang dengan bendera merah di angka 5",
      "Bolanya melompati kedua robot. Angka 6 menggantung di atas robot pertama, dan angka 3 ada di tiang, di bawah bendera",
      "Catatan oranye bertuliskan -4 ada di belakang robot kedua. Kenopnya terlihat dari dekat dengan panah besar di sekelilingnya, dan sebuah kartu bertuliskan -4 × 6 = -24",
      "Catatannya sekarang di antara kedua robot dan bertuliskan -2. Kenop robot pertama cuma punya panah kecil, dan sebuah kartu bertuliskan -2 × 2 = -4",
      "Kedua robot senang. Bola di tiang bertuliskan 4,5, sedikit di bawah bendera",
    ],
  },
  cake: {
    captions: [
      "Robot harus bilang ini jenis jamur yang mana dari tiga jenis. Dia punya satu kue untuk dibagi ke tiga piring",
      "Skor tertinggi dapat irisan terbesar. Peluang jamur kancing 67%, dan yang lain 24% dan 9%",
      "Jamur yang lain memberi skor yang lain, jadi kuenya dipotong dengan cara lain. Sekarang jamur terompet dapat 95%",
      "Ini sepatu, padahal piringnya cuma untuk jamur. Kuenya selalu harus dibagi habis, dan di sini jamur payung dapat semuanya",
    ],
    actions: ["Potong kuenya", "Tunjukkan jamur lain", "Tunjukkan sepatu"],
    alt: [
      "Robot berdiri di meja dengan kue bundar merah muda dan jamur pucat. Di depannya ada tiga piring, dengan jamur pucat, merah, dan kuning",
      "Kuenya terpotong tiga. Di bawah piring tertulis 67%, 24%, dan 9%",
      "Jamur kuning yang tinggi ada di meja. Di piring tertulis 1%, 4%, dan 95%",
      "Sepatu biru ada di meja, dan robotnya kaget. Di piring tertulis 0%, 100%, dan 0%",
    ],
  },
  carts: {
    captions: [
      "Di hari yang adem, robot menebak gerobak merah muda menjual 4 es krim. Yang terjual memang 4, jadi tebakannya benar",
      "Di hari yang panas, robot menebak 8, dan itu juga benar. Dia sudah belajar bahwa orang membeli lebih banyak kalau panas",
      "Panasnya sama, tapi sekarang ada gerobak kedua. Robot masih menebak 8, padahal gerobak merah muda cuma menjual 4",
      "Robot dilatih lagi dengan data dari minggu-minggu terakhir. Sekarang dia menebak 4 untuk hari seperti ini, dan itu benar",
    ],
    actions: [
      "Jadikan hari panas",
      "Tambah gerobak kedua",
      "Latih robotnya lagi",
    ],
    alt: [
      "Lapangan dengan gerobak es krim merah muda dan antrean empat orang. Mataharinya kecil. Sebuah kartu bertuliskan tebakan 4, terjual 4",
      "Mataharinya lebih besar, termometernya tinggi, dan delapan orang mengantre. Kartunya bertuliskan tebakan 8, terjual 8",
      "Gerobak biru berdiri di sisi lain, dan separuh orang mengantre di sana. Robotnya kaget. Kartunya bertuliskan tebakan 8, terjual 4",
      "Dua gerobak dan antrean yang sama. Kenop robotnya sudah berputar. Kartunya bertuliskan tebakan 4, terjual 4",
    ],
    guess: "Tebakan",
    sold: "Terjual",
  },
  books: {
    captions: [
      "Dua orang mau meminjam uang. Uang mereka sama banyak, tapi satu tinggal di sisi bukit dan satu di sisi sungai",
      "Ini buku lama bank itu. Orang dari sisi bukit kebanyakan dapat ya, dan orang dari sisi sungai kebanyakan ditolak",
      "Robot belajar dari buku itu, jadi keputusannya seperti bank dulu. Orang dari sisi bukit dapat ya, dan yang satunya ditolak",
      "Sekarang sisinya ditutupi, tapi jawabannya tetap sama. Di buku masih ada jalur bus setiap orang, dan dari situ sisinya juga ketahuan",
    ],
    actions: [
      "Buka buku lamanya",
      "Biarkan robot memutuskan",
      "Tutupi sisinya",
    ],
    alt: [
      "Bukit dengan rumah di kiri, sungai, dan rumah di kanan. Satu orang berdiri di tiap sisi. Mereka kelihatan sama dan masing-masing punya tiga koin",
      "Robotnya memegang buku yang terbuka. Halaman bergambar bukit berisi tiga centang dan satu silang, dan halaman bergambar sungai tiga silang dan satu centang. Tiap baris punya nomor bus, yang kecil di halaman bukit dan yang besar di halaman sungai",
      "Orang di sisi bukit dapat centang hijau, dan yang di sisi sungai silang merah. Koin mereka masih sama",
      "Pita hitam menutupi gambar bukit dan sungai di buku. Kedua orang memegang tiket bus, bernomor 2 dan 7. Centang dan silangnya sama seperti tadi",
    ],
  },
}

export const words = { en, id }
