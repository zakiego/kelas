// The words in the drawings of Python Intermediate.
const en = {
  twoTags: {
    captions: [
      "The nest is a list, and the two eggs are the numbers 1 and 2. The tag shows that a is the name of this list",
      "b = a ties a second tag to the same nest. There's still only one list, but now it has two names",
      "b.append(3) puts an egg in the nest that b is tied to. a is tied to the same nest, so a has the 3 as well",
      "a.copy() makes a second nest with the same eggs. The tag c is tied to the new one",
      "c.append(4) only changes the new nest. The list of a and b still has 1, 2 and 3",
    ],
    actions: ["Write b = a", "Append 3 to b", "Copy a to c", "Append 4 to c"],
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
      "The class Cake is drawn as a cake mold. It describes what every cake has, but there's no cake yet",
      "Calling Cake makes an object, and a is its name. __init__ gave it 0 cherries",
      "Calling Cake again makes a second object, b, with its own count of cherries",
      "a.add() adds a cherry to a. In this call, self is a, because that's the cake before the dot",
      "a.add() again, so a has 2 cherries. b still has 0, because it's another object",
    ],
    actions: [
      "Make cake a",
      "Make cake b",
      "Call a.add()",
      "Call a.add() again",
    ],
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
      "A table with 3 rows and 2 columns. The numbers for limes are in the left column, and those for oranges in the right one",
      "axis=0 presses the 3 rows into one. You get a sum for each column: 12 for the limes and 60 for the oranges",
      "The same table again. Now the plank stands on the left, so it can press the other way",
      "axis=1 presses the 2 columns into one. You get a sum for each row: 13, 25 and 34, with limes and oranges mixed",
    ],
    actions: [
      "Sum with axis=0",
      "Move the plank to the left",
      "Sum with axis=1",
    ],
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
      "Sarangnya adalah list, dan dua telurnya adalah angka 1 dan 2. Labelnya menunjukkan bahwa a adalah nama list ini",
      "b = a mengikat label kedua di sarang yang sama. List-nya tetap satu, tapi sekarang punya dua nama",
      "b.append(3) menaruh telur di sarang tempat label b terikat. Label a ada di sarang yang sama, jadi a juga punya angka 3",
      "a.copy() membuat sarang kedua dengan telur yang sama. Label c diikat di sarang yang baru",
      "c.append(4) cuma mengubah sarang yang baru. List milik a dan b tetap berisi 1, 2, dan 3",
    ],
    actions: [
      "Tulis b = a",
      "Tambahkan 3 ke b",
      "Salin a ke c",
      "Tambahkan 4 ke c",
    ],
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
      "Class Cake digambar sebagai cetakan kue. Isinya menjelaskan apa yang dimiliki setiap kue, tapi kuenya belum ada",
      "Memanggil Cake membuat satu object, dan namanya a. __init__ memberinya 0 ceri",
      "Memanggil Cake lagi membuat object kedua, b, dengan hitungan cerinya sendiri",
      "a.add() menambah satu ceri ke a. Di panggilan ini self adalah a, karena itu kue yang ditulis sebelum titik",
      "a.add() sekali lagi, jadi a punya 2 ceri. b tetap 0, karena itu object lain",
    ],
    actions: [
      "Buat kue a",
      "Buat kue b",
      "Panggil a.add()",
      "Panggil a.add() lagi",
    ],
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
      "Tabel dengan 3 baris dan 2 kolom. Angka jeruk nipis ada di kolom kiri, dan angka jeruk manis di kolom kanan",
      "axis=0 memeras 3 baris jadi satu. Hasilnya satu jumlah per kolom: 12 untuk jeruk nipis dan 60 untuk jeruk manis",
      "Tabelnya sama lagi. Sekarang papannya berdiri di kiri, jadi bisa memeras ke arah lain",
      "axis=1 memeras 2 kolom jadi satu. Hasilnya satu jumlah per baris: 13, 25, dan 34, campuran jeruk nipis dan jeruk manis",
    ],
    actions: [
      "Jumlahkan dengan axis=0",
      "Pindahkan papan ke kiri",
      "Jumlahkan dengan axis=1",
    ],
    alt: [
      "Sebuah peti dilihat dari atas, berisi tiga baris buah: 3 dan 10, 5 dan 20, 4 dan 30. Ada papan di atasnya, dan ular hijau kecil di belakang papan itu",
      "Papannya ada di bagian bawah peti. Di bawahnya ada dua gelas jus, yang hijau berisi 12 dan yang oranye berisi 60",
      "Buahnya kembali ke dalam peti, dan papannya berdiri di sisi kiri",
      "Papannya ada di sisi kanan peti. Di sebelahnya ada tiga gelas jus campur, berisi 13, 25, dan 34",
    ],
  },
}

export const words = { en, id }
