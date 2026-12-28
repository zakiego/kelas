// The words in the drawings of Go Intermediate.
const en = {
  frames: {
    captions: [
      "The array has four values, drawn as crates. The slice crates is a frame that shows all four",
      "two := crates[1:3] makes a second frame. It shows the crates at positions 1 and 2 of the same array",
      'two[0] = "gold" paints the first crate in two. crates shows the same crate, so it\'s gold there as well',
      "slices.Clone copies all values into a second array. mine is a frame around that one",
      'mine[0] = "pink" only changes the second array. The first crate in crates is still red',
    ],
    actions: [
      "Make two",
      "Paint a crate in two",
      "Clone crates",
      "Paint a crate in mine",
    ],
    alt: [
      "A quay with four crates in red, blue, green and gray. A dark frame called crates goes around all of them. A pelican stands next to it",
      "An orange frame called two goes around the second and third crate, inside the dark one",
      "The pelican painted the second crate gold. It's inside both frames",
      "A second row with the same four colors, in a green frame called mine",
      "The first crate in the row of mine is pink. In the first row it's still red",
    ],
  },
  "new-quay": {
    captions: [
      "The quay is the array, and it has room for three values. list shows all three, so the array is full",
      "append has to add a 4, but there's no place left after the 3",
      "So Go makes a longer array with six places, and copies the values into it. more shows the new array, and list still shows the old one",
      "more[0] = 99 changes the first value in the new array. In the old one it's still 1",
      "Now there's room after the 4, so the next append just writes the 5 there. Nothing has to be copied",
    ],
    actions: [
      "Add a 4",
      "Make a longer array",
      "Change the first value",
      "Add a 5",
    ],
    alt: [
      "A small quay in the sea with crates 1, 2 and 3 in a dark frame called `list`. A pelican in a boat is next to it",
      "A pelican stands on a plank at the end of the quay with crate 4 above the water",
      "A second quay with six places. It has crates 1, 2, 3 and 4 in an orange frame called `more`, and two empty places. The old quay still has 1, 2 and 3",
      "On the new quay the first crate is gold and says 99. On the old quay it still says 1",
      "Crate 5 is in the fifth place of the new quay, and the orange frame is one place longer. One place is empty",
    ],
  },
  rope: {
    captions: [
      "This is the struct boat. Its field Fuel is 0, so the tank is empty",
      "fill(boat) gives the function a copy. It fills the tank of that copy",
      "The function is done and the copy is gone. The tank of the real boat is still empty",
      "fill(&boat) gives the function a pointer. The rope shows that it leads to the real boat",
      "The function follows the pointer to the real boat, so now that tank is full",
    ],
    actions: [
      "Call fill(boat)",
      "End the function",
      "Call fill(&boat)",
      "Fill the tank",
    ],
    alt: [
      "A red boat called Rosa with an empty tank, and a board that says boat. A pelican stands on the quay",
      "A gray boat with a dashed outline has come to the pelican, with a full tank. The red boat still has an empty one",
      "The gray boat is gone. The tank of the red boat is empty, and the pelican is startled",
      "A rope goes from the pelican's beak to the red boat",
      "The rope is still there, and the tank of the red boat is full",
    ],
  },
  ring: {
    captions: [
      "The ring is the interface Priced. It asks for one thing: a method Price(), drawn as a hook",
      "The type Tea has the method Price(), so it fits and can tie up at the ring",
      "Book is a very different type, but it has Price() too. That's enough, and it isn't written down anywhere that Book fits",
      "Cake has no method Price(), so it doesn't fit. Go says what's missing: missing method Price",
      "Now Cake has the method too, so it fits. The interface didn't have to change",
    ],
    actions: ["Try Tea", "Try Book", "Try Cake", "Add the method to Cake"],
    alt: [
      "The wall of a quay with a golden ring in it. A sign says Priced, Price(). A pelican stands on top",
      "A green boat called Tea hangs on the ring with its hook",
      "A blue boat called Book hangs on the ring with its hook",
      "A pink boat called Cake floats a little away from the ring. It has no hook. A strip of paper says missing method Price",
      "The pink boat has a hook now and hangs on the ring",
    ],
  },
}

