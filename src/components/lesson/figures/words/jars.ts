// The words in the drawings of Git Basic.
const en = {
  jars: {
    captions: [
      "The town on the table is your project",
      "A commit puts a copy of the whole town in a jar. The town stays on the table",
      "You go on: a blue roof and a tree",
      "The next jar has the whole town again, also the house nobody touched",
      "Then a mug falls over",
      "Nothing is lost. A copy comes out of the last jar, and the jar stays full",
    ],
    actions: [
      "Make a commit",
      "Change something",
      "Make another commit",
      "Bad luck",
      "Get it back",
    ],
    alt: [
      "A squirrel at a table with a little town on it: a house and a café. The shelf is empty",
      "Jar 1 stands on the shelf with the same town in it. The town on the table is still there",
      "The café on the table has a blue roof now, and there's a tree next to it. Jar 1 still has the old town",
      "Jar 2 stands next to jar 1. It has the house, the café with the blue roof, and the tree",
      "The town on the table is knocked over in a puddle of coffee. Both jars are fine",
      "The town stands on the table again with its blue roof and its tree, and jar 2 is still full",
    ],
  },
  tray: {
    captions: [
      "Two things are new on the table: a tree that's done, and half a bridge",
      "git add puts the tree on the tray. The bridge isn't ready",
      "The commit takes what's on the tray, and only that",
      "The half bridge is still on the table. You can go on with it",
    ],
    actions: ["Add the tree", "Make the commit", "And the bridge?"],
    alt: [
      "On the table a town with a tree and an unfinished bridge. On the tray next to it the town without either of them, the same as in jar 1",
      "The tree is on the tray now too. The bridge is only on the table",
      "Jar 2 has the town with the tree, and no bridge",
      "A dotted circle around the half bridge on the table",
    ],
  },
  oldKey: {
    captions: [
      "Oh no. There's a key in jar 2",
      "The next jar doesn't have it. Problem solved?",
      "Whoever gets your project gets every jar. The key is still in the old one",
      "What helps is another lock. The old key doesn't fit anymore",
    ],
    actions: ["Take the key out", "Let someone look", "Change the lock"],
    alt: [
      "Two jars on a shelf. In the second one there's a golden key in front of the town. A chest has a golden lock. The squirrel is shocked",
      "A third jar without a key. The squirrel is happy",
      "A raccoon looks at jar 2 through a magnifying glass, right at the key",
      "The chest has a blue lock now, and the squirrel holds a blue key. The raccoon stands there with the golden one, and a red cross says it doesn't work",
    ],
  },
  labels: {
    captions: [
      "Two commits, and a tag that says main on the newest one",
      "A new branch is one more tag on the same jar. Nothing was copied",
      "The next commit takes the tag you're on along. main stays where it is",
      "Back on main, the table shows the town from main's jar. The cake is safe in the other one",
    ],
    actions: ["Make a branch", "Make a commit", "Go back to main"],
    alt: [
      "Jars 1 and 2 on a shelf. A dark tag with main hangs under jar 2. The town on the table looks like jar 2",
      "Under jar 2 there are two tags now: main, and a dark one with cakes",
      "Jar 3 has a cake in the town, and the dark tag cakes hangs under it. main still hangs under jar 2",
      "The tag main is dark again. The town on the table has no cake, and jar 3 still has it",
    ],
  },
  roofs: {
    captions: [
      "On main the café got a red roof, on prices a blue one",
      "Git puts the tree and the bench together by itself. But which roof?",
      "Only you know. You choose blue",
      "Then you make the commit, and main has everything",
    ],
    actions: ["Merge them", "Decide", "Finish the merge"],
    alt: [
      "Two jars. The one with the tag main has a red roof and a tree, the one with prices a blue roof and a bench. The table is empty",
      "The town on the table has the tree and the bench, and a café without a roof. A red and a blue roof float above it, with a question mark",
      "The blue roof is on the café, and the red one lies on the floor",
      "A new jar with the tag main has the blue roof, the tree and the bench",
    ],
  },
}

