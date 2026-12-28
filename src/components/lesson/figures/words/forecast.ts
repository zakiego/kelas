// The words in the drawings of Machine learning Intermediate.
const en = {
  windows: {
    captions: [
      "A hundred people live here. One of them is ill, behind the red window",
      "The robot says healthy to everyone, without looking at anybody",
      "It's right about 99 of the 100 people, so its accuracy is 99%",
      "But it also said healthy to the one person who's ill. Of the sick people, it found 0 of 1",
    ],
    actions: ["Let the robot guess", "Show its accuracy", "Show who's ill"],
    alt: [
      "A block of flats at night with a hundred windows and somebody in each. One window is red. The robot stands next to it",
      "Every window has a green check mark now, the red one too",
      "The robot is happy and says 99%",
      "A yellow ring is around the red window, which still has its check mark. The robot looks shocked and shows a sick person with 0 of 1",
    ],
  },
  mushrooms: {
    captions: [
      "You can eat the brown mushrooms, and the red ones with dots are poisonous. There are 6 good ones in this forest",
      "The robot picks 4 mushrooms, and 3 of them are good. So its precision is 3 / 4",
      "The other 3 good ones are still in the forest. It found 3 of the 6, so its recall is 3 / 6",
      "Now the robot picks all 10. It has every good one, so recall is 6 / 6. But 4 are poisonous, so precision is 6 / 10",
    ],
    actions: ["Pick some", "Look at the forest", "Pick everything"],
    alt: [
      "A forest in the evening with six brown mushrooms and four red ones with white dots. The robot stands next to an empty basket",
      "Three brown mushrooms and a red one are in the basket. A card with a basket says 3 / 4, and a card with a tree says 3 / 6",
      "Yellow rings are around the three brown mushrooms that are still in the forest",
      "The forest is empty and all ten mushrooms are in the basket. The basket card says 6 / 10, and the tree card says 6 / 6",
    ],
  },
  envelope: {
    captions: [
      "The data has ten people, and they've been shuffled",
      "Six people go in the training set and two in the validation set. The last two are the test set, in the envelope",
      "The robot trained three models on the first six people. Now it tries each of them on the validation set",
      "The middle model does best on the validation set, so that's the one it chooses",
      "There's nothing left to choose, so the envelope is opened, once. The test set shows how good the chosen model is for new people",
    ],
    actions: [
      "Split them",
      "Try three models",
      "Choose one",
      "Open the envelope",
    ],
    alt: [
      "A table with a deck of ten cards, each with a person on it. The robot stands behind it",
      "Six cards lie in the first pile and two in the second. An envelope with a red seal lies next to them",
      "The robot is at the second pile, with three knobs in front of it. The envelope is still sealed",
      "The middle knob is bigger and has a check mark",
      "The envelope is open and its two cards are out. The robot stands next to it and is happy",
    ],
  },
  neighbors: {
    captions: [
      "People in blue bought an electric bike, and people in orange didn't. The closer two people stand, the more similar they are",
      "This person is new, and nobody knows yet if they'll buy one",
      "The robot uses k = 3, so the ring grows until three people are in it. The others don't count",
      "2 of those 3 bought a bike. So the chance that the new person buys one is 2 / 3",
    ],
    actions: ["Add a new person", "Find the 3 nearest", "Work out the chance"],
    alt: [
      "Nine people stand on a hill, some in blue with a bike next to them and some in orange without one",
      "A bigger person with a question mark stands between them",
      "A ring around the new person holds three others, with a line to each. The rest is faded",
      "The robot says 2 / 3, and a dashed bike stands next to the new person",
    ],
  },
  byHeart: {
    captions: [
      "Each sheep is an example. White ones belong on the left and dark ones on the right, but two stand on the wrong side",
      "This fence makes a loop around each of those two sheep. So it's right about all 12",
      "Six new sheep come in. Around the loops the fence gets normal sheep wrong, so it's right about only 2 of 6",
      "This fence is simpler. It gets the two unusual sheep wrong, so it's right about 10 of 12",
      "With the new sheep, the simple fence is right about all 6. So it's the better model",
    ],
    actions: [
      "Fit every sheep",
      "Let new sheep in",
      "Try a simple fence",
      "Let new sheep in",
    ],
    alt: [
      "A meadow with white sheep on the left and dark sheep on the right. One dark sheep is among the white ones and one white sheep among the dark ones",
      "A dotted fence wiggles through the meadow, with a loop around each of the two odd sheep. The robot says 12 / 12",
      "Six new sheep with a yellow edge stand in the meadow. Four of them are in or at the loops and have a red cross. The robot says 2 / 6",
      "One smooth fence runs through the middle. The robot says 10 / 12",
      "The six new sheep all stand on the right side of the smooth fence. The robot says 6 / 6",
    ],
  },
  tomorrow: {
    captions: [
      "A patient comes in tonight with a fever and a cough. The box for antibiotics is still empty",
      "The next day, the doctor finds pneumonia. Only then the box for antibiotics gets its tick",
      "The robot learns from old forms, and the tick is on them already. So it's right every time",
      "Now a new patient comes in. The box is empty again, so the robot doesn't have the one thing it learned to look at",
    ],
    actions: [
      "Go to the next day",
      "Learn from old forms",
      "Bring a new patient",
    ],
    alt: [
      "Two halves, tonight with a moon and tomorrow with a sun. In tonight's half the robot looks at a form with a thermometer, a cough and a pill. The first two boxes are ticked and the pill's box is empty. A doctor stands in tomorrow's half",
      "The form is with the doctor in tomorrow's half, and the pill's box has a red tick with a sun behind it",
      "A dotted arrow shows the form going back to tonight's half, with the sun and the tick still on it. The robot is happy, and there's a check mark",
      "A form with an empty pill's box. The robot looks shocked, and there's a question mark",
    ],
  },
}

