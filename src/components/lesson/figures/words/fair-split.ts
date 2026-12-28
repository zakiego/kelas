// The words in the drawings of System design Advanced. They load with the lessons that
// use them.
const en = {
  "four-books": {
    all: "All",
    shows: ["Magic", "Fire", "Music", "Clowns"],
    letters: ["A to F", "G to L", "M to R", "S to Z"],
    signs: [
      "One book, twelve sales",
      "Four books, split by show",
      "Four books, split by buyer",
      "How many for Magic?",
    ],
    captions: [
      "There's one database, so one turtle has to write down all 12 sales. The color of a slip says which show it's for",
      "Now there are four shards, split by show. But 9 of the 12 sales are for Magic, so that shard still does most of the work",
      "The same 12 sales, but split by the first letter of the buyer's name. Now each shard gets 3",
      "The downside: sales for Magic are in all four shards now. So to count them, the clerk has to ask all four",
    ],
    actions: ["Split by show", "Split by name", "Count the sales for Magic"],
    alt: [
      "One turtle with one book and twelve slips in front of it. Nine slips are red",
      "Four turtles with the books Magic, Fire, Music and Clowns. Nine slips lie at Magic, and one at each of the others",
      "The books say A to F, G to L, M to R and S to Z. Three slips lie at each of them",
      "A sweating penguin stands below the slips, with an arrow to each of the four books. In all four are red slips",
    ],
  },
  carousel: {
    signs: [
      "Walk on to the next one",
      "A new one comes",
      "Only 2 of 12 move",
      "Blue leaves",
    ],
    captions: [
      "Three databases stand around the ring. Each key belongs to the first database after it, going clockwise, and has its color",
      "A fourth database, the green one, gets a place between blue and yellow",
      "Only the 2 keys between blue and green change owner, because green is now the first one after them. The other 10 stay where they are",
      "Now blue leaves the ring. All 4 of its keys go to the next database, green, which has 6 keys now",
    ],
    actions: ["Add a database", "Find the new owners", "Remove the blue one"],
    alt: [
      "A carousel from above with a red, a blue and a yellow database, and twelve keys. Four are red, four blue and four yellow",
      "A green database stands between blue and yellow. The keys haven't changed",
      "Two keys between blue and green are green now, with a dashed circle around them. The others are the same",
      "Blue is gone. Its four keys are green now, so green has six, red four and yellow two",
    ],
  },
  "two-gates": {
    signs: [
      "One phones the other",
      "The line is dead",
      "Go on: both let T7 in",
      "Same moment, but stop",
    ],
    captions: [
      "A visitor goes in at the left gate with ticket T7. That gate calls the other one, so both know that T7 was used",
      "Then the line breaks. Somebody shows ticket T7 at the right gate, and that gate can't find out that it was used",
      "Choice 1: keep going. Everybody gets in, but now two people are inside with one ticket. You only find out when the line works again",
      "Choice 2: stop until the line works again. T7 can't be used twice, but honest visitors have to wait outside",
    ],
    actions: ["Cut the line", "Keep letting people in", "Stop instead"],
    alt: [
      "Two gates in a fence with a wire between them. A rabbit with ticket T7 stands in the open left gate",
      "The wire is broken. The first rabbit is inside. A second one with ticket T7 stands in front of the right gate, which is shut",
      "Both gates are open, with a rabbit with ticket T7 in each. A sign says T7, T7",
      "Both gates are shut. The first rabbit is inside, and five sad ones stand outside, one of them with ticket T7",
    ],
  },
  knocking: {
    signs: [
      "3 people, 3 knocks",
      "She faints for a moment",
      "She's back: 3 people, 18 knocks",
      "Only one at a time",
    ],
    captions: [
      "Three visitors each knock once, and the clerk can keep up. A knock is a request to the server",
      "The server is gone for a moment. Nobody gets an answer, so every visitor knocks again, and those are retries",
      "She's back, but there are 18 knocks from 3 people now. While she works through the old ones, the visitors keep knocking, so she can't catch up",
      "Now a barrier lets in one visitor at a time, like a rate limit. She can keep up again, and nobody has a reason to knock twice",
    ],
    actions: [
      "Take the server away",
      "Bring the server back",
      "Limit who gets in",
    ],
    alt: [
      "A happy penguin at a counter with three knocks on it, and three happy rabbits",
      "The penguin has fallen over. Nine knocks lie on the counter, and the rabbits knock on",
      "The penguin stands again and is sweating, behind three high piles of knocks. The rabbits are sad and still knock",
      "In front of the counter is a barrier. One rabbit is past it and happy, with one knock on the counter. The other two wait",
    ],
  },
  "way-back": {
    stops: ["Seat", "Money", "Ticket"],
    signs: [
      "Three stops to a ticket",
      "The seat is hers",
      "She has paid",
      "The printer is broken",
      "Turn it all around",
    ],
    captions: [
      "To get a ticket, Ana goes past three services: one holds the seat, one takes the money, and one prints the ticket",
      "Step 1 works: the seat is held for Ana. To undo this step, you release the seat",
      "Step 2 works: Ana has paid. To undo this step, you give the money back",
      "Step 3 fails. Ana has paid but has no ticket, and there's no transaction that undoes the first two steps",
      "So the saga undoes them one by one, starting with the last. Ana gets her money back first, and then the seat is released",
    ],
    actions: ["Hold the seat", "Pay", "Print the ticket", "Undo the steps"],
    alt: [
      "A rabbit with a coin in front of three stops: a chair, a jar and a printer",
      "On the chair is a note that says Ana",
      "The coin is in the jar",
      "On the printer is a red cross, and the rabbit is sad",
      "Arrows go back from the printer to the jar and from the jar to the chair. The jar is empty, the note is gone, and the rabbit has its coin again",
    ],
  },
}