const id: typeof en = {
  jars: {
    captions: [
      "Kota di atas meja itu proyekmu",
      "Commit menaruh salinan seluruh kota di dalam toples. Kotanya tetap di meja",
      "Kamu lanjut: atap biru dan sebuah pohon",
      "Toples berikutnya berisi seluruh kota lagi, juga rumah yang tidak disentuh",
      "Lalu sebuah cangkir tumpah",
      "Tidak ada yang hilang. Salinannya keluar dari toples terakhir, dan toplesnya tetap penuh",
    ],
    actions: [
      "Buat commit",
      "Ubah sesuatu",
      "Buat commit lagi",
      "Sial",
      "Ambil lagi",
    ],
    alt: [
      "Seekor tupai di dekat meja dengan kota kecil di atasnya: sebuah rumah dan sebuah kafe. Raknya kosong",
      "Toples 1 ada di rak dengan kota yang sama di dalamnya. Kota di meja masih ada",
      "Kafe di meja sekarang beratap biru, dan ada pohon di sebelahnya. Toples 1 masih berisi kota yang lama",
      "Toples 2 ada di sebelah toples 1. Isinya rumah, kafe beratap biru, dan pohon",
      "Kota di meja roboh dalam genangan kopi. Kedua toples baik-baik saja",
      "Kotanya berdiri lagi di meja dengan atap biru dan pohonnya, dan toples 2 masih penuh",
    ],
  },
  tray: {
    captions: [
      "Ada dua yang baru di meja: pohon yang sudah jadi, dan setengah jembatan",
      "git add menaruh pohonnya di nampan. Jembatannya belum siap",
      "Commit mengambil yang ada di nampan, dan cuma itu",
      "Setengah jembatannya masih di meja. Kamu bisa melanjutkannya",
    ],
    actions: ["Tambahkan pohonnya", "Buat commit", "Lalu jembatannya?"],
    alt: [
      "Di meja ada kota dengan pohon dan jembatan yang belum jadi. Di nampan sebelahnya ada kota tanpa keduanya, sama seperti di toples 1",
      "Pohonnya sekarang juga ada di nampan. Jembatannya cuma ada di meja",
      "Toples 2 berisi kota dengan pohon, tanpa jembatan",
      "Lingkaran putus-putus di sekitar setengah jembatan di meja",
    ],
  },
  oldKey: {
    captions: [
      "Waduh. Ada kunci di toples 2",
      "Toples berikutnya tidak punya. Beres?",
      "Siapa pun yang menerima proyekmu menerima semua toples. Kuncinya masih ada di yang lama",
      "Yang membantu itu gembok lain. Kunci lamanya tidak cocok lagi",
    ],
    actions: ["Keluarkan kuncinya", "Biarkan orang melihat", "Ganti gemboknya"],
    alt: [
      "Dua toples di rak. Di toples kedua ada kunci emas di depan kota. Sebuah peti punya gembok emas. Tupainya kaget",
      "Toples ketiga tanpa kunci. Tupainya senang",
      "Seekor rakun melihat toples 2 lewat kaca pembesar, tepat ke kuncinya",
      "Petinya sekarang punya gembok biru, dan tupainya memegang kunci biru. Rakunnya berdiri dengan kunci emas, dan silang merah bilang kuncinya tidak cocok",
    ],
  },
  labels: {
    captions: [
      "Dua commit, dan label bertuliskan main di yang terbaru",
      "Branch baru itu satu label lagi di toples yang sama. Tidak ada yang disalin",
      "Commit berikutnya membawa label tempatmu berada. main tetap di tempatnya",
      "Kembali di main, meja menunjukkan kota dari toples main. Kuenya aman di toples yang lain",
    ],
    actions: ["Buat branch", "Buat commit", "Kembali ke main"],
    alt: [
      "Toples 1 dan 2 di rak. Label gelap bertuliskan main tergantung di bawah toples 2. Kota di meja sama seperti toples 2",
      "Di bawah toples 2 sekarang ada dua label: main, dan yang gelap bertuliskan cakes",
      "Toples 3 punya kue di kotanya, dan label gelap cakes tergantung di bawahnya. main masih di bawah toples 2",
      "Label main gelap lagi. Kota di meja tidak punya kue, dan toples 3 masih punya",
    ],
  },
  roofs: {
    captions: [
      "Di main kafenya dapat atap merah, di prices atap biru",
      "Pohon dan bangkunya digabungkan Git sendiri. Tapi atap yang mana?",
      "Cuma kamu yang tahu. Kamu pilih biru",
      "Lalu kamu membuat commit, dan main punya semuanya",
    ],
    actions: ["Gabungkan", "Putuskan", "Selesaikan merge"],
    alt: [
      "Dua toples. Yang berlabel main punya atap merah dan pohon, yang berlabel prices atap biru dan bangku. Mejanya kosong",
      "Kota di meja punya pohon dan bangku, dan kafe tanpa atap. Atap merah dan atap biru melayang di atasnya, dengan tanda tanya",
      "Atap biru ada di kafe, dan yang merah tergeletak di lantai",
      "Toples baru berlabel main punya atap biru, pohon, dan bangku",
    ],
  },
}

export const words = { en, id }