const id: typeof en = {
  windows: {
    captions: [
      "Seratus orang tinggal di sini. Satu di antaranya sakit, di jendela yang merah",
      "Robotnya bilang sehat ke semua orang, tanpa memeriksa siapa pun",
      "Robotnya benar soal 99 dari 100 orang, jadi akurasinya 99%",
      "Tapi satu-satunya orang yang sakit juga dibilang sehat. Dari orang yang sakit, yang ditemukan 0 dari 1",
    ],
    actions: [
      "Biarkan robot menebak",
      "Tunjukkan akurasinya",
      "Tunjukkan siapa yang sakit",
    ],
    alt: [
      "Gedung apartemen di malam hari dengan seratus jendela dan satu orang di tiap jendela. Satu jendela merah. Robotnya berdiri di sebelahnya",
      "Semua jendela sekarang punya tanda centang hijau, yang merah juga",
      "Robotnya senang dan bilang 99%",
      "Ada lingkaran kuning di sekitar jendela merah, yang masih bercentang. Robotnya kaget dan menunjukkan orang sakit dengan 0 dari 1",
    ],
  },
  mushrooms: {
    captions: [
      "Jamur cokelat bisa dimakan, dan yang merah berbintik beracun. Di hutan ini ada 6 jamur yang bagus",
      "Robot mengambil 4 jamur, dan 3 di antaranya bagus. Jadi precision-nya 3 / 4",
      "Tiga jamur bagus lainnya masih di hutan. Yang ditemukan 3 dari 6, jadi recall-nya 3 / 6",
      "Sekarang robot mengambil semua 10 jamur. Semua yang bagus terambil, jadi recall-nya 6 / 6. Tapi 4 beracun, jadi precision-nya 6 / 10",
    ],
    actions: ["Ambil beberapa", "Lihat hutannya", "Ambil semuanya"],
    alt: [
      "Hutan di sore hari dengan enam jamur cokelat dan empat jamur merah berbintik putih. Robotnya berdiri di sebelah keranjang kosong",
      "Tiga jamur cokelat dan satu jamur merah ada di keranjang. Kartu bergambar keranjang tertulis 3 / 4, dan kartu bergambar pohon tertulis 3 / 6",
      "Ada lingkaran kuning di sekitar tiga jamur cokelat yang masih ada di hutan",
      "Hutannya kosong dan kesepuluh jamur ada di keranjang. Kartu keranjang tertulis 6 / 10, dan kartu pohon 6 / 6",
    ],
  },
  envelope: {
    captions: [
      "Datanya berisi sepuluh orang, dan sudah diacak",
      "Enam orang masuk training set dan dua masuk validation set. Dua yang terakhir adalah test set, di dalam amplop",
      "Robot melatih tiga model dengan enam orang pertama. Sekarang masing-masing dicoba di validation set",
      "Model yang di tengah paling bagus di validation set, jadi itu yang dipilih",
      "Tidak ada lagi yang harus dipilih, jadi amplopnya dibuka, satu kali. Test set menunjukkan sebagus apa model itu untuk orang baru",
    ],
    actions: [
      "Bagi datanya",
      "Coba tiga model",
      "Pilih satu",
      "Buka amplopnya",
    ],
    alt: [
      "Meja dengan setumpuk sepuluh kartu, masing-masing bergambar orang. Robotnya berdiri di belakangnya",
      "Enam kartu ada di tumpukan pertama dan dua di tumpukan kedua. Sebuah amplop bersegel merah ada di sebelahnya",
      "Robotnya ada di tumpukan kedua, dengan tiga kenop di depannya. Amplopnya masih tersegel",
      "Kenop yang tengah lebih besar dan bercentang",
      "Amplopnya terbuka dan kedua kartunya sudah keluar. Robotnya berdiri di sebelahnya dan senang",
    ],
  },
  neighbors: {
    captions: [
      "Orang berbaju biru membeli sepeda listrik, dan yang oranye tidak. Makin dekat dua orang berdiri, makin mirip mereka",
      "Orang ini baru, dan belum ada yang tahu apakah dia bakal membeli",
      "Robot memakai k = 3, jadi lingkarannya membesar sampai ada tiga orang di dalamnya. Yang lain tidak dihitung",
      "2 dari 3 orang itu membeli sepeda. Jadi peluang orang baru ini membeli adalah 2 / 3",
    ],
    actions: ["Tambah orang baru", "Cari 3 yang terdekat", "Hitung peluangnya"],
    alt: [
      "Sembilan orang berdiri di bukit, ada yang biru dengan sepeda di sebelahnya dan ada yang oranye tanpa sepeda",
      "Seorang yang lebih besar dengan tanda tanya berdiri di antara mereka",
      "Lingkaran di sekitar orang baru itu berisi tiga orang lain, masing-masing dengan garis. Sisanya memudar",
      "Robotnya bilang 2 / 3, dan sepeda bergaris putus-putus berdiri di sebelah orang baru itu",
    ],
  },
  byHeart: {
    captions: [
      "Setiap domba adalah satu contoh. Yang putih tempatnya di kiri dan yang gelap di kanan, tapi ada dua yang berdiri di sisi yang salah",
      "Pagar ini melingkari masing-masing dari dua domba itu. Jadi pagarnya benar soal kedua belas domba",
      "Enam domba baru datang. Di sekitar lingkaran itu, pagarnya salah soal domba biasa, jadi yang benar cuma 2 dari 6",
      "Pagar ini lebih sederhana. Dua domba yang tidak biasa itu salah, jadi yang benar 10 dari 12",
      "Untuk domba baru, pagar sederhana ini benar soal keenamnya. Jadi inilah model yang lebih bagus",
    ],
    actions: [
      "Ikuti setiap domba",
      "Masukkan domba baru",
      "Coba pagar sederhana",
      "Masukkan domba baru",
    ],
    alt: [
      "Padang rumput dengan domba putih di kiri dan domba gelap di kanan. Satu domba gelap ada di antara yang putih dan satu domba putih di antara yang gelap",
      "Pagar putus-putus berkelok di padang, dengan lingkaran di sekitar masing-masing dari dua domba aneh. Robotnya bilang 12 / 12",
      "Enam domba baru bertepi kuning berdiri di padang. Empat di antaranya ada di lingkaran tadi dan diberi tanda silang merah. Robotnya bilang 2 / 6",
      "Satu pagar mulus membelah bagian tengah. Robotnya bilang 10 / 12",
      "Keenam domba baru ada di sisi yang benar dari pagar mulus itu. Robotnya bilang 6 / 6",
    ],
  },
  tomorrow: {
    captions: [
      "Malam ini seorang pasien datang dengan demam dan batuk. Kotak untuk antibiotik masih kosong",
      "Besoknya, dokter menemukan pneumonia. Baru saat itu kotak antibiotiknya dicentang",
      "Robot belajar dari formulir lama, dan di sana centangnya sudah ada. Jadi tebakannya selalu benar",
      "Sekarang datang pasien baru. Kotaknya kosong lagi, jadi hal yang dipelajari robot untuk dilihat justru tidak ada",
    ],
    actions: [
      "Ke hari berikutnya",
      "Belajar dari formulir lama",
      "Datangkan pasien baru",
    ],
    alt: [
      "Dua bagian, malam ini dengan bulan dan besok dengan matahari. Di bagian malam ini, robotnya melihat formulir bergambar termometer, batuk, dan pil. Dua kotak pertama dicentang dan kotak pil kosong. Seorang dokter berdiri di bagian besok",
      "Formulirnya ada di dokter di bagian besok, dan kotak pil punya centang merah dengan matahari di belakangnya",
      "Panah titik-titik menunjukkan formulir itu kembali ke bagian malam ini, lengkap dengan matahari dan centangnya. Robotnya senang, dan ada tanda centang",
      "Formulir dengan kotak pil yang kosong. Robotnya kaget, dan ada tanda tanya",
    ],
  },
}

export const words = { en, id }
