// The words in the drawings of Git Intermediate.
const en = {
  shelves: {
    captions: [
      "Three shelves: Budi's, the server's and yours. Budi made a new commit",
      "He pushes it to the server. Your shelf doesn't notice a thing",
      "git fetch brings you a copy. origin/main moves, and your own main stays",
      "Only a merge moves main too",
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
      "Commit 2 is a mistake, and Budi has it too",
      "A reset takes it off your shelf. On Budi's it's still there, and now the two don't fit",
      "So keep it, and add a commit that undoes it. Commit 3 looks like commit 1",
      "Budi gets it with his next pull. Now everybody has the undo",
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
      "You made A and B on a branch. Meanwhile main went on with commit 2",
      "A rebase makes A once more, on top of main. The copy has the blue roof too",
      "Then the same with B",
      "Your branch leads to the copies now. The old A and B are left behind",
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
      "The branch cakes leads to commit 3",
      "You remove the branch. Only the tag falls off, and the commit gets dusty",
      "The reflog is a diary of where you've been. Commit 3 is in it",
      "Give it a tag again, and everything is back",
    ],
    actions: ["Remove the branch", "Open the diary", "Hang up a new tag"],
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
      "Tiga rak: punya Budi, punya server, dan punyamu. Budi membuat commit baru",
      "Dia push ke server. Rakmu tidak tahu apa-apa",
      "git fetch membawakanmu salinannya. origin/main pindah, dan main milikmu tetap",
      "Cuma merge yang memindahkan main juga",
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
      "Commit 2 itu kesalahan, dan Budi juga punya",
      "Reset membuangnya dari rakmu. Di rak Budi masih ada, dan sekarang keduanya tidak cocok",
      "Jadi biarkan saja, dan tambah commit yang membatalkannya. Commit 3 sama seperti commit 1",
      "Budi mendapatkannya lewat pull berikutnya. Sekarang semua punya pembatalannya",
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
      "Kamu membuat A dan B di sebuah branch. Sementara itu main lanjut dengan commit 2",
      "Rebase membuat A sekali lagi, di atas main. Salinannya juga punya atap biru",
      "Lalu sama dengan B",
      "Branch-mu sekarang menuju ke salinannya. A dan B yang lama tertinggal",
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
      "Branch cakes menuju ke commit 3",
      "Kamu menghapus branch-nya. Cuma labelnya yang jatuh, dan commit-nya jadi berdebu",
      "Reflog itu buku harian tentang di mana kamu pernah berada. Commit 3 ada di sana",
      "Beri label lagi, dan semuanya kembali",
    ],
    actions: ["Hapus branch-nya", "Buka buku harian", "Gantung label baru"],
    alt: [
      "Tiga toples di rak. Label main tergantung di bawah toples 2, label cakes di bawah toples 3. Di sebelah tupai ada buku terbuka dengan angka 3, 2, dan 1",
      "Label cakes tergeletak di lantai. Toples 3 masih di rak, berdebu dan tanpa label. Tupainya kaget",
      "Tupainya menunjuk buku itu. Baris dengan angka 3 ditandai",
      "Label cakes tergantung lagi di bawah toples 3, dan debunya hilang",
    ],
  },
}

export const words = { en, id }
