// The words in the drawings of Algorithms Basic. They load with the lessons that use
// them.
const en = {
  pots: {
    where: "where?",
    counts: ["0 steps", "1 step", "5 steps", "8 steps"],
    captions: [
      "She wants honey, and a closed pot doesn't say what's in it",
      "She opens the first one. A leaf. That's one step",
      "The honey is in the fifth pot, so it takes five steps",
      "Another day there's no honey at all. She only knows that after the last pot",
    ],
    actions: ["Open a pot", "Go on", "Try another day"],
    alt: [
      "An ant stands in front of eight closed pots and thinks of honey. The sign says 0 steps",
      "The first pot is open, with a leaf in it. The sign says 1 step",
      "Five pots are open. The fifth has honey, and the ant smiles. The sign says 5 steps",
      "All eight pots are open and none has honey. The ant looks sad. The sign says 8 steps",
    ],
  },
  floors: {
    counts: ["0 steps", "4 steps", "16 steps", "64 steps"],
    captions: [
      "Four photos. Each ant takes one, and has all four on her floor to hold it next to",
      "The first ant walks past all of them. A lamp for every step: 4",
      "The others do the same on their own floors. 4 times 4 is 16",
      "Twice the photos: the floors get longer, and there are more of them. The red part is what you had",
    ],
    actions: ["Walk one floor", "Walk them all", "Double the photos"],
    alt: [
      "An ant hill with four floors. On each floor stands an ant with a photo, and there are four dark lamps, one under each photo at the top",
      "The four lamps on the first floor are lit",
      "The lamps on all four floors are lit, 16 in a square",
      "Eight floors with eight lamps each, all lit. A red frame around the first 16 fills only a quarter of the square",
    ],
  },
  guard: {
    counts: ["0 steps", "4 steps", "4 names up", "1 step"],
    captions: [
      "Someone at the door says she's budi. Is budi inside already?",
      "The guard walks past everybody until she finds budi. Four steps",
      "Now she has a board with a hook for every letter. Everyone hangs up their name on the way in, one step each",
      "The same question again. She knows which hook to look at: one step, however many are inside",
    ],
    actions: ["Check everyone", "Put up a board", "Ask again"],
    alt: [
      "An ant outside a door says budi. Inside stands a guard, and behind her four ants with name tags: ana, cici, eka and budi",
      "The guard is at the fourth ant, whose tag says budi. The ants she passed are numbered 1 to 4",
      "The guard is back at the door. Above her hangs a board with hooks from a to f. Each of the four names hangs under its first letter",
      "The guard looks at the hook for b, and the tag of budi lights up. She didn't leave her place",
    ],
  },
  halves: {
    wanted: "Find 47 grams",
    counts: ["0 looks", "1 look", "2 looks", "3 looks", "4 looks"],
    captions: [
      "15 pots, from light to heavy. Which one weighs 47 grams?",
      "The one in the middle weighs 30. Too light, so it and everything before it are out",
      "The middle of what's left weighs 52. Too heavy, so the other side goes",
      "41 is too light again. One pot is left",
      "47, after 4 looks. From the first pot on it would have taken 11",
    ],
    actions: [
      "Look in the middle",
      "Look again",
      "Look again",
      "Open the last one",
    ],
    alt: [
      "15 closed pots in a row, each one a bit bigger than the one before",
      "The pot in the middle is open and says 30. The left half is covered with soil",
      "A pot further to the right says 52, and the soil covers everything from there on too",
      "A pot that says 41 is covered as well, and one pot is left in the open",
      "The last pot says 47, and the ant smiles",
    ],
  },
  shafts: {
    unit: "1 rung = 1 step",
    counts: ["n = 4", "n = 8", "n = 16"],
    captions: [
      "One rung on the ladder is one step. Four ants, four ways to grow, and a list of 4",
      "The list doubles. O(1) stays, O(log n) digs one more, O(n) twice as deep. O(n²) is out of the picture",
      "Doubled once more. The first two hardly moved, and the last one is four times as deep again",
    ],
    actions: ["Double the list", "Double it again"],
    alt: [
      "Four shafts in the ground: O(1) is 1 rung deep, O(log n) 2, O(n) 4 and O(n²) 16",
      "O(1) is still 1 rung deep, O(log n) 3 and O(n) 8. O(n²) is 64 and goes on below the picture",
      "O(1) is 1 rung deep, O(log n) 4 and O(n) 16. O(n²) is 256 and goes on far below the picture",
    ],
  },
}

