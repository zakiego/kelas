// The words in the drawings of Go Advanced.
const en = {
  chalk: {
    captions: [
      "Two pelicans count visitors on one blackboard. It says 7",
      "Two visitors come in at the same moment. Both pelicans read 7",
      "Both add one, and both write 8",
      "So two came in, and the board only went up by one. That's a data race",
      "Once more from 7, but now with one piece of chalk. Only who holds it may read and write",
      "It wrote 8 and hands over the chalk. Only now the second one reads, and it reads 8",
      "So that one writes 9. Two came in, and both are on the board",
    ],
    actions: [
      "Read",
      "Write",
      "Count again",
      "Lock",
      "Unlock",
      "The next one writes",
    ],
    alt: [
      "Two pelicans, each with a piece of chalk, on both sides of a blackboard that says visitors 7",
      "Ana and Budi have come in. Both pelicans think 7",
      "Both pelicans think 8, and the board says 8",
      "The board still says 8, and everyone looks startled or sad. A strip of paper says 7 plus 2 isn't 8",
      "The board says 7 again. Only the red pelican has chalk and stands close. It thinks 7. A strip says mu.Lock()",
      "The board says 8. Now only the yellow pelican has the chalk and stands close, and it thinks 8. The strip says mu.Unlock()",
      "The board says 9 and everyone is happy. The strip says 7 plus 2 is 9",
    ],
  },
  gap: {
    captions: [
      "On the ship, one holds out a crate. Nobody is there to take it, so he waits",
      "Now somebody comes, and for a moment both of them have it. This only works because both are there",
      "After that, both go on with their own work",
      "It works the other way too: this one wants a crate, and waits until someone comes with one",
      "And there it is. Nobody dropped anything, and nobody needed a lock",
    ],
    actions: ["Someone comes", "Go on", "Wait for the next", "Hand it over"],
    alt: [
      "A pelican with a red cap on a ship holds a crate with 7 over the gap to the quay. There's a clock above its head and nobody on the quay",
      "A pelican with a blue cap has come to the quay. Crate 7 hangs over the gap, between both beaks",
      "The two walk away from each other, the blue one with the crate",
      "The blue pelican stands at the edge again with an empty beak and a clock above its head. The red one is far away on the ship",
      "The red pelican is at the edge again, and crate 8 hangs over the gap between both beaks",
    ],
  },
  horn: {
    captions: [
      "Ana wants to know what tea costs, so three pelicans each ask a shop",
      "Ana closes the page and leaves. The three keep asking, for nobody",
      "So the horn sounds: ctx is done. The one with the headphones doesn't hear it",
      "Whoever listened has stopped. The other one goes on, because nobody is stopped by force",
    ],
    actions: ["Close the page", "Sound the horn", "See who stops"],
    alt: [
      "A harbor with a horn on a tower that says ctx. Ana stands under a browser window that waits for the price of tea. Three pelicans, north, south and harbor, ask: tea? The third one wears headphones",
      "Ana is gone, and only a dashed outline with a red cross is left of the window. All three still ask: tea?",
      "Red rings of sound go out from the horn, over all three pelicans",
      "North and south have turned around and are quiet, with gray names. The one with headphones still asks: tea? and has a red name",
    ],
  },
}

