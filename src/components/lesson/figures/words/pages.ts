// The words in the HTML and CSS drawings. They load with the lessons that use them.
const en = {
  mobile: {
    captions: [
      "The list, ul, hangs from the body pole, and three kites hang from the list. In HTML that means three li elements inside one ul",
      "The list moved to another place, and its three kites came along. Everything inside an element moves with it",
      "He took one li off the list. The other two are still there, because they aren't inside the one he took",
    ],
    actions: ["Move the list", "Take one kite off"],
    alt: [
      "Kites hang from a bamboo pole called body: a big one called h1, a shorter pole called ul with three small kites called li, and a strip of paper called p. Pak Tarno stands next to them",
      "The ul pole and the strip changed places. The three small kites still hang from their pole",
      "Pak Tarno holds one of the small kites. The other two still hang from the ul pole",
    ],
  },
  market: {
    captions: [
      "Three stalls, each with a sign. Every sign is an h2 heading. Budi can't see them, but his phone reads them to him",
      "He wants to know the opening hours. His phone jumps from heading to heading, so after two jumps he's at the right part",
      "The signs are gone, and the names are painted on the cloth. That's big text without a heading tag, so his phone can't jump to it",
      "Now his phone has to read everything in order, every kite and every price, before it gets to the hours",
    ],
    actions: [
      "Jump to the opening hours",
      "Take the signs down",
      "Find the hours without signs",
    ],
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
      "One kite is a button element, the other is a div. From the front they look exactly the same",
      "The back is different. The button has a bamboo frame, which stands for what the browser gives it: Tab, Enter and the word button. The div has none of that",
      "The wind stands for people without a mouse. The button works for them too, and the div doesn't",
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
      "Two pictures in frames. There's no padding, so each picture touches its frame. There's no margin, so the frames touch each other",
      "The yellow space inside the frames is padding. It's part of the box, so both boxes got bigger. The frames still touch",
      "The space between the frames is margin. It's outside the boxes, so you see the wall there, and the boxes keep their size",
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
      "Daftarnya, ul, tergantung di batang body, dan tiga layangan tergantung di daftar itu. Di HTML, artinya ada tiga elemen li di dalam satu ul",
      "Daftarnya pindah tempat, dan tiga layangannya ikut. Semua yang ada di dalam sebuah elemen ikut pindah bersamanya",
      "Satu li diambil dari daftarnya. Dua yang lain tetap di sana, karena keduanya tidak ada di dalam li yang diambil",
    ],
    actions: ["Pindahkan daftarnya", "Ambil satu layangan"],
    alt: [
      "Beberapa layangan tergantung di batang bambu bernama body: satu yang besar bernama h1, batang yang lebih pendek bernama ul dengan tiga layangan kecil bernama li, dan secarik kertas bernama p. Pak Tarno berdiri di sebelahnya",
      "Batang ul dan kertasnya bertukar tempat. Tiga layangan kecilnya tetap tergantung di batang mereka",
      "Pak Tarno memegang satu layangan kecil. Dua lainnya masih tergantung di batang ul",
    ],
  },
  market: {
    captions: [
      "Tiga lapak, masing-masing dengan papan nama. Setiap papan adalah judul h2. Budi tidak bisa melihatnya, tapi HP-nya membacakannya",
      "Dia mau tahu jam bukanya. HP-nya melompat dari judul ke judul, jadi setelah dua lompatan dia sampai di bagian yang tepat",
      "Papannya hilang, dan namanya dicat di kain lapak. Itu tulisan besar tanpa tag judul, jadi HP-nya tidak bisa melompat ke situ",
      "Sekarang HP-nya harus membacakan semuanya berurutan, setiap layangan dan setiap harga, sebelum sampai ke jam buka",
    ],
    actions: [
      "Lompat ke jam buka",
      "Turunkan papannya",
      "Cari jam buka tanpa papan",
    ],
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
      "Satu layangan adalah elemen button, yang satunya div. Dari depan, keduanya kelihatan persis sama",
      "Bagian belakangnya beda. button punya rangka bambu, yaitu semua yang diberikan browser: Tab, Enter, dan sebutan tombol. div tidak punya itu",
      "Anginnya adalah orang yang tidak memakai mouse. Untuk mereka button tetap bisa dipakai, dan div tidak",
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
      "Dua lukisan berbingkai. Tidak ada padding, jadi lukisannya menempel di bingkai. Tidak ada margin, jadi bingkainya saling menempel",
      "Ruang kuning di dalam bingkai adalah padding. Itu bagian dari kotaknya, jadi kedua kotak membesar. Bingkainya masih menempel",
      "Ruang di antara bingkai adalah margin. Letaknya di luar kotak, jadi yang kelihatan temboknya, dan ukuran kotaknya tetap",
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
