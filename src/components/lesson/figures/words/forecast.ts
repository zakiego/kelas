// The words in the drawings of Machine learning Intermediate.
const en = {
  windows: {
    captions: [
      "A hundred people live here, and one of them is ill",
      "The robot doesn't look. It says healthy to everyone",
      "And it's right about 99 of the 100. What a great score",
      "But the only one who needed it was told to stay home",
    ],
    actions: ["Let it judge", "See its score", "See who's ill"],
    alt: [
      "A block of flats at night with a hundred windows and somebody in each. One window is red. The robot stands next to it",
      "Every window has a green check mark now, the red one too",
      "The robot is happy and says 99%",
      "A yellow ring is around the red window, which still has its check mark. The robot looks shocked and shows a sick person with 0 of 1",
    ],
  },
  mushrooms: {
    captions: [
      "Brown ones are good, red ones with dots are bad. There are six good ones in this forest",
      "It picks four. Three of them are good, so its precision is 3 of 4",
      "Three good ones are still out there. So its recall is only 3 of 6",
      "Told not to miss any, it picks everything. All six came home, with four bad ones on top",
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
      "Ten people, all shuffled",
      "Six to learn from, two to choose with, and two go straight into an envelope",
      "It made three models. Now it tries them on the second pile",
      "This one does best there. That's how it gets chosen",
      "Nothing is left to choose. Only now the envelope opens, once",
    ],
    actions: [
      "Deal them",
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
      "People in blue bought an electric bike, people in orange didn't",
      "Here's somebody new. Will they buy one?",
      "The robot lets a ring grow until three people are in it. The others don't count",
      "Two of the three have a bike. So the chance is 2 of 3",
    ],
    actions: ["Somebody new", "Find the nearest", "Ask them"],
    alt: [
      "Nine people stand on a hill, some in blue with a bike next to them and some in orange without one",
      "A bigger person with a question mark stands between them",
      "A ring around the new person holds three others, with a line to each. The rest is faded",
      "The robot says 2 / 3, and a dashed bike stands next to the new person",
    ],
  },
  byHeart: {
    captions: [
      "White sheep belong on the left and dark ones on the right. Two of them stand on the wrong side",
      "This fence goes around every single sheep. It's right about all twelve",
      "New sheep come. Where an odd one stood, the fence now gets normal ones wrong",
      "A simple fence lets the two odd ones be",
      "And with the new sheep, it's right about all six",
    ],
    actions: [
      "Learn them by heart",
      "Let new ones in",
      "Try a simple fence",
      "Let new ones in",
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
      "Tonight a patient comes in with a fever and a cough. The box for pills is empty",
      "The next day the doctor finds pneumonia, and only then ticks the pills. That tick is from tomorrow",
      "The robot learns from old forms, with that tick already on them. Of course it's always right",
      "A new patient, tonight. The box is empty, and that's what the robot was looking at",
    ],
    actions: ["Go to tomorrow", "Learn from it", "A new patient"],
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
      "Di sini tinggal seratus orang, dan satu di antaranya sakit",
      "Robotnya tidak melihat-lihat. Dia bilang sehat ke semua orang",
      "Dan dia benar soal 99 dari 100. Skor yang hebat",
      "Tapi satu-satunya orang yang butuh justru disuruh di rumah saja",
    ],
    actions: ["Biarkan dia menilai", "Lihat skornya", "Lihat siapa yang sakit"],
    alt: [
      "Gedung apartemen di malam hari dengan seratus jendela dan satu orang di tiap jendela. Satu jendela merah. Robotnya berdiri di sebelahnya",
      "Semua jendela sekarang punya tanda centang hijau, yang merah juga",
      "Robotnya senang dan bilang 99%",
      "Ada lingkaran kuning di sekitar jendela merah, yang masih bercentang. Robotnya kaget dan menunjukkan orang sakit dengan 0 dari 1",
    ],
  },
  mushrooms: {
    captions: [
      "Yang cokelat bagus, yang merah berbintik beracun. Di hutan ini ada enam yang bagus",
      "Dia mengambil empat. Tiga di antaranya bagus, jadi precision-nya 3 dari 4",
      "Masih ada tiga yang bagus di hutan. Jadi recall-nya cuma 3 dari 6",
      "Disuruh jangan melewatkan apa pun, dia ambil semuanya. Enam-enamnya pulang, plus empat yang beracun",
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
      "Sepuluh orang, semuanya sudah dikocok",
      "Enam untuk belajar, dua untuk memilih, dan dua langsung masuk amplop",
      "Dia membuat tiga model. Sekarang semuanya dicoba di tumpukan kedua",
      "Yang ini paling bagus di sana. Begitulah cara memilihnya",
      "Tidak ada lagi yang harus dipilih. Baru sekarang amplopnya dibuka, sekali",
    ],
    actions: ["Bagikan", "Coba tiga model", "Pilih satu", "Buka amplopnya"],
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
      "Orang berbaju biru membeli sepeda listrik, yang oranye tidak",
      "Ini orang baru. Apa dia bakal beli?",
      "Robotnya membesarkan lingkaran sampai ada tiga orang di dalamnya. Yang lain tidak dihitung",
      "Dua dari tiga punya sepeda. Jadi peluangnya 2 dari 3",
    ],
    actions: ["Orang baru", "Cari yang terdekat", "Tanya mereka"],
    alt: [
      "Sembilan orang berdiri di bukit, ada yang biru dengan sepeda di sebelahnya dan ada yang oranye tanpa sepeda",
      "Seorang yang lebih besar dengan tanda tanya berdiri di antara mereka",
      "Lingkaran di sekitar orang baru itu berisi tiga orang lain, masing-masing dengan garis. Sisanya memudar",
      "Robotnya bilang 2 / 3, dan sepeda bergaris putus-putus berdiri di sebelah orang baru itu",
    ],
  },
  byHeart: {
    captions: [
      "Domba putih tempatnya di kiri dan yang gelap di kanan. Dua di antaranya berdiri di sisi yang salah",
      "Pagar ini mengitari tiap domba satu per satu. Dia benar soal kedua belasnya",
      "Domba baru datang. Di tempat domba yang aneh tadi, sekarang pagarnya salah soal domba biasa",
      "Pagar yang sederhana membiarkan dua domba aneh itu",
      "Dan untuk domba baru, dia benar soal keenamnya",
    ],
    actions: [
      "Hafalkan semuanya",
      "Masukkan yang baru",
      "Coba pagar sederhana",
      "Masukkan yang baru",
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
      "Malam ini pasien datang dengan demam dan batuk. Kotak untuk obatnya kosong",
      "Besoknya dokter menemukan pneumonia, dan baru saat itu mencentang obatnya. Centang itu dari besok",
      "Robotnya belajar dari formulir lama, yang sudah ada centangnya. Tentu saja dia selalu benar",
      "Pasien baru, malam ini. Kotaknya kosong, padahal itu yang dilihat robotnya",
    ],
    actions: ["Pergi ke besok", "Belajar dari situ", "Pasien baru"],
    alt: [
      "Dua bagian, malam ini dengan bulan dan besok dengan matahari. Di bagian malam ini, robotnya melihat formulir bergambar termometer, batuk, dan pil. Dua kotak pertama dicentang dan kotak pil kosong. Seorang dokter berdiri di bagian besok",
      "Formulirnya ada di dokter di bagian besok, dan kotak pil punya centang merah dengan matahari di belakangnya",
      "Panah titik-titik menunjukkan formulir itu kembali ke bagian malam ini, lengkap dengan matahari dan centangnya. Robotnya senang, dan ada tanda centang",
      "Formulir dengan kotak pil yang kosong. Robotnya kaget, dan ada tanda tanya",
    ],
  },
}

export const words = { en, id }