const id: typeof en = {
  pots: {
    where: "di mana?",
    counts: ["0 langkah", "1 langkah", "5 langkah", "8 langkah"],
    captions: [
      "Dia mau madu, tapi kendi yang tertutup tidak memberi tahu isinya",
      "Dia membuka yang pertama. Isinya daun. Itu satu langkah",
      "Madunya ada di kendi kelima, jadi butuh lima langkah",
      "Di hari lain madunya tidak ada. Dia baru tahu setelah kendi terakhir",
    ],
    actions: ["Buka satu kendi", "Lanjut", "Coba hari lain"],
    alt: [
      "Seekor semut berdiri di depan delapan kendi tertutup dan memikirkan madu. Papannya bertuliskan 0 langkah",
      "Kendi pertama terbuka, isinya daun. Papannya bertuliskan 1 langkah",
      "Lima kendi terbuka. Kendi kelima berisi madu, dan semutnya tersenyum. Papannya bertuliskan 5 langkah",
      "Kedelapan kendi terbuka dan tidak ada yang berisi madu. Semutnya sedih. Papannya bertuliskan 8 langkah",
    ],
  },
  floors: {
    counts: ["0 langkah", "4 langkah", "16 langkah", "64 langkah"],
    captions: [
      "Empat foto. Tiap semut memegang satu, dan di lantainya dia bandingkan dengan keempatnya",
      "Semut pertama berjalan melewati semuanya. Satu lampu untuk tiap langkah: 4",
      "Yang lain melakukan hal yang sama di lantainya sendiri. 4 kali 4 jadi 16",
      "Fotonya dua kali lipat: lantainya makin panjang, dan jumlahnya juga nambah. Kotak merah itu yang tadi",
    ],
    actions: ["Jalani satu lantai", "Jalani semuanya", "Gandakan fotonya"],
    alt: [
      "Sarang semut dengan empat lantai. Di tiap lantai ada semut yang memegang foto dan empat lampu yang mati, masing-masing di bawah satu foto di atas",
      "Empat lampu di lantai pertama menyala",
      "Lampu di keempat lantai menyala, 16 lampu membentuk persegi",
      "Delapan lantai dengan delapan lampu, semuanya menyala. Bingkai merah di sekeliling 16 lampu pertama cuma mengisi seperempat perseginya",
    ],
  },
  guard: {
    counts: ["0 langkah", "4 langkah", "4 nama", "1 langkah"],
    captions: [
      "Ada yang datang dan bilang namanya budi. Apa budi sudah di dalam?",
      "Penjaganya berjalan melewati semua orang sampai ketemu budi. Empat langkah",
      "Sekarang dia punya papan dengan satu gantungan untuk tiap huruf. Semua yang masuk menggantungkan namanya, satu langkah per orang",
      "Pertanyaannya sama. Dia tahu gantungan mana yang harus dilihat: satu langkah, sebanyak apa pun yang di dalam",
    ],
    actions: ["Cek semuanya", "Pasang papan", "Tanya lagi"],
    alt: [
      "Seekor semut di luar pintu bilang budi. Di dalam ada penjaga, dan di belakangnya empat semut dengan tanda nama: ana, cici, eka, dan budi",
      "Penjaganya ada di sebelah semut keempat, yang tanda namanya budi. Semut yang sudah dilewati diberi nomor 1 sampai 4",
      "Penjaganya kembali ke pintu. Di atasnya ada papan dengan gantungan dari a sampai f. Keempat nama tergantung di bawah huruf pertamanya",
      "Penjaganya melihat gantungan b, dan tanda nama budi menyala. Dia tidak beranjak dari tempatnya",
    ],
  },
  halves: {
    wanted: "Cari 47 gram",
    counts: [
      "0 kali lihat",
      "1 kali lihat",
      "2 kali lihat",
      "3 kali lihat",
      "4 kali lihat",
    ],
    captions: [
      "15 kendi, dari yang ringan sampai yang berat. Mana yang beratnya 47 gram?",
      "Yang di tengah beratnya 30. Terlalu ringan, jadi kendi itu dan semua yang sebelumnya gugur",
      "Tengah dari sisanya beratnya 52. Terlalu berat, jadi sisi satunya yang gugur",
      "41 terlalu ringan lagi. Tinggal satu kendi",
      "47, setelah 4 kali lihat. Kalau mulai dari kendi pertama, butuh 11",
    ],
    actions: [
      "Lihat yang di tengah",
      "Lihat lagi",
      "Lihat lagi",
      "Buka yang terakhir",
    ],
    alt: [
      "15 kendi tertutup berjajar, tiap kendi sedikit lebih besar dari yang sebelumnya",
      "Kendi di tengah terbuka dan bertuliskan 30. Setengah bagian kiri tertutup tanah",
      "Kendi yang lebih ke kanan bertuliskan 52, dan dari situ ke kanan juga tertutup tanah",
      "Kendi bertuliskan 41 ikut tertutup, dan tinggal satu kendi yang terlihat",
      "Kendi terakhir bertuliskan 47, dan semutnya tersenyum",
    ],
  },
  shafts: {
    unit: "1 anak tangga = 1 langkah",
    counts: ["n = 4", "n = 8", "n = 16"],
    captions: [
      "Satu anak tangga itu satu langkah. Empat semut, empat cara bertumbuh, dan daftar berisi 4",
      "Daftarnya dobel. O(1) tetap, O(log n) nambah satu, O(n) dua kali lebih dalam. O(n²) sudah keluar dari gambar",
      "Dobel sekali lagi. Dua yang pertama hampir tidak bergerak, dan yang terakhir jadi empat kali lebih dalam lagi",
    ],
    actions: ["Gandakan daftarnya", "Gandakan lagi"],
    alt: [
      "Empat lubang di tanah: O(1) sedalam 1 anak tangga, O(log n) 2, O(n) 4, dan O(n²) 16",
      "O(1) masih sedalam 1 anak tangga, O(log n) 3, dan O(n) 8. O(n²) sedalam 64 dan terus ke bawah gambar",
      "O(1) sedalam 1 anak tangga, O(log n) 4, dan O(n) 16. O(n²) sedalam 256 dan jauh ke bawah gambar",
    ],
  },
}

export const words = { en, id }
