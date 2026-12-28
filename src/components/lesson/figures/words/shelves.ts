// The words in the drawings of Git Intermediate.
const en = {
  shelves: {
    captions: [
      "There are three copies of the project: Budi's on the left, the server's in the middle and yours on the right. Budi just made commit 2",
      "Budi pushes, so the server has commit 2 too. Your copy doesn't know that yet",
      "git fetch gets commit 2 for you, and origin/main moves to it. Your own main is still on commit 1",
      "After a merge, your own main is on commit 2 too",
    ],
    actions: ["Budi pushes", "Fetch", "Merge"],
    alt: [
      "On the left a hedgehog with jars 1 and 2, in the middle a tower with only jar 1, on the right a squirrel with only jar 1. The tags main and origin/main hang under the squirrel's jar 1",
      "The tower has jar 2 now too. The squirrel still has only jar 1, with both tags under it",
      "The squirrel has jar 2 as well. The tag origin/main hangs under it, and main is still under jar 1",
      "Both tags hang under jar 2, and the squirrel is happy",
    ],
  },
  undo: {
    captions: [
      "Commit 2 is a mistake. It's in your copy, and Budi has it too",
      "A reset removes commit 2 from your copy. Budi still has it, so your copies don't match anymore",
      "A revert keeps commit 2 and adds commit 3, which undoes it. So commit 3 has the same town as commit 1",
      "Budi gets commit 3 with his next pull. Now both copies are the same again, and the mistake is undone",
    ],
    actions: ["Try a reset", "Try a revert", "Budi pulls"],
    alt: [
      "Two shelves, one of the squirrel and one of the hedgehog. Both have jar 1 with a town, and jar 2 where the town is knocked over",
      "Jar 2 is gone from the squirrel's shelf and still on the hedgehog's. A red sign between them says they're not the same",
      "The squirrel's shelf has jar 2 again, and a jar 3 with the town standing up, like in jar 1. A dotted arrow goes from jar 1 to jar 3",
      "Both shelves have jars 1, 2 and 3, with a green check mark",
    ],
  },
  rebuild: {
    captions: [
      "A and B are your commits on the branch cakes. In the meantime main got commit 2, with a blue roof",
      "The rebase makes a copy of A and puts it after commit 2. So the copy has your cake and also the blue roof",
      "Then it copies B the same way, and puts that copy after the copy of A",
      "Now cakes points to the copies. No branch leads to the old A and B anymore",
    ],
    actions: ["Copy A", "Copy B", "Move the branch"],
    alt: [
      "On the upper shelf jars 1 and 2, with the tag main under 2. On a lower shelf jars A and B, that start from jar 1, with the tag cakes under B",
      "A new jar A' stands behind jar 2. It has the blue roof of jar 2 and the cake of A. The old A is still on the lower shelf",
      "Behind it stands B', with the blue roof, the cake and the bench",
      "The tag cakes hangs under B' now. The old A and B are dusty, without a tag",
    ],
  },
  diary: {
    captions: [
      "The branch cakes points to commit 3. The open book is the reflog, and it already lists the commits you've been on",
      "You delete the branch. That only removes the label, and commit 3 still exists",
      "You look in the reflog. It has a line with 3, so you know the name of the commit",
      "You make the branch again on commit 3, and all the work is back",
    ],
    actions: [
      "Delete the branch",
      "Look in the reflog",
      "Make the branch again",
    ],
    alt: [
      "Three jars on a shelf. The tag main hangs under jar 2, the tag cakes under jar 3. Next to the squirrel is an open book with the numbers 3, 2 and 1",
      "The tag cakes lies on the floor. Jar 3 is still on the shelf, dusty and without a tag. The squirrel is shocked",
      "The squirrel points at the book. The line with 3 is marked",
      "The tag cakes hangs under jar 3 again, and the dust is gone",
    ],
  },
}

