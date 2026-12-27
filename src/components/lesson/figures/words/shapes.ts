// The words in the drawings of Algorithms Intermediate. They load with the lessons that
// use them.
const en = {
  brackets: {
    captions: [
      "She reads the code from left to right. Next to her is an empty pile",
      "[ and ( open, so each one is a new plate on the pile. The ( is on top",
      ") closes. The plate on top is a (, so they belong together and it comes off",
      "] closes. Now [ is on top, and that fits too. Nothing is left, so all is well",
      "Other code: ] comes, but the plate on top is a (. Something is wrong here",
    ],
    actions: ["Read [ and (", "Read a and )", "Read ]", "Try other code"],
    alt: [
      "Five stones with the signs [ ( a ) ] in a row, and an ant under the first one. The stool next to them is empty",
      "Two plates lie on the stool, [ at the bottom and ( on top",
      "The ant is at ). Only the plate with [ is left",
      "The ant is at ]. The stool is empty, with a green check mark, and she smiles",
      "The stones say [ ( a ] ). The ant is at ], and the plate on top says (. There's a red cross, and she looks sad",
    ],
  },
  line: {
    counts: [
      "5 are waiting",
      "4 moved up",
      "3 moved up",
      "Nobody moves",
      "Nobody moves",
    ],
    captions: [
      "Five orders, and ana is first",
      "shift: ana is out of the line, and the four behind her all move up a place",
      "budi is next, and again everyone behind him moves",
      "Now the other way: they all stay where they are, and a flag says whose turn it is",
      "ana is done, so the flag goes to budi. That's one step, however long the line is",
    ],
    actions: ["Serve ana", "Serve budi", "Use a flag", "Serve ana"],
    alt: [
      "Five ants with name tags stand in front of a counter: ana, budi, eka, cici and dodi",
      "ana is gone. The other four each stand one place further to the front, with a red arrow over them",
      "budi is gone too. The last three moved up again",
      "All five are back in their places. A flag that says turn is over ana",
      "ana has a green check mark and still stands there. The flag is over budi now",
    ],
  },
  rooms: {
    captions: [
      "How many leaves are in the hill? She only sees the three in her own room",
      "She asks the rooms behind hers, and those ask the ones behind them",
      "The deepest room has no rooms behind it. That ant knows it right away: 2",
      "Now the others can answer. On the left 1 + 2 makes 3, on the right it's 4",
      "And she adds it up: 3 of her own, plus 3, plus 4 makes 10",
    ],
    actions: ["Ask", "Wait for the deepest", "Go up a level", "Add it up"],
    alt: [
      "Four rooms with an ant in each. At the top 3 leaves, under it a room with 1 and a room with 4, and under the left one a room with 2",
      "There's a question mark over the ants in the three lower rooms",
      "The ant in the deepest room has the answer 2",
      "The two rooms in the middle have the answers 3 and 4",
      "The ant at the top has the answer 10",
    ],
  },
  door: {
    sorted: "From small to big",
    counts: ["0 looks", "1 look", "2 looks", "3 looks", "3 looks"],
    captions: [
      "Two lines, each from small to big. The smallest of all has to be 2 or 3, the ones in front",
      "2 is smaller than 3 and goes in. Now 5 and 3 are in front",
      "3 is smaller than 5, so that one is next",
      "4 is smaller than 5 too. The lower line is empty now",
      "Nobody left to compare with, so 5 and 7 walk in as they are. All in order",
    ],
    actions: [
      "Look at the fronts",
      "Look again",
      "Look again",
      "Let the rest in",
    ],
    alt: [
      "On the right two lines of ants in front of a door: 2, 5, 7 and 3, 4. The bigger the number, the bigger the ant. The tags of 2 and 3 are lit",
      "2 is inside. The tags of 5 and 3 are lit",
      "2 and 3 are inside. The tags of 5 and 4 are lit",
      "2, 3 and 4 are inside. Only 5 and 7 are still outside",
      "All five are inside, from 2 to 7",
    ],
  },
  rounds: {
    counts: ["8 pots", "8 moves", "16 moves", "24 moves"],
    rows: ["alone", "pairs", "fours", "one row"],
    captions: [
      "Eight pots, each in a room of its own. One pot is always in order",
      "Merge them two by two. All 8 pots move once",
      "Merge the pairs into fours. 8 moves again",
      "One more round, and it's done: 3 rounds of 8 pots. With 16 pots it would be 4 rounds of 16",
    ],
    actions: ["Make pairs", "Make fours", "Make one row"],
    alt: [
      "Eight pots in eight small rooms, with the numbers 6, 2, 8, 5, 1, 7, 4 and 3",
      "A floor below, four rooms with two pots each: 2 6, 5 8, 1 7 and 3 4",
      "A floor below that, two rooms with four pots: 2 5 6 8 and 1 3 4 7",
      "At the bottom one room with all eight pots, from 1 to 8",
    ],
  },
  rings: {
    out: "way out",
    counts: [
      "Start",
      "1 room away",
      "2 rooms away",
      "3 rooms away",
      "Shortest: 3",
    ],
    captions: [
      "Which way out goes through the fewest rooms?",
      "First every room next to hers. Those are 1 away",
      "Then every room next to those that has no number yet: 2 away",
      "And again. The way out gets a 3, the first time anyone reaches it",
      "Walk back over the numbers, 3, 2, 1, and there's the way. The others are longer",
    ],
    actions: ["One ring", "Next ring", "Next ring", "Show the way"],
    alt: [
      "Ten round rooms with tunnels between them. An ant stands on the left, and the way out is on the right",
      "The two rooms next to the start have a 1",
      "Three more rooms have a 2",
      "Three more have a 3, and the way out is one of them. One room has no number yet",
      "A red line runs from the start through 1 and 2 to the way out at 3",
    ],
  },
}

