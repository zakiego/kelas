// The words in the drawings of Git Basic.
const en = {
  jars: {
    captions: [
      "The little town on the table is your project. There are no commits yet, so the shelf is empty",
      "The commit puts a copy of the whole town in jar 1. Your project stays on the table, so you can go on with it",
      "You change your project: the café gets a blue roof, and there's a new tree. Jar 1 doesn't change",
      "The second commit is a copy of the whole town again. The house is in it too, even though you didn't change it",
      "Coffee spills over the table, and your project is ruined. The commits are still fine",
      "Git puts a copy of the last commit back on the table. The commit itself stays in its jar",
    ],
    actions: [
      "Make a commit",
      "Change the project",
      "Make another commit",
      "Spill the coffee",
      "Get the last commit back",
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
      "There are two new things on the table: a finished tree and half a wall. The tray still looks like the last commit, jar 1",
      "git add puts the tree in the staging area, which is the tray. The wall isn't ready, so you don't add it",
      "The commit saves what's on the tray. So jar 2 has the tree, but not the wall",
      "The half wall is still on the table, in your folder. You can finish it and add it later",
    ],
    actions: ["Add the tree", "Make the commit", "Look at the wall"],
    alt: [
      "On the table a town with a tree and an unfinished wall of bricks. On the tray next to it the town without either of them, the same as in jar 1",
      "The tree is on the tray now too. The wall is only on the table",
      "Jar 2 has the town with the tree, and no wall",
      "A dotted circle around the half wall on the table",
    ],
  },
  oldKey: {
    captions: [
      "The key in jar 2 is a secret that got into a commit",
      "You delete it and commit again. Jar 3 doesn't have the key, but jar 2 didn't change",
      "Whoever gets your project gets all the commits. So a stranger can still find the key in jar 2",
      "So you put a new lock on the chest. The stranger still has the old key, but it doesn't open anything anymore",
    ],
    actions: ["Take the key out", "Share the project", "Change the lock"],
    alt: [
      "Two jars on a shelf. In the second one there's a golden key in front of the town. A chest has a golden lock. The squirrel is shocked",
      "A third jar without a key. The squirrel is happy",
      "A raccoon looks at jar 2 through a magnifying glass, right at the key",
      "The chest has a blue lock now, and the squirrel holds a blue key. The raccoon stands there with the golden one, and a red cross says it doesn't work",
    ],
  },
  labels: {
    captions: [
      "There are two commits. The branch main is a label on the newest one, and it's dark because you're on main",
      "A new branch is a second label on the same commit. No files were copied, and you're on cakes now",
      "You add a cake and commit. The label cakes moves to the new commit, because you're on it. main stays where it was",
      "You switch to main, so the table shows the town from main's commit. The cake isn't there, but it's still in jar 3",
    ],
    actions: ["Make a branch", "Make a commit", "Switch to main"],
    alt: [
      "Jars 1 and 2 on a shelf. A dark tag with main hangs under jar 2. The town on the table looks like jar 2",
      "Under jar 2 there are two tags now: main, and a dark one with cakes",
      "Jar 3 has a cake in the town, and the dark tag cakes hangs under it. main still hangs under jar 2",
      "The tag main is dark again. The town on the table has no cake, and jar 3 still has it",
    ],
  },
  roofs: {
    captions: [
      "On main the café got a red roof and there's a tree. On prices the same café got a blue roof, and there's a bench",
      "Git takes both the tree and the bench, because only one branch changed each of them. But both changed the roof, so that's a conflict",
      "You decide which roof is right. Here you keep the blue one and remove the red one",
      "Your commit finishes the merge. Now main has the blue roof, the tree and the bench",
    ],
    actions: ["Merge the branches", "Choose a roof", "Finish the merge"],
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
      "Kota kecil di atas meja adalah proyekmu. Belum ada commit, jadi raknya kosong",
      "Commit menaruh salinan seluruh kota di toples 1. Proyekmu tetap di meja, jadi bisa kamu lanjutkan",
      "Kamu mengubah proyekmu: kafenya dapat atap biru, dan ada pohon baru. Toples 1 tidak berubah",
      "Commit kedua juga salinan seluruh kota. Rumahnya ikut ada di dalamnya, walaupun tidak kamu ubah",
      "Kopi tumpah di meja, dan proyekmu rusak. Commit-nya masih baik-baik saja",
      "Git menaruh salinan commit terakhir kembali di meja. Commit-nya sendiri tetap ada di toplesnya",
    ],
    actions: [
      "Buat commit",
      "Ubah proyeknya",
      "Buat commit lagi",
      "Tumpahkan kopinya",
      "Ambil lagi commit terakhir",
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
      "Ada dua hal baru di meja: pohon yang sudah jadi dan tembok yang baru setengah. Isi nampannya masih sama seperti commit terakhir, toples 1",
      "git add menaruh pohonnya di staging area, yaitu nampannya. Temboknya belum siap, jadi tidak kamu tambahkan",
      "Commit menyimpan yang ada di nampan. Jadi di toples 2 ada pohonnya, tapi tidak ada temboknya",
      "Tembok yang setengah jadi masih di meja, yaitu di foldermu. Kamu bisa menyelesaikannya dan menambahkannya nanti",
    ],
    actions: ["Tambahkan pohonnya", "Buat commit", "Lihat temboknya"],
    alt: [
      "Di meja ada kota dengan pohon dan tembok bata yang belum jadi. Di nampan sebelahnya ada kota tanpa keduanya, sama seperti di toples 1",
      "Pohonnya sekarang juga ada di nampan. Temboknya cuma ada di meja",
      "Toples 2 berisi kota dengan pohon, tanpa tembok",
      "Lingkaran putus-putus di sekitar setengah tembok di meja",
    ],
  },
  oldKey: {
    captions: [
      "Kunci di toples 2 adalah rahasia yang masuk ke sebuah commit",
      "Kamu menghapusnya dan commit lagi. Toples 3 tidak berisi kunci, tapi toples 2 tidak berubah",
      "Siapa pun yang menerima proyekmu menerima semua commit. Jadi orang tak dikenal masih bisa menemukan kuncinya di toples 2",
      "Jadi kamu memasang gembok baru di petinya. Orang itu masih punya kunci lama, tapi kuncinya tidak bisa membuka apa pun lagi",
    ],
    actions: ["Keluarkan kuncinya", "Bagikan proyeknya", "Ganti gemboknya"],
    alt: [
      "Dua toples di rak. Di toples kedua ada kunci emas di depan kota. Sebuah peti punya gembok emas. Tupainya kaget",
      "Toples ketiga tanpa kunci. Tupainya senang",
      "Seekor rakun melihat toples 2 lewat kaca pembesar, tepat ke kuncinya",
      "Petinya sekarang punya gembok biru, dan tupainya memegang kunci biru. Rakunnya berdiri dengan kunci emas, dan silang merah bilang kuncinya tidak cocok",
    ],
  },
  labels: {
    captions: [
      "Ada dua commit. Branch main adalah label di commit terbaru, dan labelnya gelap karena kamu sedang di main",
      "Branch baru adalah label kedua di commit yang sama. Tidak ada file yang disalin, dan sekarang kamu di cakes",
      "Kamu menambahkan kue lalu commit. Label cakes pindah ke commit baru, karena kamu sedang di sana. main tetap di tempatnya",
      "Kamu pindah ke main, jadi di meja ada kota dari commit milik main. Kuenya tidak ada di sana, tapi masih ada di toples 3",
    ],
    actions: ["Buat branch", "Buat commit", "Pindah ke main"],
    alt: [
      "Toples 1 dan 2 di rak. Label gelap bertuliskan main tergantung di bawah toples 2. Kota di meja sama seperti toples 2",
      "Di bawah toples 2 sekarang ada dua label: main, dan yang gelap bertuliskan cakes",
      "Toples 3 punya kue di kotanya, dan label gelap cakes tergantung di bawahnya. main masih di bawah toples 2",
      "Label main gelap lagi. Kota di meja tidak punya kue, dan toples 3 masih punya",
    ],
  },
  roofs: {
    captions: [
      "Di main kafenya dapat atap merah, dan ada pohon. Di prices kafe yang sama dapat atap biru, dan ada bangku",
      "Git mengambil pohon dan bangkunya, karena masing-masing cuma diubah satu branch. Tapi atapnya diubah kedua branch, jadi itu konflik",
      "Kamu yang memutuskan atap mana yang benar. Di sini yang biru dipakai, dan yang merah dibuang",
      "Commit-mu menyelesaikan merge-nya. Sekarang main punya atap biru, pohon, dan bangku",
    ],
    actions: ["Gabungkan kedua branch", "Pilih atapnya", "Selesaikan merge"],
    alt: [
      "Dua toples. Yang berlabel main punya atap merah dan pohon, yang berlabel prices atap biru dan bangku. Mejanya kosong",
      "Kota di meja punya pohon dan bangku, dan kafe tanpa atap. Atap merah dan atap biru melayang di atasnya, dengan tanda tanya",
      "Atap biru ada di kafe, dan yang merah tergeletak di lantai",
      "Toples baru berlabel main punya atap biru, pohon, dan bangku",
    ],
  },
}

export const words = { en, id }