const id: typeof en = {
  shelves: {
    captions: [
      "Ada tiga salinan proyek: milik Budi di kiri, milik server di tengah, dan milikmu di kanan. Budi baru saja membuat commit 2",
      "Budi push, jadi server juga punya commit 2. Salinanmu belum tahu itu",
      "git fetch mengambilkan commit 2, dan origin/main pindah ke sana. main milikmu sendiri masih di commit 1",
      "Setelah merge, main milikmu juga ada di commit 2",
    ],
    actions: ["Budi push", "Fetch", "Merge"],
    alt: [
      "Di kiri seekor landak dengan toples 1 dan 2, di tengah menara dengan toples 1 saja, di kanan seekor tupai dengan toples 1 saja. Label main dan origin/main tergantung di bawah toples 1 si tupai",
      "Menaranya sekarang juga punya toples 2. Tupainya masih cuma punya toples 1, dengan kedua label di bawahnya",
      "Tupainya juga punya toples 2. Label origin/main tergantung di bawahnya, dan main masih di bawah toples 1",
      "Kedua label tergantung di bawah toples 2, dan tupainya senang",
    ],
  },
  undo: {
    captions: [
      "Commit 2 adalah kesalahan. Commit itu ada di salinanmu, dan Budi juga punya",
      "Reset membuang commit 2 dari salinanmu. Budi masih punya, jadi salinan kalian tidak cocok lagi",
      "Revert membiarkan commit 2 dan menambah commit 3 yang membatalkannya. Jadi isi commit 3 sama seperti commit 1",
      "Budi mendapat commit 3 lewat pull berikutnya. Sekarang kedua salinan sama lagi, dan kesalahannya sudah dibatalkan",
    ],
    actions: ["Coba reset", "Coba revert", "Budi pull"],
    alt: [
      "Dua rak, satu milik tupai dan satu milik landak. Keduanya punya toples 1 berisi kota, dan toples 2 yang kotanya roboh",
      "Toples 2 hilang dari rak tupai dan masih ada di rak landak. Tanda merah di antaranya bilang keduanya tidak sama",
      "Rak tupai punya toples 2 lagi, dan toples 3 dengan kota yang berdiri, seperti di toples 1. Panah putus-putus menuju dari toples 1 ke toples 3",
      "Kedua rak punya toples 1, 2, dan 3, dengan tanda centang hijau",
    ],
  },
  rebuild: {
    captions: [
      "A dan B adalah commit-mu di branch cakes. Sementara itu main mendapat commit 2, dengan atap biru",
      "Rebase membuat salinan A dan menaruhnya setelah commit 2. Jadi salinannya punya kuemu dan juga atap biru",
      "Lalu B disalin dengan cara yang sama, dan ditaruh setelah salinan A",
      "Sekarang cakes menunjuk ke salinannya. Tidak ada branch lagi yang menuju ke A dan B yang lama",
    ],
    actions: ["Salin A", "Salin B", "Pindahkan branch-nya"],
    alt: [
      "Di rak atas toples 1 dan 2, dengan label main di bawah 2. Di rak bawah toples A dan B, yang mulai dari toples 1, dengan label cakes di bawah B",
      "Toples baru A' berdiri setelah toples 2. Dia punya atap biru dari toples 2 dan kue dari A. A yang lama masih di rak bawah",
      "Setelahnya berdiri B', dengan atap biru, kue, dan bangku",
      "Label cakes sekarang tergantung di bawah B'. A dan B yang lama berdebu, tanpa label",
    ],
  },
  diary: {
    captions: [
      "Branch cakes menunjuk ke commit 3. Buku yang terbuka adalah reflog, dan di sana sudah tercatat commit yang pernah kamu datangi",
      "Kamu menghapus branch-nya. Yang hilang cuma labelnya, dan commit 3 masih ada",
      "Kamu melihat di reflog. Di sana ada baris dengan angka 3, jadi kamu tahu nama commit-nya",
      "Kamu membuat lagi branch-nya di commit 3, dan semua pekerjaannya kembali",
    ],
    actions: ["Hapus branch-nya", "Lihat reflog", "Buat lagi branch-nya"],
    alt: [
      "Tiga toples di rak. Label main tergantung di bawah toples 2, label cakes di bawah toples 3. Di sebelah tupai ada buku terbuka dengan angka 3, 2, dan 1",
      "Label cakes tergeletak di lantai. Toples 3 masih di rak, berdebu dan tanpa label. Tupainya kaget",
      "Tupainya menunjuk buku itu. Baris dengan angka 3 ditandai",
      "Label cakes tergantung lagi di bawah toples 3, dan debunya hilang",
    ],
  },
}

export const words = { en, id }
