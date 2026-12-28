// The words in the HTML and CSS drawings. They load with the lessons that use them.
const en = {
  mobile: {
    captions: [
      "Every part of a page hangs from the part it's in. The list, ul, holds three kites, and each of them is an li",
      "Move the list, and everything in it comes along",
      "Take one li away, and only that one is gone",
    ],
    actions: ["Move the list", "Take one away"],
    alt: [
      "Kites hang from a bamboo pole called body: a big one called h1, a shorter pole called ul with three small kites called li, and a strip of paper called p. Pak Tarno stands next to them",
      "The ul pole and the strip changed places. The three small kites still hang from their pole",
      "Pak Tarno holds one of the small kites. The other two still hang from the ul pole",
    ],
  },
  market: {
    captions: [
      "Three stalls with a sign each. Budi can't see them, but his phone reads him the signs",
      "He wants to know when it's open. Two jumps, from sign to sign, and he's there",
      "Now the words are only painted big on the cloth. No signs, so nothing to jump to",
      "He has to go past every single thing at every stall, and listen to all of it",
    ],
    actions: ["Jump to the hours", "Take the signs down", "Find the hours"],
    signs: ["Kites", "Prices", "Hours"],
    says: ["Kites", "Hours", "...", "$12, $15, $30"],
    alt: [
      "A street with three stalls. A sign above each says Kites, Prices and Hours, with the tag h2 on it. Budi stands on the left with dark glasses, a white cane and an earphone, and his phone says Kites",
      "Two dotted arcs run from the first sign to the third. Budi stands at the third stall, happy, and his phone says Hours",
      "The signs are gone, and the same three words are painted in big letters on the cloth of the stalls. Budi is back on the left and looks lost",
      "Many small dotted hops go from thing to thing, past every kite and every price. Budi is only at the second stall, tired, and his phone reads one thing after the other",
    ],
  },
  twins: {
    captions: [
      "Two kites. From the front you can't tell them apart",
      "Turn them around: one has a frame of bamboo, the other only has tape",
      "Then the wind comes. One of them does what a kite does",
    ],
    actions: ["Turn them around", "Let the wind blow"],
    alt: [
      "Pak Tarno stands between two kites on a stand. Both are red and yellow and look exactly the same. The signs under them say button and div",
      "Now you see their backs. The one called button has two bamboo sticks. The one called div has a few strips of tape",
      "Wind blows. The kite called button is high in the sky on its string. The one called div is folded up on the ground",
    ],
  },
  wall: {
    captions: [
      "Two pictures, right up against their frames. The frames touch each other too",
      "Space inside the frame is padding. The frame gets bigger, and it's still the same color inside",
      "Space between the frames is margin. That's just wall",
    ],
    actions: ["Add padding", "Add margin"],
    alt: [
      "Two framed kite pictures hang on a wall. The pictures fill their frames, and the frames touch",
      "A yellow edge appeared between each picture and its frame, with the word padding. The frames got bigger and still touch",
      "The frames hang apart now. Between them you see the wall, with the word margin",
    ],
  },
}

const id: typeof en = {
  mobile: {
    captions: [
      "Tiap bagian halaman tergantung di bagian yang menampungnya. Daftarnya, ul, menampung tiga layangan, dan masing-masing adalah li",
      "Pindahkan daftarnya, dan semua isinya ikut",
      "Ambil satu li, dan cuma itu yang hilang",
    ],
    actions: ["Pindahkan daftarnya", "Ambil satu"],
    alt: [
      "Beberapa layangan tergantung di batang bambu bernama body: satu yang besar bernama h1, batang yang lebih pendek bernama ul dengan tiga layangan kecil bernama li, dan secarik kertas bernama p. Pak Tarno berdiri di sebelahnya",
      "Batang ul dan kertasnya bertukar tempat. Tiga layangan kecilnya tetap tergantung di batang mereka",
      "Pak Tarno memegang satu layangan kecil. Dua lainnya masih tergantung di batang ul",
    ],
  },
  market: {
    captions: [
      "Tiga lapak, masing-masing punya papan nama. Budi tidak bisa melihatnya, tapi HP-nya membacakan papan itu",
      "Dia mau tahu jam bukanya. Dua lompatan, dari papan ke papan, dan dia sampai",
      "Sekarang tulisannya cuma dicat besar di kain. Tidak ada papan, jadi tidak ada tujuan lompat",
      "Dia harus melewati semua barang di tiap lapak, dan mendengarkan semuanya",
    ],
    actions: ["Lompat ke jam buka", "Turunkan papannya", "Cari jam bukanya"],
    signs: ["Layangan", "Harga", "Jam buka"],
    says: ["Layangan", "Jam buka", "...", "$12, $15, $30"],
    alt: [
      "Jalan dengan tiga lapak. Papan di atasnya bertuliskan Layangan, Harga, dan Jam buka, dengan tag h2. Budi berdiri di kiri dengan kacamata hitam, tongkat putih, dan earphone, dan HP-nya bilang Layangan",
      "Dua lengkungan titik-titik membentang dari papan pertama ke papan ketiga. Budi berdiri di lapak ketiga, senang, dan HP-nya bilang Jam buka",
      "Papannya hilang, dan tiga tulisan yang sama dicat besar di kain lapaknya. Budi kembali di kiri dan kelihatan bingung",
      "Banyak lompatan kecil titik-titik dari barang ke barang, melewati tiap layangan dan tiap harga. Budi baru sampai di lapak kedua, capek, dan HP-nya membacakan barang satu demi satu",
    ],
  },
  twins: {
    captions: [
      "Dua layangan. Dari depan, keduanya tidak bisa dibedakan",
      "Balik keduanya: yang satu punya rangka bambu, yang lain cuma selotip",
      "Lalu angin datang. Cuma satu yang bisa melakukan tugas layangan",
    ],
    actions: ["Balik keduanya", "Tiupkan angin"],
    alt: [
      "Pak Tarno berdiri di antara dua layangan di dudukannya. Dua-duanya merah kuning dan persis sama. Tulisan di bawahnya button dan div",
      "Sekarang kelihatan bagian belakangnya. Yang bernama button punya dua bilah bambu. Yang bernama div cuma punya beberapa potong selotip",
      "Angin bertiup. Layangan bernama button terbang tinggi di ujung benangnya. Yang bernama div terlipat di tanah",
    ],
  },
  wall: {
    captions: [
      "Dua gambar, menempel di bingkainya. Bingkainya juga saling menempel",
      "Ruang di dalam bingkai namanya padding. Bingkainya jadi lebih besar, dan warna di dalamnya tetap sama",
      "Ruang di antara bingkai namanya margin. Itu cuma tembok",
    ],
    actions: ["Tambah padding", "Tambah margin"],
    alt: [
      "Dua gambar layangan berbingkai tergantung di tembok. Gambarnya memenuhi bingkai, dan bingkainya saling menempel",
      "Muncul pinggiran kuning di antara gambar dan bingkainya, dengan kata padding. Bingkainya membesar dan masih saling menempel",
      "Bingkainya sekarang berjauhan. Di antaranya kelihatan temboknya, dengan kata margin",
    ],
  },
}

export const words = { en, id }
