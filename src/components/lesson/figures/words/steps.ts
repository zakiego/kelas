// The words in the drawings of Algorithms Basic. They load with the lessons that use
// them.
const en = {
  pots: {
    where: "where?",
    counts: ["0 steps", "1 step", "5 steps", "8 steps"],
    captions: [
      "The ant is looking for honey. She can't see what's in a closed pot, so she has to open them one by one",
      "There's a leaf in the first pot. Opening one pot is 1 step",
      "The honey is in the fifth pot. She opened 5 pots to find it, so this search took 5 steps",
      "This time none of the pots has honey. She only knows that after opening all 8, so it took 8 steps",
    ],
    actions: ["Open a pot", "Keep looking", "Try without honey"],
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
      "4 photos. Each ant holds one photo and has to compare it with all 4, on a floor of her own",
      "The first ant compares her photo with all 4. Each lamp is one comparison, so that's 4 steps",
      "The other ants do the same with their photos. 4 ants with 4 comparisons each is 4 × 4 = 16 steps",
      "With 8 photos there are 8 ants, and each of them makes 8 comparisons: 64 steps. The red box shows the 16 from before",
    ],
    actions: ["Compare one photo", "Compare them all", "Double the photos"],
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
      "Someone at the door says she's budi. The guard has to find out if budi is already inside",
      "The guard checks the guests one by one, like includes does. budi is the fourth, so it takes 4 steps",
      "Now the guard has a board with a hook for each letter. Every guest hangs up their name when they come in, which is one step per guest",
      "The same question again. The guard only looks at the hook for b, so it takes 1 step, however many guests are inside",
    ],
    actions: ["Check one by one", "Put up a board", "Ask again"],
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
      "15 pots, sorted from light to heavy. The ant has to find the one that weighs 47 grams",
      "The pot in the middle weighs 30 grams. That's too light, so she can skip it and all the pots before it",
      "The middle one of the pots that are left weighs 52. That's too heavy, so she can skip it and all the pots after it",
      "41 grams is too light, so she skips everything up to there. Only one pot is left",
      "It weighs 47 grams. She found it after 4 looks. From the first pot on, it would have taken 11",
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
      "Every rung of a ladder is one step. These are the four kinds of growth, for a list with 4 items",
      "The list has 8 items now. O(1) stays at 1 step, O(log n) gets one step more, and O(n) gets twice as many. O(n²) goes from 16 to 64, so it no longer fits in the picture",
      "Now it has 16 items. O(1) and O(log n) hardly changed, and O(n) doubled again. O(n²) is four times as deep again: 256 steps",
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
      "Semutnya mencari madu. Isi kendi yang tertutup tidak kelihatan, jadi dia harus membukanya satu per satu",
      "Isi kendi pertama daun. Membuka satu kendi itu 1 langkah",
      "Madunya ada di kendi kelima. Dia membuka 5 kendi sampai ketemu, jadi pencarian ini 5 langkah",
      "Kali ini tidak ada kendi yang berisi madu. Dia baru tahu setelah membuka semuanya, jadi 8 langkah",
    ],
    actions: ["Buka satu kendi", "Cari terus", "Coba tanpa madu"],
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
      "Ada 4 foto. Setiap semut memegang satu foto dan harus membandingkannya dengan keempatnya, di lantainya sendiri",
      "Semut pertama membandingkan fotonya dengan keempat foto. Satu lampu itu satu perbandingan, jadi 4 langkah",
      "Semut yang lain melakukan hal yang sama dengan fotonya. 4 semut, masing-masing 4 perbandingan: 4 × 4 = 16 langkah",
      "Kalau fotonya 8, semutnya juga 8, dan masing-masing membuat 8 perbandingan: 64 langkah. Kotak merah itu 16 langkah yang tadi",
    ],
    actions: [
      "Bandingkan satu foto",
      "Bandingkan semuanya",
      "Gandakan fotonya",
    ],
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
      "Ada yang datang dan bilang namanya budi. Penjaga harus tahu apakah budi sudah ada di dalam",
      "Penjaga mengecek tamunya satu per satu, seperti includes. budi ada di urutan keempat, jadi butuh 4 langkah",
      "Sekarang penjaga punya papan dengan satu gantungan untuk setiap huruf. Setiap tamu menggantungkan namanya waktu masuk, satu langkah per tamu",
      "Pertanyaannya sama lagi. Penjaga cuma melihat gantungan b, jadi butuh 1 langkah, sebanyak apa pun tamu di dalam",
    ],
    actions: ["Cek satu per satu", "Pasang papan", "Tanya lagi"],
    alt: [
      "Seekor semut di luar pintu bilang budi. Di dalam ada penjaga, dan di belakangnya empat semut dengan tanda nama: ana, cici, eka, dan budi",
      "Penjaganya ada di sebelah semut keempat, yang tanda namanya budi. Semut yang sudah dicek diberi nomor 1 sampai 4",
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
      "15 kendi, diurutkan dari yang ringan sampai yang berat. Semutnya harus mencari yang beratnya 47 gram",
      "Kendi yang di tengah beratnya 30 gram. Itu terlalu ringan, jadi kendi itu dan semua yang sebelumnya bisa diabaikan",
      "Kendi di tengah sisanya beratnya 52. Itu terlalu berat, jadi kendi itu dan semua yang setelahnya bisa diabaikan",
      "41 gram masih terlalu ringan, jadi semua sampai kendi itu diabaikan. Tinggal satu kendi",
      "Beratnya 47 gram. Ketemu setelah 4 kali lihat. Kalau mulai dari kendi pertama, butuh 11 kali",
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
      "Setiap anak tangga itu satu langkah. Ini empat jenis pertumbuhan, untuk daftar berisi 4",
      "Sekarang isi daftarnya 8. O(1) tetap 1 langkah, O(log n) bertambah satu langkah, dan O(n) jadi dua kali lipat. O(n²) naik dari 16 ke 64, jadi sudah tidak muat di gambar",
      "Sekarang isinya 16. O(1) dan O(log n) hampir tidak berubah, dan O(n) jadi dua kali lipat lagi. O(n²) jadi empat kali lebih dalam lagi: 256 langkah",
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