const id: typeof en = {
  frames: {
    captions: [
      "Array-nya berisi empat nilai, digambar sebagai peti. Slice crates adalah bingkai yang menunjukkan keempatnya",
      "two := crates[1:3] membuat bingkai kedua. Yang ditunjukkannya peti di posisi 1 dan 2 dari array yang sama",
      'two[0] = "gold" mengecat peti pertama di two. crates menunjukkan peti yang sama, jadi di situ warnanya juga jadi emas',
      "slices.Clone menyalin semua nilainya ke array kedua. mine adalah bingkai di sekeliling array itu",
      'mine[0] = "pink" cuma mengubah array kedua. Peti pertama di crates masih merah',
    ],
    actions: [
      "Buat two",
      "Cat peti di two",
      "Salin crates",
      "Cat peti di mine",
    ],
    alt: [
      "Sebuah dermaga dengan empat peti berwarna merah, biru, hijau, dan abu-abu. Bingkai gelap bernama crates mengelilingi semuanya. Seekor pelikan berdiri di sebelahnya",
      "Bingkai oranye bernama two mengelilingi peti kedua dan ketiga, di dalam bingkai gelap",
      "Pelikannya mengecat peti kedua jadi emas. Peti itu ada di dalam kedua bingkai",
      "Ada jajaran kedua dengan empat warna yang sama, di dalam bingkai hijau bernama mine",
      "Peti pertama di jajaran mine berwarna merah muda. Di jajaran pertama dia masih merah",
    ],
  },
  "new-quay": {
    captions: [
      "Dermaganya adalah array, dan muat tiga nilai. Slice di bingkai gelap menunjukkan ketiganya, jadi array-nya sudah penuh",
      "append harus menambahkan 4, tapi setelah angka 3 tidak ada tempat lagi",
      "Jadi Go membuat array dengan enam tempat dan menyalin nilainya ke sana. Bingkai oranye, slice yang baru, menunjukkan array itu. Slice lama tetap di array lama",
      "Nilai pertama di array baru diubah jadi 99. Di array lama nilainya masih 1",
      "Sekarang masih ada tempat setelah angka 4, jadi append berikutnya tinggal menulis 5 di situ. Tidak ada yang perlu disalin",
    ],
    actions: [
      "Tambah 4",
      "Buat array lebih panjang",
      "Ubah nilai pertama",
      "Tambah 5",
    ],
    alt: [
      "Dermaga kecil di laut dengan peti 1, 2, dan 3 di dalam bingkai gelap bernama `list`. Seekor pelikan di perahu ada di sebelahnya",
      "Pelikannya berdiri di papan di ujung dermaga, dengan peti 4 di atas air",
      "Ada dermaga kedua dengan enam tempat. Di atasnya peti 1, 2, 3, dan 4 di dalam bingkai oranye bernama `more`, dan dua tempat kosong. Dermaga lama masih berisi 1, 2, dan 3",
      "Di dermaga baru peti pertama berwarna emas dan bertuliskan 99. Di dermaga lama masih tertulis 1",
      "Peti 5 ada di tempat kelima dermaga baru, dan bingkai oranyenya bertambah panjang satu tempat. Masih ada satu tempat kosong",
    ],
  },
  rope: {
    captions: [
      "Ini struct boat. Field Fuel-nya 0, jadi tangkinya kosong",
      "fill(boat) memberi function itu sebuah salinan. Yang diisi tangki salinan itu",
      "Function-nya selesai dan salinannya hilang. Tangki perahu yang asli masih kosong",
      "fill(&boat) memberi function itu sebuah pointer. Talinya menunjukkan bahwa pointer itu menuju perahu yang asli",
      "Function-nya mengikuti pointer ke perahu yang asli, jadi sekarang tangki itu yang penuh",
    ],
    actions: [
      "Panggil fill(boat)",
      "Akhiri function-nya",
      "Panggil fill(&boat)",
      "Isi tangkinya",
    ],
    alt: [
      "Perahu merah bernama Rosa dengan tangki kosong, dan papan bertuliskan boat. Seekor pelikan berdiri di dermaga",
      "Perahu abu-abu bergaris putus-putus datang ke pelikan itu, dengan tangki penuh. Tangki perahu merah masih kosong",
      "Perahu abu-abunya hilang. Tangki perahu merah kosong, dan pelikannya kaget",
      "Sebuah tali terbentang dari paruh pelikan ke perahu merah",
      "Talinya masih ada, dan tangki perahu merah penuh",
    ],
  },
  ring: {
    captions: [
      "Cincinnya adalah interface Priced. Yang diminta cuma satu: method Price(), yang digambar sebagai kait",
      "Type Tea punya method Price(), jadi cocok dan bisa bersandar di cincin itu",
      "Book type yang beda sekali, tapi juga punya Price(). Itu sudah cukup, dan tidak perlu ditulis di mana pun bahwa Book cocok",
      "Cake tidak punya method Price(), jadi tidak cocok. Go menyebutkan yang kurang: missing method Price",
      "Sekarang Cake juga punya method itu, jadi cocok. Interface-nya tidak perlu diubah",
    ],
    actions: ["Coba Tea", "Coba Book", "Coba Cake", "Beri Cake method itu"],
    alt: [
      "Dinding dermaga dengan cincin emas. Di papannya tertulis Priced, Price(). Seekor pelikan berdiri di atasnya",
      "Perahu hijau bernama Tea tergantung di cincin itu dengan kaitnya",
      "Perahu biru bernama Book tergantung di cincin itu dengan kaitnya",
      "Perahu merah muda bernama Cake mengapung agak jauh dari cincin. Dia tidak punya kait. Di secarik kertas tertulis missing method Price",
      "Perahu merah muda itu sekarang punya kait dan tergantung di cincin",
    ],
  },
}

export const words = { en, id }
