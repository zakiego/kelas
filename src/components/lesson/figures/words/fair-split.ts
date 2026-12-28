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
      "Every sale has to be written down, and there's one turtle with one book. The color of a slip is the show it's for",
      "Four books now, one for each show. But nearly everybody wants Magic, so that turtle still does nearly all of it",
      "The same twelve slips, split by the buyer's name. Now each one gets three",
      "What does it cost? Magic is in all four books now, so for a question about the show she has to ask everybody",
    ],
    actions: ["Split by show", "Split by name", "Ask about Magic"],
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
      "Three databases stand around a carousel. Every key walks on, with the clock, until it meets one, and takes its color",
      "A fourth one is put in between, at some free place",
      "Only the keys right before it meet it first now. All the others keep what they had",
      "And when blue leaves, its keys walk on to the next one. That one gets all of them, so it's busy now",
    ],
    actions: ["Add one", "Let them walk again", "Take blue out"],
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
      "A visitor with ticket T7 goes in on the left. That gate phones the other one, so both know that T7 was used",
      "Then the line breaks. Somebody comes to the right gate with ticket T7. Nobody there can know that it was used",
      "They go on, and let people in. Now two are inside with one ticket. You find out when the line is back",
      "Or they stop until the line is back. Then T7 gets in once, and everybody honest waits outside",
    ],
    actions: ["Cut the line", "Let them in", "Or stop instead"],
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
      "Three visitors knock, and the clerk helps them one by one",
      "She faints for a few seconds. Nobody answers, so everybody knocks again",
      "She's back and works as hard as she can. But she's busy with old knocks, so nobody gets help in time, and they knock on",
      "Only when fewer get through, she catches up. Who waits knows it, so nobody has a reason to knock again",
    ],
    actions: ["Let her faint", "Get her up", "Let in one"],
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
      "Ana wants a ticket. That takes three stops, and each one belongs to somebody else",
      "At the first one, the seat gets her name",
      "At the second one she pays",
      "The third one fails. She has paid, and she has no ticket. Nobody can undo all of it in one go",
      "So each stop turns its own part around, the last one first: the money goes back, and then the seat is free",
    ],
    actions: ["Hold the seat", "Pay", "Print the ticket", "Go back"],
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
      "Tiap penjualan harus dicatat, dan cuma ada satu kura-kura dengan satu buku. Warna kertas itu pertunjukannya",
      "Sekarang empat buku, satu untuk tiap pertunjukan. Tapi hampir semua orang mau Sulap, jadi kura-kura itu tetap mengerjakan hampir semuanya",
      "Dua belas kertas yang sama, dibagi menurut nama pembeli. Sekarang masing-masing dapat tiga",
      "Apa harganya? Sulap sekarang ada di keempat buku, jadi untuk pertanyaan soal pertunjukan dia harus bertanya ke semuanya",
    ],
    actions: ["Bagi per pertunjukan", "Bagi per nama", "Tanya soal Sulap"],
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
      "Tiga database berdiri di sekeliling komidi putar. Tiap key berjalan searah jarum jam sampai bertemu salah satunya, lalu memakai warnanya",
      "Yang keempat ditaruh di antaranya, di tempat yang kosong",
      "Cuma key yang tepat sebelum dia yang sekarang bertemu dia lebih dulu. Semua yang lain tetap seperti tadi",
      "Dan kalau yang biru pergi, key-nya berjalan ke yang berikutnya. Yang itu dapat semuanya, jadi sekarang dia sibuk",
    ],
    actions: ["Tambah satu", "Jalankan lagi", "Keluarkan yang biru"],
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
      "Pengunjung dengan tiket T7 masuk di kiri. Pintu itu menelepon yang satunya, jadi dua-duanya tahu T7 sudah dipakai",
      "Lalu teleponnya putus. Ada yang datang ke pintu kanan dengan tiket T7. Tidak ada yang bisa tahu di sana bahwa itu sudah dipakai",
      "Mereka terus jalan, dan mengizinkan orang masuk. Sekarang ada dua orang di dalam dengan satu tiket. Ketahuannya nanti, waktu teleponnya tersambung lagi",
      "Atau mereka berhenti sampai teleponnya tersambung lagi. T7 cuma masuk sekali, dan semua yang jujur menunggu di luar",
    ],
    actions: ["Putuskan teleponnya", "Izinkan masuk", "Atau berhenti saja"],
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
      "Tiga pengunjung mengetuk, dan petugas melayani mereka satu per satu",
      "Dia pingsan beberapa detik. Tidak ada yang menjawab, jadi semua orang mengetuk lagi",
      "Dia sudah kembali dan bekerja sekeras mungkin. Tapi dia sibuk dengan ketukan lama, jadi tidak ada yang dilayani tepat waktu, dan mereka terus mengetuk",
      "Baru setelah lebih sedikit yang boleh lewat, dia bisa mengejar. Yang menunggu tahu gilirannya, jadi tidak ada alasan untuk mengetuk lagi",
    ],
    actions: ["Buat dia pingsan", "Bangunkan dia", "Izinkan satu saja"],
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
      "Ana mau satu tiket. Untuk itu ada tiga tujuan, dan masing-masing milik orang lain",
      "Di tujuan pertama, kursinya diberi namanya",
      "Di tujuan kedua dia membayar",
      "Yang ketiga gagal. Dia sudah membayar, dan tidak punya tiket. Tidak ada yang bisa membatalkan semuanya sekaligus",
      "Jadi tiap tujuan membalikkan bagiannya sendiri, dari yang terakhir: uangnya kembali, lalu kursinya kosong lagi",
    ],
    actions: ["Tahan kursinya", "Bayar", "Cetak tiketnya", "Kembali"],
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
