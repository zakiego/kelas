// The words in the drawings of Python Intermediate.
const en = {
  twoTags: {
    captions: [
      "A list is a nest with eggs in it, and a is a tag on that nest",
      "b = a ties a second tag to the same nest. There's still only one",
      "An egg comes in through b. Look at a: it's on the same nest, so it has the egg too",
      "a.copy() builds a second nest with the same eggs, and c is the tag on that one",
      "This egg goes into the nest of c. The nest of a and b stays as it is",
    ],
    actions: ["Tie on b", "Add with b", "Make a copy", "Add with c"],
    alt: [
      "Seen from above, a nest with egg 1 and egg 2. A tag with a on it hangs from the nest. A small green snake sits next to it",
      "The nest now has two tags, a and b",
      "The snake put egg 3 in the nest. Both tags still hang from it",
      "There's a second nest with eggs 1, 2 and 3, and a tag with c on it",
      "The second nest has egg 4 as well. The first nest still has 1, 2 and 3",
    ],
  },
  mold: {
    captions: [
      "The class is a cake mold. It says what every cake looks like, but you can't eat it",
      "Calling it makes a cake. This one gets the name a and starts without cherries",
      "Calling it again makes another cake, with a count of its own",
      "a.add() puts a cherry on a, because self is the cake you called it on",
      "One more on a. The other cake didn't change, and neither did the mold",
    ],
    actions: ["Make one", "Make another", "Add a cherry", "One more"],
    alt: [
      "A kitchen counter seen from above. A tin mold with a wavy edge and the word Cake in it. A small green snake sits next to it",
      "A cake with the same wavy edge is on a plate, with a tag that says a. Under it: cherries: 0",
      "A second, equal cake is next to it, with a tag that says b. Both have cherries: 0",
      "Cake a has one cherry on it and says cherries: 1. Cake b says cherries: 0",
      "Cake a has two cherries. Cake b still has none",
    ],
  },
  squeeze: {
    captions: [
      "Three rows and two columns: limes on the left, oranges on the right",
      "axis=0 pushes down over the rows. Limes stay with limes, and there's one glass per column",
      "The same table again. Now the plank stands on the other side",
      "axis=1 pushes across the columns. Every row turns into one glass, with both kinds in it",
    ],
    actions: ["Push down", "Turn the plank", "Push across"],
    alt: [
      "A crate seen from above with three rows of fruit: 3 and 10, 5 and 20, 4 and 30. A plank lies above it, and a small green snake is behind the plank",
      "The plank is at the bottom of the crate. Below it are two glasses of juice, a green one with 12 and an orange one with 60",
      "The fruit is back in the crate, and the plank stands at its left side",
      "The plank is at the right side of the crate. Next to it are three glasses of mixed juice, with 13, 25 and 34",
    ],
  },
}

const id: typeof en = {
  twoTags: {
    captions: [
      "List itu sarang berisi telur, dan a adalah label yang diikat di sarang itu",
      "b = a mengikat label kedua di sarang yang sama. Sarangnya tetap cuma satu",
      "Sebutir telur masuk lewat b. Lihat a: dia terikat di sarang yang sama, jadi ikut punya telur itu",
      "a.copy() membuat sarang kedua dengan telur yang sama, dan c label untuk yang itu",
      "Telur ini masuk ke sarang c. Sarang milik a dan b tidak berubah",
    ],
    actions: ["Ikat b", "Tambah lewat b", "Buat salinan", "Tambah lewat c"],
    alt: [
      "Dilihat dari atas, ada sarang berisi telur 1 dan telur 2. Label bertulisan a tergantung di sarang itu. Ular hijau kecil duduk di sebelahnya",
      "Sekarang sarang itu punya dua label, a dan b",
      "Ularnya menaruh telur 3 di sarang. Kedua label masih tergantung di sana",
      "Ada sarang kedua berisi telur 1, 2, dan 3, dengan label bertulisan c",
      "Sarang kedua juga berisi telur 4. Sarang pertama tetap berisi 1, 2, dan 3",
    ],
  },
  mold: {
    captions: [
      "Class itu cetakan kue. Dia menentukan bentuk tiap kue, tapi cetakannya sendiri tidak bisa dimakan",
      "Memanggilnya menghasilkan satu kue. Yang ini diberi nama a dan mulai tanpa ceri",
      "Dipanggil lagi, jadi kue lain dengan hitungannya sendiri",
      "a.add() menaruh ceri di a, karena self adalah kue yang kamu panggil",
      "Satu lagi untuk a. Kue yang lain tidak berubah, cetakannya juga tidak",
    ],
    actions: ["Buat satu", "Buat satu lagi", "Tambah ceri", "Sekali lagi"],
    alt: [
      "Meja dapur dilihat dari atas. Ada cetakan kaleng bertepi gelombang dengan tulisan Cake di dalamnya. Ular hijau kecil duduk di sebelahnya",
      "Sebuah kue bertepi gelombang yang sama ada di piring, dengan label a. Di bawahnya tertulis cherries: 0",
      "Kue kedua yang sama persis ada di sebelahnya, dengan label b. Keduanya cherries: 0",
      "Kue a punya satu ceri dan tertulis cherries: 1. Kue b tertulis cherries: 0",
      "Kue a punya dua ceri. Kue b tetap tidak punya",
    ],
  },
  squeeze: {
    captions: [
      "Tiga baris dan dua kolom: jeruk nipis di kiri, jeruk manis di kanan",
      "axis=0 mendorong ke bawah melewati barisnya. Jeruk nipis tetap bersama jeruk nipis, jadi satu gelas per kolom",
      "Tabel yang sama lagi. Sekarang papannya berdiri di sisi lain",
      "axis=1 mendorong ke samping melewati kolomnya. Tiap baris jadi satu gelas, isinya campuran keduanya",
    ],
    actions: ["Dorong ke bawah", "Putar papannya", "Dorong ke samping"],
    alt: [
      "Sebuah peti dilihat dari atas, berisi tiga baris buah: 3 dan 10, 5 dan 20, 4 dan 30. Ada papan di atasnya, dan ular hijau kecil di belakang papan itu",
      "Papannya ada di bagian bawah peti. Di bawahnya ada dua gelas jus, yang hijau berisi 12 dan yang oranye berisi 60",
      "Buahnya kembali ke dalam peti, dan papannya berdiri di sisi kiri",
      "Papannya ada di sisi kanan peti. Di sebelahnya ada tiga gelas jus campur, berisi 13, 25, dan 34",
    ],
  },
}

export const words = { en, id }
