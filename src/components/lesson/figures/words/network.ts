// The words in the drawings of Machine learning Advanced.
const en = {
  fold: {
    captions: [
      "Two lamps are on and two are off. Can one straight rope keep them apart?",
      "Not like this. Wherever it lies, a lamp ends up on the wrong side",
      "Fold the cloth over the middle first. Now both dark lamps are at the top",
      "One straight rope is enough. That's what a layer is for",
    ],
    actions: ["Try a rope", "Fold it", "Try the rope again"],
    alt: [
      "A checkered cloth lies on the ground like a diamond. The lamps on the left and right corners are on, the ones at the top and bottom are off. The robot stands next to it",
      "A straight rope lies across the cloth. The lamp on the left is alone on one side, and the lit one on the right has a red cross",
      "The lower half of the cloth is folded up. The dark lamp from the bottom now stands next to the one at the top",
      "The rope lies across the folded cloth, with the two dark lamps above it and the two lit ones below it, and a check mark",
    ],
  },
  cogs: {
    captions: [
      "Three cogs that grip each other, with 36, 12 and 6 teeth",
      "The big one goes around once, the middle one 3 times, and the small one 6 times",
      "It works for a small turn too: a sixth of a turn at the start is a whole one at the end",
      "One cog doesn't grip anymore. However far you turn, nothing arrives",
    ],
    actions: ["Turn it once", "Turn it a little", "Lift out a cog"],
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
      "A 2 goes in. The first robot makes it 3 times as big, the second half as big. It should end at the flag, at 5",
      "The first one makes 6 of it, and the second makes 3. That's 2 too low",
      "Now a note walks back: 2 times the miss, so -4. At the second knob it meets the 6 that came in. That knob has to turn a lot",
      "Passing the × 0.5 makes the note a -2. At the first knob it meets the 2 that came in, so that one turns a little",
      "Both knobs have turned. The same 2 now ends at 4.5",
    ],
    actions: ["Send it through", "Walk back", "One step further", "Try again"],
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
      "Which of three mushrooms is this? The robot has one cake to share out over the three plates",
      "The better the fit, the bigger the slice. The button gets most of it",
      "Another mushroom, and the same cake is cut another way",
      "Now a shoe. There's no plate for shoes, so a mushroom gets the whole cake",
    ],
    actions: ["Cut the cake", "Show another one", "Show a shoe"],
    alt: [
      "The robot stands at a table with a round pink cake and a pale mushroom. In front are three plates, with a pale, a red and a yellow mushroom",
      "The cake is cut in three. Under the plates it says 67%, 24% and 9%",
      "A tall yellow mushroom is on the table. The plates say 1%, 4% and 95%",
      "A blue shoe is on the table, and the robot looks shocked. The plates say 0%, 100% and 0%",
    ],
  },
  carts: {
    captions: [
      "A mild day. The robot guesses 4 ice creams for the pink cart, and that's right",
      "A hot day. It guesses 8, and right again. It knows its weather",
      "Just as hot, but there's a second cart now. It still says 8, and the pink one sells 4",
      "It learned again from the last weeks. Now it's right, until the next thing changes",
    ],
    actions: ["A hot day", "Somebody else comes", "Learn again"],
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
      "Two people want a loan. They have just as much, but one lives on the hill and one across the river",
      "This is the bank's old book. The hill side mostly got a yes, and the river side mostly a no",
      "The robot learned from that book. So it gives the same answers as the bank did",
      "Cover up who lives where, and nothing changes. The bus everyone takes is still in the book, and it tells the side too",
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
      "Dua lampu menyala dan dua mati. Bisakah satu tali lurus memisahkannya?",
      "Tidak begini. Di mana pun talinya, selalu ada lampu di sisi yang salah",
      "Lipat dulu kainnya di tengah. Sekarang kedua lampu yang mati ada di atas",
      "Satu tali lurus sudah cukup. Itulah gunanya sebuah layer",
    ],
    actions: ["Coba satu tali", "Lipat", "Coba talinya lagi"],
    alt: [
      "Kain kotak-kotak terhampar di tanah seperti belah ketupat. Lampu di sudut kiri dan kanan menyala, yang di atas dan bawah mati. Robotnya berdiri di sebelahnya",
      "Tali lurus melintang di atas kain. Lampu kiri sendirian di satu sisi, dan lampu kanan yang menyala dapat silang merah",
      "Separuh kain bagian bawah terlipat ke atas. Lampu mati dari bawah sekarang berdiri di sebelah yang di atas",
      "Tali melintang di kain yang terlipat, dengan dua lampu mati di atasnya dan dua lampu menyala di bawahnya, dan sebuah centang",
    ],
  },
  cogs: {
    captions: [
      "Tiga roda gigi yang saling mengait, dengan 36, 12, dan 6 gigi",
      "Yang besar berputar sekali, yang tengah 3 kali, dan yang kecil 6 kali",
      "Untuk putaran kecil juga berlaku: seperenam putaran di awal jadi satu putaran penuh di akhir",
      "Satu roda tidak mengait lagi. Sejauh apa pun kamu memutar, tidak ada yang sampai",
    ],
    actions: ["Putar sekali", "Putar sedikit", "Angkat satu roda"],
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
      "Angka 2 masuk. Robot pertama membuatnya 3 kali lipat, yang kedua jadi separuhnya. Harusnya berakhir di bendera, di angka 5",
      "Robot pertama mengubahnya jadi 6, dan yang kedua jadi 3. Itu kurang 2",
      "Sekarang sebuah catatan jalan mundur: 2 kali selisihnya, jadi -4. Di kenop kedua dia bertemu angka 6 yang tadi masuk. Kenop itu harus banyak berputar",
      "Setelah melewati × 0.5, catatannya jadi -2. Di kenop pertama dia bertemu angka 2 yang tadi masuk, jadi kenop itu berputar sedikit",
      "Kedua kenop sudah berputar. Angka 2 yang sama sekarang berakhir di 4.5",
    ],
    actions: ["Kirim lewat", "Jalan mundur", "Selangkah lagi", "Coba lagi"],
    alt: [
      "Dua robot berdiri berjajar. Bola kuning bertuliskan 2 ada di depan yang pertama. Di ujungnya ada tiang dengan bendera merah di angka 5",
      "Bolanya melompati kedua robot. Angka 6 menggantung di atas robot pertama, dan angka 3 ada di tiang, di bawah bendera",
      "Catatan oranye bertuliskan -4 ada di belakang robot kedua. Kenopnya terlihat dari dekat dengan panah besar di sekelilingnya, dan sebuah kartu bertuliskan -4 × 6 = -24",
      "Catatannya sekarang di antara kedua robot dan bertuliskan -2. Kenop robot pertama cuma punya panah kecil, dan sebuah kartu bertuliskan -2 × 2 = -4",
      "Kedua robot senang. Bola di tiang bertuliskan 4.5, sedikit di bawah bendera",
    ],
  },
  cake: {
    captions: [
      "Ini jamur yang mana dari tiga jenis? Robotnya punya satu kue untuk dibagi ke tiga piring",
      "Makin cocok, makin besar irisannya. Jamur kancing dapat yang paling besar",
      "Jamurnya lain, dan kue yang sama dipotong dengan cara lain",
      "Sekarang sepatu. Tidak ada piring untuk sepatu, jadi satu jamur dapat seluruh kuenya",
    ],
    actions: ["Potong kuenya", "Tunjukkan yang lain", "Tunjukkan sepatu"],
    alt: [
      "Robot berdiri di meja dengan kue bundar merah muda dan jamur pucat. Di depannya ada tiga piring, dengan jamur pucat, merah, dan kuning",
      "Kuenya terpotong tiga. Di bawah piring tertulis 67%, 24%, dan 9%",
      "Jamur kuning yang tinggi ada di meja. Di piring tertulis 1%, 4%, dan 95%",
      "Sepatu biru ada di meja, dan robotnya kaget. Di piring tertulis 0%, 100%, dan 0%",
    ],
  },
  carts: {
    captions: [
      "Hari yang adem. Robotnya menebak 4 es krim untuk gerobak merah muda, dan itu benar",
      "Hari yang panas. Dia menebak 8, dan benar lagi. Dia paham soal cuaca",
      "Sama panasnya, tapi sekarang ada gerobak kedua. Dia tetap bilang 8, padahal gerobak merah muda cuma menjual 4",
      "Dia belajar lagi dari minggu-minggu terakhir. Sekarang dia benar, sampai ada lagi yang berubah",
    ],
    actions: ["Hari yang panas", "Ada yang datang", "Belajar lagi"],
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
      "Dua orang mau meminjam uang. Keduanya punya sama banyak, tapi satu tinggal di bukit dan satu di seberang sungai",
      "Ini buku lama bank itu. Sisi bukit kebanyakan dijawab ya, dan sisi sungai kebanyakan ditolak",
      "Robotnya belajar dari buku itu. Jadi jawabannya sama seperti jawaban bank dulu",
      "Tutupi siapa tinggal di mana, dan tidak ada yang berubah. Bus yang dinaiki tiap orang masih ada di buku, dan itu juga membocorkan sisinya",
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
