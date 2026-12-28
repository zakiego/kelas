// The words in the drawings of Algorithms Advanced. They load with the lessons that use
// them.
const en = {
  window: {
    captions: [
      "Eight days, and how much was sold on each. The frame holds the first three: 8 together",
      "The frame moves one day. 2 comes in on the right, 3 drops out on the left",
      "And again: 6 comes in, 1 drops out. The other two never got added up again",
      "13 is the best so far. Every move costs one in and one out, however wide the frame is",
    ],
    actions: ["Move the frame", "Move it again", "Move it again"],
    alt: [
      "Eight piles in a row, with 3, 1, 4, 2, 6, 5, 1 and 2. A red frame is around the first three, and the sign says 3 + 1 + 4 = 8",
      "The frame is around 1, 4 and 2. The sign says 8 + 2 - 3 = 7",
      "The frame is around 4, 2 and 6. The sign says 7 + 6 - 1 = 12",
      "The frame is around 2, 6 and 5. The sign says 12 + 5 - 4 = 13",
    ],
  },
  moving: {
    counts: [
      "Room for 4, full",
      "4 moved, 1 added",
      "3 added",
      "8 moved, 1 added",
    ],
    captions: [
      "A room for four pots, and it's full",
      "Pot 5 needs a bigger room, so they dig one for 8. The first four have to be carried",
      "Pots 6, 7 and 8 walk right in. Nothing has to move",
      "Pot 9: a room for 16, and 8 get carried. That's 12 for 9 pots, and the next 7 are free",
    ],
    actions: ["Add one", "Add three more", "Add one"],
    alt: [
      "A small room with four pots and no free place",
      "Under it a room twice as big, with the four pots and a new one. The small room is empty",
      "The second room is full, with eight pots",
      "A third room, twice as big again, with nine pots and seven free places. The other two are empty",
    ],
  },
  climb: {
    counts: [
      "2 comes in",
      "One level up",
      "On top",
      "2 is taken out",
      "4 sinks",
    ],
    captions: [
      "Everyone has bigger numbers below them. A new one, 2, starts in the first free place at the bottom",
      "The 4 above it is bigger, so they trade places",
      "3 is bigger too. Now 2 is on top, after two steps. The left side never had to move",
      "2 is taken out, and 4, the last one at the bottom, fills the empty place on top. That isn't right yet",
      "3 is the smallest of the three, so it goes up and 4 goes down. 7 below it is bigger, so 4 stops there",
    ],
    actions: ["Climb", "Climb again", "Take the top", "Sink"],
    alt: [
      "Seven rooms in three levels. 3 on top, below it 5 and 4, and at the bottom 9, 6, 7 and the new 2",
      "2 is where 4 was, and 4 is at the bottom",
      "2 is on top, 3 is below it on the right",
      "2 is gone. 4 is on top, and the last room at the bottom is empty",
      "3 is on top again. Below it are 5 and 4, and at the bottom 9, 6 and 7",
    ],
  },
  roads: {
    places: { home: "home", park: "park", bridge: "bridge", school: "school" },
    counts: [
      "Home is 0 km away",
      "From home",
      "From the bridge, 2 km",
      "From the park, 4 km",
      "School: 7 km",
    ],
    captions: [
      "Every road has a length. What's the shortest way to school?",
      "From home she can get to the park in 5 and to the bridge in 2",
      "The bridge is the nearest, so that's next. Over the bridge the park is only 4, and school is 10",
      "Now the park is the nearest. From there school is 4 + 3, so the 10 becomes 7",
      "Only school is left, so 7 is final: over the bridge and through the park",
    ],
    actions: [
      "Look around",
      "Go on from the nearest",
      "Go on from the nearest",
      "Finish",
    ],
    alt: [
      "Four places with roads between them: home to the park 5 km, home to the bridge 2, bridge to the park 2, bridge to school 8, park to school 3",
      "The ant is at home. The park has a 5, the bridge a 2",
      "The ant is at the bridge. The 5 at the park is crossed out and is a 4 now. School has a 10",
      "The ant is at the park. The 10 at school is crossed out and is a 7 now",
      "The ant is at school. A red line runs from home over the bridge and the park to school",
    ],
  },
  coins: {
    left: "2 left",
    table: "Fewest coins for each amount",
    counts: [
      "Pay 6 with 1, 3 and 4",
      "Biggest first: 4",
      "Biggest first: 3 coins",
      "From small to big",
      "3 and 3: 2 coins",
    ],
    captions: [
      "She has coins of 1, 3 and 4, and wants to pay 6 with as few as she can",
      "The biggest one that fits is 4. Then there's 2 left to pay",
      "Only ones fit now: 4, 1 and 1. That's three coins. Is that really the fewest?",
      "Another way, without coins on the table: write down the fewest for every small amount first",
      "For 6, look back 1, 3 and 4 places: 2, 1 and 2 coins. The 1 is the best, and one more makes 2",
    ],
    actions: ["Take the biggest", "Go on", "Start small", "Work out 6"],
    alt: [
      "An ant in a room without coins. Under her are seven empty tiles, for the amounts 0 to 6",
      "A coin of 4 lies next to her",
      "The coins 4, 1 and 1 lie next to her, and she looks sad",
      "The tiles for 0 to 5 say 0, 1, 2, 1, 1 and 2",
      "The tiles for 5, 3 and 2 have a yellow edge, and the one for 6 says 2. Two coins of 3 lie next to the ant, and she smiles",
    ],
  },
  route: {
    start: "7 stops, 5,040 orders",
    km: [
      (km: string) => `Nearest next: ${km} km`,
      (km: string) => `Pieces turned: ${km} km`,
      (km: string) => `Best of all: ${km} km`,
    ],
    captions: [
      "Seven parcels to deliver, starting at the red dot. In which order?",
      "Always to the nearest stop. That's quick to plan, but one far away stop is left for the end",
      "Turn a piece of the route around, and keep it when that's shorter. Go on until no turn helps anymore",
      "The best of all 5,040 orders is a bit shorter still. For twenty stops nobody can check them all",
    ],
    actions: ["Nearest next", "Turn pieces around", "Try every order"],
    alt: [
      "A map with seven stops around a red dot with an ant",
      "A white line goes from stop to stop, and ends with a long way across the map",
      "The line takes the stops in another order and is shorter",
      "The line takes yet another order, and this is the shortest route of all",
    ],
  },
}

