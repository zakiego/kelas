// The words in the drawings of Go Intermediate.
const en = {
  frames: {
    captions: [
      "Four crates in a row, and crates is the frame you see them through",
      "two := crates[1:3] is a second frame, in front of the same crates",
      "Paint the first one you see in two, and crates shows it gold as well",
      "slices.Clone makes a second row, with a frame of its own",
      "This paint stays in the row of mine. The row above doesn't change",
    ],
    actions: ["Add a frame", "Paint one", "Clone the row", "Paint one of mine"],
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
      "Three crates on a quay with room for three. It's full",
      "A fourth one has to be added, and there's no place for it",
      "So a longer quay is built, and everything is copied over. list still looks at the old one",
      "What changes on the new quay doesn't change on the old one",
      "Now there's room left, so the next crate is just put down. Nothing has to move",
    ],
    actions: ["Add a 4", "Build a new quay", "Change the first", "Add a 5"],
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
      "This is boat, and its tank is empty",
      "fill(boat) gets a copy, and fills that one",
      "The copy is gone, and the tank of the real boat is still empty",
      "fill(&boat) gets a rope that's tied to the real one",
      "At the end of the rope is the real boat, so now its tank is full",
    ],
    actions: ["Send the boat", "Go back", "Send a rope", "Fill it"],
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
      "Priced is a ring on the quay. It asks for one thing: a hook called Price()",
      "Tea has that hook, so it can tie up",
      "Book is a very different boat, but it has the hook too. Nobody had to sign up",
      "Cake doesn't have it, so it can't tie up",
      "Give Cake the method, and it fits. The ring didn't change",
    ],
    actions: [
      "Here comes Tea",
      "Here comes Book",
      "Here comes Cake",
      "Add the hook",
    ],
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
      "Empat peti berjajar, dan crates adalah bingkai tempat kamu melihatnya",
      "two := crates[1:3] adalah bingkai kedua, di depan peti yang sama",
      "Cat peti pertama yang terlihat di two, dan di crates dia ikut jadi emas",
      "slices.Clone membuat jajaran kedua, dengan bingkainya sendiri",
      "Cat ini cuma ada di jajaran mine. Jajaran di atasnya tidak berubah",
    ],
    actions: [
      "Pasang bingkai",
      "Cat satu",
      "Salin jajarannya",
      "Cat milik mine",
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
      "Tiga peti di dermaga yang cuma muat tiga. Sudah penuh",
      "Peti keempat harus ditambahkan, dan tidak ada tempatnya",
      "Jadi dibangun dermaga yang lebih panjang, dan semuanya disalin ke sana. Bingkai yang lama masih melihat dermaga lama",
      "Yang berubah di dermaga baru tidak berubah di dermaga lama",
      "Sekarang masih ada tempat, jadi peti berikutnya tinggal ditaruh. Tidak ada yang harus pindah",
    ],
    actions: [
      "Tambah 4",
      "Bangun dermaga baru",
      "Ubah yang pertama",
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
      "Ini boat, dan tangkinya kosong",
      "fill(boat) mendapat salinan, dan mengisi salinan itu",
      "Salinannya hilang, dan tangki perahu yang asli masih kosong",
      "fill(&boat) mendapat tali yang terikat ke perahu asli",
      "Di ujung talinya ada perahu yang asli, jadi sekarang tangkinya penuh",
    ],
    actions: ["Kirim perahunya", "Kembali", "Kirim talinya", "Isi"],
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
      "Priced adalah cincin di dermaga. Yang diminta cuma satu: kait bernama Price()",
      "Tea punya kait itu, jadi dia bisa bersandar",
      "Book perahu yang beda sekali, tapi kaitnya ada juga. Tidak ada yang perlu mendaftar",
      "Cake tidak punya, jadi dia tidak bisa bersandar",
      "Beri Cake method itu, dan dia cocok. Cincinnya tidak berubah",
    ],
    actions: ["Tea datang", "Book datang", "Cake datang", "Pasang kaitnya"],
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