const id: typeof en = {
  "four-books": {
    all: "Semua",
    shows: ["Sulap", "Api", "Musik", "Badut"],
    letters: ["A - F", "G - L", "M - R", "S - Z"],
    signs: [
      "Satu buku, dua belas penjualan",
      "Empat buku, dibagi per pertunjukan",
      "Empat buku, dibagi per nama pembeli",
      "Berapa untuk Sulap?",
    ],
    captions: [
      "Databasenya cuma satu, jadi satu kura-kura harus mencatat semua 12 penjualan. Warna kertasnya menunjukkan pertunjukannya",
      "Sekarang ada empat shard, dibagi menurut pertunjukan. Tapi 9 dari 12 penjualan itu untuk Sulap, jadi shard itu tetap mengerjakan sebagian besarnya",
      "12 penjualan yang sama, tapi dibagi menurut huruf pertama nama pembelinya. Sekarang setiap shard dapat 3",
      "Ruginya: penjualan untuk Sulap sekarang ada di keempat shard. Jadi untuk menghitungnya, petugas harus bertanya ke semuanya",
    ],
    actions: [
      "Bagi per pertunjukan",
      "Bagi per nama",
      "Hitung penjualan Sulap",
    ],
    alt: [
      "Satu kura-kura dengan satu buku dan dua belas kertas di depannya. Sembilan kertas berwarna merah",
      "Empat kura-kura dengan buku Sulap, Api, Musik, dan Badut. Sembilan kertas ada di Sulap, dan satu di masing-masing yang lain",
      "Bukunya bertuliskan A - F, G - L, M - R, dan S - Z. Tiga kertas ada di masing-masing",
      "Pinguin yang berkeringat berdiri di bawah kertasnya, dengan panah ke masing-masing dari empat buku. Di keempatnya ada kertas merah",
    ],
  },
  carousel: {
    signs: [
      "Jalan sampai yang berikutnya",
      "Datang satu yang baru",
      "Cuma 2 dari 12 yang pindah",
      "Yang biru pergi",
    ],
    captions: [
      "Ada tiga database di sekeliling ring. Setiap key milik database pertama setelahnya, searah jarum jam, dan memakai warnanya",
      "Database keempat, yang hijau, dapat tempat di antara biru dan kuning",
      "Cuma 2 key di antara biru dan hijau yang pindah pemilik, karena sekarang hijau yang pertama setelahnya. 10 yang lain tetap di tempatnya",
      "Sekarang biru keluar dari ring. Keempat key-nya masuk ke database berikutnya, yaitu hijau, yang sekarang punya 6 key",
    ],
    actions: [
      "Tambah satu database",
      "Cari pemilik barunya",
      "Keluarkan yang biru",
    ],
    alt: [
      "Komidi putar dari atas dengan database merah, biru, dan kuning, dan dua belas key. Empat merah, empat biru, dan empat kuning",
      "Database hijau berdiri di antara biru dan kuning. Key-nya belum berubah",
      "Dua key di antara biru dan hijau sekarang hijau, dengan lingkaran putus-putus di sekelilingnya. Yang lain tetap sama",
      "Yang biru sudah tidak ada. Empat key-nya sekarang hijau, jadi hijau punya enam, merah empat, dan kuning dua",
    ],
  },
  "two-gates": {
    signs: [
      "Yang satu menelepon yang lain",
      "Teleponnya putus",
      "Terus jalan: T7 masuk dua-duanya",
      "Saat yang sama, tapi berhenti",
    ],
    captions: [
      "Seorang pengunjung masuk lewat pintu kiri dengan tiket T7. Pintu itu menelepon yang lain, jadi keduanya tahu T7 sudah dipakai",
      "Lalu teleponnya putus. Ada yang menunjukkan tiket T7 di pintu kanan, dan pintu itu tidak bisa tahu kalau tiketnya sudah dipakai",
      "Pilihan 1: terus jalan. Semua orang bisa masuk, tapi sekarang ada dua orang di dalam dengan satu tiket. Itu baru ketahuan waktu teleponnya tersambung lagi",
      "Pilihan 2: berhenti sampai teleponnya tersambung lagi. T7 tidak bisa dipakai dua kali, tapi pengunjung yang jujur harus menunggu di luar",
    ],
    actions: ["Putuskan teleponnya", "Terus izinkan masuk", "Berhenti saja"],
    alt: [
      "Dua pintu di pagar dengan kabel di antaranya. Kelinci dengan tiket T7 berdiri di pintu kiri yang terbuka",
      "Kabelnya putus. Kelinci pertama sudah di dalam. Kelinci kedua dengan tiket T7 berdiri di depan pintu kanan yang tertutup",
      "Dua-duanya terbuka, dengan kelinci bertiket T7 di masing-masing pintu. Papannya bertuliskan T7, T7",
      "Dua-duanya tertutup. Kelinci pertama ada di dalam, dan lima yang sedih berdiri di luar, satu di antaranya dengan tiket T7",
    ],
  },
  knocking: {
    signs: [
      "3 orang, 3 ketukan",
      "Dia pingsan sebentar",
      "Dia kembali: 3 orang, 18 ketukan",
      "Cuma satu setiap kali",
    ],
    captions: [
      "Tiga pengunjung masing-masing mengetuk satu kali, dan petugasnya sanggup mengejar. Satu ketukan adalah satu request ke server",
      "Servernya hilang sebentar. Tidak ada yang dapat jawaban, jadi semua pengunjung mengetuk lagi, dan itulah retry",
      "Petugasnya kembali, tapi sekarang ada 18 ketukan dari 3 orang. Selama dia mengerjakan yang lama, pengunjung terus mengetuk, jadi dia tidak bisa mengejar",
      "Sekarang ada palang yang mengizinkan satu pengunjung setiap kali, seperti rate limit. Dia sanggup mengejar lagi, dan tidak ada alasan untuk mengetuk dua kali",
    ],
    actions: [
      "Hilangkan servernya",
      "Kembalikan servernya",
      "Batasi yang masuk",
    ],
    alt: [
      "Pinguin yang senang di meja dengan tiga ketukan di atasnya, dan tiga kelinci yang senang",
      "Pinguinnya jatuh. Ada sembilan ketukan di meja, dan kelincinya terus mengetuk",
      "Pinguinnya berdiri lagi dan berkeringat, di belakang tiga tumpukan ketukan yang tinggi. Kelincinya sedih dan masih mengetuk",
      "Di depan mejanya ada palang. Satu kelinci sudah melewatinya dan senang, dengan satu ketukan di meja. Dua yang lain menunggu",
    ],
  },
  "way-back": {
    stops: ["Kursi", "Uang", "Tiket"],
    signs: [
      "Tiga tujuan untuk satu tiket",
      "Kursinya milik Ana",
      "Dia sudah membayar",
      "Printernya rusak",
      "Balikkan semuanya",
    ],
    captions: [
      "Untuk dapat tiket, Ana melewati tiga layanan: satu menahan kursinya, satu mengambil uangnya, dan satu mencetak tiketnya",
      "Langkah 1 berhasil: kursinya ditahan untuk Ana. Untuk membatalkan langkah ini, kursinya dilepas",
      "Langkah 2 berhasil: Ana sudah membayar. Untuk membatalkan langkah ini, uangnya dikembalikan",
      "Langkah 3 gagal. Ana sudah membayar tapi tidak punya tiket, dan tidak ada transaction yang membatalkan dua langkah pertama",
      "Jadi saga membatalkannya satu per satu, mulai dari yang terakhir. Uang Ana dikembalikan dulu, lalu kursinya dilepas",
    ],
    actions: [
      "Tahan kursinya",
      "Bayar",
      "Cetak tiketnya",
      "Batalkan langkahnya",
    ],
    alt: [
      "Kelinci dengan sebuah koin di depan tiga tujuan: kursi, toples, dan printer",
      "Di kursinya ada kertas bertuliskan Ana",
      "Koinnya ada di toples",
      "Di printernya ada tanda silang merah, dan kelincinya sedih",
      "Ada panah kembali dari printer ke toples dan dari toples ke kursi. Toplesnya kosong, kertasnya hilang, dan kelincinya punya koinnya lagi",
    ],
  },
}

export const words = { en, id }
