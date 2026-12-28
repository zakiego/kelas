import type { LessonTexts } from "@/lessons/all"
import { advanced } from "./javascript-advanced"
import { intermediate } from "./javascript-intermediate"

export const javascript: LessonTexts["paths"]["javascript"] = {
  title: "Belajar JavaScript",
  summary: "Tulis baris kode pertamamu dan jalankan langsung di sini",
  levels: {
    basic: {
      goal: "menulis program kecil yang bisa memilih, mengulang, dan memakai ulang kode",
    },
    intermediate: {
      goal: "mengubah data berantakan dari server yang lambat jadi yang dibutuhkan halaman, juga saat sebagian gagal",
      needs: "JavaScript Dasar",
    },
    advanced: {
      goal: "menjelaskan kenapa kode lambat, bocor memorinya, atau jalan dengan urutan aneh, lalu memperbaikinya",
      needs: "JavaScript Menengah",
    },
  },
  lessons: {
    values: {
      title: "Nilai",
      summary: "Angka, teks, dan cara mencetaknya",
      blocks: [
        {
          title: "Angka dan teks",
          body: "Kode bekerja dengan nilai, seperti kalkulator bekerja dengan angka. Teks ditulis di dalam tanda kutip dan disebut string. `console.log` mencetak sebuah nilai supaya kamu bisa melihatnya. `*` artinya kali. Yang ada setelah `//` itu catatan untuk orang, dan komputer melewatinya.",
        },
        {
          title: "Biar kode yang berhitung",
          prompt:
            "Kamu jalan kaki 4 km hari Senin dan 7 km hari Selasa. Cetak teks `Total`, lalu jumlahnya di baris berikutnya. Biarkan kode yang menjumlahkan",
          needs:
            "11 memang benar, tapi biarkan kode yang menjumlahkan kedua jarak itu",
          hints: [
            "Teks dan angka ditulis dengan cara berbeda. Dari dua baris ini, cuma satu yang teks",
            "Lihat lagi langkah bacaan tadi. Satu baris mencetak teks, baris lain mencetak hasil penjumlahan",
            "Kamu butuh dua baris console.log. Teksnya pakai kutip, penjumlahannya tidak",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Mana yang string?",
          options: ["42", '"42"', "4 + 2"],
          why: 'Tanda kutip menjadikannya teks, jadi "42" itu string',
        },
      ],
    },
    variables: {
      title: "Variabel",
      summary: "Beri nama untuk sebuah nilai",
      blocks: [
        {
          title: "Kotak berlabel",
          body: "Variabel itu kotak yang ditempeli label. Pakai `const` kalau isinya cukup dimasukkan sekali, atau `let` kalau isinya nanti mau kamu ganti. Dengan koma, `console.log` mencetak dua nilai bersebelahan.",
        },
        {
          title: "Buat kotaknya",
          prompt:
            "Di baris berikutnya, game mengurangi satu nyawa. Sebelum itu, beri `lives` nilai awal 3",
          cases: ["game-nya mengurangi 2 nyawa"],
          hints: [
            "Ada dua jenis kotak. Yang satu langsung disegel begitu diisi",
            "Baris berikutnya memasukkan nilai baru ke lives. Kata mana di langkah bacaan yang membolehkan itu?",
            "Variabel baru terdiri dari satu kata kunci, nama, tanda sama dengan, dan nilai. Kata kuncinya di sini bukan const",
          ],
        },
        {
          title: "Ganti isinya",
          prompt:
            "Pemain menemukan koin senilai 5. Tambahkan ke `score`, berapa pun isinya sekarang",
          cases: ["score mulai dari 40"],
          hints: [
            "Kotaknya sudah ada dan kamu cuma mengubah isinya, jadi tidak perlu membuat yang baru",
            "Nilai barunya bergantung pada nilai lama. score boleh muncul di kedua sisi tanda sama dengan",
            "Masukkan score ditambah 5 kembali ke score",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa yang terjadi di sini?",
          options: ["age jadi 31", "Tidak terjadi apa-apa", "Error"],
          why: "Kotak const sudah disegel. Pakai let kalau nilainya perlu berubah",
        },
      ],
    },
    strings: {
      title: "String",
      summary: "Susun teks dari beberapa nilai",
      blocks: [
        {
          title: "Isi titik-titiknya",
          body: "Template string itu seperti formulir surat yang masih ada bagian kosongnya. Tulis di dalam backtick, tanda kutip miring yang di banyak keyboard ada di sebelah angka 1, lalu masukkan nilai ke tiap bagian kosong `${}`. Kutip biasa mencetak bagian kosongnya apa adanya. `.length` setelah sebuah teks menghitung karakternya.",
        },
        {
          title: "Susun kalimat",
          prompt:
            "Cetak kalimat cuaca dari kedua variabel itu. Kalimatnya harus tetap benar kalau kota atau suhunya berubah",
          cases: ["di Malang suhunya 19 derajat"],
          hints: [
            "Yang berubah cuma kota dan angkanya. Kata-kata di sekitarnya tetap",
            "Langkah bacaan memasukkan nilai ke teks lewat bagian kosong. Kalimat ini butuh dua",
            "Apit seluruh kalimat dengan backtick, dan tiap nama variabel dengan ${ }",
          ],
        },
        {
          title: "Hitung hurufnya",
          prompt:
            "Cetak satu angka: jumlah huruf nama depan dan nama belakang digabung",
          cases: ["namanya Budi Santoso"],
          hints: [
            "Setiap string tahu jumlah karakternya sendiri",
            "Ambil jumlah huruf tiap nama, lalu tambahkan keduanya",
            "first.length itu hitungan pertama. Tambahkan yang satunya, di dalam console.log",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa yang dicetak kode ini?",
          options: ["cat", "3", "1"],
          why: ".length menghitung karakternya: c, a, t",
        },
      ],
    },
    decisions: {
      title: "Keputusan",
      summary: "Jalankan kode cuma saat syaratnya terpenuhi",
      blocks: [
        {
          title: "Kalau ini, lakukan itu",
          body: "`if` itu seperti pertigaan jalan: kalau syaratnya benar, kode lewat jalan yang satu, kalau tidak, `else` lewat jalan yang lain. Kurung kurawal `{ }` berisi apa yang terjadi di tiap jalan, dan satu baris boleh tanpa itu. `===` mengecek apakah dua nilai sama, dan `>=` apakah yang pertama sama besar atau lebih besar. Butuh jalan ketiga? Taruh `else if` di tengahnya.",
        },
        {
          title: "Kadang jalan, kadang tidak",
          prompt:
            "Cetak `Sold out` kalau stoknya habis. Kalau masih ada, jangan cetak apa-apa",
          cases: ["stock-nya 4"],
          hints: [
            "Baris ini tidak selalu jalan. Apa yang menentukannya?",
            "Stok habis artinya stock sama dengan satu angka tertentu",
            "Tulis if yang membandingkan stock dengan 0 memakai ===. Tidak perlu else",
          ],
        },
        {
          title: "Lulus atau ulang",
          prompt:
            "Nilai 70 ke atas dapat `Pass`. Di bawah itu dapat `Retry`. Cetak kata yang tepat",
          cases: ["score-nya 69", "score-nya 95"],
          hints: [
            "Ada dua jalan, dan score yang memilih",
            "Kalau pas 70, dapat Pass atau Retry? Pilih syarat yang benar untuk angka itu juga",
            "Pakai if dengan score >= 70, cetak Pass di dalamnya, dan cetak kata satunya di else",
          ],
        },
        {
          title: "Cek pemahamanmu",
          question: "Apa yang dicetak kode ini?",
          options: ["yes", "Tidak ada", "no"],
          why: "3 bukan 5, jadi yang jalan bagian else",
        },
      ],
    },
    arrays: {
      title: "Array",
      summary: "Simpan banyak nilai berderet",
      blocks: [
        {
          title: "Rak berisi nilai",
          body: "Array itu rak dengan slot bernomor. Nomor slot disebut index, dan yang pertama 0, bukan 1. `.push` menaruh item baru di ujung, dan `.length` memberi tahu jumlah itemnya. `const` menyegel nama raknya, bukan isinya, jadi kamu tetap bisa menambah.",
        },
        {
          title: "Cari slotnya",
          question: "Apa yang dicetak kode ini?",
          options: ["green", "red", "blue"],
          why: "Slot mulai dari 0, jadi slot 1 itu item kedua",
        },
        {
          title: "Ikut antre",
          prompt:
            "Citra ikut antre di belakang semua orang. Ubah `queue` supaya dia ada di dalamnya",
          cases: ["antreannya masih kosong"],
          hints: [
            "Antreannya sebuah array, dan array bisa bertambah setelah dibuat",
            "Langkah bacaan menaruh mango di ujung rak. Caranya sama di sini",
            "Panggil push di queue, dengan namanya sebagai teks di dalam kurung",
          ],
        },
        {
          title: "Ambil yang terakhir",
          prompt:
            "Cetak nama terakhir di daftar. Harus tetap benar berapa pun panjang daftarnya",
          cases: ["ada 5 nama", "cuma ada 1 nama"],
          hints: [
            "Slot mulai dari 0. Kalau ada 3 nama, slot terakhirnya nomor berapa?",
            "Nomor slot terakhir selalu satu lebih kecil dari jumlah namanya",
            "Tulis hitungan kecil di dalam kurung siku, pakai names.length",
          ],
        },
      ],
    },
    loops: {
      title: "Loop",
      summary: "Lakukan sesuatu untuk tiap item",
      blocks: [
        {
          title: "Satu per satu",
          body: "Loop itu seperti kasir yang memindai belanjaan: ambil barang berikutnya, lakukan hal yang sama, ulangi sampai keranjangnya kosong. `for...of` memberimu item array satu per satu.",
        },
        {
          title: "Sapa semua tamu",
          prompt:
            "Sapa tiap tamu dengan `Hi`, masing-masing di barisnya sendiri, berapa pun jumlah tamunya",
          cases: ["yang datang Citra, Dodi, dan Eka"],
          hints: [
            "Kamu mau baris yang sama jalan sekali untuk tiap tamu",
            "Loop for...of memberimu satu tamu setiap putaran, dengan nama yang kamu pilih",
            "Loop guests, dan di dalamnya cetak Hi, lalu tamu yang sedang kamu pegang",
          ],
        },
        {
          title: "Menjumlahkan di dalam loop",
          prompt:
            "Kode ini menjumlahkan harga di keranjang. Jalankan baris demi baris dan isi nilainya",
          asks: [
            "Sisi kanan dihitung dulu: `total` yang lama ditambah `price`. Di sini `total` masih 0",
            "Tiap putaran, `price` berisi item array berikutnya. Ini putaran kedua",
            "`total` masih menyimpan nilai dari putaran sebelumnya. Baris ini menambahkan `price` ke situ, lalu menyimpan hasilnya",
            "Barisnya melakukan hal yang sama tiap putaran: `total` yang lama ditambah `price` di putaran ini",
          ],
        },
        {
          title: "Hitung sebagian saja",
          prompt:
            "Hitung ada berapa nilai yang 70 ke atas, supaya `passed` sudah benar saat dicetak",
          cases: ["semuanya lulus", "tidak ada yang lulus"],
          hints: [
            "Kamu menghitung ada berapa, bukan menjumlahkan nilainya. Kapan hitungannya bertambah?",
            "Taruh keputusan di dalam loop: lihat tiap nilai, dan ubah passed cuma saat perlu",
            "Loop scores. Kalau yang kamu pegang 70 ke atas, passed bertambah 1",
          ],
        },
      ],
    },
    functions: {
      title: "Function",
      summary: "Beri nama untuk potongan kode dan pakai berulang kali",
      blocks: [
        {
          title: "Resep yang bisa dipakai lagi",
          body: "Function itu resep: tulis langkahnya sekali, lalu masak dengan bahan yang berbeda-beda. Bahannya disebut parameter, dan `return` menyerahkan masakan jadinya. Resepnya selesai di situ juga: begitu sebuah `return` jalan, baris di bawahnya tidak dijalankan lagi.",
        },
        {
          title: "Serahkan hasilnya",
          prompt:
            "Tulis isi `area`, supaya dia mengembalikan luas persegi panjang",
          cases: ["dipanggil dengan 5 dan 2"],
          hints: [
            "Mencetak cuma menampilkan nilai. Resep harus menyerahkannya ke yang memanggil",
            "Luas itu satu sisi dikali sisi lainnya. Nama bahannya sudah ada di baris atas",
            "Mulai dengan kata yang menyerahkan nilai, lalu width dikali height",
          ],
        },
        {
          title: "Resep yang memilih",
          prompt:
            "Anak di bawah 12 tahun bayar 20, yang lain bayar 50. Tulis isi `ticket`, supaya dia mengembalikan harganya",
          cases: ["umurnya pas 12", "umurnya 11"],
          hints: [
            "Jawabannya bergantung pada age, jadi resepnya harus memilih dulu",
            "Satu function boleh punya lebih dari satu return. Dia berhenti di return pertama yang tercapai",
            "Cek apakah age di bawah 12 dan return satu harga di situ. Setelah itu, return harga yang lain",
          ],
        },
        {
          title: "Ikuti pemanggilan function",
          prompt:
            "`addTip` menambahkan 2 ke tagihan. Ikuti apa yang masuk ke function dan apa yang dikembalikan",
          asks: [
            "`amount` mendapat nilai `bill`, yaitu 10. Baris ini menambahkan 2",
            "Function-nya selesai. Nilai yang dikembalikan menjadi nilai `addTip(bill)`, lalu disimpan di `paid`",
            "Function tadi mengubah `amount`, bukan `bill`. Jadi sebelum baris ini `bill` masih 10, lalu ditambah 5",
            "Baris ini mencetak kedua nilai dengan spasi di antaranya. `paid` disimpan sebelum `bill` berubah, dan setelah itu tidak ada yang mengubah `paid`",
          ],
        },
      ],
    },
    objects: {
      title: "Object",
      summary: "Simpan fakta yang saling terkait dengan namanya",
      blocks: [
        {
          title: "Kartu dengan baris bernama",
          body: "Di array, kamu harus ingat slot 1 itu isinya apa. Object itu seperti KTP: tiap baris punya nama, jadi kamu tinggal minta yang kamu mau. Tiap baris disebut field. Titik membacanya, dan tanda sama dengan setelahnya mengisi nilai baru. `const` menyegel namanya, bukan isi kartunya.",
        },
        {
          title: "Label harga",
          prompt:
            "Cetak label harga untuk produk apa pun yang masuk, dengan kata-kata yang sama seperti di bawah",
          cases: ["produknya Cake seharga 15"],
          hints: [
            "Ada dua kata di label yang berubah sesuai produknya. Dua-duanya ada di kartunya",
            "Langkah bacaan mengambil nama dari kartu dengan titik. Harga caranya sama",
            "Pakai template string, dengan product.name di satu bagian kosong dan product.price di bagian satunya",
          ],
        },
        {
          title: "Buat kartunya",
          prompt:
            "Baris terakhir butuh `book` yang belum ada. Buat dulu: judulnya `Emma`, dan tebalnya 474 halaman",
          cases: ["ada yang menambah satu halaman"],
          hints: [
            "Satu variabel menyimpan kedua fakta itu. Baris terakhir menyebutnya apa?",
            "Kartunya diapit kurung kurawal, antar baris dipisah koma, dan antara nama dan nilainya ada titik dua",
            "Mulai dengan const book = { lalu isi title di dalam kutip dan pages sebagai angka",
          ],
        },
        {
          title: "Terjual satu",
          prompt:
            "Ada yang beli satu. Ubah produknya, supaya stoknya benar berapa pun jumlah awalnya",
          cases: ["awalnya ada 12"],
          hints: [
            "Kartunya tetap kartu yang sama. Cuma satu baris yang berubah",
            "Ini seperti menambah skor: nilai barunya berangkat dari nilai lama",
            "Masukkan product.stock dikurangi 1 kembali ke product.stock",
          ],
        },
        {
          title: "Salah satu huruf",
          question: "Nama field-nya salah ketik. Apa yang dicetak kode ini?",
          options: ["Ana", "Error", "undefined"],
          why: "Di kartunya tidak ada baris bernama nmae, jadi kamu dapat undefined, artinya tidak ada apa-apa di sini. Tidak ada error, jadi salah ketik begini gampang terlewat",
        },
        {
          title: "Yang sudah habis",
          prompt:
            "Cetak nama tiap produk yang stoknya habis, masing-masing di barisnya sendiri",
          cases: ["cuma kopinya yang habis", "semuanya masih ada"],
          hints: [
            "Ini array berisi kartu. Kamu sudah pernah mendatangi tiap item di array",
            "Loop memberimu satu kartu utuh setiap putaran. Satu field yang menentukan, field lain yang dicetak",
            "Loop products. Kalau stok kartu yang kamu pegang 0, cetak namanya",
          ],
        },
      ],
    },
    "both-either-not": {
      title: "Dan, atau, bukan",
      summary: "Gabungkan dua pengecekan jadi satu aturan",
      blocks: [
        {
          title: "Dua gembok atau dua pintu",
          body: "Pengecekan menghasilkan `true` atau `false`, dan dua di antaranya bisa digabung. `&&` itu satu pintu dengan dua gembok: dua-duanya harus terbuka. `||` itu ruangan dengan dua pintu: satu saja cukup. `!` membalik jawabannya, dan `!==` artinya tidak sama.",
        },
        {
          title: "Gratis ongkir",
          prompt:
            "Member yang belanja 50 ke atas dapat gratis ongkir. Cetak `Free delivery` untuk mereka, dan jangan cetak apa-apa untuk yang lain",
          cases: [
            "seorang member belanja 49",
            "yang bukan member belanja 200",
            "seorang member belanja pas 50",
          ],
          hints: [
            "Ada berapa hal yang harus benar sebelum ongkirnya gratis?",
            "Ini pintu dengan dua gembok. Salah satu gemboknya field yang isinya sudah true atau false",
            "Pakai if dengan order.member di satu sisi && dan order.total >= 50 di sisi lainnya",
          ],
        },
        {
          title: "Tutup di akhir pekan",
          prompt:
            "Tokonya tutup hari Sabtu dan Minggu. Cetak `Closed` di hari itu, dan `Open` di hari lainnya. Isi `day` memakai bahasa Inggris",
          cases: ["harinya Monday", "harinya Saturday"],
          hints: [
            "Apakah satu hari bisa Sabtu sekaligus Minggu? Jadi tanda mana yang cocok?",
            "Tiap sisi tandanya harus pengecekan yang utuh, dengan day di dalamnya. Sebuah kata saja sudah dianggap true",
            'Bandingkan day dengan "Saturday", lalu ||, lalu bandingkan day dengan "Sunday". Cetak Closed di if dan Open di else',
          ],
        },
        {
          title: "Di pintu masuk",
          question: "Siapa yang mendengar Sorry?",
          options: [
            "Yang tidak punya tiket, ada di daftar atau tidak",
            "Yang tidak punya tiket dan juga tidak ada di daftar",
            "Yang punya tiket tapi tidak ada di daftar",
          ],
          why: "Kedua gemboknya berisi bukan: tidak punya tiket, dan tidak ada di daftar. Punya salah satunya sudah cukup untuk masuk",
        },
        {
          title: "Siapa yang perlu diingatkan",
          prompt:
            "Cetak nama di tiap pesanan yang masih harus dibayar. Lewati yang dibatalkan, karena itu tidak perlu dibayar siapa pun",
          cases: [
            "Dodi dan Eka belum bayar",
            "Fani sudah bayar lalu membatalkan",
          ],
          hints: [
            "Ucapkan dulu aturannya. Apa saja yang harus tidak benar dari sebuah pesanan?",
            "Ada dua field yang menentukan, dan dua-duanya harus false. Satu tanda mengubah false jadi true",
            "Loop orders. Kalau !order.paid && !order.canceled, cetak order.name",
          ],
        },
      ],
    },
    "checkpoint-basic": {
      title: "Struk warung",
      summary: "Jumlahkan belanjaan, potong diskon, lalu cetak",
      blocks: [
        {
          title: "Warung camilan Ana",
          body: "Ana menghitung tiap pesanan dengan tangan, dan kalau lagi ramai sering salah. Dia mau struk yang menghitung sendiri: jumlahkan isi keranjangnya, potong diskon untuk member yang belanjanya banyak, lalu cetak tiap barisnya. Kamu membuatnya bagian demi bagian.",
        },
        {
          title: "Jumlahkan",
          prompt:
            "`price` itu harga satuan, dan `count` jumlah yang diambil. Tulis isi `total`, supaya mengembalikan harga keranjang apa pun",
          cases: ["ada yang ambil 3 jus seharga 7", "belum ada yang dipesan"],
          hints: [
            "Kamu butuh sesuatu yang mulai dari nol dan bertambah di tiap barang",
            "Itu berarti satu variabel, loop yang mengubahnya, dan satu baris terakhir yang mengembalikannya. Kalau ambil dua, berapa harga barang itu?",
            "Mulai sum dari 0 sebelum loop, tambahkan item.price * item.count di dalamnya, lalu return sum setelahnya",
          ],
        },
        {
          title: "Diskon",
          prompt:
            "Member dapat potongan 10 kalau isi keranjangnya 50 ke atas. Tulis isi `toPay`, dan biarkan `total` yang menjumlahkan. Isi `member` itu true atau false",
          cases: [
            "seorang member beli satu barang seharga 49",
            "keranjang si member kosong",
          ],
          hints: [
            "Cari tahu dulu berapa harga keranjangnya, baru putuskan",
            "Kamu bisa memanggil total di dalam toPay dan menyimpan jawabannya di variabel. Ada dua hal yang harus benar supaya dapat diskon. Kalau pas 50, dapat atau tidak?",
            "Simpan total(items) di const. Kalau member && nilainya 50 atau lebih, return nilainya dikurangi 10. Setelah if, return apa adanya",
          ],
        },
        {
          title: "Cetak struknya",
          prompt:
            "Cetak satu baris untuk tiap barang: jumlahnya, namanya, dan harga totalnya. Lalu baris terakhir berisi yang harus dibayar member ini. Tulisan di struknya `To pay`",
          cases: ["isi keranjangnya 1 pai seharga 12 dan 3 jus seharga 7"],
          hints: [
            "Ada baris yang berulang dan ada yang cuma dicetak sekali. Masing-masing letaknya di mana?",
            "Loop memberimu barang dengan tiga field. Angka di barisnya hasil hitungan kecil. toPay sudah siap dipakai, dan dia perlu tahu apakah ini member",
            "Loop cart, lalu cetak count, name, titik dua, dan price dikali count di template string. Setelah loop, cetak To pay: dan toPay(cart, true)",
          ],
        },
        {
          title: "Diubah teman",
          question:
            "Seorang teman membuat sum di `total` dengan const, bukan let. Apa yang terjadi pada keranjang berisi satu teh?",
          options: [
            "Totalnya tetap benar",
            "Hasilnya 0",
            "Berhenti dengan error",
          ],
          why: "Barang pertama saja sudah mencoba mengisi ulang kotak yang disegel",
        },
      ],
    },
    ...intermediate,
    ...advanced,
  },
}