const id: typeof en = {
  window: {
    captions: [
      "Delapan hari, dan berapa yang terjual tiap harinya. Bingkainya berisi tiga hari pertama: totalnya 8",
      "Bingkainya bergeser satu hari. 2 masuk di kanan, 3 keluar di kiri",
      "Sekali lagi: 6 masuk, 1 keluar. Dua yang lain tidak perlu dijumlah ulang",
      "13 yang terbaik sejauh ini. Tiap geseran cuma satu masuk dan satu keluar, selebar apa pun bingkainya",
    ],
    actions: ["Geser bingkainya", "Geser lagi", "Geser lagi"],
    alt: [
      "Delapan tumpukan berderet, berisi 3, 1, 4, 2, 6, 5, 1, dan 2. Bingkai merah ada di tiga yang pertama, dan papannya bertuliskan 3 + 1 + 4 = 8",
      "Bingkainya ada di 1, 4, dan 2. Papannya bertuliskan 8 + 2 - 3 = 7",
      "Bingkainya ada di 4, 2, dan 6. Papannya bertuliskan 7 + 6 - 1 = 12",
      "Bingkainya ada di 2, 6, dan 5. Papannya bertuliskan 12 + 5 - 4 = 13",
    ],
  },
  moving: {
    counts: [
      "Muat 4, penuh",
      "4 pindah, 1 masuk",
      "3 masuk",
      "8 pindah, 1 masuk",
    ],
    captions: [
      "Ruangan untuk empat kendi, dan sudah penuh",
      "Kendi ke-5 butuh ruangan lebih besar, jadi mereka menggali yang muat 8. Empat yang pertama harus diangkut",
      "Kendi 6, 7, dan 8 langsung masuk. Tidak ada yang perlu pindah",
      "Kendi ke-9: ruangan yang muat 16, dan 8 diangkut. Jadi 12 kali angkut untuk 9 kendi, dan 7 berikutnya gratis",
    ],
    actions: ["Tambah satu", "Tambah tiga lagi", "Tambah satu"],
    alt: [
      "Ruangan kecil dengan empat kendi dan tidak ada tempat kosong",
      "Di bawahnya ada ruangan yang dua kali lebih besar, berisi empat kendi tadi dan satu yang baru. Ruangan kecilnya kosong",
      "Ruangan kedua penuh, isinya delapan kendi",
      "Ruangan ketiga, dua kali lebih besar lagi, berisi sembilan kendi dan tujuh tempat kosong. Dua ruangan yang lain kosong",
    ],
  },
  climb: {
    counts: [
      "2 masuk",
      "Naik satu tingkat",
      "Di puncak",
      "2 keluar",
      "4 turun",
    ],
    captions: [
      "Di bawah tiap semut cuma ada angka yang lebih besar. Yang baru, 2, mulai di tempat kosong pertama di paling bawah",
      "4 di atasnya lebih besar, jadi mereka bertukar tempat",
      "3 juga lebih besar. Sekarang 2 ada di puncak, setelah dua langkah. Sisi kiri tidak perlu bergerak",
      "2 diambil, dan 4, yang paling ujung di bawah, mengisi tempat kosong di puncak. Ini belum benar",
      "3 yang terkecil dari ketiganya, jadi dia naik dan 4 turun. 7 di bawahnya lebih besar, jadi 4 berhenti di situ",
    ],
    actions: ["Memanjat", "Memanjat lagi", "Ambil puncaknya", "Turun"],
    alt: [
      "Tujuh ruangan di tiga tingkat. 3 di puncak, di bawahnya 5 dan 4, dan paling bawah 9, 6, 7, dan 2 yang baru",
      "2 ada di tempat 4 tadi, dan 4 ada di paling bawah",
      "2 ada di puncak, 3 ada di bawahnya di sebelah kanan",
      "2 sudah pergi. 4 ada di puncak, dan ruangan terakhir di bawah kosong",
      "3 ada di puncak lagi. Di bawahnya 5 dan 4, dan paling bawah 9, 6, dan 7",
    ],
  },
  roads: {
    places: {
      home: "rumah",
      park: "taman",
      bridge: "jembatan",
      school: "sekolah",
    },
    counts: [
      "Rumah jaraknya 0 km",
      "Dari rumah",
      "Dari jembatan, 2 km",
      "Dari taman, 4 km",
      "Sekolah: 7 km",
    ],
    captions: [
      "Tiap jalan ada panjangnya. Mana jalan terpendek ke sekolah (school)?",
      "Dari rumah (home) dia bisa ke taman (park) dengan 5 km dan ke jembatan (bridge) dengan 2 km",
      "Jembatan yang terdekat, jadi itu berikutnya. Lewat jembatan, taman cuma 4, dan sekolah 10",
      "Sekarang taman yang terdekat. Dari situ sekolah 4 + 3, jadi 10 berubah jadi 7",
      "Tinggal sekolah yang tersisa, jadi 7 sudah final: lewat jembatan, lalu taman",
    ],
    actions: [
      "Lihat sekeliling",
      "Lanjut dari yang terdekat",
      "Lanjut dari yang terdekat",
      "Selesaikan",
    ],
    alt: [
      "Empat tempat dengan jalan di antaranya: rumah ke taman 5 km, rumah ke jembatan 2, jembatan ke taman 2, jembatan ke sekolah 8, taman ke sekolah 3",
      "Semutnya di rumah. Taman punya angka 5, jembatan 2",
      "Semutnya di jembatan. Angka 5 di taman dicoret dan jadi 4. Sekolah punya angka 10",
      "Semutnya di taman. Angka 10 di sekolah dicoret dan jadi 7",
      "Semutnya di sekolah. Garis merah dari rumah lewat jembatan dan taman sampai ke sekolah",
    ],
  },
  coins: {
    left: "sisa 2",
    table: "Koin paling sedikit untuk tiap nilai",
    counts: [
      "Bayar 6 pakai 1, 3, 4",
      "Terbesar dulu: 4",
      "Terbesar dulu: 3 koin",
      "Dari kecil ke besar",
      "3 dan 3: 2 koin",
    ],
    captions: [
      "Dia punya koin 1, 3, dan 4, dan mau membayar 6 dengan koin sesedikit mungkin",
      "Yang terbesar yang muat itu 4. Sisanya tinggal 2",
      "Sekarang yang muat cuma koin 1: jadi 4, 1, dan 1. Itu tiga koin. Apa benar itu yang paling sedikit?",
      "Cara lain, tanpa menaruh koin dulu: catat yang paling sedikit untuk tiap nilai kecil",
      "Untuk 6, lihat 1, 3, dan 4 tempat ke belakang: 2, 1, dan 2 koin. Yang terbaik 1, dan ditambah satu jadi 2",
    ],
    actions: [
      "Ambil yang terbesar",
      "Lanjut",
      "Mulai dari kecil",
      "Hitung untuk 6",
    ],
    alt: [
      "Seekor semut di ruangan tanpa koin. Di bawahnya ada tujuh ubin kosong, untuk nilai 0 sampai 6",
      "Ada koin 4 di sebelahnya",
      "Koin 4, 1, dan 1 ada di sebelahnya, dan dia sedih",
      "Ubin untuk 0 sampai 5 bertuliskan 0, 1, 2, 1, 1, dan 2",
      "Ubin untuk 5, 3, dan 2 punya tepi kuning, dan ubin untuk 6 bertuliskan 2. Ada dua koin 3 di sebelah semutnya, dan dia tersenyum",
    ],
  },
  route: {
    start: "7 tujuan, 5.040 urutan",
    km: [
      (km) => `Yang terdekat: ${km.replace(".", ",")} km`,
      (km) => `Potongan dibalik: ${km.replace(".", ",")} km`,
      (km) => `Terbaik dari semua: ${km.replace(".", ",")} km`,
    ],
    captions: [
      "Ada tujuh paket yang harus diantar, mulai dari titik merah. Urutannya bagaimana?",
      "Selalu ke tujuan terdekat. Cepat direncanakan, tapi satu tujuan yang jauh tersisa di akhir",
      "Balik satu potongan rutenya, dan simpan kalau jadi lebih pendek. Terus sampai tidak ada yang membantu lagi",
      "Yang terbaik dari 5.040 urutan masih sedikit lebih pendek. Untuk dua puluh tujuan tidak ada yang sanggup mengecek semuanya",
    ],
    actions: ["Yang terdekat dulu", "Balik potongannya", "Coba semua urutan"],
    alt: [
      "Peta dengan tujuh tujuan di sekeliling titik merah berisi semut",
      "Garis putih berjalan dari tujuan ke tujuan, dan berakhir dengan jalan panjang menyeberangi peta",
      "Garisnya melewati tujuan dengan urutan lain dan jadi lebih pendek",
      "Garisnya memakai urutan lain lagi, dan ini rute terpendek dari semuanya",
    ],
  },
}

export const words = { en, id }
