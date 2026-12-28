// The words in the drawings of Algorithms Advanced. They load with the lessons that use
// them.
const en = {
  window: {
    captions: [
      "Eight days, with what was sold on each. The red frame is the window. The total of its three days is 3 + 1 + 4 = 8",
      "The window moves one day. 2 comes in on the right and 3 drops out on the left, so the new total is 8 + 2 - 3 = 7",
      "6 comes in and 1 drops out: 7 + 6 - 1 = 12. The 4 and the 2 stay, so they don't have to be added up again",
      "Now the total is 12 + 5 - 4 = 13, the best so far. Every move is one addition and one subtraction, however wide the window is",
    ],
    actions: ["Move the window", "Move it again", "Move it again"],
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
      "An array with room for four items, and all four slots are filled",
      "Pot 5 doesn't fit, so the array gets a room for 8. The four pots that were there have to be moved first",
      "There are free slots now, so pots 6, 7 and 8 go in at 1 step each. Nothing has to move",
      "Pot 9 needs a room for 16, and 8 pots move. That's 4 + 8 = 12 moves for 9 pots, and the next 7 fit without moving anything",
    ],
    actions: ["Add pot 5", "Add three more", "Add pot 9"],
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
      "A heap: no number is bigger than the ones right below it. A new number, 2, starts in the first free place at the bottom",
      "The 4 right above it is bigger, and that's against the rule. So the 2 and the 4 change places",
      "The 3 above it is bigger too, so they change places. After 2 steps the smallest is on top, and the left side didn't change",
      "Now the 2 is taken out. The last number at the bottom, 4, moves to the top. But 3 is smaller, so this isn't right yet",
      "Of 4, 5 and 3, the 3 is the smallest. So 3 goes up and 4 goes down. The 7 below it is bigger, so 4 can stay there",
    ],
    actions: ["Let 2 climb", "Let 2 climb again", "Take the top", "Let 4 sink"],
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
      "Every road has a length in km. The ant wants the shortest way from home to school",
      "From home, the park is 5 km away and the bridge is 2 km away. Both numbers are saved",
      "The bridge is the nearest, so it's next. Over the bridge the park is 2 + 2 = 4 km, so the 5 becomes 4. School gets 2 + 8 = 10",
      "Now the park is the nearest place that isn't done. From there school is 4 + 3 = 7 km, so the 10 becomes 7",
      "Only school is left, so its 7 is final. The shortest way goes over the bridge and through the park",
    ],
    actions: [
      "Check the roads from home",
      "Go on from the nearest place",
      "Go on from the nearest place",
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
      "The ant has coins of 1, 3 and 4. She wants to pay 6 with as few coins as possible",
      "The greedy way takes the biggest coin that fits, so 4. Then there's 2 left to pay",
      "Now only coins of 1 fit, so she pays 4 + 1 + 1. That's 3 coins, and it isn't the fewest",
      "Start over with a table. Each tile says the fewest coins for that amount, and you fill it from 0 up",
      "For 6, look at the tiles 1, 3 and 4 places back. They say 2, 1 and 2 coins. The lowest is 1, and one more coin makes 2",
    ],
    actions: [
      "Take the biggest coin",
      "Pay the rest",
      "Fill the table",
      "Work out 6",
    ],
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
      "Seven stops, and the courier starts at the red dot. There are 5,040 orders to choose from",
      "This route always goes to the nearest stop. It's planned quickly, but one stop far away is left for the end",
      "Pieces of the route were turned around, as long as that made it shorter. Now no turn helps anymore",
      "This is the best of all 5,040 orders, and it's a bit shorter still. With 20 stops there are too many orders to check",
    ],
    actions: [
      "Always go to the nearest",
      "Turn pieces around",
      "Try every order",
    ],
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
      "Delapan hari, dengan jumlah yang terjual setiap harinya. Bingkai merahnya adalah jendela. Total ketiga harinya 3 + 1 + 4 = 8",
      "Jendelanya bergeser satu hari. 2 masuk di kanan dan 3 keluar di kiri, jadi total barunya 8 + 2 - 3 = 7",
      "6 masuk dan 1 keluar: 7 + 6 - 1 = 12. 4 dan 2 tetap di dalam, jadi tidak perlu dijumlah ulang",
      "Sekarang totalnya 12 + 5 - 4 = 13, yang terbaik sejauh ini. Setiap geseran cuma satu penambahan dan satu pengurangan, selebar apa pun jendelanya",
    ],
    actions: ["Geser jendelanya", "Geser lagi", "Geser lagi"],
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
      "Array dengan tempat untuk empat isi, dan keempat slotnya sudah terisi",
      "Kendi ke-5 tidak muat, jadi array-nya dapat ruangan untuk 8. Empat kendi yang sudah ada harus dipindahkan dulu",
      "Sekarang ada slot kosong, jadi kendi 6, 7, dan 8 masuk dengan 1 langkah masing-masing. Tidak ada yang perlu dipindahkan",
      "Kendi ke-9 butuh ruangan untuk 16, dan 8 kendi pindah. Jadi 4 + 8 = 12 kali pindah untuk 9 kendi, dan 7 berikutnya muat tanpa memindahkan apa pun",
    ],
    actions: ["Tambah kendi ke-5", "Tambah tiga lagi", "Tambah kendi ke-9"],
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
      "Sebuah heap: tidak ada angka yang lebih besar dari angka tepat di bawahnya. Angka baru, 2, mulai di tempat kosong pertama di bawah",
      "4 tepat di atasnya lebih besar, dan itu melanggar aturan. Jadi 2 dan 4 bertukar tempat",
      "3 di atasnya juga lebih besar, jadi keduanya bertukar tempat. Setelah 2 langkah yang terkecil ada di puncak, dan sisi kirinya tidak berubah",
      "Sekarang 2 diambil. Angka terakhir di bawah, 4, pindah ke puncak. Tapi 3 lebih kecil, jadi ini belum benar",
      "Dari 4, 5, dan 3, yang terkecil 3. Jadi 3 naik dan 4 turun. 7 di bawahnya lebih besar, jadi 4 bisa tetap di situ",
    ],
    actions: ["Naikkan 2", "Naikkan 2 lagi", "Ambil puncaknya", "Turunkan 4"],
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
      "Setiap jalan punya panjang dalam km. Semutnya mau tahu jalan terpendek dari rumah (home) ke sekolah (school)",
      "Dari rumah, taman (park) jaraknya 5 km dan jembatan (bridge) 2 km. Kedua angka itu disimpan",
      "Jembatan yang terdekat, jadi gilirannya sekarang. Lewat jembatan, taman jaraknya 2 + 2 = 4 km, jadi 5 berubah jadi 4. Sekolah dapat 2 + 8 = 10",
      "Sekarang taman jadi tempat terdekat yang belum selesai. Dari situ sekolah jaraknya 4 + 3 = 7 km, jadi 10 berubah jadi 7",
      "Tinggal sekolah yang tersisa, jadi angka 7-nya sudah final. Jalan terpendeknya lewat jembatan, lalu taman",
    ],
    actions: [
      "Cek jalan dari rumah",
      "Lanjut dari tempat terdekat",
      "Lanjut dari tempat terdekat",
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
      "Semutnya punya koin 1, 3, dan 4. Dia mau membayar 6 dengan koin sesedikit mungkin",
      "Cara greedy mengambil koin terbesar yang muat, yaitu 4. Sisanya tinggal 2",
      "Sekarang yang muat cuma koin 1, jadi dia membayar 4 + 1 + 1. Itu 3 koin, dan bukan yang paling sedikit",
      "Ulang dari awal dengan tabel. Setiap ubin berisi jumlah koin paling sedikit untuk nilai itu, dan diisi mulai dari 0",
      "Untuk 6, lihat ubin yang 1, 3, dan 4 tempat sebelumnya. Isinya 2, 1, dan 2 koin. Yang paling kecil 1, dan ditambah satu koin jadi 2",
    ],
    actions: [
      "Ambil koin terbesar",
      "Bayar sisanya",
      "Isi tabelnya",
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
      "Ada tujuh tujuan, dan kurirnya mulai dari titik merah. Urutan yang bisa dipilih ada 5.040",
      "Rute ini selalu pergi ke tujuan terdekat. Cepat direncanakan, tapi satu tujuan yang jauh tersisa di akhir",
      "Potongan-potongan rutenya dibalik, selama itu membuatnya lebih pendek. Sekarang tidak ada lagi yang membantu",
      "Ini yang terbaik dari semua 5.040 urutan, dan masih sedikit lebih pendek. Dengan 20 tujuan, urutannya terlalu banyak untuk dicek",
    ],
    actions: [
      "Selalu ke yang terdekat",
      "Balik potongan rutenya",
      "Coba semua urutan",
    ],
    alt: [
      "Peta dengan tujuh tujuan di sekeliling titik merah berisi semut",
      "Garis putih berjalan dari tujuan ke tujuan, dan berakhir dengan jalan panjang menyeberangi peta",
      "Garisnya melewati tujuan dengan urutan lain dan jadi lebih pendek",
      "Garisnya memakai urutan lain lagi, dan ini rute terpendek dari semuanya",
    ],
  },
}

export const words = { en, id }