const id: typeof en = {
  brackets: {
    captions: [
      "Dia membaca kodenya dari kiri ke kanan. Di sebelahnya ada tumpukan yang masih kosong",
      "[ dan ( itu kurung buka, jadi masing-masing jadi piring baru di tumpukan. Yang paling atas (",
      ") itu kurung tutup. Piring paling atas (, jadi mereka sepasang dan piringnya diambil",
      "] juga kurung tutup. Sekarang yang paling atas [, dan itu cocok. Tidak ada yang tersisa, jadi semuanya beres",
      "Kode lain: ketemu ], padahal piring paling atas (. Ada yang salah di sini",
    ],
    actions: ["Baca [ dan (", "Baca a dan )", "Baca ]", "Coba kode lain"],
    alt: [
      "Lima batu berderet dengan tanda [ ( a ) ], dan seekor semut di bawah yang pertama. Bangku di sebelahnya kosong",
      "Ada dua piring di bangku, [ di bawah dan ( di atas",
      "Semutnya ada di ). Tinggal piring dengan tanda [",
      "Semutnya ada di ]. Bangkunya kosong, ada tanda centang hijau, dan dia tersenyum",
      "Batunya bertuliskan [ ( a ] ). Semutnya ada di ], dan piring paling atas bertanda (. Ada tanda silang merah, dan dia sedih",
    ],
  },
  line: {
    counts: [
      "5 menunggu",
      "4 bergeser",
      "3 bergeser",
      "Tidak ada geser",
      "Tidak ada geser",
    ],
    captions: [
      "Ada lima pesanan, dan ana paling depan",
      "shift: ana keluar dari antrean, dan empat yang di belakangnya maju satu tempat semua",
      "budi berikutnya, dan semua yang di belakangnya geser lagi",
      "Sekarang cara satunya: semua tetap di tempatnya, dan sebuah bendera menunjukkan giliran siapa",
      "ana selesai, jadi benderanya pindah ke budi. Itu satu langkah, sepanjang apa pun antreannya",
    ],
    actions: ["Layani ana", "Layani budi", "Pakai bendera", "Layani ana"],
    alt: [
      "Lima semut dengan tanda nama berdiri di depan meja dapur: ana, budi, eka, cici, dan dodi",
      "ana sudah pergi. Keempat yang lain maju satu tempat, dengan panah merah di atasnya",
      "budi juga sudah pergi. Tiga yang terakhir maju lagi",
      "Kelimanya kembali ke tempatnya. Bendera bertuliskan turn ada di atas ana",
      "ana punya tanda centang hijau dan masih berdiri di situ. Benderanya sekarang di atas budi",
    ],
  },
  rooms: {
    captions: [
      "Ada berapa daun di sarang ini? Dia cuma melihat tiga daun di ruangannya sendiri",
      "Dia bertanya ke ruangan di belakangnya, dan mereka bertanya ke ruangan di belakang mereka",
      "Ruangan paling dalam tidak punya ruangan lagi di belakangnya. Semutnya langsung tahu: 2",
      "Sekarang yang lain bisa menjawab. Yang kiri 1 + 2 jadi 3, yang kanan 4",
      "Lalu dia menjumlahkannya: 3 miliknya, ditambah 3, ditambah 4 jadi 10",
    ],
    actions: [
      "Tanya",
      "Tunggu yang terdalam",
      "Naik satu tingkat",
      "Jumlahkan",
    ],
    alt: [
      "Empat ruangan, masing-masing dengan seekor semut. Yang paling atas berisi 3 daun, di bawahnya ruangan berisi 1 dan ruangan berisi 4, dan di bawah yang kiri ruangan berisi 2",
      "Ada tanda tanya di atas semut di tiga ruangan bawah",
      "Semut di ruangan paling dalam punya jawaban 2",
      "Dua ruangan di tengah punya jawaban 3 dan 4",
      "Semut paling atas punya jawaban 10",
    ],
  },
  door: {
    sorted: "Dari kecil ke besar",
    counts: [
      "0 kali lihat",
      "1 kali lihat",
      "2 kali lihat",
      "3 kali lihat",
      "3 kali lihat",
    ],
    captions: [
      "Dua barisan, masing-masing dari kecil ke besar. Yang terkecil pasti 2 atau 3, yang berdiri paling depan",
      "2 lebih kecil dari 3, jadi dia masuk. Sekarang yang di depan 5 dan 3",
      "3 lebih kecil dari 5, jadi dia berikutnya",
      "4 juga lebih kecil dari 5. Barisan bawah sekarang habis",
      "Sudah tidak ada pembandingnya, jadi 5 dan 7 tinggal masuk. Semuanya urut",
    ],
    actions: [
      "Lihat yang di depan",
      "Lihat lagi",
      "Lihat lagi",
      "Biarkan sisanya masuk",
    ],
    alt: [
      "Di kanan ada dua barisan semut di depan pintu: 2, 5, 7 dan 3, 4. Makin besar angkanya, makin besar semutnya. Tanda 2 dan 3 menyala",
      "2 sudah di dalam. Tanda 5 dan 3 menyala",
      "2 dan 3 sudah di dalam. Tanda 5 dan 4 menyala",
      "2, 3, dan 4 sudah di dalam. Tinggal 5 dan 7 yang di luar",
      "Kelimanya di dalam, dari 2 sampai 7",
    ],
  },
  rounds: {
    counts: ["8 kendi", "8 kali pindah", "16 kali pindah", "24 kali pindah"],
    rows: ["sendiri", "berdua", "berempat", "satu deret"],
    captions: [
      "Delapan kendi, masing-masing di ruangannya sendiri. Satu kendi selalu terurut",
      "Gabungkan dua-dua. Kedelapan kendi pindah satu kali",
      "Gabungkan pasangannya jadi empat. 8 kali pindah lagi",
      "Satu putaran lagi, dan selesai: 3 putaran untuk 8 kendi. Dengan 16 kendi jadi 4 putaran untuk 16",
    ],
    actions: ["Jadikan pasangan", "Jadikan berempat", "Jadikan satu deret"],
    alt: [
      "Delapan kendi di delapan ruangan kecil, dengan angka 6, 2, 8, 5, 1, 7, 4, dan 3",
      "Di lantai bawahnya empat ruangan berisi dua kendi: 2 6, 5 8, 1 7, dan 3 4",
      "Di bawahnya lagi dua ruangan berisi empat kendi: 2 5 6 8 dan 1 3 4 7",
      "Paling bawah satu ruangan berisi kedelapan kendi, dari 1 sampai 8",
    ],
  },
  rings: {
    out: "keluar",
    counts: [
      "Mulai",
      "Jarak 1 ruangan",
      "Jarak 2 ruangan",
      "Jarak 3 ruangan",
      "Terpendek: 3",
    ],
    captions: [
      "Jalan keluar mana yang melewati paling sedikit ruangan?",
      "Pertama semua ruangan di sebelahnya. Jaraknya 1",
      "Lalu semua ruangan di sebelah yang tadi, yang belum punya angka: jaraknya 2",
      "Sekali lagi. Jalan keluar dapat angka 3, waktu pertama kali tercapai",
      "Berjalan mundur menurut angkanya, 3, 2, 1, dan itulah jalannya. Yang lain lebih panjang",
    ],
    actions: [
      "Satu lingkaran",
      "Lingkaran berikutnya",
      "Lingkaran berikutnya",
      "Tunjukkan jalannya",
    ],
    alt: [
      "Sepuluh ruangan bulat dengan terowongan di antaranya. Semutnya di kiri, dan jalan keluarnya di kanan",
      "Dua ruangan di sebelah titik awal punya angka 1",
      "Tiga ruangan lagi punya angka 2",
      "Tiga ruangan lagi punya angka 3, dan jalan keluar salah satunya. Satu ruangan belum punya angka",
      "Garis merah dari titik awal lewat 1 dan 2 sampai ke jalan keluar di 3",
    ],
  },
}

export const words = { en, id }