const id: typeof en = {
  chalk: {
    captions: [
      "Dua pelikan menghitung pengunjung di satu papan tulis. Tertulis 7",
      "Dua pengunjung masuk di saat yang sama. Kedua pelikan membaca 7",
      "Keduanya menambah satu, dan keduanya menulis 8",
      "Jadi yang masuk dua, tapi angkanya cuma naik satu. Itulah data race",
      "Sekali lagi dari 7, tapi sekarang dengan satu kapur. Cuma yang memegangnya yang boleh membaca dan menulis",
      "Dia sudah menulis 8 dan menyerahkan kapurnya. Baru sekarang yang kedua membaca, dan yang dibacanya 8",
      "Jadi dia menulis 9. Yang masuk dua, dan dua-duanya tercatat",
    ],
    actions: [
      "Baca",
      "Tulis",
      "Hitung lagi",
      "Kunci",
      "Buka kunci",
      "Yang kedua menulis",
    ],
    alt: [
      "Dua pelikan, masing-masing dengan kapur, di kedua sisi papan tulis bertuliskan visitors 7",
      "Ana dan Budi sudah masuk. Kedua pelikan memikirkan angka 7",
      "Kedua pelikan memikirkan angka 8, dan di papan tertulis 8",
      "Di papan masih tertulis 8, dan semuanya kelihatan kaget atau sedih. Di secarik kertas tertulis bahwa 7 tambah 2 bukan 8",
      "Di papan tertulis 7 lagi. Cuma pelikan merah yang punya kapur dan berdiri dekat papan. Dia memikirkan 7. Di kertas tertulis mu.Lock()",
      "Di papan tertulis 8. Sekarang cuma pelikan kuning yang punya kapur dan berdiri dekat papan, dan dia memikirkan 8. Di kertas tertulis mu.Unlock()",
      "Di papan tertulis 9 dan semuanya senang. Di kertas tertulis bahwa 7 tambah 2 itu 9",
    ],
  },
  gap: {
    captions: [
      "Di kapal ada yang mengulurkan peti. Belum ada yang menerimanya, jadi dia menunggu",
      "Sekarang ada yang datang, dan sebentar petinya dipegang berdua. Ini cuma bisa karena dua-duanya ada",
      "Setelah itu keduanya lanjut dengan pekerjaannya sendiri",
      "Sebaliknya juga begitu: yang ini mau peti, dan menunggu sampai ada yang membawanya",
      "Dan itu dia. Tidak ada yang jatuh, dan tidak ada yang butuh kunci",
    ],
    actions: ["Ada yang datang", "Lanjut", "Tunggu berikutnya", "Serahkan"],
    alt: [
      "Pelikan bertopi merah di kapal mengulurkan peti 7 di atas celah menuju dermaga. Ada jam di atas kepalanya dan tidak ada siapa-siapa di dermaga",
      "Pelikan bertopi biru datang ke dermaga. Peti 7 tergantung di atas celah, di antara kedua paruh",
      "Keduanya saling menjauh, yang biru membawa petinya",
      "Pelikan biru berdiri di tepi lagi dengan paruh kosong dan jam di atas kepalanya. Yang merah jauh di kapal",
      "Pelikan merah ada di tepi lagi, dan peti 8 tergantung di atas celah di antara kedua paruh",
    ],
  },
  horn: {
    captions: [
      "Ana ingin tahu harga teh, jadi tiga pelikan masing-masing bertanya ke sebuah toko",
      "Ana menutup halamannya lalu pergi. Ketiganya terus bertanya, tanpa ada yang menunggu",
      "Jadi klaksonnya berbunyi: ctx selesai. Yang memakai headphone tidak mendengarnya",
      "Yang mendengarkan sudah berhenti. Yang satunya jalan terus, karena tidak ada yang dihentikan paksa",
    ],
    actions: ["Tutup halamannya", "Bunyikan klakson", "Lihat siapa berhenti"],
    alt: [
      "Sebuah pelabuhan dengan klakson di menara bertuliskan ctx. Ana berdiri di bawah jendela browser yang menunggu harga teh. Tiga pelikan, north, south, dan harbor, bertanya: tea? Yang ketiga memakai headphone",
      "Ana sudah pergi, dan yang tersisa dari jendelanya cuma garis putus-putus dengan silang merah. Ketiganya masih bertanya: tea?",
      "Lingkaran suara berwarna merah menyebar dari klakson, melewati ketiga pelikan",
      "North dan south sudah berbalik dan diam, dengan nama berwarna abu-abu. Yang memakai headphone masih bertanya: tea? dan namanya berwarna merah",
    ],
  },
}

export const words = { en, id }
